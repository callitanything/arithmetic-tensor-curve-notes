// Menu labels are the page titles without subtitles and words that the group name repeats.
// Keep each one understandable on its own.
// The order here also decides the chapter numbers and the "next page" links.
const chapters = [
  ['はじめに', 'introduction', {
    introduction: '序論: 数論的テンソル曲線と Langlands 対応',
    'user-guide': '数論的テンソル曲線のユーザーガイド',
    outlook: '数論的テンソル曲線の展望',
  }],
  ['主張されている定理', 'claims', {
    papers: '論文で主張されている定理',
    'lean-openai': 'Lean で形式化された主張',
  }],
  ['Langlands 予想の歴史', 'history', {
    'number-fields': '数体の Langlands 予想',
    'function-fields': '関数体の Langlands 予想',
    'local-fields': '局所 Langlands 予想',
    geometric: '幾何学的 Langlands 予想',
    'relative-langlands': '相対 Langlands 双対性',
    'three-manifolds': '3 次元多様体の Langlands 双対性',
    variants: 'さまざまな Langlands 対応',
    'since-2026-11': '2026 年 11 月以降の発展',
  }],
  ['背景知識', 'background', {
    'automorphic-and-galois': '保型表現と Galois 表現',
    'motives-and-fontaine-mazur': 'モチーフと Fontaine–Mazur 予想',
    'taylor-wiles': 'Taylor–Wiles の方法',
    'bundles-and-hecke': '束のモジュライと Hecke modification',
    shtukas: 'shtuka',
    'riemann-hypotheses': 'Riemann 予想の種類',
    'weil-and-stepanov': '有限体上の曲線の Riemann 予想',
    'arithmetic-tensor-geometry': '数論的テンソル幾何',
    'proofs-of-rh-2026': 'ζ の Riemann 予想の証明（2026 年）',
    'knots-and-primes': '結び目と素数の類似',
    'spec-z-as-a-curve': 'Spec Z を曲線とみなす構想',
    'rational-points-and-l-functions': '楕円曲線の有理点と L 関数の特殊値',
    periods: '周期と超越数',
  }],
  ['証明の概要', 'proof-overview', {
    strategy: 'Langlands 対応の証明戦略',
    'after-langlands': 'Langlands 対応以後の論文',
  }],
  ['数論的テンソル曲線', 'arithmetic-tensor-curve', {
    notation: '記号と用語',
    curve: '数論的テンソル曲線の性質',
    'points-from-sections': '切断による点の復元',
    construction: '数論的テンソル曲線の構成',
    'local-langlands-groups': '局所 Langlands 群と点の固定群',
    'harmonic-forms': '調和形式と L 関数の零点',
  }],
  ['Langlands 対応', 'langlands-correspondence', {
    'cusp-forms': 'カスプ形式と Langlands 対応',
    'galois-representations': 'Galois 表現と同変局所系',
    'global-langlands-group': '大域 Langlands 群の一意性と構造',
  }],
  ['表現の拡大と Selmer 群', 'extensions-and-selmer-groups', {
    notation: '記号と用語',
    'selmer-groups': 'Selmer 群と零点の位数',
    'higgs-bundles': 'Higgs 束と表現の拡大',
  }],
  ['高さと特殊値', 'heights-and-special-values', {
    heights: '有理点の高さと調和形式',
    'special-values': 'L 関数の主要項と行列式',
  }],
  ['幾何的起源', 'geometric-origin', {
    'irreducible-representations': '既約な Galois 表現の幾何的起源',
    'extensions-and-cycles': 'Galois 表現の拡大とサイクル',
  }],
  ['一般の簡約群', 'reductive-groups', {
    temperedness: '一般の簡約群の緩増加性',
    'functoriality-and-multiplicity': '関手性と保型表現の重複度',
    'exceptional-groups': 'F4 型と E 型の群の関手性',
    'poisson-summation': '保型形式の移送と整数点の個数',
  }],
  ['整係数と p 進係数', 'integral-and-p-adic', {
    'local-correspondence': 'p 進係数の局所対応',
    'locally-symmetric-spaces': '局所対称空間の整係数コホモロジー',
    eigenvarieties: '完備コホモロジーと eigenvariety',
    'shimura-varieties': '志村多様体のコホモロジー',
  }],
  ['周期', 'periods', {
    'periods-of-the-curve': '数論的テンソル曲線の周期',
    'euler-constant': 'Euler 定数と L 関数の展開係数',
    'p-adic-coefficients': 'p 進 L 関数の展開係数',
  }],
  ['付録: constantterm/gln', 'constantterm-gln', {
    notation: '記号と Lean の識別子',
    claims: '主張されている定理の一覧',
    strategy: '証明戦略',
    codebase: 'Lean コードの構成',
    'riemann-hypothesis': 'ζ の Riemann 予想の証明',
  }],
];

export default [
  { label: 'ホーム', slug: 'index' },
  ...chapters.map(([label, directory, pages], i) => ({
    label: label.startsWith('付録') ? label : `${i + 1}. ${label}`,
    collapsed: i > 0,
    items: Object.entries(pages).map(([page, name]) => ({ label: name, slug: `${directory}/${page}` })),
  })),
  { label: '記号表', slug: 'notation' },
  { label: '参考文献', slug: 'references' },
  { label: 'このサイトについて', slug: 'about' },
];
