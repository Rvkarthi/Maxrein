export interface ProjectDetails {
  overview: string
  challenge?: string
  solution?: string
  deliverables?: string[]
}

export interface Project {
  id: string
  slug: string
  title: string
  category: string
  year?: string
  description: string
  thumbnail?: string
  coverImage?: string
  screenshots?: string[]
  technologies: string[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  details: ProjectDetails
}
