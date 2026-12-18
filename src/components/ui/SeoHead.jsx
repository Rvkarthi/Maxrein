import { useEffect } from 'react'

const DEFAULT_TITLE = 'Maxrein Software Solutions'
const DEFAULT_DESCRIPTION =
  'Maxrein Software Solutions builds modern web applications, mobile apps, AI solutions, and refined UI/UX systems.'

/**
 * Updates document.title and the meta description tag for the active route.
 */
export function SeoHead({ title, description }) {
  useEffect(() => {
    const resolvedTitle = title
      ? title.includes('Maxrein')
        ? title
        : `${title} | Maxrein Software Solutions`
      : DEFAULT_TITLE

    document.title = resolvedTitle

    const resolvedDescription = description || DEFAULT_DESCRIPTION
    let meta = document.querySelector('meta[name="description"]')

    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }

    meta.setAttribute('content', resolvedDescription)
  }, [title, description])

  return null
}

export default SeoHead
