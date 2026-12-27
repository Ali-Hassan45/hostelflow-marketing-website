const rawAppUrl = (import.meta.env.VITE_APP_URL as string | undefined)?.trim();
const rawSiteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
const rawContactEmail = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim();
const rawWhatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim();
const rawFormEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim();

export const siteConfig = {
  brandName: 'HostelFlow',
  websiteTitle: 'HostelFlow — Smart Hostel Management Software',
  tagline: 'Smart Hostel Management. Simplified.',
  heroHeadline: 'Run Your Hostel. Smarter. Simpler.',
  appUrl: rawAppUrl || 'https://hostelflow-web.aliihasan4590.workers.dev',
  siteUrl: (rawSiteUrl || 'https://hostelflow.example.com').replace(/\/+$/, ''),
  contactEmail: rawContactEmail || '',
  whatsappNumber: rawWhatsappNumber ? rawWhatsappNumber.replace(/[^\d+]/g, '') : '',
  formEndpoint: rawFormEndpoint || '',
  description:
    'Manage students, rooms, bed allocations, fees, staff, and daily hostel operations from one unified SaaS platform.',
} as const;

export function getWhatsAppHref(prefilledText?: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  const query = prefilledText ? `?text=${encodeURIComponent(prefilledText)}` : '';
  return `https://wa.me/${digits}${query}`;
}

export function getMailtoHref(subject?: string, body?: string): string | null {
  if (!siteConfig.contactEmail) return null;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${siteConfig.contactEmail}${query ? `?${query}` : ''}`;
}
