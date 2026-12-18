'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { X, Monitor, Smartphone, ExternalLink } from 'lucide-react'
import type { Project } from '../../types/project'

interface ProjectPreviewModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectPreviewModal({ project, onClose }: ProjectPreviewModalProps) {
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!project) return undefined
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!mounted || !project || !project.liveUrl) return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Live preview of ${project.title}`}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="flex h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#111113] shadow-2xl">
        {/* Top Browser Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#C4F82A]" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-white">
                {project.title}
              </p>
              <p className="truncate text-[11px] text-white/50">{project.liveUrl}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden items-center rounded-full border border-white/10 bg-white/5 p-1 sm:flex">
              <button
                type="button"
                onClick={() => setViewport('desktop')}
                aria-label="Desktop preview"
                className={`rounded-full p-1.5 transition-colors cursor-pointer ${
                  viewport === 'desktop'
                    ? 'bg-[#C4F82A] text-[#111113]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewport('mobile')}
                aria-label="Mobile preview"
                className={`rounded-full p-1.5 transition-colors cursor-pointer ${
                  viewport === 'mobile'
                    ? 'bg-[#C4F82A] text-[#111113]'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
              </button>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F82A] px-3.5 py-1.5 text-xs font-semibold text-[#111113] transition-opacity hover:opacity-90"
            >
              <span>Open Live</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Live Iframe Container */}
        <div className="flex flex-1 items-center justify-center overflow-hidden bg-[#1A1A1F] p-2 sm:p-4">
          <div
            className={`h-full overflow-hidden rounded-xl bg-white shadow-2xl transition-all duration-300 ${
              viewport === 'mobile' ? 'w-[375px] max-w-full' : 'w-full'
            }`}
          >
            <iframe
              src={project.liveUrl}
              title={`Live preview of ${project.title}`}
              className="h-full w-full border-0 bg-white"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        </div>

        <p className="border-t border-white/10 px-4 py-2 text-center text-[11px] text-white/45">
          If the site blocks embedded previews, click &ldquo;Open Live&rdquo; above to view it directly in a new tab.
        </p>
      </div>
    </div>,
    document.body
  )
}

export default ProjectPreviewModal
