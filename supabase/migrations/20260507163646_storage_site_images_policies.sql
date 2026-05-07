/*
  # Storage policies for site-images bucket

  Allow public read and anon upload/delete for the site-images bucket.
*/

CREATE POLICY "Public read site-images"
  ON storage.objects
  FOR SELECT
  TO public
  USING (bucket_id = 'site-images');

CREATE POLICY "Anon upload site-images"
  ON storage.objects
  FOR INSERT
  TO anon
  WITH CHECK (bucket_id = 'site-images');

CREATE POLICY "Anon delete site-images"
  ON storage.objects
  FOR DELETE
  TO anon
  USING (bucket_id = 'site-images');

CREATE POLICY "Anon update site-images"
  ON storage.objects
  FOR UPDATE
  TO anon
  USING (bucket_id = 'site-images')
  WITH CHECK (bucket_id = 'site-images');
