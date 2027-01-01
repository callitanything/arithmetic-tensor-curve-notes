import GithubSlugger from 'github-slugger';
const text = (n) => n.value ?? (n.children ?? []).map(text).join('');
export default () => (tree) => {
  const s = new GithubSlugger();
  for (const n of tree.children) if (n.type === 'heading') n.data = { ...n.data, hProperties: { ...n.data?.hProperties, id: s.slug(text(n)) } };
};
