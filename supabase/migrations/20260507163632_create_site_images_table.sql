/*
  # Create site_images table and storage bucket

  1. New Tables
    - `site_images`
      - `id` (uuid, primary key)
      - `slot` (text) — identifies where the image lives: 'hero', 'about_main', 'about_thumb',
                         'gallery_before_1', 'gallery_after_1', ..., 'gallery_grid_1'..4, etc.
      - `storage_path` (text) — path inside the 'site-images' bucket
      - `url` (text) — public URL for the image
      - `label` (text) — human-readable label shown in the admin panel
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS
    - Anyone (anon) can SELECT (needed for public website to load images)
    - Anyone (anon) can INSERT/UPDATE/DELETE for the admin panel (no auth required per requirements)
*/

CREATE TABLE IF NOT EXISTS site_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slot text UNIQUE NOT NULL DEFAULT '',
  storage_path text NOT NULL DEFAULT '',
  url text NOT NULL DEFAULT '',
  label text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE site_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read site images"
  ON site_images
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Anyone can insert site images"
  ON site_images
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Anyone can update site images"
  ON site_images
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete site images"
  ON site_images
  FOR DELETE
  TO anon
  USING (true);
