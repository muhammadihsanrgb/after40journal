export const SITE = {
  title: 'After 40 Journal',
  tagline: 'Plain-talk notes on energy, prostate and staying useful after 40.',
  url: 'https://after40journal.com',
  author: 'The After 40 Journal Desk',
  authorBio:
    'Written and edited by the After 40 Journal desk. Every article is checked against primary research and reviewed for plain-language clarity before it goes live.',
  disclosure:
    'Affiliate disclosure: some links on this site are affiliate links. If you buy through them we may earn a commission at no extra cost to you. We only link to products we would consider ourselves.',
};

export const TOPICS = [
  { slug: 'energy', label: 'Energy', blurb: 'Fatigue, sleep and the ordinary inputs that move them.' },
  { slug: 'prostate', label: 'Prostate', blurb: 'Night trips, urinary changes and when to get checked.' },
  { slug: 'hormones', label: 'Hormones & Labs', blurb: 'Testosterone, blood sugar and reading your own numbers.' },
  { slug: 'guides', label: 'Guides', blurb: 'How to evaluate a product before you spend money.' },
];

/** Reading time from a markdown body, ~220 words per minute. */
export function readingTime(body: string): number {
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
