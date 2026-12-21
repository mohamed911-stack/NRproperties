import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { unstable_cache } from 'next/cache';
import { DEFAULT_POSTERS, DEFAULT_PROJECTS } from './fallback-data';
import { isSupabaseConfigured } from './supabase/server';
import type { Poster, Project, ProjectImage } from './types';

function createPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    '';
  return createSupabaseClient(url, key, { auth: { persistSession: false } });
}

function normalizeProject(raw: Record<string, unknown>): Project {
  const project: Project = {
    ...(raw as unknown as Project),
    highlights: Array.isArray(raw.highlights) ? (raw.highlights as string[]) : [],
    nearby_schools: Array.isArray(raw.nearby_schools) ? (raw.nearby_schools as string[]) : [],
    nearby_hospitals: Array.isArray(raw.nearby_hospitals) ? (raw.nearby_hospitals as string[]) : [],
    nearby_connectivity: Array.isArray(raw.nearby_connectivity)
      ? (raw.nearby_connectivity as string[])
      : [],
    plot_units: Array.isArray(raw.plot_units) ? (raw.plot_units as Project['plot_units']) : [],
    project_images: Array.isArray(raw.project_images)
      ? ([...(raw.project_images as ProjectImage[])].sort((a, b) => a.sort_order - b.sort_order))
      : [],
  };
  return project;
}

const fetchCachedPosters = unstable_cache(
  async (): Promise<Poster[]> => {
    try {
      const supabase = createPublicClient();
      const { data, error } = await supabase
        .from('posters')
        .select('*')
        .eq('is_active', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) return DEFAULT_POSTERS;
      return data as Poster[];
    } catch {
      return DEFAULT_POSTERS;
    }
  },
  ['public-active-posters'],
  { revalidate: 60, tags: ['posters'] }
);

const fetchCachedPublishedProjects = unstable_cache(
  async (): Promise<Project[]> => {
    try {
      const supabase = createPublicClient();
      const { data, error } = await supabase
        .from('projects')
        .select('*, project_images(*)')
        .eq('is_published', true)
        .order('sort_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) return DEFAULT_PROJECTS;
      return data.map((row) => normalizeProject(row as Record<string, unknown>));
    } catch {
      return DEFAULT_PROJECTS;
    }
  },
  ['public-published-projects'],
  { revalidate: 60, tags: ['projects'] }
);

export async function getActivePosters(): Promise<Poster[]> {
  if (!isSupabaseConfigured()) return DEFAULT_POSTERS;
  return fetchCachedPosters();
}

export async function getPublishedProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) return DEFAULT_PROJECTS;
  return fetchCachedPublishedProjects();
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const all = await getPublishedProjects();
  const featured = all.filter((p) => p.is_featured || p.status === 'ongoing');
  return featured.length > 0 ? featured : all.slice(0, 6);
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const all = await getPublishedProjects();
  return all.find((p) => p.slug === slug) ?? null;
}

