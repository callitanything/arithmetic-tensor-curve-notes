---
title: "constantterm/gln の記号と Lean の識別子"
---

[[constantterm26]](/references/#constantterm26) だけに関わる記号と Lean の識別子をまとめる。全体で共通の記号は [記号表](/notation/) にある。

## ζ の Riemann 予想の証明で使う記号

[ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/) で使う。Lean のファイル名は `GaussianModel/Foundations/` からの相対パスで書く。

| 記号 | Lean | 意味 |
|---|---|---|
| $Z$ | `Flow` | 流れの群。実数への準同型 `pos` をもち、その核はコンパクト |
| $\lvert z\rvert$ | `Z.exp z` | $e^{\mathrm{pos}(z)}$ |
| $\mathrm{cl}_p$ | `Primes.cls` | 素数 $p$ に対応する $Z$ の元。長さ $\mathrm{pos}(\mathrm{cl}_p)$ は $\log p$ にあたる |
| $\mathrm{rk}$ | `rk` | 部分対象の階数。実数値をとる |
| $\mathrm{ht}$ | `ht` | 部分対象の高さ。0 以上の実数 |
| $A(z)$ | `Code.A`、`Curve.A` | $Z$ の元 $z$ で動く部分対象の族 |
| $\psi$ | `ψ` | $Z$ 上の、台がコンパクトで 0 以上の連続関数。グラフに重複度をつけるために使う |
| $K(\psi)$ | `Curve.K` | $\psi$ の重複度でグラフ上で消える切断に対応する部分対象 |

## 主張に現れる Lean の識別子

[[constantterm26]](/references/#constantterm26) では、同じ短い名前が、名前空間ごとに別の定義をもつ。`Challenge.lean` の中だけでも、`Rep` は 8 個以上、`Fam` と `Rec` は 2 個以上の定義がある。識別子は名前空間と行番号で区別する。

| 識別子 | 名前空間 | 行 | 対応する対象 |
|---|---|---|---|
| `Rep F n` | `AutomorphicRepresentation` | 8638 | $\mathrm{GL}_n(\mathbb A_F)$ の保型表現 $\pi$ |
| `Fam F n` | `AutomorphicRepresentation` | 8796 | 全ての素点での局所パラメータの族。有限素点では Weil–Deligne 表現 |
| `Rec` | `LocalCorrespondence` | 8242 | 局所 Langlands 対応の候補。変数名は `rec` |
| `IsLocalLanglandsData a ε rec` | `LocalCorrespondence` | 8273 | `rec` が局所 Langlands 対応であるという条件 |
| `Isobaric rec ψ u` | `MainClauses.ArithmeticGeometry.Model` | 23577 | パラメータの族 `ψ` が isobaric 和から来ること |
| `Matching ι ρ ψ` | `MainClauses.ArithmeticGeometry.Model` | 23713 | ほとんど全ての素点での固有値の一致。[定理の一覧](/constantterm-gln/claims/) の式 (1) |
| `Geometric ρ` | `MainClauses.ArithmeticGeometry.Model` | 23677 | $\rho$ が幾何的であること |
| `Fld`、`Qb` | `CharactersWithLocalConditions` | 1008、1002 | $\overline{\mathbb Q}$ の部分体、 $\overline{\mathbb Q}$ |
| `PadicAlgCl ℓ` | （Mathlib） | | $\overline{\mathbb Q}_\ell$ |

証明の中心で使う `Lin`、`World`、`Flow`、`Code`、`Theta`、`Cover` は、既存の数学の用語と一致しない独自の構造である。`World` と `Flow` の役割は [Spec Z を曲線とみなす構想との比較](/constantterm-gln/riemann-hypothesis/#spec-z-を曲線とみなす構想との比較) で説明する。
