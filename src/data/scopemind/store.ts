import { cloneSeed, SCOPEMIND_SEED } from './seed';
import type {
  ScopeMindContent,
  ScopeMindContentAdapter,
} from './types';

export const SCOPEMIND_STORAGE_KEY = 'scopemind_content_draft';
export const SCOPEMIND_CONTENT_VERSION = 1;

function isValidContent(value: unknown): value is ScopeMindContent {
  if (!value || typeof value !== 'object') return false;
  const c = value as ScopeMindContent;
  return (
    Array.isArray(c.categories) &&
    Array.isArray(c.blogs) &&
    Array.isArray(c.tools) &&
    Array.isArray(c.whatsNew) &&
    typeof c.tagline === 'string'
  );
}

function readDraft(): ScopeMindContent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(SCOPEMIND_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!isValidContent(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

/**
 * Local adapter: public site prefers a draft when present (admin preview),
 * otherwise serves committed seed. Export JSON from admin, commit seed, deploy
 * for everyone. Swap this module later for a remote backend adapter.
 */
export const localContentAdapter: ScopeMindContentAdapter = {
  getContent() {
    return readDraft() ?? cloneSeed();
  },

  saveContent(content: ScopeMindContent) {
    const next: ScopeMindContent = {
      ...content,
      version: SCOPEMIND_CONTENT_VERSION,
    };
    localStorage.setItem(SCOPEMIND_STORAGE_KEY, JSON.stringify(next));
  },

  resetContent() {
    localStorage.removeItem(SCOPEMIND_STORAGE_KEY);
    return cloneSeed();
  },

  hasDraft() {
    return readDraft() !== null;
  },
};

/** Active adapter — replace with supabaseAdapter when ready. */
export const contentAdapter: ScopeMindContentAdapter = localContentAdapter;

export function getContent(): ScopeMindContent {
  return contentAdapter.getContent();
}

export function saveContent(content: ScopeMindContent): void {
  contentAdapter.saveContent(content);
}

export function resetContent(): ScopeMindContent {
  return contentAdapter.resetContent();
}

export function hasDraft(): boolean {
  return contentAdapter.hasDraft();
}

/** Seed only (no localStorage) — for homepage when draft should not affect production copy. */
export function getPublishedContent(): ScopeMindContent {
  if (typeof window !== 'undefined' && localContentAdapter.hasDraft()) {
    return localContentAdapter.getContent();
  }
  return cloneSeed();
}

export function exportContentJson(content: ScopeMindContent): string {
  return JSON.stringify(content, null, 2);
}

export function parseContentJson(raw: string): ScopeMindContent {
  const parsed = JSON.parse(raw) as unknown;
  if (!isValidContent(parsed)) {
    throw new Error('Invalid ScopeMind content JSON');
  }
  return {
    ...parsed,
    version: parsed.version ?? SCOPEMIND_CONTENT_VERSION,
  };
}

export function downloadContentJson(content: ScopeMindContent): void {
  const blob = new Blob([exportContentJson(content)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'scopemind-content.json';
  a.click();
  URL.revokeObjectURL(url);
}

export { SCOPEMIND_SEED };
