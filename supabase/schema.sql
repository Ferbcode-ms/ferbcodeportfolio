-- ==============================================================================
-- Portfolio Content Management System (CMS) Schema
-- Supabase PostgreSQL + Row-Level Security (RLS)
-- ==============================================================================

-- Enable UUID extension if not already enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROJECTS TABLE
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  description TEXT,
  lead TEXT,
  body TEXT[] DEFAULT '{}',
  category TEXT DEFAULT 'Development',
  project_year TEXT NOT NULL,
  role TEXT DEFAULT 'Full-stack development',
  stack TEXT DEFAULT '',
  technologies TEXT[] DEFAULT '{}',
  tint TEXT DEFAULT '#0a3149',
  accent TEXT DEFAULT '#90661f',
  text_color TEXT DEFAULT '#fbfbf8',
  thumbnail TEXT NOT NULL,
  cover TEXT,
  desktop_screens TEXT[] DEFAULT '{}',
  mobile_screens TEXT[] DEFAULT '{}',
  video_reel_url TEXT,
  video_reel_poster TEXT,
  feature_title TEXT,
  feature_desc TEXT,
  live_url TEXT,
  github_url TEXT,
  domain TEXT,
  mascot_outfit TEXT DEFAULT 'coder',
  mascot_ring TEXT DEFAULT '#2261e9',
  bubble_text TEXT,
  featured BOOLEAN DEFAULT false,
  status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
  sort_order INT DEFAULT 0,
  seo_title TEXT,
  seo_description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_sort_order ON public.projects(sort_order);

-- 2. SITE CONTENT TABLE (Hero, About, Availability)
CREATE TABLE IF NOT EXISTS public.site_content (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section TEXT UNIQUE NOT NULL, -- 'hero', 'about', 'services', 'contact'
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. SITE SETTINGS TABLE (Global Configuration & Social Links)
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. MEDIA ASSETS TABLE (Cloudinary uploads registry)
CREATE TABLE IF NOT EXISTS public.media_assets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  public_id TEXT UNIQUE NOT NULL,
  url TEXT NOT NULL,
  secure_url TEXT NOT NULL,
  format TEXT,
  width INT,
  height INT,
  bytes INT,
  folder TEXT DEFAULT 'portfolio',
  alt_text TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_media_assets_created_at ON public.media_assets(created_at DESC);

-- ==============================================================================
-- ROW-LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- Enable RLS on all CMS tables
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- PROJECTS: Public can only view published projects
CREATE POLICY "Public read published projects" 
  ON public.projects 
  FOR SELECT 
  TO public 
  USING (status = 'published');

-- PROJECTS: Authenticated Admin can perform full CRUD
CREATE POLICY "Admin full access on projects" 
  ON public.projects 
  FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- SITE CONTENT: Public can read
CREATE POLICY "Public read site_content" 
  ON public.site_content 
  FOR SELECT 
  TO public 
  USING (true);

-- SITE CONTENT: Admin write access
CREATE POLICY "Admin full access on site_content" 
  ON public.site_content 
  FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- SITE SETTINGS: Public can read
CREATE POLICY "Public read site_settings" 
  ON public.site_settings 
  FOR SELECT 
  TO public 
  USING (true);

-- SITE SETTINGS: Admin write access
CREATE POLICY "Admin full access on site_settings" 
  ON public.site_settings 
  FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- MEDIA ASSETS: Public can read
CREATE POLICY "Public read media_assets" 
  ON public.media_assets 
  FOR SELECT 
  TO public 
  USING (true);

-- MEDIA ASSETS: Admin write access
CREATE POLICY "Admin full access on media_assets" 
  ON public.media_assets 
  FOR ALL 
  TO authenticated 
  USING (true) 
  WITH CHECK (true);

-- ==============================================================================
-- INITIAL SEED DATA
-- ==============================================================================

INSERT INTO public.site_content (section, content) VALUES
('hero', '{
  "name": "Ferb Fletcher",
  "title": "Builder & Developer",
  "headline": "I build things that move.",
  "availability": "Available for select opportunities",
  "cta_text": "Get in touch",
  "cta_url": "#contact"
}'::jsonb),
('about', '{
  "heading": "About",
  "biography": "I am a builder and developer with a focus on creative engineering, currently building high-performance digital experiences. I care most about thoughtful motion and precision mechanics.",
  "highlight_words": ["thoughtful", "motion", "precision", "mechanics"]
}'::jsonb)
ON CONFLICT (section) DO NOTHING;

INSERT INTO public.site_settings (key, value) VALUES
('general', '{
  "site_title": "Portfolio - Builder & Developer",
  "site_description": "Portfolio featuring creative engineering, interactive physics, and luxury web design.",
  "contact_email": "hello@sebg.ch",
  "github_url": "https://github.com/seb-graf",
  "linkedin_url": "https://www.linkedin.com/in/seb-graf/"
}'::jsonb)
ON CONFLICT (key) DO NOTHING;
