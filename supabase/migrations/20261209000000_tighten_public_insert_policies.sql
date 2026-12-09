-- ==============================================================================
-- MIGRATION: 20261209000000_tighten_public_insert_policies.sql
-- Replaces blanket WITH CHECK (true) insert policies with field-level validation,
-- and provisions the career-resumes storage bucket + admin-only read policy.
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. career_applications: validate the public INSERT
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can submit job applications" ON public.career_applications;
CREATE POLICY "Public can submit job applications"
ON public.career_applications FOR INSERT
TO anon, authenticated
WITH CHECK (
    char_length(full_name) BETWEEN 2 AND 100 AND
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND
    char_length(phone) BETWEEN 7 AND 25 AND
    char_length(position) BETWEEN 1 AND 150 AND
    char_length(coalesce(experience, '')) <= 100 AND
    char_length(coalesce(cover_letter, '')) <= 5000 AND
    char_length(coalesce(portfolio_linkedin, '')) <= 500 AND
    char_length(resume_storage_path) BETWEEN 1 AND 500 AND
    status = 'PENDING' AND
    internal_notes IS NULL
);

-- ------------------------------------------------------------------------------
-- 2. newsletter_subscribers: validate the public INSERT
-- ------------------------------------------------------------------------------
DROP POLICY IF EXISTS "Public can subscribe to newsletter" ON public.newsletter_subscribers;
CREATE POLICY "Public can subscribe to newsletter"
ON public.newsletter_subscribers FOR INSERT
TO anon, authenticated
WITH CHECK (
    char_length(email) BETWEEN 5 AND 254 AND
    email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' AND
    status = 'SUBSCRIBED' AND
    char_length(coalesce(source, '')) <= 50
);

-- ------------------------------------------------------------------------------
-- 3. career-resumes storage bucket
--    Public may upload into resumes/ only; reading resumes is admin-only.
-- ------------------------------------------------------------------------------
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'career-resumes',
    'career-resumes',
    false,
    5242880,
    ARRAY[
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ]
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Public can upload resumes" ON storage.objects;
CREATE POLICY "Public can upload resumes"
ON storage.objects FOR INSERT
TO anon, authenticated
WITH CHECK (
    bucket_id = 'career-resumes' AND
    (storage.foldername(name))[1] = 'resumes'
);

DROP POLICY IF EXISTS "Admins can read resumes" ON storage.objects;
CREATE POLICY "Admins can read resumes"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'career-resumes' AND public.is_admin());

DROP POLICY IF EXISTS "Super Admins can delete resumes" ON storage.objects;
CREATE POLICY "Super Admins can delete resumes"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'career-resumes' AND public.get_admin_role() = 'super_admin');
