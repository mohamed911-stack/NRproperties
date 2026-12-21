export type ProjectStatus = 'ongoing' | 'completed' | 'upcoming';
export type PropertyType =
  | 'plots'
  | 'villas'
  | 'independent_houses'
  | 'apartments'
  | 'commercial';

export interface PlotUnit {
  unit: string;
  area_sqft: string;
  status?: 'available' | 'reserved' | 'sold';
}

export interface Poster {
  id: string;
  title: string;
  subtitle: string | null;
  cta_label: string | null;
  cta_href: string | null;
  image_url: string;
  storage_path: string | null;
  mobile_image_url?: string | null;
  mobile_storage_path?: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  storage_path: string | null;
  caption: string | null;
  sort_order: number;
  created_at: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  status: ProjectStatus;
  property_type: PropertyType;
  is_featured: boolean;
  is_sold_out: boolean;
  is_published: boolean;
  location: string;
  full_address: string | null;
  approval: string | null;
  price_label: string;
  price_note: string | null;
  area_range: string | null;
  total_units: string | null;
  short_description: string | null;
  description: string | null;
  cover_image_url: string | null;
  cover_storage_path: string | null;
  brochure_url: string | null;
  brochure_storage_path: string | null;
  video_url: string | null;
  map_embed_url: string | null;
  highlights: string[];
  nearby_schools: string[];
  nearby_hospitals: string[];
  nearby_connectivity: string[];
  plot_units: PlotUnit[];
  sort_order: number;
  created_at: string;
  updated_at: string;
  project_images?: ProjectImage[];
}

export type EnquiryStatus = 'new' | 'contacted' | 'closed';
export type EnquirySource = 'modal' | 'contact' | 'project_detail' | 'website';

export interface Enquiry {
  id: string;
  name: string;
  email: string | null;
  phone: string;
  subject: string | null;
  message: string | null;
  project_id: string | null;
  project_title: string | null;
  source: EnquirySource;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  plots: 'Plots',
  villas: 'Villas',
  independent_houses: 'Independent Houses',
  apartments: 'Apartments',
  commercial: 'Commercial',
};

export const PROJECT_STATUS_LABELS: Record<ProjectStatus, string> = {
  ongoing: 'Ongoing',
  completed: 'Completed',
  upcoming: 'Upcoming',
};

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function getYoutubeEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/
  );
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

