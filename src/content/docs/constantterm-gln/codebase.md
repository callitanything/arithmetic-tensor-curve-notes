---
title: "constantterm/gln の Lean コードの構成"
---

[[constantterm26]](/references/#constantterm26) の Lean ファイルは 129,497 個ある（直下の `Challenge.lean` を含む）。同じ主題の定義と定理が複数のフォルダに分かれ、Riemann 予想は対象ごとに、shtuka は互いに異なる定義ごとに、別の場所にある。ここでは、フォルダの内容と、主な概念の場所をまとめる。

証明の数学的な流れは [constantterm/gln の証明戦略](/constantterm-gln/strategy/) で、主張の内容は [constantterm/gln の定理の一覧](/constantterm-gln/claims/) で説明する。

## 読むときの注意

- **説明文がない**: ここで参照する版 `2e2c0bfdd88e` に README はなく（次の版 `9924a353b78b` で、主張を数行で挙げる README が加わった）、Lean の説明用コメント（docstring）は 1 つもない。概念の意図は、定義と使われ方から推測するしかない。
- **主張と証明が別の場所にある**: 主張は `Challenge.lean` 1 つにまとめられ、証明は `Results` にある。`Challenge.lean` は、主張に必要な定義を各フォルダから写している。同じ定義が 2 か所にあるのは、このためである。
- **フォルダ名と名前空間が違う**: たとえば `GaussianModel/Foundations` の名前空間は `GaussianFoundations` である。
- **同じ名前の別の定義がある**: `Shtuka`、`Curve`、`Ramanujan`、`RiemannHypothesis` などは、名前空間を確認しないと区別できない。

## 最初に開くファイル

| 目的 | ファイル |
|---|---|
| 主張を読む | `Challenge.lean` の 37,621 行以降（29 定理） |
| 定理が、どの部分の結果から導かれるかを見る | `Results/Main.lean`、`Results/Definitions.lean`、`Results/Beyond.lean` |
| 証明を最初から読む | `GaussianModel/Foundations/RiemannHypothesisAndCodes.lean`（ζ の Riemann 予想。依存するファイルは 649 個で、主要な定理の中では少ない） |
| 部分 A の入口 | `ArtinConjecture/AllFields/EveryField/Main.lean` の `heads` |
| 部分 C の入口 | `Reciprocity/FontaineMazur/Character/Main.lean`、`GaussianModel/AbcAndZeta/Zeta/RiemannHypothesis/Main.lean` |

多くのフォルダでは、`Statement.lean` に主張の定義、`Main.lean` に主定理がある。知らないフォルダは、この 2 つから読むとよい。

## 最上位のフォルダ

| フォルダ | ファイル数 | 内容 | 部分 |
|---|---|---|---|
| `AnabelianGeometry` | 42,847 | セクション予想、遠アーベル幾何 | その他 |
| `GaussianModel` | 26,908 | ζ の Riemann 予想から被覆の理論まで | B（`AbcAndZeta` は C） |
| `ArtinConjecture` | 24,666 | 強 Artin 予想、保型誘導、底変換 | A |
| `AutomorphicForms` | 7,839 | A と B の結果の接続 | A、B、C の統合 |
| `Functoriality` | 6,318 | 局所 Langlands 対応、跡公式、関手性 | A |
| `AbcConjecture` | 5,183 | abc 予想 | 29 定理の外 |
| `Reciprocity` | 5,016 | `RegularWeight` は A、`FontaineMazur` は C、`AllWeights` は両方向の対応の証明 | A、C |
| `AlgebraicGeometry` | 2,747 | スキーム論の基礎、特異点解消 | 共通 |
| `AbelianVarieties` | 2,470 | Mumford–Tate 予想、同種写像の評価 | 共通 |
| `Results` | 1,742 | 29 定理の証明の最終段階 | A、B、C の統合 |
| `Motives` | 1,235 | Frobenius 重み 1 の表現とアーベル多様体、`ShtukaOf` | その他 |
| `ZilberPink` | 939 | Zilber–Pink 予想 | 29 定理の外 |
| `ForMathlib` | 767 | Mathlib にない一般的な補題 | 共通 |
| `PCurvature` | 659 | $p$ 曲率予想 | その他 |
| `PadicHodgeTheory` | 160 | 周期環、de Rham 表現 | 共通 |

`lakefile.toml` にある `s0_L0` のようなライブラリ名は、コンパイルの設定ごとにファイルをまとめたもので、数学的な区分とは対応しない。

## GaussianModel の中

おおよそ、証明が進む順に並べる。

| フォルダ | 主な名前空間 | 内容 |
|---|---|---|
| `Foundations` | `GaussianFoundations` | `World`、`Code`、`Curve` の理論。ζ と Hecke $L$ 関数の Riemann 予想 |
| `MaassForms` | `Maass` | Maass 形式への最初の応用 |
| `RankTwo` | `RankTwoForms` | $\mathrm{GL}_2$ の Riemann 予想と Ramanujan 予想 |
| `Ramanujan` | `RamanujanBound` | $\mathrm{GL}_n$ の Ramanujan 予想 |
| `AllRanks` | `Grand`（主張は `FormsOfAllRanks`） | $\mathrm{GL}_n$ の標準 $L$ 関数の Riemann 予想 |
| `TensorProducts` | `GaussianTensorProducts` | $\mathbb Q$ 上のテンソル積 $L$ 関数の Riemann 予想 |
| `SteinbergRankThree`、`SteinbergForms` | 同名 | Steinberg 型の素点をもつ形式 |
| `LanglandsGroup` | `LanglandsGroupTheory` | 被覆に付随する群 |
| `FormsAsCovers` | `FormsAsCovers` | カスプ形式が被覆の表現から来ること |
| `FiniteCovers` | `FiniteCoverTheory` | 純性、代数性、 $\ell$ 進表現の構成 |
| `Cohomology`、`Varieties`、`Arakelov` | `GaussianCohomology`、`GaussianVarieties`、`Arakelov` | 多様体のコホモロジーと無限素点 |
| `QuaternionForms`、`ArthurParameters`、`RationalPoints`、`Corollaries` | 前の 2 つは同名、`GaussianFoundations`、`ModelCorollaries` | 個別の応用 |
| `AbcAndZeta` | `ModP`、`FiltrationCone` など | Dedekind $\zeta$ 関数の Riemann 予想の別証明（部分 C） |

## Riemann 予想の場所

対象ごとに、別のフォルダで証明される。最後の 2 行が、それらを Grand Riemann 予想にまとめる。

| 対象 | 定理 | ファイル |
|---|---|---|
| ζ | `GaussianFoundations.Main.riemann` | `GaussianModel/Foundations/RiemannHypothesisAndCodes.lean` |
| 任意の数体の Hecke $L$ 関数 | `GaussianFoundations.Main.hecke` | 同上 |
| 任意の数体の Dedekind $\zeta$ 関数（部分 C の別証明） | `NumberField.riemannHypothesis` | `GaussianModel/AbcAndZeta/Zeta/RiemannHypothesis/Main.lean` |
| $\mathrm{GL}_2$ のカスプ形式 | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | `GaussianModel/RankTwo/Main.lean` |
| 斜体上の、Steinberg 型の素点をもつ形式 | `SteinbergForms.claims` | `GaussianModel/SteinbergForms/Main.lean` |
| $\mathrm{GL}_n$（ $n\ge2$ ）のカスプ形式 | `FormsOfAllRanks.Main.riemannHypothesis` | `GaussianModel/AllRanks/Main.lean` |
| $\mathbb Q$ 上のカスプ形式のテンソル積 | `GaussianTensorProducts.Main.riemannHypothesis` | `GaussianModel/TensorProducts/Main.lean` |
| 純な $\ell$ 進表現 | `riemannHypothesisForPureRepresentations` | `Reciprocity/FontaineMazur/Character/Main.lean` |
| isobaric 和と、その対 | `grand_riemann_hypothesis_holds` | `Results/Clauses/LFunctions/GrandRiemannHypothesis/Main.lean` |
| 関手的な持ち上げ | `grandRiemann` | `Results/AllFields/SatoTate/GrandRiemannTheorem.lean` |

- 部分 B の定理（ $\mathrm{GL}_2$、 $\mathrm{GL}_n$、テンソル積、Steinberg 型）は、`Foundations` の ζ と Hecke $L$ 関数のファイルを import する。純な $\ell$ 進表現の定理は import せず、部分 C の別証明を import する。
- `GaussianModel/Cohomology/Weil/Zeta.lean` の `riemannHypothesis` は、有限体上の射影多様体についての主張（Weil 予想の一部）で、数体の $L$ 関数とは対象が違う。
- `GaussianModel/Foundations/Moduli/Main.lean` の `SmoothCurve.riemann` は、`SmoothCurve` という構造が与えられれば ζ の Riemann 予想が従う、という形の定理である。

## shtuka の場所

「shtuka」という文字列は 2,357 個のファイルにある。定義は、互いに異なる複数の構造に分かれる。通常の shtuka の定義は [shtuka](/background/shtukas/) にある。

### 主な構造の内容

| 名前 | 内容 | 用途 |
|---|---|---|
| `Grand.Shtukas` | 階数 $r$ に対する $2r$ 次元の交叉理論。Hodge 指数型の符号の条件をもつ | カスプ形式の $L$ 関数の Riemann 予想と、`cusp_forms_are_covers` の証明 |
| `ShtukaOf` | Galois 表現に付随する、実数で添字づけられた格子の族 | `shtukas_definition` の主張 |
| `ShtukaCondition` | 正の実数で添字づけられたフィルトレーションの族。leg と modification の型をもつ | 定義だけで、存在や分類の定理はない |
| `Carrier.Shtuka` | Witt ベクトルの行列と Frobenius による局所的な対象 | Arthur パラメータの議論 |

Drinfeld の定義に最も近いのは局所的な `Carrier.Shtuka` で、数体上の大域的な対象ではない。`ShtukaCondition` は、正の実数による拡大を Frobenius の代わりに使い、不変性の破れが leg に集中する形とみなせる。ただし `Challenge.lean` には現れず、第三者の検査の対象にも入っていない。

Scholze は 2026 年の講義ノート [[Scholze26]](/references/#scholze26) の脚注 6 で、[[constantterm26]](/references/#constantterm26) に $\mathop{\mathrm{Spec}}\mathbb Z$ 上の shtuka の定義の提案が現れ、"resolving virtually all the questions mentioned above, via very heavy use of AI"（講義で挙げた問いのほぼ全てを、AI を大量に使って解決する）と述べている。講義の内容との関係は "not clear to me" としている。

### 定義のファイル

| 定義 | ファイル | 使用箇所 |
|---|---|---|
| `ShtukaCondition` | `Results/Clauses/Shtukas/Defs.lean` | 定義だけ。どの定理にも使われない |
| `ShtukaOf` | `Motives/AbelianVarieties/Shtukas/Statement/RepresentationHasShtuka.lean` | `shtukas_definition`。周辺の理論は、アーベル多様体の定理に使う |
| `Grand.Shtukas` | `GaussianModel/AllRanks/Defs/Shtukas.lean` | $\mathrm{GL}_n$ の $L$ 関数の Riemann 予想、`cusp_forms_are_covers` |
| `Grand.Sht`、`leg₁`、`leg₂` | `GaussianModel/AllRanks/ShtukaField/` | 2 つの leg をもつ「関数体」。上の `Grand.Shtukas` の構成と、`FormsAsCovers` |
| `Cover.Shtukas` | `GaussianModel/FormsAsCovers/Cover/Main.lean` | カスプ形式と被覆の対応 |
| `Ambient.Shtuka` | `GaussianModel/ArthurParameters/AmbientVariety/Defs.lean` | Arthur 型の定理 |
| `Carrier.Shtuka` | `GaussianModel/ArthurParameters/ShtukaModuli/ShtukaFamilies.lean` | 同上。Drinfeld の定義に最も近い |
| `Leaf.Shtuka` | `GaussianModel/SteinbergForms/Leaf/Defs.lean` | Steinberg 型の形式 |

Langlands 対応の証明を追うときに重要なのは、`Grand.Shtukas` と `Grand.Sht` の系統である。`Challenge.lean` の主張に現れるのは `ShtukaOf` の系統だけである。

## 名前が重なる定義

| 名前 | 部分 B の定義 | 別の定義の例 |
|---|---|---|
| `World` | `GaussianModel/Foundations/Defs/TensorSubobjectAxioms.lean` | `Reciprocity/RegularWeight/Statements/EndStatements/GaloisDefinitions.lean`、`Functoriality/SmallRank/Statements/AutomorphyLifting/GaloisModel.lean` |
| `Curve` | `GaussianModel/Foundations/Curve/Defs.lean` | `AnabelianGeometry/TeichmullerForms/Defs.lean` など 10 か所以上 |
| `Code` | `GaussianModel/Foundations/Defs/Code.lean` | `GaussianModel/RankTwo/Planes/Shadows/Defs.lean` |
| `Energy` | `GaussianModel/Foundations/Zeros/Energy.lean` | `Reciprocity/FontaineMazur/DeRham/Loss/Defs.lean` |
| `Ramanujan`（主張） | `GaussianModel/Ramanujan/Statement.lean` | `Challenge.lean` の主張に対応するのは `Results/Clauses/AutomorphicForms/AbstractNumberField/Statement.lean` |

## 定義と定理の探し方

リポジトリの直下で `git grep` を使うと、全体を短時間で検索できる。

```bash
# 定義を探す。写しがある Challenge.lean は除く
git grep -nE "^(noncomputable )?(structure|class|def|abbrev) ([A-Za-z.]+\.)?Shtukas\b" -- '*.lean' ':!Challenge.lean'

# 名前空間からフォルダを探す
git grep -l "^namespace Grand" -- '*.lean'

# ある定理を使うファイルを探す
git grep -n "RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms" -- '*.lean'
```

ファイル A から import をたどって B に届かなければ、A の証明は B に依存しない。届く場合でも、実際に使っているとは限らない。



