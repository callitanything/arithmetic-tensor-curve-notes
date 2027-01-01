// KaTeX writes each formula as MathML with its TeX source and again as HTML, so a plain-text copy of
// a heading repeats it ("群 KKK"). Rewrite the copies in the table of contents and in the link labels.
import { defineMiddleware } from 'astro:middleware';

const mathml = /<span class="katex-mathml">[\s\S]*?<\/math><\/span>/g;
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export const onRequest = defineMiddleware(async (_, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  let html = await response.text();
  for (const [, id, inner] of [...html.matchAll(/<h[2-6] id="([^"]+)"[^>]*>([\s\S]*?)<\/h[2-6]>/g)]) {
    if (!inner.includes('class="katex"')) continue;
    const short = inner.replace(mathml, '').replaceAll(' aria-hidden="true"', '');
    const link = `<a [^>]*href="#${escape(id)}"[^>]*>`;
    html = html
      .replace(new RegExp(`(${link}<span [^>]*data-astro-cid[^>]*>)[^<]*`, 'g'), (_all, open) => open + short)
      .replace(new RegExp(`(${link}<span aria-hidden[\\s\\S]*?<span class="sr-only"[^>]*>)[^<]*`, 'g'), (_all, open) =>
        `${open}「${short.replace(/<[^>]+>/g, '')}」へのリンク`);
  }
  html = html.replaceAll('<span class="katex-mathml">', '<span class="katex-mathml" data-pagefind-ignore>');
  return new Response(html, { status: response.status, headers: response.headers });
});
