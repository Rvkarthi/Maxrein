'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight } from 'lucide-react'
import { contactInfo, formConfig } from '../../data/contact'
import { MagneticButton } from '../../components/ui/MagneticButton'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const next = {}
    if (!form.name.trim()) next.name = 'Please enter your name.'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address.'
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).'
    }
    return next
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')
    const nextErrors = validate()
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const endpoint = formConfig?.formspree?.endpoint || ''
    const isConfigured = endpoint.startsWith('https://formspree.io/') && !endpoint.includes('[your-form-id]')

    if (!isConfigured) {
      setSubmitted(true)
      return
    }

    setIsSubmitting(true)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) {
        throw new Error('Failed to send message. Please try again.')
      }
      setSubmitted(true)
    } catch (err) {
      setSubmitError(err.message || 'Unable to send message right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-bg pt-32 pb-24 w-full px-6 sm:px-10 lg:px-14 xl:px-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        <div className="lg:col-span-5">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">
            CONTACT &nbsp; <span className="text-accent-text">MAXREIN</span>
          </p>
          <h1 className="font-display text-5xl font-bold tracking-tight text-ink sm:text-6xl">
            Let&apos;s <span className="text-accent-text">build</span> it together.
          </h1>
          <p className="mt-5 text-base text-muted leading-relaxed">
            Tell us about your project, timeline, and goals. Our team will get back to you promptly.
          </p>

          <ul className="mt-10 space-y-5 text-sm">
            <li className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink">
                <Mail className="h-4 w-4" />
              </span>
              <span className="text-ink font-medium">{contactInfo.email}</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink">
                <Phone className="h-4 w-4" />
              </span>
              <span className="text-ink font-medium">{contactInfo.phone}</span>
            </li>
            <li className="flex items-center gap-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink">
                <MapPin className="h-4 w-4" />
              </span>
              <span className="text-ink font-medium">{contactInfo.location}</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-border bg-white p-8 sm:p-10 shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-12 w-12 text-accent-text" />
              <h2 className="font-display text-2xl font-bold text-ink">Message validated!</h2>
              <p className="text-sm text-muted max-w-md mx-auto">
                Thank you for reaching out. We&apos;ve received your details and will reply shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false)
                  setForm({ name: '', email: '', message: '' })
                }}
                className="mt-4 rounded-full border border-border px-5 py-2 text-xs font-semibold text-ink hover:border-ink/40"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your full name"
                  className="w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
                {errors.name && <p className="mt-1.5 text-xs text-red-600">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-ink"
                />
                {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  Project Brief
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about what you want to build..."
                  className="w-full rounded-2xl border border-border bg-bg px-4 py-3 text-sm text-ink outline-none focus:border-ink resize-none"
                />
                {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
              </div>

              {submitError && (
                <p className="text-xs font-medium text-red-600">{submitError}</p>
              )}

              <MagneticButton
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-3 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-white disabled:opacity-60"
              >
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-ink">
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
