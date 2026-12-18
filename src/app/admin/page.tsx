'use client'

import { useEffect, useState } from 'react'
import {
  Plus,
  Pencil,
  Trash2,
  Star,
  Eye,
  ExternalLink,
  CheckCircle2,
  Lock,
  Save,
  X,
} from 'lucide-react'
import type { Project } from '../../types/project'
import { ProjectPreviewModal } from '../../components/ui/ProjectPreviewModal'

interface FormState {
  id: string
  title: string
  category: string
  year: string
  liveUrl: string
  githubUrl: string
  thumbnail: string
  technologies: string
  description: string
  overview: string
  featured: boolean
}

const EMPTY_FORM: FormState = {
  id: '',
  title: '',
  category: 'Web Development',
  year: String(new Date().getFullYear()),
  liveUrl: '',
  githubUrl: '',
  thumbnail: '',
  technologies: 'Web, Responsive UI',
  description: '',
  overview: '',
  featured: true,
}

export default function LocalAdminPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [blocked, setBlocked] = useState(false)
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [status, setStatus] = useState<{ type: 'ok' | 'err'; msg: string } | null>(null)
  const [previewProject, setPreviewProject] = useState<Project | null>(null)

  const notify = (type: 'ok' | 'err', msg: string) => {
    setStatus({ type, msg })
    window.setTimeout(() => setStatus(null), 3500)
  }

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/projects')
        if (res.status === 403) {
          setBlocked(true)
          return
        }
        const data = await res.json()
        if (!res.ok) throw new Error(data.error || 'Failed to load projects.')
        setProjects(Array.isArray(data.projects) ? data.projects : [])
      } catch (err) {
        notify('err', err instanceof Error ? err.message : 'Unable to load projects.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setEditingId(null)
  }

  const startEdit = (p: Project) => {
    setEditingId(p.id)
    setForm({
      id: p.id,
      title: p.title,
      category: p.category,
      year: p.year || '',
      liveUrl: p.liveUrl || '',
      githubUrl: p.githubUrl || '',
      thumbnail: p.thumbnail || '',
      technologies: (p.technologies || []).join(', '),
      description: p.description || '',
      overview: p.details?.overview || '',
      featured: Boolean(p.featured),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title.trim()) {
      notify('err', 'Project title is required.')
      return
    }

    setSaving(true)
    try {
      const payload = {
        id: editingId || undefined,
        title: form.title,
        category: form.category,
        year: form.year,
        liveUrl: form.liveUrl,
        githubUrl: form.githubUrl,
        thumbnail: form.thumbnail,
        coverImage: form.thumbnail,
        technologies: form.technologies,
        description: form.description,
        featured: form.featured,
        details: { overview: form.overview || form.description },
      }

      const res = await fetch('/api/admin/projects', {
        method: editingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to save project.')

      setProjects(data.projects)
      notify(
        'ok',
        editingId
          ? 'Project updated in src/data/projects.json'
          : 'Project added to src/data/projects.json'
      )
      resetForm()
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Save failed.')
    } finally {
      setSaving(false)
    }
  }

  const toggleFeatured = async (p: Project) => {
    try {
      const res = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: p.id, featured: !p.featured }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Failed to toggle featured.')
      setProjects(data.projects)
      notify('ok', `Updated featured status for ${p.title}`)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Update failed.')
    }
  }

  const handleDelete = async (p: Project) => {
    if (!window.confirm(`Delete "${p.title}" from projects.json?`)) return
    try {
      const res = await fetch(`/api/admin/projects?id=${encodeURIComponent(p.id)}`, {
        method: 'DELETE',
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Delete failed.')
      setProjects(data.projects)
      if (editingId === p.id) resetForm()
      notify('ok', `Deleted ${p.title} from src/data/projects.json`)
    } catch (err) {
      notify('err', err instanceof Error ? err.message : 'Delete failed.')
    }
  }

  if (blocked) {
    return (
      <div className="flex min-h-[75vh] w-full items-center justify-center px-6 pt-28 pb-20">
        <div className="max-w-md rounded-3xl border border-border bg-white p-10 text-center shadow-sm">
          <Lock className="mx-auto mb-4 h-10 w-10 text-ink" />
          <h1 className="font-display text-2xl font-bold text-ink">Local Admin Only</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This dashboard is disabled in production builds. Run{' '}
            <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-xs text-ink">
              npm run dev
            </code>{' '}
            locally to edit <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-xs text-ink">projects.json</code>.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-bg pt-28 pb-24 px-5 sm:px-6 lg:px-8 xl:px-10">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#111113] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C4F82A]">
            <Lock className="h-3 w-3" />
            Local Dev Only
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Projects <span className="text-accent-text">Admin</span>
          </h1>
          <p className="mt-2 text-sm text-muted">
            Every change saves directly to{' '}
            <code className="rounded bg-surface-elevated px-1.5 py-0.5 text-xs text-ink">
              src/data/projects.json
            </code>{' '}
            — zero database required. Push to GitHub to update Vercel.
          </p>
        </div>

        {status && (
          <div
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold shadow-sm ${
              status.type === 'ok'
                ? 'bg-[#C4F82A] text-[#111113]'
                : 'bg-red-600 text-white'
            }`}
          >
            {status.type === 'ok' && <CheckCircle2 className="h-4 w-4" />}
            <span>{status.msg}</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Add / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-border bg-white p-6 shadow-sm sm:p-8 lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-ink">
              {editingId ? 'Edit Project' : 'Add New Project'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-muted hover:text-ink"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Green Hardwares"
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Category</label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                placeholder="Web Development"
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-muted">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                placeholder="2026"
                className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">
              Live Website URL (auto live preview!)
            </label>
            <input
              type="url"
              value={form.liveUrl}
              onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
              placeholder="https://example.com"
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">
              Thumbnail Path (optional — leave blank for live preview)
            </label>
            <input
              type="text"
              value={form.thumbnail}
              onChange={(e) => setForm((f) => ({ ...f, thumbnail: e.target.value }))}
              placeholder="/media/work-atrium.webp"
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">
              Technologies (comma-separated)
            </label>
            <input
              type="text"
              value={form.technologies}
              onChange={(e) => setForm((f) => ({ ...f, technologies: e.target.value }))}
              placeholder="Next.js, Tailwind CSS, GSAP"
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              placeholder="Short summary shown on portfolio cards..."
              className="w-full resize-none rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-muted">
              GitHub URL (optional)
            </label>
            <input
              type="url"
              value={form.githubUrl}
              onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
              placeholder="https://github.com/..."
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-ink outline-none focus:border-ink"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-ink">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
              className="h-4 w-4 accent-[#111113]"
            />
            <span>Featured on Home page</span>
          </label>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#111113] px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {editingId ? <Save className="h-4 w-4 text-[#C4F82A]" /> : <Plus className="h-4 w-4 text-[#C4F82A]" />}
            <span>{saving ? 'Saving...' : editingId ? 'Save Changes' : 'Add Project'}</span>
          </button>
        </form>

        {/* Project List */}
        <div className="space-y-4 lg:col-span-7">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            {loading ? 'Loading...' : `${projects.length} projects in projects.json`}
          </p>

          {projects.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-ink">{p.title}</h3>
                  <span className="rounded-full bg-surface-elevated px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                    {p.category}
                  </span>
                  {p.featured && (
                    <span className="rounded-full bg-[#C4F82A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111113]">
                      Featured
                    </span>
                  )}
                  {!p.thumbnail && (
                    <span className="rounded-full border border-border px-2.5 py-0.5 text-[10px] font-medium text-muted">
                      Live Preview
                    </span>
                  )}
                </div>
                {p.liveUrl && (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1 truncate text-xs text-muted hover:text-ink"
                  >
                    <span className="truncate">{p.liveUrl}</span>
                    <ExternalLink className="h-3 w-3 shrink-0" />
                  </a>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {p.liveUrl && (
                  <button
                    type="button"
                    onClick={() => setPreviewProject(p)}
                    aria-label={`Preview ${p.title}`}
                    className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-ink hover:border-ink/40"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => toggleFeatured(p)}
                  aria-label="Toggle featured"
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border ${
                    p.featured
                      ? 'border-[#C4F82A] bg-[#C4F82A] text-[#111113]'
                      : 'border-border text-muted hover:text-ink'
                  }`}
                >
                  <Star className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(p)}
                  aria-label={`Edit ${p.title}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-ink hover:border-ink/40"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p)}
                  aria-label={`Delete ${p.title}`}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border text-red-600 hover:border-red-400 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {previewProject && (
        <ProjectPreviewModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      )}
    </div>
  )
}
