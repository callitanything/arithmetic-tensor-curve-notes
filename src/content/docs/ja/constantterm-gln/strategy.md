---
title: "constantterm/gln の証明戦略"
---

[[constantterm26]](/references/#constantterm26) の証明は、3 つの部分 A、B、C からなる。Langlands 対応の 2 つの向きは、**別々の部分から**証明される。

- **保型表現から Galois 表現へ**: 主に B による。ζ の Riemann 予想、Ramanujan 予想、「カスプ形式は被覆の表現から来る」という定理の順に進む。
- **Galois 表現から保型表現へ**: C と A による。

フォルダの内容と、定義や定理の場所は [Lean コードの構成](/constantterm-gln/codebase/) にまとめた。

この説明は 2027-01-01 時点の理解による。A の内部など、証明の方法がまだ分かっていない部分を末尾にまとめる。

## 3 つの部分

| 部分 | 証明する定理 | これまでの理論との関係 | 主なフォルダ |
|---|---|---|---|
| A | 強 Artin 予想、底変換、保型誘導、テンソル積の保型性 | 保型性の持ち上げ、逆定理など、既存の方法の延長 | `ArtinConjecture`、`Functoriality`、`Reciprocity/RegularWeight` |
| B | ζ の Riemann 予想、 $\mathrm{GL}_n$ の Ramanujan 予想、カスプ形式の $L$ 関数の Riemann 予想、被覆の理論 | 有限体上の曲線についての Stepanov–Bombieri の証明と、テンソルネットワークの計算量下界 | `GaussianModel`（`AbcAndZeta` を除く） |
| C | 幾何的な Galois 表現の純性と整性、その $L$ 関数の Riemann 予想 | Fontaine–Mazur 予想に関する既存の方法と、Alpöge らの 12 月の証明と同じ系統の、Dedekind $\zeta$ 関数の Riemann 予想の証明 | `Reciprocity/FontaineMazur`、`GaussianModel/AbcAndZeta` |

A の主定理は B と C のどちらにも依存しない。C も B に依存しない。

```mermaid
flowchart TD
  A["A: 底変換、保型誘導、テンソル積"]
  subgraph B["B: 素数を閉軌道とみなす議論"]
    RH["ζ の Riemann 予想"] --> G2["GL(2) の L 関数の Riemann 予想と<br/>Ramanujan 予想"]
    G2 --> RAM["GL(n) の Ramanujan 予想"]
    RAM --> LN["GL(n) の L 関数の<br/>Riemann 予想"]
    RAM --> COV["カスプ形式は<br/>被覆の表現から来る"]
  end
  C["C: Galois 表現の純性と整性"]
  A --> COV
  COV --> AG["保型表現 → Galois 表現"]
  A --> GA["Galois 表現 → 保型表現"]
  C --> GA
  AG --> LLC["GL(n) の Langlands 対応"]
  GA --> LLC
```

矢印は主な依存関係だけを示す。

## B: ζ の Riemann 予想から被覆へ

| 段階 | 主張 | Lean の定理 | 依存するファイル数 |
|---|---|---|---|
| 1 | ζ の Riemann 予想 | `GaussianFoundations.Main.riemann` | 649 |
| 2 | 任意の数体上の $\mathrm{GL}_2$ のカスプ形式の Ramanujan 予想と、その $L$ 関数と対称冪の $L$ 関数の Riemann 予想 | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | 5,413 |
| 3 | $\mathrm{GL}_n$ の Ramanujan 予想（不分岐素点） | `RamanujanBound.Main.ramanujan` | 6,563 |
| 4 | $\mathrm{GL}_n$（ $n\ge2$ ）のカスプ形式の標準 $L$ 関数の Riemann 予想 | `FormsOfAllRanks.Main.riemannHypothesis` | 8,118 |
| 5 | カスプ形式は被覆の表現から来る | `FormsAsCovers.Summit.Main.geometry` など | 19,068 |

「依存するファイル数」は、import をたどって届く、このリポジトリの Lean ファイルの数である。前の段階の分を含む。証明の難しさを直接表すものではない。

### ζ の Riemann 予想が最初に来る理由

段階 1 で、素数を閉軌道とみなす対象 `Curve` と、交わりの評価の方法を用意する。段階 2 以降は、同じ `Foundations` の理論の上で、対象をカスプ形式へ広げる。

ζ の Riemann 予想は保型形式の理論を使わずに証明されるので、この中では最も短い。証明の筋は [ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/) にある。

### Ramanujan 予想の位置

段階 3 は次の順に進む（`GaussianModel/Ramanujan/Main.lean`）。

1. ノルムが素数でない素点で、Satake パラメータの絶対値が 1 であることを示す。 $n=2$ の場合だけは、段階 2 の結果を使う。
2. 2 次の底変換を使い、残りの素点へ広げる。

段階 4 と段階 5 は、どちらも段階 3 の定理を使う。したがって、**一般の階数では、Ramanujan 予想のほうが、カスプ形式の L 関数の Riemann 予想より先**になる。

段階 3 は A に依存しない。対称冪の関手性から Ramanujan 予想を導く方針ではない。

### 被覆

段階 5 の主張は次のとおりである。素数を閉軌道としてもつ対象の「被覆」に付随する群があり、カスプ形式 $f$ に対して、その開部分群の既約ユニタリ表現 $\rho$ が存在する。ほとんど全ての素点 $v$ で、 $\rho$ の Frobenius の固有値は $f$ の Satake パラメータに一致する。

この群は、保型表現と Galois 表現の間に立つ。数体の大域 Langlands 群 $\mathcal L_F$ に期待されていた役割と同じである（[Langlands 対応の主張](/background/automorphic-and-galois/#langlands-対応相互律の主張)）。

29 定理には、[相対 Langlands 双対性](/history/relative-langlands/) が扱う、周期と $L$ 関数の特殊値の関係についての主張は見当たらない。ただし、数体での双対性の予想には、仮説上の大域 Langlands パラメータが現れる。被覆の群の表現がその役割を果たすなら、予想を述べるための材料の 1 つになりうる。

## 2 つの向きの証明

### 保型表現から Galois 表現へ

1. 代数的なカスプ形式を、段階 5 によって被覆の群の表現とみなす。全ての数体で行うために、A の底変換と保型誘導を使う。
2. その表現の Frobenius の固有値が、ある数体の中の Weil 数になることを示す。
3. 同じ固有多項式をもつ $\ell$ 進表現を作る（`HasCompanions.galois`）。

従来の構成では、志村多様体などのコホモロジーから Galois 表現を取り出した（[Galois 表現の構成](/history/number-fields/#保型表現に付随する-galois-表現の構成)）。ここでは、被覆の群の表現がその位置にある。

### Galois 表現から保型表現へ

1. C によって、既約で幾何的な $\rho$ は、Tate 捻りを除いて純で、Frobenius の固有多項式の係数が 1 つの数体に含まれることを示す。
2. A の底変換、保型誘導、テンソル積と、逆定理を使い、対応するカスプ保型表現を作る。

この向きの中心の定理（`ReciprocityAllWeights.GaloisAwayFromEll.exists_form`）は、B の段階 1 から 5 のどれも import しない。C にある、Dedekind $\zeta$ 関数の Riemann 予想の証明は import する。A の結果は、仮定として受け取る。

## ζ の Riemann 予想の 2 つの証明

ζ の Riemann 予想は、B と C で別々に証明される。C では、Dedekind $\zeta$ 関数の Riemann 予想の、有理数体の場合にあたる。

| | B | C |
|---|---|---|
| 定理 | `GaussianFoundations.Main.riemann` | `NumberField.riemannHypothesis` |
| 対象 | $\zeta$ 関数。同じ理論から Hecke $L$ 関数も扱う | 任意の数体の Dedekind $\zeta$ 関数 |
| 中心の不等式 | `Curve.bezout` と `WeilBound` | `CastelnuovoSeveri` |
| 手本に近い曲線の場合の証明 | Stepanov–Bombieri | Weil |
| import する部分 | B の段階 2 以降 | C の、純性と整性の証明など |

C の証明は `Foundations` のファイルを 1 つも import しない。29 定理に入っている Mathlib の ζ の Riemann 予想は、B の証明による。C の証明は、Alpöge らが 2026 年 12 月に公開した証明と同じ系統である。Weil の証明で使う Castelnuovo–Severi の不等式の類似を、高さの 2 通りの評価から導く（[2026 年に発表された証明の方法](/background/proofs-of-rh-2026/#高さを-2-通りに評価する方法12-月alpöge-ら)）。

## Taylor–Wiles の方法との関係

[Taylor–Wiles の方法](/background/taylor-wiles/) と関係する部分は次のとおりである。

- テンソル積の保型性の証明では、補助的な保型表現の組を作る段階で保型性の持ち上げを使い、その後は逆定理で進む [[Saha26, §2.2]](/references/#saha26)。
- 幾何的な $\rho$ から保型表現への向きは、純性、捻りの評価、逆定理、降下を組み合わせる [[Saha26, §5.1]](/references/#saha26)。
- フォルダ `ArtinConjecture` には、`PatchedComplexes` と `Selmer` という名前の部分がある。名前からは、貼り合わせの方法を使っていると推測される。

## まだ分かっていない点

- **A の証明の方法**: 主定理が依存するファイルは約 35,000 個で、B よりも大きい。フォルダ名からは、保型性の持ち上げと跡公式を使うと推測できる。
- **段階 2 から 5 の証明の核心**: 段階 1 の交わりの評価が、カスプ形式に対してどのような形になるか。
- **段階 4 の「shtuka」の役割**: 段階 4 の定理は、`Shtukas` と呼ばれる構造の存在から導かれる。これは交点の理論をまとめた構造で、Drinfeld の shtuka とは定義が異なる（[shtuka](/background/shtukas/)）。
- **B と C の 2 つの証明の関係**: どちらも素数の和を片側から評価する。B の交わりの評価と C の高さの評価が、どこまで同じ議論なのか。

## その他の定理

29 定理のうち、セクション予想は `AnabelianGeometry`、 $p$ 曲率予想は `PCurvature` で証明される。 $p$ 曲率予想の証明は、B の `Foundations` を import する。



