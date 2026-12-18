import { NextResponse } from 'next/server'
import { readFile, writeFile } from 'fs/promises'
import path from 'path'
import type { Project } from '../../../../types/project'

const PROJECTS_PATH = path.join(process.cwd(), 'src', 'data', 'projects.json')

function isDevAllowed() {
  return process.env.NODE_ENV === 'development'
}

function forbiddenResponse() {
  return NextResponse.json(
    { error: 'Admin API is available in local development mode only.' },
    { status: 403 }
  )
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

async function readProjects(): Promise<Project[]> {
  const raw = await readFile(PROJECTS_PATH, 'utf-8')
  const parsed = JSON.parse(raw)
  return Array.isArray(parsed) ? parsed : []
}

async function saveProjects(projects: Project[]) {
  await writeFile(PROJECTS_PATH, `${JSON.stringify(projects, null, 2)}\n`, 'utf-8')
}

export async function GET() {
  if (!isDevAllowed()) return forbiddenResponse()
  try {
    const projects = await readProjects()
    return NextResponse.json({ projects })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to read projects.json' },
      { status: 500 }
    )
  }
}

export async function POST(req: Request) {
  if (!isDevAllowed()) return forbiddenResponse()
  try {
    const body = await req.json()
    if (!body?.title?.trim()) {
      return NextResponse.json({ error: 'Project title is required.' }, { status: 400 })
    }

    const projects = await readProjects()
    const baseSlug = slugify(body.slug || body.title) || `project-${Date.now()}`
    let slug = baseSlug
    let counter = 2
    while (projects.some((p) => p.slug === slug || p.id === slug)) {
      slug = `${baseSlug}-${counter++}`
    }

    const technologies = Array.isArray(body.technologies)
      ? body.technologies
      : String(body.technologies || '')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)

    const newProject: Project = {
      id: slug,
      slug,
      title: String(body.title).trim(),
      category: String(body.category || 'Web Development').trim(),
      year: String(body.year || new Date().getFullYear()).trim(),
      description: String(body.description || '').trim(),
      thumbnail: String(body.thumbnail || '').trim(),
      coverImage: String(body.coverImage || body.thumbnail || '').trim(),
      screenshots: Array.isArray(body.screenshots) ? body.screenshots : [],
      technologies,
      liveUrl: String(body.liveUrl || '').trim() || undefined,
      githubUrl: String(body.githubUrl || '').trim() || undefined,
      featured: Boolean(body.featured),
      details: {
        overview: String(body.details?.overview || body.description || '').trim(),
        challenge: String(body.details?.challenge || '').trim(),
        solution: String(body.details?.solution || '').trim(),
        deliverables: Array.isArray(body.details?.deliverables)
          ? body.details.deliverables
          : [],
      },
    }

    const next = [newProject, ...projects]
    await saveProjects(next)
    return NextResponse.json({ projects: next, created: newProject }, { status: 201 })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save project.' },
      { status: 500 }
    )
  }
}

export async function PUT(req: Request) {
  if (!isDevAllowed()) return forbiddenResponse()
  try {
    const body = await req.json()
    const targetId = body?.id || body?.slug
    if (!targetId) {
      return NextResponse.json({ error: 'Project id is required.' }, { status: 400 })
    }

    const projects = await readProjects()
    const idx = projects.findIndex((p) => p.id === targetId || p.slug === targetId)
    if (idx === -1) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 })
    }

    const existing = projects[idx]
    const technologies = Array.isArray(body.technologies)
      ? body.technologies
      : typeof body.technologies === 'string'
      ? body.technologies
          .split(',')
          .map((s: string) => s.trim())
          .filter(Boolean)
      : existing.technologies

    const updated: Project = {
      ...existing,
      title: body.title !== undefined ? String(body.title).trim() : existing.title,
      category: body.category !== undefined ? String(body.category).trim() : existing.category,
      year: body.year !== undefined ? String(body.year).trim() : existing.year,
      description:
        body.description !== undefined ? String(body.description).trim() : existing.description,
      thumbnail: body.thumbnail !== undefined ? String(body.thumbnail).trim() : existing.thumbnail,
      coverImage:
        body.coverImage !== undefined
          ? String(body.coverImage).trim()
          : body.thumbnail !== undefined
          ? String(body.thumbnail).trim()
          : existing.coverImage,
      technologies,
      liveUrl:
        body.liveUrl !== undefined ? String(body.liveUrl).trim() || undefined : existing.liveUrl,
      githubUrl:
        body.githubUrl !== undefined
          ? String(body.githubUrl).trim() || undefined
          : existing.githubUrl,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
      details: {
        ...existing.details,
        overview:
          body.details?.overview !== undefined
            ? String(body.details.overview).trim()
            : existing.details.overview,
      },
    }

    projects[idx] = updated
    await saveProjects(projects)
    return NextResponse.json({ projects, updated })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to update project.' },
      { status: 500 }
    )
  }
}

export async function DELETE(req: Request) {
  if (!isDevAllowed()) return forbiddenResponse()
  try {
    const { searchParams } = new URL(req.url)
    const id = searchParams.get('id')
    if (!id) {
      return NextResponse.json({ error: 'Project id is required.' }, { status: 400 })
    }

    const projects = await readProjects()
    const next = projects.filter((p) => p.id !== id && p.slug !== id)
    if (next.length === projects.length) {
      return NextResponse.json({ error: 'Project not found.' }, { status: 404 })
    }

    await saveProjects(next)
    return NextResponse.json({ projects })
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to delete project.' },
      { status: 500 }
    )
  }
}
