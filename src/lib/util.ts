const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base, e.g. url('/#people'). */
export const url = (path: string) => `${base}${path}`;

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Plain text with optional [label](https://link) Markdown links, as safe HTML. */
export const inlineLinks = (text: string) =>
  escapeHtml(text).replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
    (_m, label, href) => `<a href="${href}">${label}</a>`,
  );

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-10' -> 'Oct 2026' */
export const monthYear = (ym: string) => {
  const [y, m] = ym.split('-');
  return `${MONTHS[Number(m) - 1]} ${y}`;
};

export const initials = (name: string) => {
  const parts = name.trim().split(/\s+/);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
};

const LINK_LABELS: Record<string, string> = {
  dtu: 'DTU profile',
  website: 'Website',
  scholar: 'Google Scholar',
  orcid: 'ORCID',
  github: 'GitHub',
  linkedin: 'LinkedIn',
  bluesky: 'Bluesky',
  project: 'Project page',
};

export const linkLabel = (key: string) => LINK_LABELS[key] ?? key;
