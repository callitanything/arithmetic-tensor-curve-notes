---
title: "数体上の一般線形群の Langlands 対応の勉強ノート"
---

2026 年の末に、数体上の $\mathrm{GL}_n$ の Langlands 対応、Ramanujan 予想、Grand Riemann 予想などの証明を主張する成果が 2 つ公開された。

- **[OpenAI 連作 "The arithmetic tensor curve"](https://github.com/openai/math/tree/a2bbc6fd79/preprints/The-arithmetic-tensor-curve-December-30-2026)**（2026-12-31、論文 39 本と Lean コード）: 数体に、素点が閉軌道や固定点として現れる**数論的テンソル曲線**（arithmetic tensor curve） $\mathcal C_F$ を付随させ、保型表現を $\mathcal C_F$ 上の同変局所系に対応させる。
- **[constantterm/gln](https://github.com/constantterm/gln)**（2026-12-29、匿名、Lean コードだけ。以下 [[constantterm26]](/references/#constantterm26)）: 素数を閉軌道とみなす別の証明。

このノートは OpenAI 連作を中心に、主張の一覧・歴史・用語・証明の流れ・文献をまとめる。[[constantterm26]](/references/#constantterm26) は比較の対象とし、付録 [constantterm/gln で主張されている定理の一覧](/constantterm-gln/claims/) にまとめる。

**検査の状況（2027-01-01 時点）**: どちらの証明も、数学者による査読の報告はない。[[constantterm26]](/references/#constantterm26) は、第三者による Lean の検査の多くに合格している。OpenAI 連作の Lean コードには、第三者の検査の報告が見つかっていない。形式化された主張が、名前のとおりの古典的な予想と一致するかは、どちらも確定していない。

## 構成

### 序論と主張

| ページ | 内容 |
|---|---|
| [序論: 数論的テンソル曲線と Langlands 対応](/introduction/introduction/) | 序論: 数論的テンソル曲線と Langlands 対応の関係、有限体上の曲線との対応、検証の状況 |
| [数論的テンソル曲線のユーザーガイド](/introduction/user-guide/) | 数論的テンソル曲線のユーザーガイド: 何に使えるか、どこまで示されているか、使うときの注意 |
| [数論的テンソル曲線を底空間とする数論の展望](/introduction/outlook/) | 数論的テンソル曲線を底空間とする数論の展望: 層コホモロジー、標準的な構成、代数幾何、幾何学的 Langlands 対応、数論的位相幾何と、不足している理論 |
| [論文で主張されている定理](/claims/papers/) | OpenAI の**論文**で主張されている定理 |
| [OpenAI の Lean で形式化された主張](/claims/lean-openai/) | OpenAI の **Lean** で形式化された主張と、論文との違い |

### Langlands 予想の歴史

| ページ | 内容 |
|---|---|
| [数体の Langlands 予想の歴史](/history/number-fields/) | Langlands 予想の歴史: 数体 |
| [関数体の Langlands 予想の歴史](/history/function-fields/) | Langlands 予想の歴史: 関数体 |
| [局所 Langlands 予想の歴史](/history/local-fields/) | 局所 Langlands 予想の歴史 |
| [幾何学的 Langlands 予想の歴史](/history/geometric/) | Langlands 予想の歴史: 幾何学的 Langlands 予想 |
| [相対 Langlands 双対性](/history/relative-langlands/) | 相対 Langlands 双対性: 周期と $L$ 関数の関係、双対なハミルトン空間 |
| [3 次元多様体の Langlands 双対性と Donaldson–Thomas 理論](/history/three-manifolds/) | 3 次元多様体の Langlands 双対性（3d Langlands）、skein 加群、Donaldson–Thomas 理論 |
| [さまざまな Langlands 対応](/history/variants/) | さまざまな Langlands 対応の一覧 |
| [各種の Riemann 予想と Langlands 予想に関する 2026 年 11 月以降の発展](/history/since-2026-11/) | 2026 年 11 月以降の発展（Alpöge、OpenAI、匿名の [[constantterm26]](/references/#constantterm26)、数論的テンソル曲線） |

### 背景知識: Langlands 対応の用語

| ページ | 内容 |
|---|---|
| [保型表現と Galois 表現](/background/automorphic-and-galois/) | 保型表現、Satake パラメータ、Galois 表現、 $L$ 群、相互律と関手性 |
| [モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/) | モチーフと Galois 表現の関係、Fontaine–Mazur 予想 |
| [Taylor–Wiles の方法](/background/taylor-wiles/) | Taylor–Wiles の方法と、Langlands 対応の中での位置づけ |
| [束のモジュライと Hecke modification](/background/bundles-and-hecke/) | $G$ 束のモジュライ、Hecke modification、幾何的 Satake、Hecke 固有層 |
| [shtuka](/background/shtukas/) | shtuka とは何か。数体で定義が難しい理由 |

### 背景知識: Riemann 予想とその証明の道具

| ページ | 内容 |
|---|---|
| [Riemann 予想の種類](/background/riemann-hypotheses/) | Riemann 予想の種類: ζ、Dirichlet、Dedekind、Hecke、Grand と、有限体上の類似 |
| [有限体上の曲線の Riemann 予想: Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/) | 有限体上の曲線の Riemann 予想の 2 つの証明: Weil の方法と Stepanov–Bombieri の方法 |
| [数論的テンソル幾何: 行列積の計算量から数体へ](/background/arithmetic-tensor-geometry/) | 数論的テンソル幾何: 行列積の計算量、漸近スペクトル、テンソルネットワーク、整数の可除性 |
| [2026 年に発表された ζ の Riemann 予想の証明](/background/proofs-of-rh-2026/) | 2026 年に発表された ζ の Riemann 予想の証明: OpenAI 連作の前提になる [[ERH26]](/references/#erh26) の考え方と、他の方法との比較 |

### 背景知識: 数体を幾何とみなす構想

| ページ | 内容 |
|---|---|
| [結び目と素数の類似](/background/knots-and-primes/) | 結び目と素数の類似（数論的位相幾何） |
| [Spec Z を曲線とみなす構想: 一元体から数論的テンソル曲線まで](/background/spec-z-as-a-curve/) | $\mathop{\mathrm{Spec}}\mathbb Z$ を曲線とみなす構想: 一元体、Connes–Consani のアデール類空間、Deninger の力学系、綜合的交叉理論、数論的テンソル曲線との比較 |

### 背景知識: 有理点、特殊値、周期

| ページ | 内容 |
|---|---|
| [楕円曲線の有理点と L 関数の特殊値](/background/rational-points-and-l-functions/) | 楕円曲線の有理点と $L$ 関数の特殊値: 合同数の問題、有理点の高さ、Birch–Swinnerton-Dyer 予想、Bloch–Kato 予想までの研究史 |
| [周期と超越数](/background/periods/) | 周期の定義と例、周期の間の関係についての予想、Schanuel 予想 |

### OpenAI 連作: 数論的テンソル曲線の構成と Langlands 対応

| ページ | 内容 |
|---|---|
| [全体の証明戦略](/proof-overview/strategy/) | OpenAI 連作の証明戦略: 数論的テンソル曲線、調和形式、カスプ形式の順に進む証明の流れと、前提となる定理 |
| [数論的テンソル曲線の性質](/arithmetic-tensor-curve/curve/) | 数論的テンソル曲線 $\mathcal C_F$ の性質: 閉軌道、被覆、2 次体の例。記号は [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) |
| [切断による点の復元](/arithmetic-tensor-curve/points-from-sections/) | 切断から点を復元する考え方。多項式と整数行列の例 |
| [数論的テンソル曲線の構成](/arithmetic-tensor-curve/construction/) | 数論的テンソル曲線 $\mathcal C_F$ の構成: tensor price、切断の体系、次数の公式、群と空間 |
| [局所 Langlands 群: 数論的テンソル曲線の点の固定群](/arithmetic-tensor-curve/local-langlands-groups/) | 局所 Langlands 群が、 $\mathcal C_F$ の点の固定群として現れること |
| [調和形式と L 関数の零点](/arithmetic-tensor-curve/harmonic-forms/) | 調和 1 形式の Hilbert 空間と、 $L$ 関数の零点 |
| [カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/) | カスプ保型表現と、数論的テンソル曲線上の同変局所系の対応 |
| [Galois 表現と同変局所系の対応](/langlands-correspondence/galois-representations/) | 幾何的な Galois 表現と、数論的テンソル曲線上の同変局所系の対応。重みモノドロミー予想を含む |
| [大域 Langlands 群の一意性と構造](/langlands-correspondence/global-langlands-group/) | 大域 Langlands 群 $Z_F$ が構成の選択によらないことと、Weil 群への射影の核の構造 |

### OpenAI 連作: Langlands 対応以後

| ページ | 内容 |
|---|---|
| [Langlands 対応以後の論文の全体像](/proof-overview/after-langlands/) | 論文 IX〜XXIX が扱う問いと、論文どうしの依存関係 |
| [Selmer 群と L 関数の零点の位数](/extensions-and-selmer-groups/selmer-groups/) | $L$ 関数の零点の位数と、Selmer 群の次元。Birch–Swinnerton-Dyer 予想の階数の部分を含む。記号は [記号と用語: 表現の拡大、高さ、幾何的起源](/extensions-and-selmer-groups/notation/) |
| [Higgs 束と表現の拡大](/extensions-and-selmer-groups/higgs-bundles/) | 半単純でない Galois 表現と、数論的テンソル曲線上の Higgs 束、対数的接続の対応 |
| [有理点の高さと調和形式](/heights-and-special-values/heights/) | 有理点に対応する調和形式の長さと Néron–Tate の高さ。中心の零点の分裂 |
| [L 関数の主要項と行列式](/heights-and-special-values/special-values/) | $L$ 関数の主要項の、行列式と体積による表示。Artin 表現と Hecke 指標では、符号と偏角も扱う |
| [既約な Galois 表現の幾何的起源](/geometric-origin/irreducible-representations/) | 既約な Galois 表現を代数多様体から得る問題。Fontaine–Mazur 予想の一部の場合 |
| [Galois 表現の拡大とサイクル](/geometric-origin/extensions-and-cycles/) | Galois 表現の拡大を代数多様体の対から得る問題と、Selmer 群の元を代数的サイクルから得る問題 |
| [一般の簡約群の緩増加性](/reductive-groups/temperedness/) | 一般の簡約群の保型表現が緩増加になる条件。Saito–Kurokawa 型の例 |
| [関手性と保型表現の重複度](/reductive-groups/functoriality-and-multiplicity/) | 古典型の群と $G_2$ への関手性、離散スペクトルの重複度の公式、カスプ性 |
| [F4 型と E 型の群の関手性と重み](/reductive-groups/exceptional-groups/) | $F_4$ 型と $E$ 型の群への関手性の、 $E_8$ への帰着と、重複度の公式の重み |
| [保型形式の移送と整数点の個数](/reductive-groups/poisson-summation/) | Poisson 和公式による保型形式の移送と、整数点の個数から $L$ 関数の零点を復元する方程式 |
| [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) | $p$ 進体上の群の、 $p$ 冪で消える表現と、Galois 表現のスタック上の層の対応 |
| [局所対称空間の整係数コホモロジー](/integral-and-p-adic/locally-symmetric-spaces/) | $\mathrm{GL}_n$ の局所対称空間の、捩れを含むコホモロジー。法 $p$ の Galois 表現が現れるレベル |
| [完備コホモロジーと eigenvariety](/integral-and-p-adic/eigenvarieties/) | 完備コホモロジーの Hecke 固有空間と、eigenvariety の次元 |
| [志村多様体のコホモロジー](/integral-and-p-adic/shimura-varieties/) | 志村多様体のコホモロジーへの Galois 作用と Hecke 作用 |
| [数論的テンソル曲線の周期](/periods/periods-of-the-curve/) | 数論的テンソル曲線から得られる周期: 周期の間の代数的な関係と、構成の選択への依存 |
| [Euler 定数と L 関数の展開係数](/periods/euler-constant/) | Euler 定数の超越性と、 $L$ 関数の主要項の次の係数 |
| [p 進 L 関数の展開係数](/periods/p-adic-coefficients/) | $p$ 進 $L$ 関数の展開係数の決定と独立性 |

### 付録: constantterm/gln

| ページ | 内容 |
|---|---|
| [constantterm/gln で主張されている定理の一覧](/constantterm-gln/claims/) | [[constantterm26]](/references/#constantterm26) の **Lean コード**の主張と、検査の状況。記号は [constantterm/gln の記号と Lean の識別子](/constantterm-gln/notation/) |
| [constantterm/gln の証明戦略](/constantterm-gln/strategy/) | [[constantterm26]](/references/#constantterm26) の証明戦略。関手性など（A）、Riemann 予想と被覆の理論（B）、Galois 表現（C） |
| [constantterm/gln の Lean コードの構成](/constantterm-gln/codebase/) | [[constantterm26]](/references/#constantterm26) の Lean コードの構成。定義や定理の場所、探し方 |
| [constantterm/gln の ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/) | [[constantterm26]](/references/#constantterm26) の、ζ の Riemann 予想の証明 |

### 記号と文献

| ページ | 内容 |
|---|---|
| [記号表](/notation/) | 記号表。文脈によって意味が変わる記号を含む |
| [参考文献一覧](/references/) | 参考文献一覧 |

## 読む順

最初に [序論](/introduction/introduction/) を読む。用語が分からない箇所は飛ばしてよい。

**証明の考え方を先に知りたい場合**

1. [Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/)、[数論的テンソル幾何](/background/arithmetic-tensor-geometry/)、[2026 年に発表された ζ の Riemann 予想の証明](/background/proofs-of-rh-2026/)（論文の前提になる定理）
2. [Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)
3. [全体の証明戦略](/proof-overview/strategy/)
4. [数論的テンソル曲線の性質](/arithmetic-tensor-curve/curve/)、[切断による点の復元](/arithmetic-tensor-curve/points-from-sections/)、[数論的テンソル曲線の構成](/arithmetic-tensor-curve/construction/)、[局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/)、[調和形式](/arithmetic-tensor-curve/harmonic-forms/)
5. [カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/)、[Galois 表現との対応](/langlands-correspondence/galois-representations/)、[大域 Langlands 群](/langlands-correspondence/global-langlands-group/)
6. [Langlands 対応以後の論文の全体像](/proof-overview/after-langlands/)、[Selmer 群と零点の位数](/extensions-and-selmer-groups/selmer-groups/)、[Higgs 束と表現の拡大](/extensions-and-selmer-groups/higgs-bundles/)、[有理点の高さ](/heights-and-special-values/heights/)、[L 関数の主要項](/heights-and-special-values/special-values/)
7. [既約な Galois 表現の幾何的起源](/geometric-origin/irreducible-representations/)、[Galois 表現の拡大とサイクル](/geometric-origin/extensions-and-cycles/)
8. [一般の簡約群の緩増加性](/reductive-groups/temperedness/)、[関手性と重複度](/reductive-groups/functoriality-and-multiplicity/)、[F4 型と E 型の群](/reductive-groups/exceptional-groups/)、[保型形式の移送と整数点の個数](/reductive-groups/poisson-summation/)
9. [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/)、[局所対称空間](/integral-and-p-adic/locally-symmetric-spaces/)、[eigenvariety](/integral-and-p-adic/eigenvarieties/)、[志村多様体](/integral-and-p-adic/shimura-varieties/)
10. [周期と超越数](/background/periods/)、[数論的テンソル曲線の周期](/periods/periods-of-the-curve/)、[Euler 定数](/periods/euler-constant/)、[p 進 L 関数の係数](/periods/p-adic-coefficients/)

**数論的テンソル曲線を道具として使いたい場合**

[ユーザーガイド](/introduction/user-guide/) の対応表から、目的に合うノートへ進む。

**Langlands 対応の背景から読む場合**

1. [保型表現と Galois 表現](/background/automorphic-and-galois/)
2. [モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/)、[Taylor–Wiles の方法](/background/taylor-wiles/)
3. [数体](/history/number-fields/) と [局所体](/history/local-fields/)
4. [束と Hecke modification](/background/bundles-and-hecke/)、[shtuka](/background/shtukas/)、[関数体](/history/function-fields/)
5. [幾何学的 Langlands 予想](/history/geometric/)
6. [相対 Langlands 双対性](/history/relative-langlands/)、[さまざまな Langlands 対応](/history/variants/)
7. [結び目と素数の類似](/background/knots-and-primes/)、[3 次元多様体](/history/three-manifolds/)
8. [2026 年 11 月以降](/history/since-2026-11/)、[論文で主張されている定理](/claims/papers/)

**constantterm/gln を読む場合（付録）**

1. [Lean コードの主張](/constantterm-gln/claims/)、[証明戦略](/constantterm-gln/strategy/)、[Lean コードの構成](/constantterm-gln/codebase/)
2. [Riemann 予想の種類](/background/riemann-hypotheses/)、[2026 年に発表された証明の比較](/background/proofs-of-rh-2026/)、[constantterm/gln の ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/)

## OpenAI 連作の他の解説

OpenAI によるガイド [[TensorCurveGuide26]](/references/#tensorcurveguide26) のほかに、次の解説がある。

| 解説 | 範囲 | 特徴 |
|---|---|---|
| [[Eto27]](/references/#eto27) | 主に論文 I〜IV と VII。tensor price から Grand Riemann 予想まで | 各定理がどの前提を使うかを表にまとめ、[[constantterm26]](/references/#constantterm26) の証明と比較する。公開元の登録では、主に AI が生成した文章で、内容を確認して理解した人はいないとされている |
| [[Nelson27]](/references/#nelson27) | Hecke 指標の $L$ 関数、カスプ形式、Galois 表現、Selmer 群、Fontaine–Mazur 予想の一部 | 29 章の演習集。主要な定理を引用し、そこから結論を導く部分を問題にしている |

## 出典

[[Wiles95]](/references/#wiles95) のような表記は、[参考文献一覧](/references/) の文献を指す。末尾の 2 桁は年である。OpenAI 連作は、論文 VII を [[TensorCurveVII26]](/references/#tensorcurvevii26) のように引用し、表の中では番号だけで示す。歴史と用語のファイルは標準的な事実の概説で、引用した文献の本文と照合していない箇所を含む。理論どうしの比較や対応づけのうち、出典を示していないものは、このノートでの解釈である。


