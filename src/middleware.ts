// KaTeX writes each formula as MathML with its TeX source and again as HTML, so a plain-text copy of
// a heading repeats it ("群 KKK"). Rewrite the copies in the table of contents and in the link labels.
// Both languages are written with the links of the Japanese originals. Japanese pages need the prefix
// /ja/, and English pages need the fragments of the English headings.
import { defineMiddleware } from 'astro:middleware';
import fragments from './english-fragments.json';

const mathml = /<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g;
const plain = (s: string) => s.replace(/<[^>]+>/g, '');
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

function localLinks(html: string, page: string, japanese: boolean) {
  return html.replace(/(<a [^>]*?href=")([^"]*)"/g, (all, open, href) => {
    // The link of PageTitle.astro leads to the other language on purpose.
    if (open.includes('hreflang=')) return all;
    const [path, fragment] = href.split('#');
    if (path && !path.startsWith(`${base}/`)) return all;
    const prefixed = `${path}/`.startsWith(`${base}/ja/`);
    if (japanese) return path && !prefixed ? `${open}${base}/ja${href.slice(base.length)}"` : all;
    if (!fragment || prefixed) return all;
    const slug = path ? path.slice(base.length + 1).replace(/\/$/, '') || 'index' : page;
    const ids: Record<string, string> = (fragments as Record<string, Record<string, string>>)[slug] ?? {};
    return `${open}${path}#${ids[decodeURIComponent(fragment)] ?? fragment}"`;
  });
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  let html = await response.text();
  const path = context.url.pathname.slice(base.length + 1).replace(/\/$|(\/|^)index\.html$/, '');
  const japanese = path === 'ja' || path.startsWith('ja/');
  html = localLinks(html, path || 'index', japanese);
  for (const [, id, inner] of [...html.matchAll(/<h[2-6] id="([^"]+)"[^>]*>([\s\S]*?)<\/h[2-6]>/g)]) {
    if (!inner.includes('class="katex"')) continue;
    const short = inner.replace(mathml, '').replaceAll(' aria-hidden="true"', '');
    const link = `<a [^>]*href="#${escape(id)}"[^>]*>`;
    html = html
      .replace(new RegExp(`(${link}<span [^>]*data-astro-cid[^>]*>)[^<]*`, 'g'), (_all, open) => open + short)
      .replace(new RegExp(`(${link}<span aria-hidden[\\s\\S]*?<span class="sr-only"[^>]*>)[^<]*`, 'g'), (_all, open) =>
        japanese ? `${open}「${plain(short)}」へのリンク` : `${open}Section titled “${plain(short)}”`);
  }
  html = html.replaceAll('<span class="katex-mathml">', '<span class="katex-mathml" data-pagefind-ignore>');
  return new Response(html, { status: response.status, headers: response.headers });
});
