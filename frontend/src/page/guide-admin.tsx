import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, ExternalLink, Image as ImageIcon, Pencil, Trash2, Users } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { guideService } from '../services/guide.service';
import type { Guide, GuideImage, CreateGuideInput } from '../services/guide.service';
import { safeUrl } from '../services/public';
import { State } from './public-pages';

type GuideDraft = CreateGuideInput & { id?: string };

const message = (error: any) => error.response?.data?.message || 'Penyimpanan gagal. Silakan coba lagi.';

function toDraft(guide: Guide): GuideDraft {
  return {
    id: guide.id,
    name: guide.name,
    slug: guide.slug,
    title: guide.title || '',
    titleEn: guide.titleEn || '',
    bio: guide.bio || '',
    bioEn: guide.bioEn || '',
    languages: guide.languages || '',
    specialties: guide.specialties || '',
    experienceYears: guide.experienceYears ?? undefined,
    phone: guide.phone || '',
    whatsapp: guide.whatsapp || '',
    email: guide.email || '',
    isActive: guide.isActive,
    isFeatured: guide.isFeatured,
    sortOrder: guide.sortOrder,
  };
}

export function GuideAdminPage() {
  const [items, setItems] = useState<Guide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState<GuideDraft | null>(null);
  const [record, setRecord] = useState<Guide | null>(null);
  const [images, setImages] = useState<GuideImage[]>([]);
  const [pending, setPending] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [formError, setFormError] = useState('');

  async function load() {
    setLoading(true);
    setError(false);
    try {
      setItems(await guideService.getAll());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  function startCreate() {
    setFormError('');
    setRecord(null);
    setImages([]);
    setPending([]);
    setForm({ name: '', isActive: true, isFeatured: false, sortOrder: 0 });
  }

  function startEdit(guide: Guide) {
    setFormError('');
    setRecord(guide);
    setImages(guide.images || []);
    setPending([]);
    setForm(toDraft(guide));
  }

  function closeForm() {
    if (busy) return;
    if (pending.length && !confirm('Ada foto yang belum diunggah. Tutup form?')) return;
    setForm(null);
    setRecord(null);
    setImages([]);
    setPending([]);
    setFormError('');
  }

  async function save() {
    if (!form?.name.trim()) {
      setFormError('Nama pemandu wajib diisi.');
      return;
    }
    setBusy(true);
    setFormError('');
    try {
      const payload: CreateGuideInput = {
        name: form.name.trim(),
        slug: form.slug?.trim() || undefined,
        title: form.title?.trim() || '',
        titleEn: form.titleEn?.trim() || '',
        bio: form.bio?.trim() || '',
        bioEn: form.bioEn?.trim() || '',
        languages: form.languages?.trim() || '',
        specialties: form.specialties?.trim() || '',
        experienceYears: form.experienceYears == null || Number.isNaN(Number(form.experienceYears)) ? undefined : Number(form.experienceYears),
        phone: form.phone?.trim() || '',
        whatsapp: form.whatsapp?.trim() || '',
        email: form.email?.trim() || '',
        isActive: form.isActive ?? true,
        isFeatured: form.isFeatured ?? false,
        sortOrder: Number(form.sortOrder) || 0,
      };
      const saved = record ? await guideService.update(record.id, payload) : await guideService.create(payload);
      setRecord(saved);
      setForm(current => current ? { ...current, id: saved.id, slug: saved.slug } : current);

      for (let i = 0; i < pending.length; i++) {
        const image = await guideService.uploadImage(saved.id, pending[i], payload.name);
        setImages(current => [...current, image]);
        setPending(current => current.slice(1));
      }

      toast.success(record ? 'Data pemandu diperbarui' : 'Pemandu ditambahkan');
      await load();
      setForm(null);
      setRecord(null);
      setImages([]);
      setPending([]);
    } catch (error) {
      setFormError(message(error));
      await load();
    } finally {
      setBusy(false);
    }
  }

  async function remove(guide: Guide) {
    if (!confirm(`Hapus pemandu "${guide.name}"? Tindakan ini tidak dapat dibatalkan.`)) return;
    setBusy(true);
    try {
      await guideService.delete(guide.id);
      toast.success('Pemandu dihapus');
      await load();
    } catch (error) {
      toast.error(message(error));
    } finally {
      setBusy(false);
    }
  }

  async function imageAction(image: GuideImage, action: 'primary' | 'delete') {
    if (!record) return;
    if (action === 'delete' && !confirm('Hapus foto ini?')) return;
    setBusy(true);
    try {
      if (action === 'delete') await guideService.deleteImage(record.id, image.id);
      else await guideService.setPrimaryImage(record.id, image.id);
      const fresh = await guideService.getById(record.id);
      setImages(fresh.images || []);
      setRecord(fresh);
      toast.success(action === 'delete' ? 'Foto dihapus' : 'Foto utama diperbarui');
    } catch (error) {
      toast.error(message(error));
    } finally {
      setBusy(false);
    }
  }

  if (form) {
    const set = <K extends keyof GuideDraft>(key: K, value: GuideDraft[K]) => setForm(current => current ? { ...current, [key]: value } : current);
    return <form className="admin-form" onSubmit={event => { event.preventDefault(); save(); }}>
      <div className="editor-head">
        <div>
          <h1 className="text-2xl font-semibold">{record ? 'Edit pemandu' : 'Tambah pemandu'}</h1>
          <p>Lengkapi profil, kontak, dan foto pemandu. Pemandu nonaktif tidak tampil di website publik.</p>
        </div>
        <button className="text-link" type="button" disabled={busy} onClick={closeForm}>Kembali ke daftar</button>
      </div>
      {formError && <div className="error-note" role="alert">{formError}</div>}
      <fieldset className="admin-panel admin-form" disabled={busy}>
        <h2>Informasi pemandu</h2>
        <div className="fields">
          <label>Nama pemandu *<input required value={form.name} onChange={event => set('name', event.target.value)} placeholder="Nama lengkap" /></label>
          <label>Tautan halaman (slug)<input value={form.slug || ''} onChange={event => set('slug', event.target.value)} placeholder="Otomatis dari nama" /></label>
        </div>
        <div className="fields">
          <label>Keahlian utama<input value={form.title || ''} onChange={event => set('title', event.target.value)} placeholder="Contoh: Trekking & budaya Sasak" /></label>
          <label>Keahlian utama (Inggris)<input value={form.titleEn || ''} onChange={event => set('titleEn', event.target.value)} placeholder="Example: Trekking & Sasak culture" /></label>
        </div>
        <div className="fields">
          <label>Bahasa yang dikuasai<input value={form.languages || ''} onChange={event => set('languages', event.target.value)} placeholder="Indonesia, English, Deutsch" /></label>
          <label>Spesialisasi / area<input value={form.specialties || ''} onChange={event => set('specialties', event.target.value)} placeholder="Trekking, air terjun, desa Sasak" /></label>
        </div>
        <div className="fields">
          <label>Pengalaman (tahun)<input type="number" min="0" max="80" value={form.experienceYears ?? ''} onChange={event => set('experienceYears', event.target.value ? Number(event.target.value) : undefined)} /></label>
          <label>Urutan tampilan<input type="number" value={form.sortOrder ?? 0} onChange={event => set('sortOrder', Number(event.target.value))} /></label>
        </div>
        <label>Biografi<textarea rows={5} value={form.bio || ''} onChange={event => set('bio', event.target.value)} placeholder="Ceritakan pengalaman dan keahlian pemandu." /></label>
        <details>
          <summary>Terjemahan bahasa Inggris (opsional)</summary>
          <label>Biography<textarea rows={4} value={form.bioEn || ''} onChange={event => set('bioEn', event.target.value)} /></label>
        </details>

        <h2>Kontak</h2>
        <div className="fields">
          <label>WhatsApp<input value={form.whatsapp || ''} onChange={event => set('whatsapp', event.target.value)} placeholder="08xx atau 62xx" /></label>
          <label>Telepon<input value={form.phone || ''} onChange={event => set('phone', event.target.value)} placeholder="08xx atau +62xx" /></label>
        </div>
        <label>Email<input type="email" value={form.email || ''} onChange={event => set('email', event.target.value)} /></label>

        <h2>Foto pemandu</h2>
        <p>Unggah foto JPEG, PNG, atau WebP maksimal 5 MB. Foto pertama menjadi foto utama. Foto baru diunggah saat Anda menyimpan.</p>
        <label>Pilih foto<input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={event => {
          const files = Array.from(event.target.files || []);
          if (files.some(file => file.size > 5 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))) {
            setFormError('Pilih foto JPEG, PNG, atau WebP dengan ukuran maksimal 5 MB.');
            event.target.value = '';
            return;
          }
          setPending(current => [...current, ...files]);
          event.target.value = '';
        }} /></label>
        {!!images.length && <div className="image-grid">
          {images.map(image => <div key={image.id}>
            <img src={image.url} alt={image.alt || form.name} />
            <button className="text-link" type="button" disabled={busy || image.isPrimary} onClick={() => imageAction(image, 'primary')}>{image.isPrimary ? 'Foto utama' : 'Jadikan utama'}</button>
            <button className="text-link" type="button" disabled={busy} onClick={() => imageAction(image, 'delete')}>Hapus foto</button>
          </div>)}
        </div>}
        {!!pending.length && <div className="admin-list">
          {pending.map((file, index) => <div className="admin-row" key={`${file.name}-${index}`}>
            <span>{file.name} — menunggu disimpan</span>
            <button className="text-link" type="button" onClick={() => setPending(current => current.filter((_, i) => i !== index))}>Batalkan foto</button>
          </div>)}
        </div>}

        <h2>Publikasi</h2>
        <label><input type="checkbox" checked={form.isActive ?? true} onChange={event => set('isActive', event.target.checked)} /> Tampilkan pemandu di halaman publik</label>
        <label><input type="checkbox" checked={form.isFeatured ?? false} onChange={event => set('isFeatured', event.target.checked)} /> Tandai sebagai pemandu unggulan</label>
        <div className="admin-actions">
          <button className="btn" type="submit" disabled={busy}>{busy ? 'Menyimpan…' : 'Simpan pemandu'}</button>
          <button className="btn secondary" type="button" disabled={busy} onClick={closeForm}>Batal</button>
        </div>
      </fieldset>
    </form>;
  }

  const filtered = items.filter(item => `${item.name} ${item.title || ''} ${item.languages || ''}`.toLowerCase().includes(search.trim().toLowerCase()));

  return <>
    <div className="admin-heading">
      <div>
        <h1>Pemandu wisata</h1>
        <p>Kelola profil pemandu lokal, kontak, dan foto yang tampil di website.</p>
      </div>
      <button className="btn" onClick={startCreate}>Tambah pemandu</button>
    </div>

    <div className="admin-form admin-panel mb-6">
      <label>Cari pemandu<input value={search} onChange={event => setSearch(event.target.value)} placeholder="Nama, keahlian, atau bahasa" /></label>
    </div>

    <div className="admin-service-count">{filtered.length} dari {items.length} pemandu</div>

    {loading || error ? <State loading={loading} error={error} retry={load} /> : filtered.length === 0 ? <div className="admin-panel admin-service-empty">
      <Users size={34} strokeWidth={1.4} />
      <h2>Belum ada pemandu yang cocok</h2>
      <p>Tambahkan pemandu baru atau ubah kata kunci pencarian.</p>
    </div> : <div className="admin-service-grid">
      {filtered.map(guide => {
        const image = safeUrl(guide.images?.[0]?.url);
        return <article className="admin-service-card" key={guide.id}>
          <div className="admin-service-media">
            <div className="admin-service-placeholder"><Users size={34} strokeWidth={1.3} /></div>
            {image ? <img src={image} alt={guide.images?.[0]?.alt || guide.name} loading="lazy" onError={event => event.currentTarget.remove()} /> : null}
            <span className={`admin-service-status ${guide.isActive ? 'published' : 'draft'}`}>{guide.isActive ? 'Aktif' : 'Nonaktif'}</span>
            {guide.isFeatured ? <span className="admin-service-featured">Unggulan</span> : null}
          </div>
          <div className="admin-service-body">
            <span className="admin-service-category">{guide.languages || 'Pemandu lokal'}</span>
            <h2>{guide.name}</h2>
            <p>{guide.title || guide.bio || 'Belum ada deskripsi.'}</p>
            <div className="admin-service-meta">
              {guide.experienceYears != null && <span><Award size={14} />{guide.experienceYears} tahun pengalaman</span>}
              <span><ImageIcon size={14} />{guide.images?.length || 0} foto</span>
            </div>
          </div>
          <div className="admin-service-actions">
            {guide.isActive ? <Link className="admin-service-link" to="/guides" target="_blank"><ExternalLink size={15} />Lihat publik</Link> : <span />}
            <div className="admin-service-buttons">
              <button disabled={busy} onClick={() => startEdit(guide)}><Pencil size={14} />Edit</button>
              <button className="danger" disabled={busy} onClick={() => remove(guide)}><Trash2 size={14} />Hapus</button>
            </div>
          </div>
        </article>;
      })}
    </div>}
  </>;
}
