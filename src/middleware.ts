// KaTeX writes each formula as MathML with its TeX source and again as HTML, so a plain-text copy of
// a heading repeats it ("群 KKK"). Rewrite the copies in the table of contents and in the link labels.
// Pages under /en/, translated or not, are written with the links of the Japanese originals. Keep their
// readers under /en/ and replace the fragments of translated pages.
import { defineMiddleware } from 'astro:middleware';
import fragments from './english-fragments.json';

const mathml = /<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g;
const plain = (s: string) => s.replace(/<[^>]+>/g, '');
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

function englishLinks(html: string, page: string) {
  return html.replace(/(<a [^>]*?href=")([^"]*)"/g, (all, open, href) => {
    const [path, fragment] = href.split('#');
    if (path && (!path.startsWith(`${base}/`) || `${path}/`.startsWith(`${base}/en/`))) return all;
    const slug = path ? path.slice(base.length + 1).replace(/\/$/, '') || 'index' : page;
    const target = path && `${base}/en${path.slice(base.length)}`;
    if (!fragment) return `${open}${target}"`;
    const ids: Record<string, string> = (fragments as Record<string, Record<string, string>>)[slug] ?? {};
    const id = decodeURIComponent(fragment);
    return `${open}${target}#${ids[id] ?? fragment}"`;
  });
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  let html = await response.text();
  const path = context.url.pathname.slice(base.length + 1).replace(/\/$|(\/|^)index\.html$/, '');
  const english = path === 'en' || path.startsWith('en/');
  if (english) html = englishLinks(html, path.slice(3) || 'index');
  for (const [, id, inner] of [...html.matchAll(/<h[2-6] id="([^"]+)"[^>]*>([\s\S]*?)<\/h[2-6]>/g)]) {
    if (!inner.includes('class="katex"')) continue;
    const short = inner.replace(mathml, '').replaceAll(' aria-hidden="true"', '');
    const link = `<a [^>]*href="#${escape(id)}"[^>]*>`;
    html = html
      .replace(new RegExp(`(${link}<span [^>]*data-astro-cid[^>]*>)[^<]*`, 'g'), (_all, open) => open + short)
      .replace(new RegExp(`(${link}<span aria-hidden[\\s\\S]*?<span class="sr-only"[^>]*>)[^<]*`, 'g'), (_all, open) =>
        english ? `${open}Section titled “${plain(short)}”` : `${open}「${plain(short)}」へのリンク`);
  }
  html = html.replaceAll('<span class="katex-mathml">', '<span class="katex-mathml" data-pagefind-ignore>');
  return new Response(html, { status: response.status, headers: response.headers });
});
