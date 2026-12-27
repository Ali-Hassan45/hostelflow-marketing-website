import { useEffect } from 'react';
import { siteConfig } from '../../config/site';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  includeSchema?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function SEO({ title, description, path, keywords, includeSchema = false }: SEOProps) {
  const fullTitle = title.includes(siteConfig.brandName) ? title : `${title} | ${siteConfig.brandName}`;
  const canonicalUrl = `${siteConfig.siteUrl}${path === '/' ? '' : path}`;

  useEffect(() => {
    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);
    upsertCanonical(canonicalUrl);

    const schemaId = 'hostelflow-structured-data';
    const existingScript = document.getElementById(schemaId);

    if (includeSchema) {
      const schemaPayload = {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Organization',
            name: siteConfig.brandName,
            url: siteConfig.siteUrl,
            description: siteConfig.description,
          },
          {
            '@type': 'SoftwareApplication',
            name: siteConfig.brandName,
            applicationCategory: 'BusinessApplication',
            operatingSystem: 'Web',
            url: siteConfig.appUrl,
            description: siteConfig.description,
          },
        ],
      };
      const script = existingScript ?? document.createElement('script');
      script.id = schemaId;
      script.setAttribute('type', 'application/ld+json');
      script.textContent = JSON.stringify(schemaPayload);
      if (!existingScript) {
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [fullTitle, description, keywords, canonicalUrl, includeSchema]);

  return null;
}
