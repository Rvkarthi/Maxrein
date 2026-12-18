/**
 * Editable Contact configuration for Maxrein Software Solutions.
 * Replace bracketed placeholders with your actual contact details and form provider keys.
 */
export const contactInfo = {
  company: 'Maxrein Software Solutions',
  email: '[your-email@maxrein.com]',
  phone: '[+1 (000) 000-0000]',
  location: '[City, Country]',
  availability: 'Open for new web, mobile, AI, and UI/UX engagements.',
}

export const formConfig = {
  // Supported placeholder providers: 'formspree' | 'emailjs'
  provider: 'formspree',
  formspree: {
    endpoint: 'https://formspree.io/f/[your-form-id]',
  },
  emailjs: {
    serviceId: '[your-emailjs-service-id]',
    templateId: '[your-emailjs-template-id]',
    publicKey: '[your-emailjs-public-key]',
  },
}
