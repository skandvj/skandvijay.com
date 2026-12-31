import type { ScopeMindContent } from './types';

export const SCOPEMIND_SEED: ScopeMindContent = {
  version: 1,
  tagline:
    'Essays and tools on product, AI systems, and building with clarity.',
  categories: [
    { id: 'product', label: 'Product' },
    { id: 'ai', label: 'AI' },
    { id: 'engineering', label: 'Engineering' },
    { id: 'tools', label: 'Tools' },
  ],
  blogs: [
    {
      id: 'recruitmind',
      title: 'Reimagining Recruitment with RecruitMind',
      excerpt:
        'Building an AI hiring agent for workflows and bias-free evaluation',
      image: '/images/recruitmind.png',
      externalUrl:
        'https://medium.com/@skandvj13/reimagining-recruitment-how-i-built-recruitmind-ai-agent-to-transform-the-broken-hiring-process-b5ab836e2212',
      date: 'Mar 2024',
      categoryId: 'ai',
      featured: true,
    },
    {
      id: 'spotify-mood',
      title: 'Enhancing Spotify with Mood-Based Features',
      excerpt: 'Product case study on mood-aware music discovery',
      image: '/images/spotify.png',
      externalUrl:
        'https://medium.com/@skandvj13/case-study-enhancing-spotify-user-engagement-with-a-mood-slider-feature-94cde45e5283',
      date: 'Feb 2024',
      categoryId: 'product',
      featured: true,
    },
    {
      id: 'notion-ai',
      title: "Notion AI's Untapped Opportunity",
      excerpt: 'How Notion can use AI as a real product differentiator',
      image: '/images/notion.png',
      externalUrl:
        'https://medium.com/@skandvj13/notion-ais-untapped-gold-mine-a-product-case-study-to-win-the-ai-productivity-war-a124e86e459a',
      date: 'Jan 2024',
      categoryId: 'product',
      featured: true,
    },
    {
      id: 'gap-risk',
      title: 'Eliminating Multi-Million Dollar Risk',
      excerpt:
        'Financial automation that cut payment delinquency at Gap Inc',
      image: '/images/ai.jpg',
      externalUrl:
        'https://medium.com/@skandvj13/case-study-how-i-built-a-financial-automation-tool-to-eliminate-a-multi-million-dollar-risk-at-fb394857afd2',
      date: 'Dec 2023',
      categoryId: 'engineering',
      featured: false,
    },
  ],
  tools: [],
  whatsNew: [
    {
      id: 'wn-recruitmind',
      title: 'Reimagining Recruitment with RecruitMind',
      blurb: 'New essay on building an AI hiring agent',
      date: 'Mar 2024',
      type: 'blog',
      link: 'https://medium.com/@skandvj13/reimagining-recruitment-how-i-built-recruitmind-ai-agent-to-transform-the-broken-hiring-process-b5ab836e2212',
    },
    {
      id: 'wn-spotify',
      title: 'Enhancing Spotify with Mood-Based Features',
      blurb: 'Product case study on mood-aware discovery',
      date: 'Feb 2024',
      type: 'blog',
      link: 'https://medium.com/@skandvj13/case-study-enhancing-spotify-user-engagement-with-a-mood-slider-feature-94cde45e5283',
    },
    {
      id: 'wn-notion',
      title: "Notion AI's Untapped Opportunity",
      blurb: 'How Notion can win the AI productivity war',
      date: 'Jan 2024',
      type: 'blog',
      link: 'https://medium.com/@skandvj13/notion-ais-untapped-gold-mine-a-product-case-study-to-win-the-ai-productivity-war-a124e86e459a',
    },
  ],
};

export function cloneSeed(): ScopeMindContent {
  return structuredClone(SCOPEMIND_SEED);
}
