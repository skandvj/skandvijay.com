export type ContentType = 'blog' | 'tool';

export interface Category {
  id: string;
  label: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  categoryId: string;
  image: string;
  externalUrl: string;
  featured?: boolean;
}

export interface Tool {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  downloadUrl: string;
  image?: string;
}

export interface WhatsNewItem {
  id: string;
  title: string;
  blurb: string;
  date: string;
  type: ContentType;
  link: string;
}

export interface ScopeMindContent {
  version: number;
  tagline: string;
  categories: Category[];
  blogs: BlogPost[];
  tools: Tool[];
  whatsNew: WhatsNewItem[];
}

export interface ScopeMindContentAdapter {
  getContent: () => ScopeMindContent;
  saveContent: (content: ScopeMindContent) => void;
  resetContent: () => ScopeMindContent;
  hasDraft: () => boolean;
}
