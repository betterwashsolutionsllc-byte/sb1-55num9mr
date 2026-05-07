import { useState, useRef, useCallback } from 'react';
import {
  X, Upload, Trash2, CheckCircle, AlertCircle, Image, Settings, ChevronDown, ChevronUp,
} from 'lucide-react';
import {
  IMAGE_SLOTS, uploadImage, saveImageSlot, deleteImageSlot, getFallback,
} from '../lib/images';
import { supabase } from '../lib/supabase';

interface Props {
  onClose: () => void;
  onRefresh: () => void;
}

interface SlotState {
  uploading: boolean;
  success: boolean;
  error: string;
  preview: string | null;
  storagePath: string;
}

const groups = [
  { title: 'Hero Background', slots: ['hero'] },
  { title: 'About Section', slots: ['about_main', 'about_thumb'] },
  { title: 'Before & After Pair 1', slots: ['ba_before_1', 'ba_after_1'] },
  { title: 'Before & After Pair 2', slots: ['ba_before_2', 'ba_after_2'] },
  { title: 'Before & After Pair 3', slots: ['ba_before_3', 'ba_after_3'] },
  { title: 'Gallery Grid', slots: ['grid_1', 'grid_2', 'grid_3', 'grid_4'] },
];

export default function ImageManager({ onClose, onRefresh }: Props) {
  const [slotStates, setSlotStates] = useState<Record<string, SlotState>>({});
  const [currentImages, setCurrentImages] = useState<Record<string, string>>({});
  const [openGroup, setOpenGroup] = useState<string | null>(groups[0].title);
  const [loadedInitial, setLoadedInitial] = useState(false);

  // Load current images from DB on first open
  const loadCurrentImages = useCallback(async () => {
    if (loadedInitial) return;
    const { data } = await supabase.from('site_images').select('slot, url, storage_path');
    const map: Record<string, string> = {};
    const paths: Record<string, string> = {};
    if (data) {
      data.forEach((row) => {
        map[row.slot] = row.url;
        paths[row.slot] = row.storage_path;
      });
    }
    setCurrentImages(map);
    // pre-fill storage paths into slot states
    setSlotStates((prev) => {
      const next = { ...prev };
      Object.entries(paths).forEach(([slot, path]) => {
        next[slot] = { ...(next[slot] ?? defaultState()), storagePath: path };
      });
      return next;
    });
    setLoadedInitial(true);
  }, [loadedInitial]);

  // call once when component mounts
  useState(() => { loadCurrentImages(); });

  const defaultState = (): SlotState => ({
    uploading: false, success: false, error: '', preview: null, storagePath: '',
  });

  const getState = (slot: string): SlotState => slotStates[slot] ?? defaultState();

  const setSlot = (slot: string, patch: Partial<SlotState>) =>
    setSlotStates((prev) => ({ ...prev, [slot]: { ...(prev[slot] ?? defaultState()), ...patch } }));

  const handleFile = async (slot: string, file: File) => {
    if (!file.type.startsWith('image/')) {
      setSlot(slot, { error: 'Please select an image file (JPG, PNG, WEBP).' });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setSlot(slot, { error: 'Image must be under 10MB.' });
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setSlot(slot, { uploading: true, error: '', success: false, preview: objectUrl });

    const slotMeta = IMAGE_SLOTS.find((s) => s.slot === slot)!;
    const result = await uploadImage(slot, file);

    if (!result) {
      setSlot(slot, { uploading: false, error: 'Upload failed. Please try again.' });
      return;
    }

    await saveImageSlot(slot, result.url, result.path, slotMeta.label);
    setSlot(slot, { uploading: false, success: true, storagePath: result.path });
    setCurrentImages((prev) => ({ ...prev, [slot]: result.url }));
    onRefresh();

    setTimeout(() => setSlot(slot, { success: false }), 3000);
  };

  const handleRemove = async (slot: string) => {
    const state = getState(slot);
    await deleteImageSlot(slot, state.storagePath);
    setCurrentImages((prev) => { const n = { ...prev }; delete n[slot]; return n; });
    setSlot(slot, { preview: null, storagePath: '', success: false });
    onRefresh();
  };

  const handleDrop = (slot: string, e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(slot, file);
  };

  const fileInputRef = useRef<Record<string, HTMLInputElement | null>>({});

  const currentSrc = (slot: string) =>
    getState(slot).preview || currentImages[slot] || null;

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-black/70 backdrop-blur-sm p-4 py-10">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-blue rounded-xl flex items-center justify-center">
              <Settings size={18} className="text-white" />
            </div>
            <div>
              <h2 className="font-display font-bold text-xl text-brand-black">Photo Manager</h2>
              <p className="text-gray-400 text-xs mt-0.5">Drag &amp; drop or click to upload your own photos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <X size={18} className="text-gray-600" />
          </button>
        </div>

        {/* Body */}
        <div className="px-8 py-6 space-y-4">
          <p className="text-sm text-gray-500">
            Upload your own photos to replace the placeholder images on the site.
            Changes are saved automatically and go live instantly.
          </p>

          {groups.map((group) => (
            <div key={group.title} className="border border-gray-100 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenGroup(openGroup === group.title ? null : group.title)}
                className="w-full flex items-center justify-between px-6 py-4 bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-sm text-brand-black">{group.title}</span>
                {openGroup === group.title
                  ? <ChevronUp size={16} className="text-gray-400" />
                  : <ChevronDown size={16} className="text-gray-400" />}
              </button>

              {openGroup === group.title && (
                <div className={`grid gap-5 p-6 ${group.slots.length > 2 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'}`}>
                  {group.slots.map((slot) => {
                    const state = getState(slot);
                    const src = currentSrc(slot);
                    const fallback = getFallback(slot);
                    const slotMeta = IMAGE_SLOTS.find((s) => s.slot === slot)!;
                    const hasCustom = !!currentImages[slot];

                    return (
                      <div key={slot} className="flex flex-col gap-2">
                        <div className="text-xs font-semibold text-gray-500 mb-1">{slotMeta.label}</div>

                        {/* Drop zone */}
                        <div
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => handleDrop(slot, e)}
                          onClick={() => fileInputRef.current[slot]?.click()}
                          className={`relative aspect-[4/3] rounded-xl border-2 border-dashed cursor-pointer overflow-hidden transition-colors group
                            ${state.uploading ? 'border-brand-blue bg-blue-50' : 'border-gray-200 hover:border-brand-blue hover:bg-blue-50/40'}`}
                        >
                          {src ? (
                            <>
                              <img src={src} alt={slotMeta.label} className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center">
                                  <Upload size={20} className="mx-auto mb-1" />
                                  <span className="text-xs font-semibold">Replace</span>
                                </div>
                              </div>
                              {!hasCustom && (
                                <div className="absolute top-2 left-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-full">
                                  Placeholder
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="flex flex-col items-center justify-center h-full text-gray-400 p-3">
                              <Image size={28} className="mb-2 opacity-40" />
                              <span className="text-xs text-center leading-tight">
                                {state.uploading ? 'Uploading...' : 'Drop photo here or click to browse'}
                              </span>
                            </div>
                          )}

                          {state.uploading && (
                            <div className="absolute inset-0 bg-white/80 flex items-center justify-center">
                              <svg className="animate-spin h-8 w-8 text-brand-blue" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                              </svg>
                            </div>
                          )}
                        </div>

                        <input
                          ref={(el) => { fileInputRef.current[slot] = el; }}
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleFile(slot, file);
                            e.target.value = '';
                          }}
                        />

                        {/* Status + controls */}
                        <div className="flex items-center justify-between gap-2 min-h-[28px]">
                          <div className="flex items-center gap-1.5">
                            {state.success && (
                              <span className="flex items-center gap-1 text-green-600 text-xs font-medium">
                                <CheckCircle size={13} /> Saved!
                              </span>
                            )}
                            {state.error && (
                              <span className="flex items-center gap-1 text-red-500 text-xs">
                                <AlertCircle size={13} /> {state.error}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => fileInputRef.current[slot]?.click()}
                              className="flex items-center gap-1 text-xs text-brand-blue font-medium hover:underline"
                            >
                              <Upload size={12} />
                              {hasCustom ? 'Replace' : 'Upload'}
                            </button>
                            {hasCustom && (
                              <button
                                onClick={() => handleRemove(slot)}
                                className="flex items-center gap-1 text-xs text-red-400 hover:text-red-600 font-medium hover:underline ml-1"
                              >
                                <Trash2 size={12} />
                                Remove
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Fallback notice */}
                        {!hasCustom && !state.preview && (
                          <p className="text-gray-400 text-xs">Using placeholder — upload your photo above</p>
                        )}
                        {hasCustom && (
                          <p className="text-green-600 text-xs font-medium">Your photo is live</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-8 py-5 border-t border-gray-100 flex items-center justify-between">
          <p className="text-gray-400 text-xs">Max file size: 10MB • Accepted: JPG, PNG, WEBP</p>
          <button onClick={onClose} className="btn-primary text-sm px-6 py-2.5">
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
