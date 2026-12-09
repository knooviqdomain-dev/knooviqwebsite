-- ==============================================================================
-- MIGRATION: 20261113000000_core_helpers.sql
-- Must run BEFORE 20261114000000_create_client_inquiries.sql.
-- Creates the shared objects that later migrations depend on:
--   * public.handle_updated_at()  (updated_at trigger function)
--   * public.admin_profiles       (RBAC table used by is_admin/get_admin_role)
--   * public.is_admin(), public.get_admin_role()
-- ==============================================================================

-- 1. Automatic updated_at trigger function
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 2. Admin profiles (RBAC)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID UNIQUE,
    email TEXT NOT NULL UNIQUE CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
    full_name TEXT NOT NULL CHECK (char_length(full_name) BETWEEN 2 AND 100),
    role TEXT NOT NULL DEFAULT 'editor' CHECK (role IN ('super_admin', 'admin', 'editor')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    last_login TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

CREATE INDEX IF NOT EXISTS idx_admin_profiles_email ON public.admin_profiles(email);
CREATE INDEX IF NOT EXISTS idx_admin_profiles_user_id ON public.admin_profiles(user_id);

DROP TRIGGER IF EXISTS trg_admin_profiles_updated_at ON public.admin_profiles;
CREATE TRIGGER trg_admin_profiles_updated_at
BEFORE UPDATE ON public.admin_profiles
FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;

-- 3. Security helper functions (SECURITY DEFINER bypasses RLS for the lookup)
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE user_id = auth.uid()
        AND is_active = true
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION public.get_admin_role()
RETURNS TEXT AS $$
DECLARE
    v_role TEXT;
BEGIN
    SELECT role INTO v_role FROM public.admin_profiles
    WHERE user_id = auth.uid()
    AND is_active = true;
    RETURN v_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 4. RLS policies for admin_profiles
DROP POLICY IF EXISTS "Admins can view profiles" ON public.admin_profiles;
CREATE POLICY "Admins can view profiles"
ON public.admin_profiles FOR SELECT
TO authenticated
USING (public.is_admin() OR auth.uid() = user_id);

DROP POLICY IF EXISTS "Super Admins can manage profiles" ON public.admin_profiles;
CREATE POLICY "Super Admins can manage profiles"
ON public.admin_profiles FOR ALL
TO authenticated
USING (public.get_admin_role() = 'super_admin');

-- 5. Bootstrap: after creating a user in Supabase Auth, grant admin access with:
--    INSERT INTO public.admin_profiles (user_id, email, full_name, role)
--    VALUES ('<auth.users.id>', '<email>', '<full name>', 'super_admin');
