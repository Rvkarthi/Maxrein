import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react'
import {
  getAllProjects,
  getProjectBySlug,
  getAdjacentProjects,
} from '../../../lib/projects'

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project — Maxrein Software Solutions' }
  return {
    title: `${project.title} — Maxrein Software Solutions`,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.coverImage],
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const { previous, next } = getAdjacentProjects(project.slug)
  const screenshots = project.screenshots?.length
    ? project.screenshots
    : [project.coverImage]

  return (
    <article className="w-full bg-bg pt-28 pb-24 px-5 sm:px-6 lg:px-8 xl:px-10">
      <div className="mb-10 flex items-center justify-between gap-4">
        <Link
          href="/works"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        {project.year && (
          <span className="font-mono text-xs text-muted tabular-nums">
            {project.year}
          </span>
        )}
      </div>

      {/* Header */}
      <header className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-accent px-3.5 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full border border-border bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
                Featured
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-ink sm:text-5xl lg:text-7xl">
            {project.title}
          </h1>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <p className="text-base leading-relaxed text-muted">{project.description}</p>
          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-ink py-2 pr-2 pl-5 text-xs font-semibold text-white transition-transform duration-300 hover:scale-[1.03]"
              >
                <span>Live Website</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:border-ink/40"
              >
                <Github className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Cover Image or Live Browser Preview */}
      <div className="relative mb-14 h-[380px] w-full overflow-hidden rounded-[28px] border border-black/[0.08] bg-[#111113] shadow-[0_24px_70px_rgba(17,17,19,0.06)] sm:h-[520px] lg:h-[640px]">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : project.liveUrl ? (
          <div className="flex h-full w-full flex-col">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#18181C] px-5 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C4F82A]" />
              </div>
              <span className="truncate px-4 text-xs text-white/75">{project.liveUrl}</span>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#C4F82A] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#111113]"
              >
                Open Live
              </a>
            </div>
            <iframe
              src={project.liveUrl}
              title={project.title}
              className="h-full w-full flex-1 border-0 bg-white"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </div>
        ) : null}
      </div>

      {/* Overview & Technologies */}
      <div className="mb-16 grid grid-cols-1 gap-10 border-y border-black/[0.08] py-12 md:grid-cols-12">
        <div className="md:col-span-4 space-y-6">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.details.deliverables && project.details.deliverables.length > 0 && (
            <div>
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
                Deliverables
              </p>
              <ul className="space-y-1.5 text-sm text-ink/85">
                {project.details.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="md:col-span-8 space-y-8">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              Project Overview
            </p>
            <p className="max-w-3xl text-base leading-relaxed text-ink/85 sm:text-lg">
              {project.details.overview}
            </p>
          </div>

          {(project.details.challenge || project.details.solution) && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              {project.details.challenge && (
                <div className="rounded-2xl border border-border bg-white p-6">
                  <h2 className="mb-2 font-display text-lg font-bold text-ink">
                    Challenge
                  </h2>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.details.challenge}
                  </p>
                </div>
              )}
              {project.details.solution && (
                <div className="rounded-2xl border border-border bg-white p-6">
                  <h2 className="mb-2 font-display text-lg font-bold text-ink">
                    Solution
                  </h2>
                  <p className="text-sm leading-relaxed text-muted">
                    {project.details.solution}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Screenshots Gallery */}
      {screenshots.length > 0 && (
        <section aria-label="Project screenshots" className="mb-20">
          <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            Screenshots
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {screenshots.map((shot, idx) => (
              <div
                key={`${shot}-${idx}`}
                className="relative h-[260px] w-full overflow-hidden rounded-[24px] border border-black/[0.08] bg-[#F2F2EE] sm:h-[360px]"
              >
                <Image
                  src={shot}
                  alt={`${project.title} screenshot ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Previous / Next Project Navigation */}
      <nav
        aria-label="Project navigation"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {previous ? (
          <Link
            href={`/works/${previous.slug}`}
            className="group flex items-center gap-5 rounded-[24px] border border-border bg-white p-7 transition-colors duration-200 hover:border-ink/30"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-surface-elevated text-ink transition-transform duration-300 group-hover:-translate-x-1">
              <ArrowLeft className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                Previous Project
              </p>
              <p className="truncate font-display text-lg font-bold text-ink sm:text-xl">
                {previous.title}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next && (
          <Link
            href={`/works/${next.slug}`}
            className="group flex items-center justify-between gap-5 rounded-[24px] bg-[#0B0B0D] p-7 text-white transition-colors duration-200 hover:bg-[#141418]"
          >
            <div className="min-w-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
                Next Project
              </p>
              <p className="truncate font-display text-lg font-bold text-white sm:text-xl">
                {next.title}
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-ink transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" />
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}
