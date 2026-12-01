import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Lock,
  Unlock,
  Upload,
  Camera,
  Film,
  Palette,
  CheckCircle2,
  AlertCircle,
  Trash2,
  ArrowLeft,
  LogOut,
  X,
} from 'lucide-react';
import type { WorkCategory } from '../types';
import { creator } from '../data/projects';
import {
  AUTHORIZED_STUDIO_EMAIL,
  getAuthenticatedStudioEmail,
  authenticateStudioEmail,
  signOutStudio,
  addPortfolioMediaItem,
  deleteCustomMediaItem,
  usePortfolioMedia,
} from '../data/customWorkStore';

const CATEGORY_OPTIONS: {
  id: WorkCategory;
  label: string;
  accept: string;
  icon: typeof Camera;
}[] = [
  { id: 'photo', label: 'Photo', accept: 'image/*', icon: Camera },
  { id: 'video', label: 'Video', accept: 'video/*', icon: Film },
  { id: 'graphic-design', label: 'Graphic Design', accept: 'image/*', icon: Palette },
];

interface PendingFile {
  file: File;
  previewUrl: string;
}

export function StudioUploadPage() {
  const [authEmail, setAuthEmail] = useState<string | null>(() =>
    getAuthenticatedStudioEmail()
  );
  const [emailInput, setEmailInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<WorkCategory>('photo');
  const [titleInput, setTitleInput] = useState('');
  const [pendingFiles, setPendingFiles] = useState<PendingFile[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const { customItems } = usePortfolioMedia();

  const currentCategoryConfig =
    CATEGORY_OPTIONS.find((c) => c.id === selectedCategory) || CATEGORY_OPTIONS[0];

  // Clean up preview object URLs when files change or unmount
  useEffect(() => {
    return () => {
      pendingFiles.forEach((pf) => URL.revokeObjectURL(pf.previewUrl));
    };
  }, [pendingFiles]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const trimmed = emailInput.trim();
    if (!trimmed) {
      setAuthError('Please enter your email address.');
      return;
    }
    const ok = authenticateStudioEmail(trimmed);
    if (!ok) {
      setAuthError(
        `Access denied. Only Kidus's authorized email (${AUTHORIZED_STUDIO_EMAIL}) can access this page.`
      );
      return;
    }
    setAuthEmail(trimmed.toLowerCase());
    setEmailInput('');
  };

  const handleSignOut = () => {
    signOutStudio();
    setAuthEmail(null);
    setStatusMessage(null);
  };

  const handleFilesSelected = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setStatusMessage(null);

    const accepted: PendingFile[] = [];
    for (const file of Array.from(files)) {
      if (selectedCategory === 'video' && !file.type.startsWith('video/')) {
        continue;
      }
      if (
        (selectedCategory === 'photo' || selectedCategory === 'graphic-design') &&
        !file.type.startsWith('image/')
      ) {
        continue;
      }
      accepted.push({
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    if (accepted.length === 0) {
      setStatusMessage({
        type: 'error',
        text:
          selectedCategory === 'video'
            ? 'Please choose a video file (.mp4, .mov, .webm).'
            : 'Please choose an image file (.jpg, .png, .webp).',
      });
      return;
    }

    setPendingFiles((prev) => [...prev, ...accepted]);
  };

  const handleRemovePending = (index: number) => {
    setPendingFiles((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((_, idx) => idx !== index);
    });
  };

  const handleCategoryChange = (cat: WorkCategory) => {
    pendingFiles.forEach((pf) => URL.revokeObjectURL(pf.previewUrl));
    setPendingFiles([]);
    setSelectedCategory(cat);
    setStatusMessage(null);
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pendingFiles.length === 0) {
      setStatusMessage({
        type: 'error',
        text: 'Select at least one file to add.',
      });
      return;
    }

    setIsSaving(true);
    setStatusMessage(null);

    try {
      let diskCount = 0;
      let browserCount = 0;

      for (let i = 0; i < pendingFiles.length; i++) {
        const pf = pendingFiles[i];
        const customTitle =
          pendingFiles.length === 1 && titleInput.trim()
            ? titleInput.trim()
            : undefined;
        const result = await addPortfolioMediaItem({
          category: selectedCategory,
          file: pf.file,
          title: customTitle,
        });
        if (result.storage === 'disk') diskCount++;
        else browserCount++;
      }

      pendingFiles.forEach((pf) => URL.revokeObjectURL(pf.previewUrl));
      setPendingFiles([]);
      setTitleInput('');

      const targetLabel = currentCategoryConfig.label;
      if (diskCount > 0 && browserCount === 0) {
        setStatusMessage({
          type: 'success',
          text: `Added ${diskCount} item(s) to ${targetLabel} and saved to project assets.`,
        });
      } else {
        setStatusMessage({
          type: 'success',
          text: `Added ${diskCount + browserCount} item(s) to ${targetLabel}. Visible immediately in the portfolio.`,
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save upload.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#080808] text-[#F5F3EF] pt-32 pb-28 px-6 sm:px-10 lg:px-16">
      <div className="max-w-4xl mx-auto">
        <div className="mb-10 flex items-center justify-between gap-4">
          <Link
            to="/#disciplines"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A4A4A4] hover:text-[#D5FF40] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          {authEmail && (
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] border border-white/15 text-xs font-mono uppercase tracking-wider text-[#A4A4A4] hover:text-[#D5FF40] hover:border-[#D5FF40]/50 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Lock Page</span>
            </button>
          )}
        </div>

        {!authEmail ? (
          /* ─── EMAIL ACCESS GATE ─── */
          <div className="max-w-lg mx-auto rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-12 shadow-2xl">
            <div className="flex flex-col items-center text-center mb-8">
              {creator.logo && (
                <div className="h-16 px-4 rounded-2xl bg-[#050a0d] border border-white/15 flex items-center justify-center mb-6 overflow-hidden">
                  <img
                    src={creator.logo}
                    alt="Mark Creatives — Kidus Logo"
                    className="h-12 w-auto object-contain"
                  />
                </div>
              )}

              <div className="w-12 h-12 rounded-2xl bg-[#D5FF40]/10 border border-[#D5FF40]/30 flex items-center justify-center text-[#D5FF40] mb-4">
                <Lock className="w-5 h-5" />
              </div>

              <h1 className="text-2xl sm:text-3xl font-black font-heading uppercase tracking-tight text-[#F5F3EF]">
                Studio Access
              </h1>
              <p className="text-sm text-[#A4A4A4] mt-2 leading-relaxed">
                Only Kidus&apos;s email can access this page to add new Photo, Video, or Graphic Design work.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label
                  htmlFor="studio-email"
                  className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4] mb-2.5"
                >
                  Kidus Email Address
                </label>
                <input
                  id="studio-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full px-5 py-4 rounded-2xl bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder-[#555555] text-sm focus:outline-none focus:border-[#D5FF40] focus:ring-1 focus:ring-[#D5FF40] transition-colors"
                />
              </div>

              {authError && (
                <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-300 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{authError}</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl bg-[#D5FF40] text-[#080808] font-heading font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Unlock className="w-4 h-4" />
                <span>Verify Email &amp; Enter</span>
              </button>
            </form>
          </div>
        ) : (
          /* ─── UPLOAD & CATEGORY MANAGER ─── */
          <div className="space-y-12">
            <div className="rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-10 shadow-2xl space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-[#D5FF40]">
                    Authorized: {authEmail}
                  </span>
                  <h1 className="text-3xl sm:text-4xl font-black font-heading uppercase tracking-tight text-[#F5F3EF] mt-1">
                    Add New Work
                  </h1>
                </div>
                <Link
                  to={
                    selectedCategory === 'video'
                      ? '/work/video'
                      : selectedCategory === 'graphic-design'
                      ? '/work/graphic-design'
                      : '/work/photo'
                  }
                  className="px-5 py-2.5 rounded-full bg-white/5 border border-white/15 text-xs font-mono uppercase tracking-wider text-[#F5F3EF] hover:border-[#D5FF40] hover:text-[#D5FF40] transition-colors self-start sm:self-auto"
                >
                  View {currentCategoryConfig.label} Page
                </Link>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-8">
                {/* Step 1: Choose Category */}
                <div className="space-y-3">
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4]">
                    1. Choose Category
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {CATEGORY_OPTIONS.map((cat) => {
                      const Icon = cat.icon;
                      const isActive = selectedCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategoryChange(cat.id)}
                          className={`p-5 rounded-2xl border text-left transition-all flex items-center gap-4 cursor-pointer ${
                            isActive
                              ? 'bg-[#D5FF40] text-[#080808] border-[#D5FF40] shadow-[0_0_24px_rgba(213,255,64,0.3)]'
                              : 'bg-[#080808] text-[#F5F3EF] border-white/15 hover:border-[#D5FF40]/60'
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                              isActive
                                ? 'bg-[#080808]/10 text-[#080808]'
                                : 'bg-[#181818] text-[#D5FF40]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-heading font-bold text-sm uppercase tracking-wider">
                            {cat.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Optional Title */}
                <div className="space-y-3">
                  <label
                    htmlFor="work-title"
                    className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4]"
                  >
                    2. Title (Optional)
                  </label>
                  <input
                    id="work-title"
                    type="text"
                    value={titleInput}
                    onChange={(e) => setTitleInput(e.target.value)}
                    placeholder={`Title for ${currentCategoryConfig.label}`}
                    className="w-full px-5 py-4 rounded-2xl bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder-[#555555] text-sm focus:outline-none focus:border-[#D5FF40] focus:ring-1 focus:ring-[#D5FF40] transition-colors"
                  />
                </div>

                {/* Step 3: Upload File(s) */}
                <div className="space-y-3">
                  <label className="block text-xs font-mono uppercase tracking-widest text-[#A4A4A4]">
                    3. Upload {currentCategoryConfig.label}
                  </label>

                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      handleFilesSelected(e.dataTransfer.files);
                    }}
                    onClick={() => fileInputRef.current?.click()}
                    className={`rounded-2xl border-2 border-dashed p-10 text-center cursor-pointer transition-all ${
                      isDragging
                        ? 'border-[#D5FF40] bg-[#D5FF40]/10'
                        : 'border-white/20 bg-[#080808] hover:border-[#D5FF40]/60'
                    }`}
                  >
                    <input
                      ref={fileInputRef}
                      type="file"
                      multiple
                      accept={currentCategoryConfig.accept}
                      onChange={(e) => {
                        handleFilesSelected(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                    <Upload className="w-8 h-8 text-[#D5FF40] mx-auto mb-3" />
                    <p className="text-sm font-semibold text-[#F5F3EF]">
                      Click or drag &amp; drop {currentCategoryConfig.label} files here
                    </p>
                    <p className="text-xs font-mono text-[#A4A4A4] mt-1">
                      {selectedCategory === 'video'
                        ? 'MP4, MOV, WEBM'
                        : 'JPG, PNG, WEBP, SVG'}
                    </p>
                  </div>
                </div>

                {/* Pending File Previews */}
                {pendingFiles.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {pendingFiles.map((pf, idx) => (
                      <div
                        key={`${pf.file.name}-${idx}`}
                        className="relative rounded-2xl bg-[#080808] border border-white/15 p-3 space-y-2"
                      >
                        <button
                          type="button"
                          onClick={() => handleRemovePending(idx)}
                          aria-label="Remove file"
                          className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-black/80 border border-white/20 text-white hover:bg-red-500 transition-colors flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>

                        <div className="w-full aspect-square rounded-xl bg-black overflow-hidden flex items-center justify-center">
                          {selectedCategory === 'video' ? (
                            <video
                              src={pf.previewUrl}
                              controls
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <img
                              src={pf.previewUrl}
                              alt={pf.file.name}
                              className="w-full h-full object-contain"
                            />
                          )}
                        </div>
                        <p className="text-xs font-mono text-[#A4A4A4] truncate px-1">
                          {pf.file.name}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {statusMessage && (
                  <div
                    className={`p-4 rounded-2xl border text-xs font-mono flex items-start gap-2.5 ${
                      statusMessage.type === 'success'
                        ? 'bg-[#D5FF40]/10 border-[#D5FF40]/40 text-[#D5FF40]'
                        : 'bg-red-500/10 border-red-500/30 text-red-300'
                    }`}
                  >
                    {statusMessage.type === 'success' ? (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMessage.text}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSaving || pendingFiles.length === 0}
                  className="w-full py-4 px-6 rounded-2xl bg-[#D5FF40] text-[#080808] font-heading font-bold text-sm uppercase tracking-wider hover:bg-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  {isSaving
                    ? 'Saving...'
                    : `Add to ${currentCategoryConfig.label}`}
                </button>
              </form>
            </div>

            {/* Browser-Saved Newly Added Items List */}
            {customItems.length > 0 && (
              <div className="rounded-3xl bg-[#111111] border border-white/10 p-8 sm:p-10 shadow-2xl space-y-6">
                <h2 className="text-xl font-bold font-heading uppercase text-[#F5F3EF]">
                  Recently Added Items ({customItems.length})
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {customItems.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl bg-[#080808] border border-white/10 p-3 space-y-3"
                    >
                      <div className="w-full aspect-square rounded-xl bg-black overflow-hidden flex items-center justify-center">
                        {item.category === 'video' ? (
                          <video
                            src={item.src}
                            controls
                            className="w-full h-full object-contain"
                          />
                        ) : (
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-contain"
                          />
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-2 px-1">
                        <div className="min-w-0">
                          <span className="block text-[10px] font-mono uppercase text-[#D5FF40]">
                            {item.category === 'graphic-design'
                              ? 'Graphic Design'
                              : item.category}
                          </span>
                          <span className="block text-xs text-[#F5F3EF] truncate">
                            {item.title}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => void deleteCustomMediaItem(item.id)}
                          aria-label={`Delete ${item.title}`}
                          className="p-2 rounded-xl bg-white/5 hover:bg-red-500/20 text-[#A4A4A4] hover:text-red-400 transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default StudioUploadPage;
