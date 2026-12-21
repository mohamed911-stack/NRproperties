'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ExternalLink,
  FileUp,
  ImagePlus,
  Loader2,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import {
  PROJECT_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  slugify,
  type PlotUnit,
  type Project,
  type ProjectImage,
  type ProjectStatus,
  type PropertyType,
} from '@/lib/types';

function linesToArray(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
}

function arrayToLines(arr: string[] | undefined): string {
  return (arr || []).join('\n');
}

function plotUnitsToText(units: PlotUnit[] | undefined): string {
  return (units || [])
    .map((u) => `${u.unit} | ${u.area_sqft} | ${u.status || 'available'}`)
    .join('\n');
}

function textToPlotUnits(text: string): PlotUnit[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [unit, area_sqft, status] = line.split('|').map((s) => s.trim());
      const normalizedStatus =
        status === 'sold' || status === 'reserved' ? status : 'available';
      return { unit: unit || 'Plot', area_sqft: area_sqft || '', status: normalizedStatus };
    });
}

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [status, setStatus] = useState<ProjectStatus>('ongoing');
  const [propertyType, setPropertyType] = useState<PropertyType>('plots');
  const [location, setLocation] = useState('');
  const [fullAddress, setFullAddress] = useState('');
  const [approval, setApproval] = useState('DTCP & RERA Approved');
  const [priceLabel, setPriceLabel] = useState('');
  const [priceNote, setPriceNote] = useState('Starting From');
  const [areaRange, setAreaRange] = useState('');
  const [totalUnits, setTotalUnits] = useState('');
  const [shortDescription, setShortDescription] = useState('');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [mapEmbedUrl, setMapEmbedUrl] = useState('');
  const [highlightsText, setHighlightsText] = useState('');
  const [schoolsText, setSchoolsText] = useState('');
  const [hospitalsText, setHospitalsText] = useState('');
  const [connectivityText, setConnectivityText] = useState('');
  const [plotUnitsText, setPlotUnitsText] = useState('');
  const [isFeatured, setIsFeatured] = useState(true);
  const [isSoldOut, setIsSoldOut] = useState(false);
  const [isPublished, setIsPublished] = useState(true);

  // Files
  const [coverUrl, setCoverUrl] = useState('');
  const [coverStoragePath, setCoverStoragePath] = useState<string | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [brochureUrl, setBrochureUrl] = useState('');
  const [brochureStoragePath, setBrochureStoragePath] = useState<string | null>(null);
  const [brochureFile, setBrochureFile] = useState<File | null>(null);
  const [existingGallery, setExistingGallery] = useState<ProjectImage[]>([]);
  const [galleryFiles, setGalleryFiles] = useState<FileList | null>(null);

  const supabase = createClient();

  const reload = async () => {
    const { data } = await supabase
      .from('projects')
      .select('*, project_images(*)')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (data) setProjects(data as Project[]);
    fetch('/api/revalidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tag: 'projects' }),
    }).catch(() => {});
  };

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setSlug('');
    setStatus('ongoing');
    setPropertyType('plots');
    setLocation('');
    setFullAddress('');
    setApproval('DTCP & RERA Approved');
    setPriceLabel('');
    setPriceNote('Starting From');
    setAreaRange('');
    setTotalUnits('');
    setShortDescription('');
    setDescription('');
    setVideoUrl('');
    setMapEmbedUrl('');
    setHighlightsText('');
    setSchoolsText('');
    setHospitalsText('');
    setConnectivityText('');
    setPlotUnitsText('');
    setIsFeatured(true);
    setIsSoldOut(false);
    setIsPublished(true);
    setCoverUrl('');
    setCoverStoragePath(null);
    setCoverFile(null);
    setBrochureUrl('');
    setBrochureStoragePath(null);
    setBrochureFile(null);
    setExistingGallery([]);
    setGalleryFiles(null);
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Project) => {
    setEditing(p);
    setTitle(p.title);
    setSlug(p.slug);
    setStatus(p.status);
    setPropertyType(p.property_type);
    setLocation(p.location);
    setFullAddress(p.full_address || '');
    setApproval(p.approval || '');
    setPriceLabel(p.price_label);
    setPriceNote(p.price_note || '');
    setAreaRange(p.area_range || '');
    setTotalUnits(p.total_units || '');
    setShortDescription(p.short_description || '');
    setDescription(p.description || '');
    setVideoUrl(p.video_url || '');
    setMapEmbedUrl(p.map_embed_url || '');
    setHighlightsText(arrayToLines(p.highlights));
    setSchoolsText(arrayToLines(p.nearby_schools));
    setHospitalsText(arrayToLines(p.nearby_hospitals));
    setConnectivityText(arrayToLines(p.nearby_connectivity));
    setPlotUnitsText(plotUnitsToText(p.plot_units));
    setIsFeatured(p.is_featured);
    setIsSoldOut(p.is_sold_out);
    setIsPublished(p.is_published);
    setCoverUrl(p.cover_image_url || '');
    setCoverStoragePath(p.cover_storage_path);
    setCoverFile(null);
    setBrochureUrl(p.brochure_url || '');
    setBrochureStoragePath(p.brochure_storage_path);
    setBrochureFile(null);
    setExistingGallery(
      [...(p.project_images || [])].sort((a, b) => a.sort_order - b.sort_order)
    );
    setGalleryFiles(null);
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const finalSlug = slugify(slug || title);
    if (!title.trim() || !finalSlug || !location.trim() || !priceLabel.trim()) {
      setError('Title, location, and price label are required.');
      return;
    }

    setSaving(true);
    try {
      let nextCoverUrl = coverUrl || null;
      let nextCoverPath = coverStoragePath;
      let nextBrochureUrl = brochureUrl || null;
      let nextBrochurePath = brochureStoragePath;

      if (coverFile) {
        const ext = coverFile.name.split('.').pop()?.toLowerCase() || 'jpg';
        const path = `${finalSlug}/cover-${Date.now()}.${ext}`;
        const { error: upErr } = await supabase.storage
          .from('projects')
          .upload(path, coverFile, { upsert: true, contentType: coverFile.type });
        if (upErr) throw upErr;
        nextCoverUrl = supabase.storage.from('projects').getPublicUrl(path).data.publicUrl;
        nextCoverPath = path;
      }

      if (brochureFile) {
        const path = `${finalSlug}/brochure-${Date.now()}.pdf`;
        const { error: upErr } = await supabase.storage
          .from('brochures')
          .upload(path, brochureFile, { upsert: true, contentType: 'application/pdf' });
        if (upErr) throw upErr;
        nextBrochureUrl = supabase.storage.from('brochures').getPublicUrl(path).data.publicUrl;
        nextBrochurePath = path;
      }

      const payload = {
        slug: finalSlug,
        title: title.trim(),
        status,
        property_type: propertyType,
        location: location.trim(),
        full_address: fullAddress.trim() || null,
        approval: approval.trim() || null,
        price_label: priceLabel.trim(),
        price_note: priceNote.trim() || null,
        area_range: areaRange.trim() || null,
        total_units: totalUnits.trim() || null,
        short_description: shortDescription.trim() || null,
        description: description.trim() || null,
        video_url: videoUrl.trim() || null,
        map_embed_url: mapEmbedUrl.trim() || null,
        highlights: linesToArray(highlightsText),
        nearby_schools: linesToArray(schoolsText),
        nearby_hospitals: linesToArray(hospitalsText),
        nearby_connectivity: linesToArray(connectivityText),
        plot_units: textToPlotUnits(plotUnitsText),
        is_featured: isFeatured,
        is_sold_out: isSoldOut,
        is_published: isPublished,
        cover_image_url: nextCoverUrl,
        cover_storage_path: nextCoverPath,
        brochure_url: nextBrochureUrl,
        brochure_storage_path: nextBrochurePath,
      };

      let projectId = editing?.id;

      if (editing) {
        const { error: updErr } = await supabase
          .from('projects')
          .update(payload)
          .eq('id', editing.id);
        if (updErr) throw updErr;
      } else {
        const nextOrder =
          projects.length > 0 ? Math.max(...projects.map((x) => x.sort_order)) + 1 : 1;
        const { data: inserted, error: insErr } = await supabase
          .from('projects')
          .insert({ ...payload, sort_order: nextOrder })
          .select('id')
          .single();
        if (insErr) throw insErr;
        projectId = inserted.id;
      }

      // Upload any new gallery images
      if (projectId && galleryFiles && galleryFiles.length > 0) {
        let sortStart =
          existingGallery.length > 0
            ? Math.max(...existingGallery.map((g) => g.sort_order)) + 1
            : 1;

        for (const f of Array.from(galleryFiles)) {
          const ext = f.name.split('.').pop()?.toLowerCase() || 'jpg';
          const path = `${finalSlug}/gallery-${Date.now()}-${sortStart}.${ext}`;
          const { error: gUpErr } = await supabase.storage
            .from('projects')
            .upload(path, f, { upsert: true, contentType: f.type });
          if (gUpErr) throw gUpErr;

          const url = supabase.storage.from('projects').getPublicUrl(path).data.publicUrl;
          await supabase.from('project_images').insert({
            project_id: projectId,
            image_url: url,
            storage_path: path,
            sort_order: sortStart++,
          });
        }
      }

      await reload();
      setModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const removeGalleryImage = async (img: ProjectImage) => {
    await supabase.from('project_images').delete().eq('id', img.id);
    if (img.storage_path) {
      await supabase.storage.from('projects').remove([img.storage_path]);
    }
    setExistingGallery((prev) => prev.filter((x) => x.id !== img.id));
  };

  const toggleFlag = async (p: Project, field: 'is_featured' | 'is_sold_out' | 'is_published') => {
    await supabase
      .from('projects')
      .update({ [field]: !p[field] })
      .eq('id', p.id);
    await reload();
  };

  const deleteProject = async (p: Project) => {
    if (!confirm(`Delete project "${p.title}"? This will also delete its gallery photos.`)) return;
    await supabase.from('projects').delete().eq('id', p.id);
    if (p.cover_storage_path) {
      await supabase.storage.from('projects').remove([p.cover_storage_path]);
    }
    await reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold uppercase tracking-wider text-neutral-900">
            Manage Properties
          </h1>
          <p className="text-sm text-neutral-600 mt-0.5">
            Updates sync immediately to both the Home page and the Projects page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Property
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded p-12 text-center text-sm text-neutral-500">
          No properties yet. Click &ldquo;Add New Property&rdquo; to create your first listing.
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-neutral-200 rounded shadow-sm p-4 flex flex-col lg:flex-row lg:items-center gap-5"
            >
              <div className="w-full lg:w-44 aspect-[16/10] rounded overflow-hidden bg-neutral-100 border border-neutral-200 shrink-0">
                <img
                  src={p.cover_image_url || '/images/projects/avatar-city/cover.webp'}
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 mb-1">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded text-white ${
                      p.status === 'ongoing'
                        ? 'bg-brand'
                        : p.status === 'completed'
                        ? 'bg-emerald-700'
                        : 'bg-neutral-800'
                    }`}
                  >
                    {PROJECT_STATUS_LABELS[p.status]}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-neutral-100 text-neutral-700">
                    {PROPERTY_TYPE_LABELS[p.property_type]}
                  </span>
                  {p.is_sold_out && (
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-neutral-900 text-white">
                      Sold Out
                    </span>
                  )}
                  {!p.is_published && (
                    <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded bg-amber-100 text-amber-800">
                      Draft
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-lg font-bold text-neutral-900">{p.title}</h3>
                <p className="text-xs text-neutral-500">
                  {p.location} &middot; <strong className="text-brand">{p.price_label}</strong>
                  {p.project_images && p.project_images.length > 0 && (
                    <> &middot; {p.project_images.length} gallery photos</>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleFlag(p, 'is_featured')}
                  title="Feature on Home page"
                  className={`inline-flex items-center gap-1 px-2.5 py-2 text-xs font-semibold rounded border cursor-pointer ${
                    p.is_featured
                      ? 'border-amber-300 bg-amber-50 text-amber-800'
                      : 'border-neutral-200 text-neutral-500'
                  }`}
                >
                  <Star className={`w-3.5 h-3.5 ${p.is_featured ? 'fill-amber-500 text-amber-500' : ''}`} />
                  Home
                </button>

                <button
                  type="button"
                  onClick={() => toggleFlag(p, 'is_sold_out')}
                  className={`px-2.5 py-2 text-xs font-semibold rounded border cursor-pointer ${
                    p.is_sold_out
                      ? 'border-neutral-900 bg-neutral-900 text-white'
                      : 'border-neutral-200 text-neutral-600'
                  }`}
                >
                  Sold Out
                </button>

                <Link
                  href={`/projects/${p.slug}`}
                  target="_blank"
                  title="View live page"
                  className="p-2 border border-neutral-200 rounded hover:bg-neutral-100"
                >
                  <ExternalLink className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  title="Edit property"
                  className="p-2 border border-neutral-200 rounded hover:bg-brand-light hover:text-brand cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => deleteProject(p)}
                  title="Delete property"
                  className="p-2 border border-red-200 text-red-700 rounded hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-md shadow-xl w-full max-w-3xl max-h-[92vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-brand text-white px-6 py-4 flex items-center justify-between sticky top-0 z-10">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-white">
                {editing ? `Edit: ${editing.title}` : 'Add New Property'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 hover:bg-white/15 rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5">
              {error && (
                <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Project Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => {
                      setTitle(e.target.value);
                      if (!editing) setSlug(slugify(e.target.value));
                    }}
                    placeholder="e.g. Avatar City"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    URL Slug *
                  </label>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => setSlug(slugify(e.target.value))}
                    placeholder="avatar-city"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Status *
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded bg-white focus:outline-none focus:border-brand"
                  >
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Property Type *
                  </label>
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value as PropertyType)}
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded bg-white focus:outline-none focus:border-brand"
                  >
                    <option value="plots">Plots</option>
                    <option value="villas">Villas</option>
                    <option value="independent_houses">Independent Houses</option>
                    <option value="apartments">Apartments</option>
                    <option value="commercial">Commercial</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Short Location *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Keerapakkam, Vandalur"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Approval Badge
                  </label>
                  <input
                    type="text"
                    value={approval}
                    onChange={(e) => setApproval(e.target.value)}
                    placeholder="DTCP & RERA Approved"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Price Label *
                  </label>
                  <input
                    type="text"
                    required
                    value={priceLabel}
                    onChange={(e) => setPriceLabel(e.target.value)}
                    placeholder="₹3,999 / Sq.Ft or ₹30.75 Lakhs"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Price Note
                  </label>
                  <input
                    type="text"
                    value={priceNote}
                    onChange={(e) => setPriceNote(e.target.value)}
                    placeholder="Starting Price"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Area / Plot Size Range
                  </label>
                  <input
                    type="text"
                    value={areaRange}
                    onChange={(e) => setAreaRange(e.target.value)}
                    placeholder="854 – 1048 Sq.Ft"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Total Units / Availability
                  </label>
                  <input
                    type="text"
                    value={totalUnits}
                    onChange={(e) => setTotalUnits(e.target.value)}
                    placeholder="8 On-Road Plots"
                    className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Full Address
                </label>
                <input
                  type="text"
                  value={fullAddress}
                  onChange={(e) => setFullAddress(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Short Summary (shown on cards)
                </label>
                <textarea
                  rows={2}
                  value={shortDescription}
                  onChange={(e) => setShortDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Full Description (shown on project detail page)
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                />
              </div>

              {/* Cover & Brochure Uploads */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Cover Image (JPG/PNG/WebP)
                  </label>
                  <label className="flex items-center gap-2 px-3 py-2.5 border border-dashed border-neutral-300 hover:border-brand rounded cursor-pointer text-xs text-neutral-700 bg-neutral-50">
                    <ImagePlus className="w-4 h-4 text-brand shrink-0" />
                    <span className="truncate">
                      {coverFile ? coverFile.name : 'Upload cover photo'}
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Brochure PDF
                  </label>
                  <label className="flex items-center gap-2 px-3 py-2.5 border border-dashed border-neutral-300 hover:border-brand rounded cursor-pointer text-xs text-neutral-700 bg-neutral-50">
                    <FileUp className="w-4 h-4 text-brand shrink-0" />
                    <span className="truncate">
                      {brochureFile ? brochureFile.name : 'Upload PDF brochure'}
                    </span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={(e) => setBrochureFile(e.target.files?.[0] || null)}
                    />
                  </label>
                </div>
              </div>

              {/* Gallery Images */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Additional Gallery Photos (multiple allowed)
                </label>
                <input
                  type="file"
                  multiple
                  accept="image/jpeg,image/png,image/webp"
                  onChange={(e) => setGalleryFiles(e.target.files)}
                  className="block w-full text-xs text-neutral-600 file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-brand-light file:text-brand hover:file:bg-red-100"
                />
                {existingGallery.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-3">
                    {existingGallery.map((img) => (
                      <div key={img.id} className="relative group aspect-square rounded overflow-hidden border border-neutral-200">
                        <img src={img.image_url} alt="" className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeGalleryImage(img)}
                          title="Remove photo"
                          className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-full opacity-90 hover:opacity-100 cursor-pointer"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Lists */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Highlights (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={highlightsText}
                    onChange={(e) => setHighlightsText(e.target.value)}
                    placeholder="DTCP Approved&#10;Black Top Roads&#10;90% Bank Loan"
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Connectivity (one per line)
                  </label>
                  <textarea
                    rows={4}
                    value={connectivityText}
                    onChange={(e) => setConnectivityText(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Schools &amp; Colleges (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={schoolsText}
                    onChange={(e) => setSchoolsText(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Hospitals Nearby (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={hospitalsText}
                    onChange={(e) => setHospitalsText(e.target.value)}
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Available Plot Units (optional — format: <code>A1 | 1048 Sq.Ft | available</code>)
                </label>
                <textarea
                  rows={3}
                  value={plotUnitsText}
                  onChange={(e) => setPlotUnitsText(e.target.value)}
                  placeholder="A1 | 1048 Sq.Ft | available&#10;A2 | 907 Sq.Ft | sold"
                  className="w-full px-3 py-2 text-xs font-mono border border-neutral-300 rounded focus:outline-none focus:border-brand"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    YouTube Video URL (optional)
                  </label>
                  <input
                    type="url"
                    value={videoUrl}
                    onChange={(e) => setVideoUrl(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                    Google Map Embed URL (optional)
                  </label>
                  <input
                    type="url"
                    value={mapEmbedUrl}
                    onChange={(e) => setMapEmbedUrl(e.target.value)}
                    placeholder="https://maps.google.com/maps?q=...&output=embed"
                    className="w-full px-3 py-2 text-xs border border-neutral-300 rounded focus:outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-2">
                <label className="inline-flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="accent-brand"
                  />
                  Published on website
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="accent-brand"
                  />
                  Feature on Home page
                </label>
                <label className="inline-flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isSoldOut}
                    onChange={(e) => setIsSoldOut(e.target.checked)}
                    className="accent-brand"
                  />
                  Mark as Sold Out
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-200 sticky bottom-0 bg-white pb-1">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-600 hover:bg-neutral-100 rounded cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider rounded disabled:opacity-70 cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? 'Saving...' : 'Save Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

