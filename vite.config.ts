import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'
import fs from 'node:fs'
import path from 'node:path'

function localAssetUploadPlugin(): Plugin {
  const folderMap: Record<string, string> = {
    photo: 'photo',
    video: 'video',
    'graphic-design': 'graphics',
  }

  return {
    name: 'local-asset-upload',
    configureServer(server) {
      server.middlewares.use('/api/save-asset', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Method not allowed' }))
          return
        }

        const rawCategory = String(req.headers['x-category'] || '')
        const folder = folderMap[rawCategory]
        if (!folder) {
          res.statusCode = 400
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Invalid category' }))
          return
        }

        const rawFilename = decodeURIComponent(
          String(req.headers['x-filename'] || `upload-${Date.now()}`)
        )
        const safeFilename = path
          .basename(rawFilename)
          .replace(/[^a-zA-Z0-9._\- ()]/g, '_')

        const chunks: Buffer[] = []
        req.on('data', (chunk: Buffer) => {
          chunks.push(chunk)
        })

        req.on('end', () => {
          try {
            const targetDir = path.resolve(import.meta.dirname, 'src', 'assets', folder)
            fs.mkdirSync(targetDir, { recursive: true })
            const targetPath = path.join(targetDir, safeFilename)
            fs.writeFileSync(targetPath, Buffer.concat(chunks))

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, filename: safeFilename, folder }))
          } catch (err) {
            res.statusCode = 500
            res.setHeader('Content-Type', 'application/json')
            res.end(
              JSON.stringify({
                error: err instanceof Error ? err.message : 'Failed to save file',
              })
            )
          }
        })

        req.on('error', () => {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ error: 'Upload stream error' }))
        })
      })
    },
  }
}

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/kidus/' : '/',
  plugins: [react(), tailwindcss(), localAssetUploadPlugin()],
})
