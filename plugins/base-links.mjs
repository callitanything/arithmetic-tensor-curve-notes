// Astro does not add `base` to links written in Markdown.
const walk = (node, f) => { f(node); (node.children ?? []).forEach((c) => walk(c, f)); };
export default ({ base }) => (tree) =>
  walk(tree, (n) => {
    if (n.type === 'link' && n.url.startsWith('/')) n.url = base.replace(/\/$/, '') + n.url;
  });
