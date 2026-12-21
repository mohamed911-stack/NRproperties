'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { Poster } from '@/lib/types';

export function PostersManager({ initialPosters }: { initialPosters: Poster[] }) {
  const [posters, setPosters] = useState<Poster[]>(initialPosters);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Poster | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [imageUrl, setImageUrl] = useState('');
  const [storagePath, setStoragePath] = useState<string | null>(null);
  const [mobileImageUrl, setMobileImageUrl] = useState('');
  const [mobileStoragePath, setMobileStoragePath] = useState<string | null>(null);
  const [isActive, setIsActive] = useState(true);
  const [file, setFile] = useState<File | null>(null);
  const [mobileFile, setMobileFile] = useState<File | null>(null);

  const supabase = createClient();

  const reload = async () => {
    const { data } = await supabase
      .from('posters')
      .select('*')
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false });
    if (data) setPosters(data as Poster[]);
    fetch('/api/revalidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tag: 'posters' }),
    }).catch(() => {});
  };

  const openCreate = () => {
    setEditing(null);
    setImageUrl('');
    setStoragePath(null);
    setMobileImageUrl('');
    setMobileStoragePath(null);
    setIsActive(true);
    setFile(null);
    setMobileFile(null);
    setError(null);
    setModalOpen(true);
  };

  const openEdit = (p: Poster) => {
    setEditing(p);
    setImageUrl(p.image_url);
    setStoragePath(p.storage_path);
    setMobileImageUrl(p.mobile_image_url || '');
    setMobileStoragePath(p.mobile_storage_path || null);
    setIsActive(p.is_active);
    setFile(null);
    setMobileFile(null);
    setError(null);
    setModalOpen(true);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!file && !imageUrl.trim()) {
      setError('Please upload a poster image.');
      return;
    }

    setSaving(true);
    try {
      let nextUrl = imageUrl.trim();
      let nextStoragePath = storagePath;
      let nextMobileUrl = mobileImageUrl.trim() || null;
      let nextMobileStoragePath = mobileStoragePath;

      if (file) {
        const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
        const filename = `poster-${Date.now()}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from('posters')
          .upload(filename, file, { upsert: true, contentType: file.type });

        if (uploadErr) throw uploadErr;

        const { data: pub } = supabase.storage.from('posters').getPublicUrl(filename);
        nextUrl = pub.publicUrl;
        nextStoragePath = filename;
      }

      if (mobileFile) {
        const ext = mobileFile.name.split('.').pop()?.toLowerCase() || 'jpg';
        const filename = `poster-mobile-${Date.now()}.${ext}`;
        const { error: uploadErr } = await supabase.storage
          .from('posters')
          .upload(filename, mobileFile, { upsert: true, contentType: mobileFile.type });

        if (uploadErr) throw uploadErr;

        const { data: pub } = supabase.storage.from('posters').getPublicUrl(filename);
        nextMobileUrl = pub.publicUrl;
        nextMobileStoragePath = filename;
      }

      const autoTitle = file
        ? file.name.replace(/\.[^.]+$/, '') || 'Hero Poster'
        : editing?.title || 'Hero Poster';

      const payload = {
        title: autoTitle,
        subtitle: null,
        cta_label: null,
        cta_href: null,
        image_url: nextUrl,
        storage_path: nextStoragePath,
        mobile_image_url: nextMobileUrl,
        mobile_storage_path: nextMobileStoragePath,
        is_active: isActive,
      };

      if (editing) {
        const { error: updErr } = await supabase
          .from('posters')
          .update(payload)
          .eq('id', editing.id);
        if (updErr) throw updErr;
      } else {
        const nextOrder =
          posters.length > 0 ? Math.max(...posters.map((x) => x.sort_order)) + 1 : 1;
        const { error: insErr } = await supabase
          .from('posters')
          .insert({ ...payload, sort_order: nextOrder });
        if (insErr) throw insErr;
      }

      await reload();
      setModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save poster.');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (p: Poster) => {
    await supabase.from('posters').update({ is_active: !p.is_active }).eq('id', p.id);
    await reload();
  };

  const move = async (idx: number, dir: -1 | 1) => {
    const targetIdx = idx + dir;
    if (targetIdx < 0 || targetIdx >= posters.length) return;
    const a = posters[idx];
    const b = posters[targetIdx];
    await Promise.all([
      supabase.from('posters').update({ sort_order: b.sort_order }).eq('id', a.id),
      supabase.from('posters').update({ sort_order: a.sort_order }).eq('id', b.id),
    ]);
    await reload();
  };

  const remove = async (p: Poster) => {
    if (!confirm(`Delete poster "${p.title}"?`)) return;
    await supabase.from('posters').delete().eq('id', p.id);
    const toRemove = [p.storage_path, p.mobile_storage_path].filter(Boolean) as string[];
    if (toRemove.length > 0) {
      await supabase.storage.from('posters').remove(toRemove);
    }
    await reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold uppercase tracking-wider text-neutral-900">
            Home Hero Posters
          </h1>
          <p className="text-sm text-neutral-600 mt-0.5">
            Upload, edit, reorder, or hide the banner posters shown at the top of the Home page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Poster
        </button>
      </div>

      {posters.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded p-12 text-center text-sm text-neutral-500">
          No posters yet. Click &ldquo;Add New Poster&rdquo; to upload your first Home banner.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {posters.map((p, idx) => (
            <div
              key={p.id}
              className="bg-white border border-neutral-200 rounded shadow-sm p-4 flex flex-col md:flex-row items-start md:items-center gap-5"
            >
              <div className="w-full md:w-56 aspect-[16/7] rounded overflow-hidden bg-neutral-100 shrink-0 border border-neutral-200">
                <img
                  src={p.image_url}
                  alt={p.title}
                  className={`w-full h-full object-cover ${p.is_active ? '' : 'opacity-40 grayscale'}`}
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span
                    className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                      p.is_active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-neutral-200 text-neutral-600'
                    }`}
                  >
                    {p.is_active ? 'Visible on Home' : 'Hidden'}
                  </span>
                  <span className="text-[11px] text-neutral-400">Order #{idx + 1}</span>
                </div>
                <h3 className="font-heading text-base font-bold text-neutral-900 truncate">
                  {p.title}
                </h3>
                {p.subtitle && (
                  <p className="text-xs text-neutral-600 line-clamp-2 mt-0.5">{p.subtitle}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => move(idx, -1)}
                  disabled={idx === 0}
                  title="Move up"
                  className="p-2 border border-neutral-200 rounded hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => move(idx, 1)}
                  disabled={idx === posters.length - 1}
                  title="Move down"
                  className="p-2 border border-neutral-200 rounded hover:bg-neutral-100 disabled:opacity-30 cursor-pointer"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleActive(p)}
                  title={p.is_active ? 'Hide poster' : 'Show poster'}
                  className="p-2 border border-neutral-200 rounded hover:bg-neutral-100 cursor-pointer"
                >
                  {p.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  title="Edit poster"
                  className="p-2 border border-neutral-200 rounded hover:bg-brand-light hover:text-brand cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(p)}
                  title="Delete poster"
                  className="p-2 border border-red-200 text-red-700 rounded hover:bg-red-50 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-white rounded-md shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-brand text-white px-6 py-4 flex items-center justify-between">
              <h2 className="font-heading text-base font-bold uppercase tracking-wider text-white">
                {editing ? 'Edit Poster' : 'Add Hero Poster'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 hover:bg-white/15 rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-4">
              {error && (
                <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Poster Image (JPG / PNG / WebP) *
                </label>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-300 hover:border-brand rounded p-5 cursor-pointer bg-neutral-50 transition-colors">
                  <Upload className="w-6 h-6 text-brand mb-1.5" />
                  <span className="text-xs font-medium text-neutral-700">
                    {file ? file.name : 'Click to upload poster image (recommended 1600×560)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                  />
                </label>
                {!file && imageUrl && (
                  <p className="text-[11px] text-neutral-500 mt-1 truncate">
                    Current: {imageUrl}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                  Mobile Poster Image (Optional — 3:2)
                </label>
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-neutral-300 hover:border-brand rounded p-4 cursor-pointer bg-neutral-50 transition-colors">
                  <Upload className="w-5 h-5 text-brand mb-1" />
                  <span className="text-xs font-medium text-neutral-700 text-center">
                    {mobileFile
                      ? mobileFile.name
                      : 'Click to upload mobile poster (recommended 1200×800 / 3:2)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="hidden"
                    onChange={(e) => setMobileFile(e.target.files?.[0] || null)}
                  />
                </label>
                {!mobileFile && mobileImageUrl && (
                  <div className="flex items-center justify-between gap-2 mt-1">
                    <p className="text-[11px] text-neutral-500 truncate">
                      Current: {mobileImageUrl}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setMobileImageUrl('');
                        setMobileStoragePath(null);
                      }}
                      className="text-[11px] font-semibold text-red-600 hover:underline shrink-0 cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-neutral-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="accent-brand"
                />
                Show this poster on the Home page slider
              </label>

              <div className="flex justify-end gap-3 pt-3 border-t border-neutral-200">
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-bold uppercase tracking-wider rounded disabled:opacity-70 cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {saving ? 'Saving...' : 'Save Poster'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

