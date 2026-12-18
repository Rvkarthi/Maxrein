'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, Eye, Globe } from 'lucide-react'
import type { Project } from '../../types/project'
import { FALLBACK_IMAGE } from '../../lib/projects'
import { ProjectPreviewModal } from './ProjectPreviewModal'

interface ProjectCardProps {
  project: Project
  className?: string
  priority?: boolean
}

function formatHost(url?: string) {
  if (!url) return ''
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function ProjectCard({ project, className = '', priority = false }: ProjectCardProps) {
  const hasThumbnail = Boolean(project.thumbnail && project.thumbnail.trim())
  const [imgSrc, setImgSrc] = useState(hasThumbnail ? project.thumbnail! : FALLBACK_IMAGE)
  const [imgFailed, setImgFailed] = useState(false)
  const [previewOpen, setPreviewOpen] = useState(false)

  const showLiveFrame = !hasThumbnail || imgFailed
  const hostLabel = formatHost(project.liveUrl)

  return (
    <>
      <article
        data-flip-id={project.slug}
        className={`work-card group ${className}`}
      >
        <div className="relative h-[300px] sm:h-[380px] lg:h-[420px] w-full overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#F2F2EE] shadow-[0_18px_50px_rgba(17,17,19,0.05)]">
          {showLiveFrame && project.liveUrl ? (
            /* Thumbnail-Free Sleek Browser Window Live Preview */
            <div className="flex h-full w-full flex-col bg-[#111113]">
              {/* Browser Chrome Bar */}
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-[#18181C] px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#C4F82A]" />
                </div>
                <div className="flex max-w-[65%] items-center gap-1.5 truncate rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80">
                  <Globe className="h-3 w-3 shrink-0 text-[#C4F82A]" />
                  <span className="truncate">{hostLabel}</span>
                </div>
                <span className="rounded-full bg-[#C4F82A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#111113]">
                  Live
                </span>
              </div>

              {/* Scaled Live Iframe Preview */}
              <div className="relative flex-1 overflow-hidden bg-white">
                <div className="h-[200%] w-[200%] origin-top-left scale-50">
                  <iframe
                    src={project.liveUrl}
                    title={project.title}
                    loading="lazy"
                    tabIndex={-1}
                    sandbox="allow-scripts allow-same-origin"
                    className="pointer-events-none h-full w-full border-0 bg-white"
                  />
                </div>
                {/* Click overlay to open interactive preview modal */}
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  aria-label={`Preview ${project.title}`}
                  className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25"
                >
                  <span className="inline-flex translate-y-2 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-ink opacity-0 shadow-xl transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <Eye className="h-4 w-4 text-ink" />
                    <span>Live Preview</span>
                  </span>
                </button>
              </div>
            </div>
          ) : (
            /* Optimized Next.js Image Card */
            <Link href={`/works/${project.slug}`} className="block h-full w-full">
              <div className="work-card-parallax absolute inset-x-0 -top-[8%] h-[116%] w-full will-change-transform">
                <Image
                  src={imgSrc}
                  alt={project.title}
                  fill
                  priority={priority}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  onError={() => {
                    if (imgSrc !== FALLBACK_IMAGE) {
                      setImgSrc(FALLBACK_IMAGE)
                    } else {
                      setImgFailed(true)
                    }
                  }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              <div className="pointer-events-none absolute top-5 right-5 left-5 z-10 flex items-center justify-between gap-3">
                <span className="rounded-full bg-white/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur-md">
                  {project.category}
                </span>
                {project.featured && (
                  <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
                    Featured
                  </span>
                )}
              </div>

              <span
                aria-hidden="true"
                className="absolute right-5 bottom-5 z-10 flex h-12 w-12 scale-90 items-center justify-center rounded-full bg-accent text-ink opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"
              >
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          )}
        </div>

        {/* Metadata & Direct Actions */}
        <div className="mt-5 flex items-start justify-between gap-4 px-1">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/works/${project.slug}`}
                className="font-display text-2xl font-bold tracking-tight text-ink transition-colors hover:text-ink/75 sm:text-[1.75rem]"
              >
                {project.title}
              </Link>
              <span className="rounded-full border border-border bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                {project.category}
              </span>
            </div>

            <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-muted">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {project.liveUrl && (
                <>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-xs font-semibold text-white transition-transform duration-200 hover:scale-[1.03]"
                  >
                    <Eye className="h-3.5 w-3.5 text-accent" />
                    <span>Preview</span>
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink/40"
                  >
                    <span>Visit Site</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </>
              )}
            </div>
          </div>

          {project.year && (
            <span className="shrink-0 pt-1 font-mono text-xs text-muted tabular-nums">
              {project.year}
            </span>
          )}
        </div>
      </article>

      {previewOpen && (
        <ProjectPreviewModal
          project={project}
          onClose={() => setPreviewOpen(false)}
        />
      )}
    </>
  )
}

export default ProjectCard
