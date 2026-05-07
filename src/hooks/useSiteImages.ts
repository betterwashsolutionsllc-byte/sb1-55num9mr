import { useState, useEffect } from 'react';
import { fetchAllImages, getFallback } from '../lib/images';

export function useSiteImages() {
  const [images, setImages] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const data = await fetchAllImages();
    setImages(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const get = (slot: string) => images[slot] || getFallback(slot);

  return { get, loading, refresh: load };
}
