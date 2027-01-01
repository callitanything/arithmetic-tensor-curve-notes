// Keep compounds such as "$L$-function" on one line. Browsers may break them after the hyphen.
const walk = (node) => {
  const out = [];
  for (const n of node.children ?? []) {
    const previous = out.at(-1);
    const suffix = n.type === 'text' && previous?.type === 'inlineMath' && n.value.match(/^-[\p{L}\d]+/u)?.[0];
    if (suffix) {
      out[out.length - 1] = {
        type: 'mathCompound',
        data: { hName: 'span', hProperties: { className: ['math-compound'] } },
        children: [previous, { type: 'text', value: suffix }],
      };
      out.push({ ...n, value: n.value.slice(suffix.length) });
    } else {
      walk(n);
      out.push(n);
    }
  }
  if (node.children) node.children = out;
};
export default () => walk;
