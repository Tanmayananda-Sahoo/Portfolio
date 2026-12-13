// Loads every markdown file in src/writeups/ at build time.
// Each file starts with a small frontmatter block (title, date, platform, ...).
const modules = import.meta.glob('../writeups/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function parse(path, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const meta = {};
  let body = raw;
  if (match) {
    body = match[2];
    match[1].split(/\r?\n/).forEach((line) => {
      const i = line.indexOf(':');
      if (i === -1) return;
      meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    });
  }
  const slug = path.split('/').pop().replace(/\.md$/, '');
  return {
    slug,
    title: meta.title || slug,
    date: meta.date || '',
    year: (meta.date || '').slice(0, 4),
    platform: meta.platform || '',
    difficulty: meta.difficulty || '',
    tags: (meta.tags || '').split(',').map((t) => t.trim()).filter(Boolean),
    summary: meta.summary || '',
    draft: meta.draft === 'true',
    body,
  };
}

export const writeups = Object.entries(modules)
  .map(([path, raw]) => parse(path, raw))
  .filter((w) => !w.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export const getWriteup = (slug) => writeups.find((w) => w.slug === slug);
