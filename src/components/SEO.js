import { useEffect } from 'react';

const SITE_URL = 'https://riyanpurifiers.com';
const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let element = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attr, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
};

const upsertCanonical = (href) => {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

/**
 * Updates per-route document title, meta description, canonical URL, and social tags.
 */
const SEO = ({
  title,
  description,
  keywords,
  path = '/',
  robots = DEFAULT_ROBOTS,
}) => {
  useEffect(() => {
    const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;

    if (title) {
      document.title = title;
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    if (keywords) {
      upsertMeta('name', 'keywords', keywords);
    }

    upsertMeta('name', 'robots', robots);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertCanonical(canonicalUrl);
  }, [title, description, keywords, path, robots]);

  return null;
};

export default SEO;
