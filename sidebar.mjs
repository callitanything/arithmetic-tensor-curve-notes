// Menu labels are the page titles without subtitles and words that the group name repeats.
// Keep each one understandable on its own. Each label is [Japanese, English].
// The order here also decides the chapter numbers and the "next page" links.
const chapters = [
  [['はじめに', 'Getting started'], 'introduction', {
    introduction: ['序論: 数論的テンソル曲線と Langlands 対応', 'Introduction'],
    'user-guide': ['数論的テンソル曲線のユーザーガイド', 'User guide'],
    outlook: ['数論的テンソル曲線の展望', 'Outlook'],
  }],
  [['主張されている定理', 'Claimed theorems'], 'claims', {
    papers: ['論文で主張されている定理', 'Theorems claimed in the papers'],
    'lean-openai': ['Lean で形式化された主張', 'Claims formalized in Lean'],
  }],
  [['Langlands 予想の歴史', 'History of the conjectures'], 'history', {
    'number-fields': ['数体の Langlands 予想', 'Number fields'],
    'function-fields': ['関数体の Langlands 予想', 'Function fields'],
    'local-fields': ['局所 Langlands 予想', 'Local Langlands conjecture'],
    geometric: ['幾何学的 Langlands 予想', 'Geometric Langlands conjecture'],
    'relative-langlands': ['相対 Langlands 双対性', 'Relative Langlands duality'],
    'three-manifolds': ['3 次元多様体の Langlands 双対性', 'Langlands duality for 3-manifolds'],
    variants: ['さまざまな Langlands 対応', 'Variants of the correspondence'],
    'since-2026-11': ['2026 年 11 月以降の発展', 'Developments since November 2026'],
  }],
  [['背景知識', 'Background'], 'background', {
    'automorphic-and-galois': ['保型表現と Galois 表現', 'Automorphic and Galois representations'],
    'motives-and-fontaine-mazur': ['モチーフと Fontaine–Mazur 予想', 'Motives and Fontaine–Mazur'],
    'taylor-wiles': ['Taylor–Wiles の方法', 'The Taylor–Wiles method'],
    'bundles-and-hecke': ['束のモジュライと Hecke modification', 'Bundles and Hecke modifications'],
    shtukas: ['shtuka', 'Shtukas'],
    'riemann-hypotheses': ['Riemann 予想の種類', 'Kinds of Riemann hypothesis'],
    'weil-and-stepanov': ['有限体上の曲線の Riemann 予想', 'Riemann hypothesis for curves'],
    'arithmetic-tensor-geometry': ['数論的テンソル幾何', 'Arithmetic tensor geometry'],
    'proofs-of-rh-2026': ['ζ の Riemann 予想の証明（2026 年）', 'Riemann hypothesis for ζ (2026)'],
    'knots-and-primes': ['結び目と素数の類似', 'Knots and primes'],
    'spec-z-as-a-curve': ['Spec Z を曲線とみなす構想', 'Viewing Spec Z as a curve'],
    'rational-points-and-l-functions': ['楕円曲線の有理点と L 関数の特殊値', 'Rational points and L-values'],
    periods: ['周期と超越数', 'Periods and transcendence'],
  }],
  [['証明の概要', 'Overview of the proofs'], 'proof-overview', {
    strategy: ['Langlands 対応の証明戦略', 'Strategy of the proof'],
    'after-langlands': ['Langlands 対応以後の論文', 'After the correspondence'],
  }],
  [['数論的テンソル曲線', 'The arithmetic tensor curve'], 'arithmetic-tensor-curve', {
    notation: ['記号と用語', 'Notation and terms'],
    curve: ['数論的テンソル曲線の性質', 'Properties of the curve'],
    'points-from-sections': ['切断による点の復元', 'Recovering points from sections'],
    construction: ['数論的テンソル曲線の構成', 'Construction of the curve'],
    'local-langlands-groups': ['局所 Langlands 群と点の固定群', 'Local Langlands groups'],
    'harmonic-forms': ['調和形式と L 関数の零点', 'Harmonic forms and zeros'],
  }],
  [['Langlands 対応', 'The Langlands correspondence'], 'langlands-correspondence', {
    'cusp-forms': ['カスプ形式と Langlands 対応', 'Cusp forms'],
    'galois-representations': ['Galois 表現と同変局所系', 'Galois representations'],
    'global-langlands-group': ['大域 Langlands 群の一意性と構造', 'The global Langlands group'],
  }],
  [['表現の拡大と Selmer 群', 'Extensions and Selmer groups'], 'extensions-and-selmer-groups', {
    notation: ['記号と用語', 'Notation and terms'],
    'selmer-groups': ['Selmer 群と零点の位数', 'Selmer groups and orders of zeros'],
    'higgs-bundles': ['Higgs 束と表現の拡大', 'Higgs bundles and extensions'],
  }],
  [['高さと特殊値', 'Heights and special values'], 'heights-and-special-values', {
    heights: ['有理点の高さと調和形式', 'Heights and harmonic forms'],
    'special-values': ['L 関数の主要項と行列式', 'Leading terms and determinants'],
  }],
  [['幾何的起源', 'Geometric origin'], 'geometric-origin', {
    'irreducible-representations': ['既約な Galois 表現の幾何的起源', 'Irreducible representations'],
    'extensions-and-cycles': ['Galois 表現の拡大とサイクル', 'Extensions and cycles'],
  }],
  [['一般の簡約群', 'Reductive groups'], 'reductive-groups', {
    temperedness: ['一般の簡約群の緩増加性', 'Temperedness'],
    'functoriality-and-multiplicity': ['関手性と保型表現の重複度', 'Functoriality and multiplicity'],
    'exceptional-groups': ['F4 型と E 型の群の関手性', 'Groups of types F4 and E'],
    'poisson-summation': ['保型形式の移送と整数点の個数', 'Transfer and integral points'],
  }],
  [['整係数と p 進係数', 'Integral and p-adic theory'], 'integral-and-p-adic', {
    'local-correspondence': ['p 進係数の局所対応', 'Local correspondence'],
    'locally-symmetric-spaces': ['局所対称空間の整係数コホモロジー', 'Locally symmetric spaces'],
    eigenvarieties: ['完備コホモロジーと eigenvariety', 'Eigenvarieties'],
    'shimura-varieties': ['志村多様体のコホモロジー', 'Shimura varieties'],
  }],
  [['周期', 'Periods'], 'periods', {
    'periods-of-the-curve': ['数論的テンソル曲線の周期', 'Periods of the curve'],
    'euler-constant': ['Euler 定数と L 関数の展開係数', 'Euler\'s constant'],
    'p-adic-coefficients': ['p 進 L 関数の展開係数', 'p-adic L-functions'],
  }],
  [['付録: constantterm/gln', 'Appendix: constantterm/gln'], 'constantterm-gln', {
    notation: ['記号と Lean の識別子', 'Notation and Lean identifiers'],
    claims: ['主張されている定理の一覧', 'Claimed theorems'],
    strategy: ['証明戦略', 'Strategy of the proof'],
    codebase: ['Lean コードの構成', 'Structure of the Lean code'],
    'riemann-hypothesis': ['ζ の Riemann 予想の証明', 'The Riemann hypothesis for ζ'],
  }],
];

const item = ([ja, label], rest) => ({ label, translations: { ja }, ...rest });

const sidebar = [
  item(['ホーム', 'Home'], { slug: 'index' }),
  ...chapters.map(([labels, directory, pages], i) =>
    item(directory === 'constantterm-gln' ? labels : labels.map((x) => `${i + 1}. ${x}`), {
      collapsed: i > 0,
      items: Object.entries(pages).map(([page, names]) => item(names, { slug: `${directory}/${page}` })),
    }),
  ),
  item(['記号表', 'Notation'], { slug: 'notation' }),
  item(['参考文献', 'References'], { slug: 'references' }),
  item(['このサイトについて', 'About this site'], { slug: 'about' }),
];

export default sidebar;
export const slugs = sidebar.flatMap((x) => x.items ?? x).map((x) => (x.slug === 'index' ? '' : x.slug));
