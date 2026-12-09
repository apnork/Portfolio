import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getMeta, OG_IMAGE } from '../data/seo';

const setTag = (selector, attr, value, create) => {
  let el = document.head.querySelector(selector);
  if (!el && create) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
};

/**
 * Keeps <title>, description, canonical and Open Graph tags in step with the route during client-side navigation.
 * The first paint already has the right tags: the prerender script writes them into each page's HTML from the same data.
 */
const RouteMeta = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    setTag('meta[name="description"]', 'content', meta.description);
    setTag('meta[property="og:title"]', 'content', meta.title);
    setTag('meta[property="og:description"]', 'content', meta.description);
    if (meta.canonical) {
      setTag('link[rel="canonical"]', 'href', meta.canonical, { tag: 'link', attrs: { rel: 'canonical' } });
      setTag('meta[property="og:url"]', 'content', meta.canonical);
    }
    setTag('meta[property="og:image"]', 'content', OG_IMAGE);
    setTag('meta[name="robots"]', 'content', meta.noindex ? 'noindex, follow' : 'index, follow', { tag: 'meta', attrs: { name: 'robots' } });
  }, [pathname]);

  return null;
};

export default RouteMeta;
