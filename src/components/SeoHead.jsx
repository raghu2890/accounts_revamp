import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  SITE_URL,
  DEFAULT_OG_IMAGE,
  ORGANIZATION_JSONLD,
  SOFTWARE_APP_JSONLD,
  ROUTE_SEO,
} from '../config/seo';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function SeoHead({ extraJsonLd = null }) {
  const { pathname } = useLocation();
  const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
  const canonicalUrl = `${SITE_URL}${pathname === '/' ? '' : pathname}`;

  useEffect(() => {
    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'keywords', meta.keywords);
    upsertMeta('name', 'robots', meta.robots || 'index, follow, max-image-preview:large');

    // Open Graph
    upsertMeta('property', 'og:site_name', 'AFBEX Accounts');
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE);

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE);

    // Canonical
    upsertLink('canonical', canonicalUrl);

    // Structured Data (JSON-LD)
    const scriptId = 'afbex-route-jsonld';
    let scriptEl = document.getElementById(scriptId);
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const breadcrumb =
      pathname !== '/'
        ? {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
              {
                '@type': 'ListItem',
                position: 2,
                name: meta.title.split('|')[0].trim(),
                item: canonicalUrl,
              },
            ],
          }
        : null;

    const graph = [ORGANIZATION_JSONLD, SOFTWARE_APP_JSONLD];
    if (breadcrumb) graph.push(breadcrumb);
    if (extraJsonLd) {
      if (Array.isArray(extraJsonLd)) graph.push(...extraJsonLd);
      else graph.push(extraJsonLd);
    }
    scriptEl.textContent = JSON.stringify(graph);
  }, [pathname, canonicalUrl, meta, extraJsonLd]);

  return null;
}
