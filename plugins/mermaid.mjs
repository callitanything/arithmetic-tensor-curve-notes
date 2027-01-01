// Leave diagrams as <pre class="mermaid">; src/components/Footer.astro draws them in the browser.
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const walk = (node) => {
  for (const n of node.children ?? []) {
    if (n.type === 'code' && n.lang === 'mermaid') {
      n.type = 'html';
      n.value = `<pre class="mermaid" data-pagefind-ignore>${escape(n.value)}</pre>`;
    } else walk(n);
  }
};
export default () => walk;
