import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type SeoConfig = {
  title: string;
  description: string;
  path: string;
  type?: string;
};

const SITE = 'https://skandvijay.com';

const ROUTES: Record<string, SeoConfig> = {
  '/': {
    path: '/',
    title: 'Skand Vijay | AI Systems and Infrastructure | CMU',
    description:
      'Skand Vijay is founder of Protograms and The ScopeMind — founding engineer, founding member, and CEO. Software engineer and Carnegie Mellon University (CMU) MISM graduate in Pittsburgh. Building developer infrastructure, agentic AI, and 0→1 products.',
    type: 'profile',
  },
  '/scopemind': {
    path: '/scopemind',
    title:
      'The ScopeMind by Skand Vijay — Founder & CEO | Essays & Tools on Product, AI & Engineering',
    description:
      'The ScopeMind is founded and led by Skand Vijay (Founder & CEO). Essays and downloadable tools on product, AI systems, and engineering from a CMU-trained founding engineer.',
    type: 'website',
  },
};

function upsertMeta(
  selector: string,
  attrs: Record<string, string>,
  content: string
) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(
    `link[rel="${rel}"]`
  ) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Invisible SEO head manager — updates document title/meta per route.
 * Renders nothing in the UI.
 */
const SeoHead = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const config = ROUTES[pathname] ?? ROUTES['/'];
    const url = `${SITE}${config.path === '/' ? '/' : config.path}`;

    document.title = config.title;

    upsertMeta('meta[name="description"]', { name: 'description' }, config.description);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, config.title);
    upsertMeta(
      'meta[property="og:description"]',
      { property: 'og:description' },
      config.description
    );
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, url);
    upsertMeta(
      'meta[property="og:type"]',
      { property: 'og:type' },
      config.type ?? 'website'
    );
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, config.title);
    upsertMeta(
      'meta[name="twitter:description"]',
      { name: 'twitter:description' },
      config.description
    );
    upsertLink('canonical', url);
  }, [pathname]);

  return null;
};

export default SeoHead;
