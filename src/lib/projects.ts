import rawProjects from '../data/projects.json'
import type { Project } from '../types/project'

export const FALLBACK_IMAGE = '/media/work-atrium.webp'

const normalizedProjects: Project[] = (
  Array.isArray(rawProjects) ? (rawProjects as Array<Partial<Project>>) : []
)
  .filter((item): item is Partial<Project> & { id: string; title: string } =>
    Boolean(item && typeof item === 'object' && item.id && item.title)
  )
  .map((item) => {
    const slug = (item.slug || item.id)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, '-')
      .replace(/^-|-$/g, '')

    const thumbnail = isSafeImagePath(item.thumbnail) ? item.thumbnail : ''
    const coverImage = isSafeImagePath(item.coverImage) ? item.coverImage : thumbnail
    const screenshots = Array.isArray(item.screenshots)
      ? item.screenshots.filter(isSafeImagePath)
      : []

    return {
      id: item.id,
      slug,
      title: item.title,
      category: item.category || 'Web Development',
      year: item.year || '',
      description: item.description || '',
      thumbnail,
      coverImage,
      screenshots,
      technologies: Array.isArray(item.technologies)
        ? item.technologies.filter(
            (t): t is string => typeof t === 'string' && t.trim().length > 0
          )
        : [],
      liveUrl: isSafeHttpUrl(item.liveUrl) ? item.liveUrl : undefined,
      githubUrl: isSafeHttpUrl(item.githubUrl) ? item.githubUrl : undefined,
      featured: Boolean(item.featured),
      details: {
        overview: item.details?.overview || item.description || '',
        challenge: item.details?.challenge || '',
        solution: item.details?.solution || '',
        deliverables: Array.isArray(item.details?.deliverables)
          ? item.details.deliverables
          : [],
      },
    }
  })

export function isSafeImagePath(src: unknown): src is string {
  if (typeof src !== 'string' || !src.trim()) return false
  return src.startsWith('/') || src.startsWith('https://') || src.startsWith('http://')
}

export function isSafeHttpUrl(url: unknown): url is string {
  if (typeof url !== 'string' || !url.trim()) return false
  return url.startsWith('https://') || url.startsWith('http://')
}

export function getAllProjects(): Project[] {
  return normalizedProjects
}

export function getFeaturedProjects(limit = 4): Project[] {
  const featured = normalizedProjects.filter((p) => p.featured)
  return (featured.length > 0 ? featured : normalizedProjects).slice(0, limit)
}

export function getProjectBySlug(slug: string): Project | undefined {
  return normalizedProjects.find((p) => p.slug === slug || p.id === slug)
}

export function getProjectCategories(): string[] {
  const unique = Array.from(
    new Set(normalizedProjects.map((p) => p.category).filter(Boolean))
  )
  return ['All', ...unique]
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null
  next: Project | null
} {
  if (normalizedProjects.length <= 1) return { previous: null, next: null }
  const idx = normalizedProjects.findIndex((p) => p.slug === slug || p.id === slug)
  if (idx === -1) return { previous: null, next: null }
  const prevIdx = (idx - 1 + normalizedProjects.length) % normalizedProjects.length
  const nextIdx = (idx + 1) % normalizedProjects.length
  return {
    previous: normalizedProjects[prevIdx],
    next: normalizedProjects[nextIdx],
  }
}
