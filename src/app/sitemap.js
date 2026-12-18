import { getAllProjects } from '../lib/projects'

export default function sitemap() {
  const baseUrl = 'https://maxrein.com'
  const staticRoutes = ['', '/products', '/works', '/about', '/contact'].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }))

  const workRoutes = getAllProjects().map((project) => ({
    url: `${baseUrl}/works/${project.slug}`,
    lastModified: new Date(),
  }))

  return [...staticRoutes, ...workRoutes]
}
