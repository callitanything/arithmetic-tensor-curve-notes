---
title: "constantterm/gln で主張されている定理の一覧"
---

[[constantterm26]](/references/#constantterm26) の `Challenge.lean`（37,779 行）は、名前空間 `Results` に 29 個の定理を置く。そのうち 5 個は他の定理の再掲か連言なので、内容として独立なのは 24 個である。中心は、任意の数体 $F$ と任意の階数 $n$ についての次の 4 つの主張である。

1. **Langlands 対応**: 代数的な保型表現と幾何的な $\ell$ 進表現が、両方向に一対一に対応する。
2. **関手性**: $\mathrm{GL}_n$ とその制限の積の間で、 $L$ 準同型（[定義](/background/automorphic-and-galois/#langlands-双対群と関手性)）に沿って保型表現を移せる。
3. **Ramanujan 予想**: ユニタリなカスプ保型表現は、全ての素点で緩増加である。
4. **Grand Riemann 予想**: 標準 $L$ 関数と Rankin–Selberg $L$ 関数の零点は、全て臨界線上にある（[Riemann 予想の種類](/background/riemann-hypotheses/)）。

用語は [保型表現と Galois 表現](/background/automorphic-and-galois/) で説明する。

## 主定理の内容

$F$ を数体、 $G_F$ をその絶対 Galois 群、 $\ell$ を素数とし、体の同型 $\iota:\overline{\mathbb Q}_\ell\simeq\mathbb C$ を固定する。括弧内の行番号は `Challenge.lean` の定義の位置である。

### 相互律（Langlands 対応）

`AdicReciprocity`（23721 行）は、次の 2 つの集合の一対一対応を主張する。

- 半単純で幾何的な $\ell$ 進表現 $\rho:G_F\to\mathrm{GL}_n(\overline{\mathbb Q}_\ell)$ の同型類。**幾何的**とは、連続で、有限個の素点の外で不分岐で、 $\ell$ の上の素点で de Rham であることをいう。
- $L$ 代数的な isobaric 和 $\Pi$（カスプ保型表現の形式的な直和）で、階数が $n$ のものの同型類。

対応の条件は、有限個を除く全ての素点 $v$ で、幾何的 Frobenius $\Phi_v$ の固有多項式と Satake パラメータ $A_v(\Pi)$ の固有多項式が一致することである。

$$
\iota\det(X-\rho(\Phi_v))=\det(X-A_v(\Pi))
\qquad\text{(1)}
$$

$\rho$ が既約であることと、 $\Pi$ がカスプ的であることは同値になる。 $F$ が総実か CM か、Hodge–Tate 重みが互いに異なるか、自己双対か、といった仮定はない。対応する Weil–Deligne 表現は、 $\ell$ の上も含めて全ての有限素点で一致すると主張される [[Saha26, 定理 5.2]](/references/#saha26)。

### Ramanujan 予想

`Ramanujan`（23632 行）は、任意の $n$ と、 $\mathrm{GL}_n(\mathbb A_F)$ の任意のユニタリなカスプ保型表現 $\pi$ について、 $\pi$ が全ての素点で緩増加であり、不分岐な素点の Satake パラメータの絶対値が全て $1$ であると主張する。 $\mathbb Q$ 上の Maass 形式では、Selberg の固有値予想 $\lambda\ge 1/4$ が従う。

### Grand Riemann 予想

`GrandRiemann`（23636 行）は、ユニタリな isobaric 和とその対について、完備 $L$ 関数の解析接続と関数等式、および極を除いた後の零点が全て $\mathop{\mathrm{Re}}s=1/2$ にあることを主張する。`GrandRiemann` を含む定理 `riemann_hypothesis_standard_and_pairs`（37634 行）の最後の連言肢は、Mathlib の定義による ζ の Riemann 予想 `_root_.RiemannHypothesis` である。

### 強 Artin 予想

`StrongArtin`（23645 行）は、連続な複素表現 $r:G_F\to\mathrm{GL}_n(\mathbb C)$ に isobaric 和が対応し、 $r$ が既約であることとカスプ的であることが同値だと主張する。像の側は、無限素点のパラメータが $\mathbb C^\times$ 上で自明という条件で特徴づけられる。

### Fontaine–Mazur 型の同値条件

予想の内容は [モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/) で説明する。

`Challenge.lean` には `FontaineMazur` という名前の命題が 3 つある。33872 行のものは、Frobenius 重み 1 で Hodge–Tate 重みが 0 と 1 の場合に、多様体から来るための同値条件を述べる。一般の場合を扱う 2 つ（25646 行と 31282 行）は、多様体から来ることを主張していない。この 2 つは、半単純で連続な $\rho$ について、主に次の条件が同値だと述べる。

- $\rho$ は幾何的である。
- $\rho$ は、 $L$ 代数的な isobaric 和に対応する。
- $\rho$ は、全ての素数 $\ell'$ にわたる整合的な表現の系に属する。
- 既約成分が、それぞれ Tate 捻りを除いて、算術的な条件（整性と純性）を満たす。

これは、Galois 表現と保型表現の間の同値である。モチーフとの対応は、Hodge–Tate 重みが 0 と 1 の場合に限って主張される。

**Hodge–Tate 重みが 0 と 1 の場合**（`FontaineMazurWeightsZeroOne`、29367 行）: 既約で幾何的な $\rho$ の Hodge–Tate 重みが全て 0 か 1 なら、次のいずれかが成り立つ。

1. $\rho$ の像は有限である（Artin モチーフ）。
2. $\rho$ を円分指標で 1 回捻ると、像が有限になる（Artin モチーフの Tate 捻り）。
3. $\rho$ は、アーベル多様体の 1 次のコホモロジーから生じる。

## 全 29 定理

「根拠」の列は、内容の欄の出典を示す。

- **定義**: 主な連言肢の Lean の定義。
- **サーベイ**: [[Saha26]](/references/#saha26) の、番号で示した定理。
- **名前**: 定理と連言肢の名前からの推定。正確な内容は未確認である。

### Langlands 対応と関手性

| 行 | 定理名 | 内容 | 根拠 |
|---|---|---|---|
| 37621 | `words` | 用語の整備。 $\mathrm{GL}_n$ の局所 Langlands 対応の存在と一意性、重複度 1、周期環の比較など | 定義（局所対応）、名前 |
| 37672 | `automorphic_to_galois` | 保型表現から $\ell$ 進表現へ。両方向の対応 `AdicReciprocity`、局所大域整合性 | 定義 |
| 37661 | `galois_to_automorphic` | 幾何的な $\ell$ 進表現は保型的。既約なら純 | 定義 |
| 37658 | `functoriality_all_representations` | 制限 $\mathrm{Res}_{F'/F}\mathrm{GL}_n$ の積の間の関手性と、 $L$ 群の表現に沿う持ち上げ | サーベイ 2.1 |
| 37639 | `base_change_induction_strong_artin` | 底変換、保型誘導、強 Artin 予想、降下 | 定義 |
| 37650 | `cusp_forms_equiv_irreducible_representations` | 大域 Langlands 群の存在と、その表現と保型形式の対応 | サーベイ 1.1 |
| 37627 | `cusp_forms_are_covers` | カスプ形式が、「被覆」に付随する群のユニタリ表現から得られる | 定義（第 1 の連言肢） |

### 保型形式の解析的な性質

| 行 | 定理名 | 内容 | 根拠 |
|---|---|---|---|
| 37630 | `ramanujan_selberg` | 一般 Ramanujan 予想、Selberg の固有値予想 | 定義 |
| 37634 | `riemann_hypothesis_standard_and_pairs` | 標準 $L$ 関数と対の $L$ 関数の Grand Riemann 予想、Mathlib の ζ の Riemann 予想 | 定義 |
| 37664 | `riemann_hypothesis_automorphic_and_sato_tate` | 関手的な持ち上げの $L$ 関数の Grand Riemann 予想、一般 Sato–Tate | サーベイ 3.2、6.1、6.3 |
| 37647 | `eigenvalue_one_quarter_implies_artin` | 固有値 $1/4$ の Maass 形式の Hecke 固有値の代数性と、対応する Artin 表現 | 定義（代数性）、サーベイ 4.2 |
| 37770 | `arthurForm` | 分裂簡約群についての Arthur 型の Ramanujan 予想 | 名前 |
| 37775 | `genericTempered` | 分裂簡約群の、岩堀型で generic な場合の緩増加性 | 名前 |

### Galois 表現とモチーフ

| 行 | 定理名 | 内容 | 根拠 |
|---|---|---|---|
| 37643 | `purity_and_riemann_hypothesis` | 純な Galois 表現の $L$ 関数の関数等式と、その $L$ 関数の Riemann 予想 | サーベイ 5.3、5.5 |
| 37677 | `arithmetic_representations_de_rham` | Frobenius の条件からの de Rham 性、Fontaine–Mazur 型の同値条件 | 定義（一部）、サーベイ 5.3 |
| 37681 | `weight_monodromy_theorem` | 数体と $p$ 進体上の重みモノドロミー予想 | サーベイ 5.4 |
| 37684 | `artin_type_implies_artin` | Hodge–Tate 重みが全て 0 の Galois 表現の像の有限性（Lean の条件は、 $\ell$ の上の惰性群の像が有限であること）、Artin 型の保型形式と Artin 表現の対応 | 定義（有限性）、サーベイ 4.3 |
| 37686 | `weights_zero_one_iff_abelian_varieties` | 純で Frobenius 重みが 1、Hodge–Tate 重みが 0 と 1 の既約表現は、アーベル多様体から生じる | サーベイ 5.7 |
| 37692 | `hasse_weil_smooth_proper` | 滑らかで固有なスキームの Hasse–Weil $L$ 関数の保型性、関数等式と、その $L$ 関数の Riemann 予想 | サーベイ 5.6 |

### セクション予想と $p$ 曲率予想

| 行 | 定理名 | 内容 | 根拠 |
|---|---|---|---|
| 37699 | `section_conjecture_theorem` | 数体上の双曲的曲線の Grothendieck のセクション予想（固有、開、双有理）、「遠アーベル相互律」 | 定義（仮定の部分）、サーベイ 8.1、8.2 |
| 37725 | `p_curvature_theorem` | Grothendieck–Katz の $p$ 曲率予想 | 定義 |

`p_curvature_theorem` の主張は、標数 0 の体上の滑らかで整なスキーム上の可積分接続について、ほとんど全ての素数で $p$ 曲率が消えることと、有限エタール被覆上で接続が自明になることが同値である、というものである。

### 証明の中で構成した対象の性質

次の 3 つは古典的な予想ではなく、証明の中で構成した対象の性質を述べる。

| 行 | 定理名 | 内容 | 根拠 |
|---|---|---|---|
| 37753 | `points_are_zeros_definition` | ある $H^1$ 上の作用素の固有値の重複度が、完備 $\zeta$ 関数の零点の位数に一致する | 定義（一部） |
| 37755 | `shtukas_definition` | Galois 表現に付随する「shtuka」の存在 | 定義（冒頭） |
| 37757 | `periodRings` | $p$ 進 Hodge 理論の周期環の構成 | 名前 |

`shtukas_definition` の「shtuka」と、関数体の Drinfeld の shtuka との関係は [shtuka の場所](/constantterm-gln/codebase/#shtuka-の場所) で扱う。

### 他の定理の再掲と組み合わせ

| 行 | 定理名 | 構成 |
|---|---|---|
| 37730 | `ramanujan` | `ramanujan_selberg` |
| 37732 | `riemannForMotives` | `purity_and_riemann_hypothesis`、`galois_to_automorphic`、`hasse_weil_smooth_proper` |
| 37734 | `automorphyOfMotives` | `galois_to_automorphic`、`hasse_weil_smooth_proper` |
| 37736 | `grandRiemann` | `riemann_hypothesis_standard_and_pairs`、`riemann_hypothesis_automorphic_and_sato_tate` |
| 37738 | `eigenvalueOneQuarter` | `eigenvalue_one_quarter_implies_artin`、`artin_type_implies_artin` |

## 証明に現れる Riemann 予想

[[constantterm26]](/references/#constantterm26) には、対象の異なる次の定理がある。部分 B と C の区別は [constantterm/gln の証明戦略](/constantterm-gln/strategy/) にある。

| 対象 | Lean の定理 | 部分 |
|---|---|---|
| $\zeta$ 関数（Mathlib の `RiemannHypothesis`） | `GaussianFoundations.Main.riemann` | B |
| 任意の数体の Hecke $L$ 関数 | `GaussianFoundations.Main.hecke` | B |
| 任意の数体の Dedekind $\zeta$ 関数 | `NumberField.riemannHypothesis` | C |
| $\mathrm{GL}_2$ のカスプ形式の $L$ 関数と、対称冪の $L$ 関数 | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | B |
| $\mathrm{GL}_n$（ $n\ge2$ ）のカスプ形式の標準 $L$ 関数 | `FormsOfAllRanks.Main.riemannHypothesis` | B |
| 保型 $L$ 関数と、対の $L$ 関数（Grand Riemann 予想） | `Results.riemann_hypothesis_standard_and_pairs` | A、B、C の統合 |
| 純な Galois 表現の $L$ 関数 | `Results.purity_and_riemann_hypothesis` | A、B、C の統合 |

このうち、Mathlib の定義をそのまま使うのは最初の定理だけである。



## 29 定理に含まれない主張

- **一般の簡約群の Langlands 対応**: 相互律は $\mathrm{GL}_n$ についての主張である。関手性の対象は $\mathrm{Res}_{F'/F}\mathrm{GL}_n$ の積で、任意の簡約群の間の関手性は、確認できた範囲では含まれない。
- **モチーフとの完全な対応**: 幾何的な $\ell$ 進表現が代数多様体から生じること（Fontaine–Mazur 予想の全体）は、Hodge–Tate 重みが 0 と 1 の場合に限って主張される（[Fontaine–Mazur 型の同値条件](#fontainemazur-型の同値条件)）。
- **abc 予想、Zilber–Pink 予想、Mumford–Tate 予想**: リポジトリのフォルダには証明があるが、29 定理には入っていない。第三者の検査の対象は `Challenge.lean` の主張に限られる。

## Langlands 対応の変種との重なり

[さまざまな Langlands 対応](/history/variants/) のうち、29 定理と重なるのは次のものである。

- **局所体**: 定理 `words` は、数体の完備化として得られる局所体について、 $\mathrm{GL}_n$ の対応の存在と一意性を連言肢 `LLC` に含む（`Challenge.lean` の 8004 行と 8289 行）。これは既知の定理の形式化である。大域 Langlands 対応の主張は、この対応 `rec` を使って述べられている。
- **Arthur の予想**: `arthurForm` という定理がある。内容は名前からの推定で、分裂簡約群についての Arthur 型の Ramanujan 予想とみられる。
- **その他**: 関数体、幾何学的 Langlands、 $p$ 進 Langlands、相対 Langlands についての主張は、29 定理には見当たらない。

## Lean による検査の状況

2026-12-31 23:42（UTC）更新の [[SutherlandGLn26]](/references/#sutherlandgln26) による。

| 項目 | 内容 |
|---|---|
| 対象 | コミット `2e2c0bfdd88e`、Lean ファイル 129,496 個、18,164,373 行 |
| 環境 | Lean v4.34.1 と、同じ番号の Mathlib |
| 許可した公理 | `propext`、`Classical.choice`、`Quot.sound` |
| 結果 | 8 種の検査のうち 6 種が合格。残る 2 種は、出力が検査器の容量を超えたため判定なし。不合格はない |

`Challenge.lean` の中の `sorry` は、証明を別のモジュール（`Results.All`）に置く形式によるもので、証明の欠落ではない。

**この検査から分からないこと**: 主張は、Mathlib の上に独自に積み上げた 37,779 行の定義で書かれている。Sutherland は "Whether they say what their names suggest is a separate question, which these checks do not answer" と明記している。例外は Mathlib の定義をそのまま使う ζ の Riemann 予想で、この主張の意味に独自の定義は関わらない。

定義の忠実さについて、名前を出した専門家の判定は、2026-12-31 の時点の報道と検査の報告（[[Howlett26]](/references/#howlett26)、[[Constantin26]](/references/#constantin26)、[[SutherlandGLn26]](/references/#sutherlandgln26)）には見られない。このノートの作成にあたって AI で行った読解は、Grand Riemann 予想、Ramanujan 予想、保型から Galois への 3 つについて、保型表現と局所対応の定義は標準的だと判断した。一方、de Rham 表現の定義は通常のものと異なり、通常の定義との一致は `words` の中で別に主張されている。

## 行番号が参照する版

行番号は `Challenge.lean`（SHA-256 の先頭が `7192667d`）による。版 `2e2c0bfdd88e` と `9924a353b78b` の差は README だけである [[Saha26, §1.1]](/references/#saha26)。
