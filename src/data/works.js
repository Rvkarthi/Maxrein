import { getAllProjects } from '../lib/projects'

// Backwards-compatible wrapper sourced dynamically from src/data/projects.json
export const works = getAllProjects().map((p) => ({
  id: p.slug,
  slug: p.slug,
  title: p.title,
  category: p.category,
  year: p.year,
  summary: p.description,
  poster: p.thumbnail,
  media: p.coverImage,
  tags: p.technologies,
}))
