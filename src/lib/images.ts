import { supabase } from './supabase';

export interface SiteImage {
  id: string;
  slot: string;
  storage_path: string;
  url: string;
  label: string;
}

export const IMAGE_SLOTS: { slot: string; label: string; fallback: string; aspect: string }[] = [
  {
    slot: 'hero',
    label: 'Hero Background',
    fallback: 'https://images.pexels.com/photos/4238516/pexels-photo-4238516.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop',
    aspect: '16/9',
  },
  {
    slot: 'about_main',
    label: 'About — Main Photo',
    fallback: 'https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=900&h=675&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'about_thumb',
    label: 'About — Thumbnail',
    fallback: 'https://images.pexels.com/photos/4239092/pexels-photo-4239092.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_before_1',
    label: 'Before/After 1 — Before',
    fallback: 'https://images.pexels.com/photos/4239031/pexels-photo-4239031.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_after_1',
    label: 'Before/After 1 — After',
    fallback: 'https://images.pexels.com/photos/4238516/pexels-photo-4238516.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_before_2',
    label: 'Before/After 2 — Before',
    fallback: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_after_2',
    label: 'Before/After 2 — After',
    fallback: 'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_before_3',
    label: 'Before/After 3 — Before',
    fallback: 'https://images.pexels.com/photos/2850289/pexels-photo-2850289.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'ba_after_3',
    label: 'Before/After 3 — After',
    fallback: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=700&h=500&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'grid_1',
    label: 'Gallery Grid — Photo 1',
    fallback: 'https://images.pexels.com/photos/4239033/pexels-photo-4239033.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'grid_2',
    label: 'Gallery Grid — Photo 2',
    fallback: 'https://images.pexels.com/photos/4239091/pexels-photo-4239091.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'grid_3',
    label: 'Gallery Grid — Photo 3',
    fallback: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    aspect: '4/3',
  },
  {
    slot: 'grid_4',
    label: 'Gallery Grid — Photo 4',
    fallback: 'https://images.pexels.com/photos/280221/pexels-photo-280221.jpeg?auto=compress&cs=tinysrgb&w=400&h=300&fit=crop',
    aspect: '4/3',
  },
];

export function getFallback(slot: string): string {
  return IMAGE_SLOTS.find((s) => s.slot === slot)?.fallback ?? '';
}

export async function fetchAllImages(): Promise<Record<string, string>> {
  const { data } = await supabase.from('site_images').select('slot, url');
  const map: Record<string, string> = {};
  if (data) data.forEach((row) => { map[row.slot] = row.url; });
  return map;
}

export async function uploadImage(
  slot: string,
  file: File
): Promise<{ url: string; path: string } | null> {
  const ext = file.name.split('.').pop();
  const path = `${slot}-${Date.now()}.${ext}`;

  const { error: upErr } = await supabase.storage
    .from('site-images')
    .upload(path, file, { upsert: true, contentType: file.type });

  if (upErr) return null;

  const { data: urlData } = supabase.storage.from('site-images').getPublicUrl(path);
  return { url: urlData.publicUrl, path };
}

export async function saveImageSlot(slot: string, url: string, path: string, label: string) {
  await supabase.from('site_images').upsert(
    { slot, url, storage_path: path, label },
    { onConflict: 'slot' }
  );
}

export async function deleteImageSlot(slot: string, storagePath: string) {
  if (storagePath) {
    await supabase.storage.from('site-images').remove([storagePath]);
  }
  await supabase.from('site_images').delete().eq('slot', slot);
}
