---
title: "論文で主張されている定理"
---

OpenAI 連作 "The arithmetic tensor curve"（2026-12-31 公開、本編 39 本）は、数体 $F$ ごとに**数論的テンソル曲線**（arithmetic tensor curve） $\mathcal C_F$ を構成し、そこから $\mathrm{GL}_n$ の Langlands 対応などを証明したと主張する。中心は次の 5 つである。

1. **数論的テンソル曲線の構成**: 素点を閉軌道または固定点としてもつ商スタック $\mathcal C_F$ と、その対称性の群 $Z_F=\mathbb R\times K_F$ がある。
2. **Langlands 対応**: $\mathrm{GL}_n(\mathbb A_F)$ のユニタリなカスプ保型表現と、 $Z_F$ の $n$ 次元既約ユニタリ表現が一対一に対応する。 $Z_F$ が大域 Langlands 群になる。
3. **Ramanujan 予想**: ユニタリなカスプ保型表現は、全ての素点で緩増加である。
4. **Grand Riemann 予想**: 標準 $L$ 関数と Rankin–Selberg $L$ 関数の零点は、全て臨界線上にある。
5. **Galois 表現との対応**: 既約で幾何的な $\ell$ 進表現と、 $L$ 代数的なカスプ保型表現が一対一に対応する。

主張には、自然言語の論文で述べられたものと、Lean で形式化されたものがある。両者の範囲は一致しないので、分けて扱う。

| ファイル | 対象 |
|---|---|
| このファイル | OpenAI の論文の主張 |
| [OpenAI の Lean で形式化された主張](/claims/lean-openai/) | OpenAI の Lean コードの主張と、論文との違い |
| [constantterm/gln で主張されている定理の一覧](/constantterm-gln/claims/) | 匿名の [[constantterm26]](/references/#constantterm26) の主張。Lean コードだけで、論文はない |

用語は [保型表現と Galois 表現](/background/automorphic-and-galois/) で説明する。



## 主定理の内容

### Langlands 対応

$\pi$ を $\mathrm{GL}_n(\mathbb A_F)$ のユニタリなカスプ保型表現とする。 $Z_F$ の $n$ 次元既約ユニタリ表現 $P_\pi$ があり、対応 $\pi\mapsto P_\pi$ は同型類の全単射になる [[TensorCurveVIII26, 定理 1.1、1.2]](/references/#tensorcurveviii26)。

$\mathcal C_F$ の点のうち、有限素点 $v$ に対応するものの固定群は、 $W_{F_v}\times\mathrm{SU}(2)$ と同型である。 $P_\pi$ をここに制限すると、局所 Langlands 対応で $\pi_v$ に対応するパラメータになる。無限素点では $W_{F_v}$ に制限する。

$\pi$ の代数性は仮定しないので、Maass 形式も対象になる。

### 代数的な場合と Galois 表現

次の 3 つの同型類の間に全単射がある [[TensorCurveVIII26, 定理 18.1]](/references/#tensorcurveviii26)。

```mermaid
flowchart LR
  U["既約で幾何的な<br/>ℓ 進 Galois 表現"] <-->|"論文 VI"| R["Z_F の既約表現のうち<br/>無限素点で代数的なもの"]
  R <-->|"論文 VIII"| A["L 代数的な<br/>カスプ保型表現"]
```

$F$ は任意の数体で、Hodge–Tate 重みが互いに異なるという仮定もない。局所の Weil–Deligne 表現は、 $\ell$ の上も含む全ての有限素点で一致する。

### Ramanujan 予想と Grand Riemann 予想

どちらも、 $\pi$ から $Z_F$ のユニタリ表現を作る議論から同時に従う [[TensorCurveVII26, 定理 1.1、1.2]](/references/#tensorcurvevii26)。

- 不分岐素点の Satake パラメータは、ユニタリ作用素の固有値になるので、絶対値が 1 である。
- $\pi$ の完備 $L$ 関数は、この $Z_F$ の表現の $L$ 関数に一致する。後者の零点の実部が $1/2$ であることは、論文 I と IV で示されている。零点は、 $\mathcal C_F$ 上の調和形式への作用で、流れの生成作用素の固有値としても表される。

## 定理の一覧

「Lean」の列は、第三者が照合するための Lean コードの主張が公開されているかを示す。「一部」は、論文の主張より範囲が狭いことを表す（[違いの詳細](/claims/lean-openai/#照合用の主張)）。

### 数論的テンソル曲線と大域 Langlands 群

| 内容 | 論文 | Lean |
|---|---|---|
| 数論的テンソル曲線 $\mathcal C_F$、閉軌道、体の拡大に対応する被覆 | I、定理 1.2、21.1 | なし。証明のファイルに別の定義がある |
| 点の固定群が局所 Langlands 群になること | III、定理 1.1 | なし |
| 大域 Langlands 群の存在と、表現の対応 | VIII、定理 1.1、1.2 | 一部 |
| 群 $Z_F$ が構成の選択によらないこと | X、定理 1.1 | なし |
| $Z_F\to W_F$ の核が単連結コンパクト単純群の積であること | X.A、定理 1.1 | なし |

### 保型形式

| 内容 | 論文 | Lean |
|---|---|---|
| Hecke 指標の $L$ 関数の Riemann 予想と、零点の虚部を固有値にもつ自己共役作用素 | II、定理 1.2 | 一部 |
| $\mathrm{GL}_n$ の Grand Riemann 予想（Rankin–Selberg を含む） | VII、定理 1.1、11.1 | 一部 |
| $\mathrm{GL}_n$ の Ramanujan 予想、Selberg の固有値予想 | VII、定理 1.2、系 10.3 | Ramanujan 予想はあり |
| $\mathrm{GL}_n$ の積の間の関手性、底変換、保型誘導 | VIII、定理 1.3 | 一部 |
| 強 Artin 予想 | VIII、系 16.4 | 一部 |
| 簡約群の離散スペクトルの表現で、ある 1 つの準分裂な素点で generic なものの Ramanujan 予想 | XXI、定理 1.3 | なし |
| 双対群が A〜D 型と $G_2$ 型の準分裂群への関手性 | XXII、定理 1.1 | なし |

### Galois 表現とモチーフ

| 内容 | 論文 | Lean |
|---|---|---|
| 幾何的な Galois 表現と代数的なカスプ保型表現の対応 | VI、定理 1.1、VIII、定理 18.1 | 一部 |
| 重みモノドロミー予想、Frobenius の半単純性 | V、定理 1.1、1.2 | 一部 |
| 滑らかで固有な多様体の Hasse–Weil $L$ 関数の関数等式と、その $L$ 関数の Riemann 予想 | VI、定理 1.2、系 113.3 | 一部 |
| Bloch–Kato 予想のうち、零点の位数の部分 | XIII、定理 1.1 | 一部 |
| 係数の素数の上で不分岐な場合の Fontaine–Mazur 予想 | XIII、定理 2.5、XVII、命題 2.5 | あり |
| Hodge–Tate 重みが 0 と 1 の場合の Fontaine–Mazur 予想 | XVII、定理 1.1 | なし |
| アーベル多様体の有理点の高さを、調和形式の内積として復元すること | XIV、定理 1.1 | なし |

### その他

| 内容 | 論文 |
|---|---|
| $\mathrm{GL}_n$ の局所対称空間の、捩れを含むコホモロジーへの Hecke 作用と Galois パラメータの比較 | XXV–XXVIII |
| Euler 定数 $\gamma$ が、周期の環の上で超越的であること。特に、 $\gamma$ は超越数である | XXIX、系 131.2 |

## 論文と 2 つの Lean コードの比較

| 項目 | OpenAI の論文 | OpenAI の Lean コード | [[constantterm26]](/references/#constantterm26)（Lean コード） |
|---|---|---|---|
| ζ の Riemann 予想 | 前提として使う（別の原稿 [[ERH26]](/references/#erh26) による） | 証明する。照合用の主張には単独では入っていない | 証明する |
| $\mathrm{GL}_n$ の Grand Riemann 予想 | 完備 $L$ 関数について証明する | 有限個の素点を除いた $L$ 関数について証明する | 完備 $L$ 関数について、関数等式も含めて証明する |
| $\mathrm{GL}_n$ の Ramanujan 予想 | 全ての素点で証明する | 全ての素点で証明する | 全ての素点で証明する |
| カスプ保型表現と群の表現の対応 | 全ての素点で局所パラメータが一致 | 不分岐素点で一致 | 「被覆」に付随する群の表現と対応させる |
| Galois 表現との対応 | 全ての有限素点で Weil–Deligne 表現が一致 | 分岐素点では、同型かどうかの判定だけ | 全ての有限素点で一致するとされる [[Saha26]](/references/#saha26) |
| 数体に付随する空間の構成 | 主張する | 証明のファイルにあり、照合用の主張にはない | `Curve` は証明のファイルにある |
| Bloch–Kato 予想の零点の位数 | Frobenius 重みが混ざる場合も含む | Frobenius 重みが $-1$ の場合 | 主な 29 個の定理には見当たらない |
| セクション予想、 $p$ 曲率予想 | 見当たらない | 見当たらない | 証明する |
| 一般の簡約群 | 双対群の単純因子が A〜D 型と $G_2$ 型の準分裂群への関手性、全ての連結簡約群の重複度公式（ $F_4$ 型と $E$ 型では、値が決まっていない重みを含む）、緩増加性の判定条件 | なし | 分裂群の緩増加性など |

## OpenAI 連作で未解決とされている問題

- **数論的テンソル曲線の一意性**: $\mathcal C_F$ は、tensor price と呼ばれる補助的なデータの選択に依存する。別の選択で、流れ、切断、次数まで同値な $\mathcal C_F$ が得られるかは分かっていない [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26)。
- **一般の Fontaine–Mazur 予想**: Hodge–Tate 重みが 0 と 1 以外の場合は、一部だけが扱われる [[TensorCurveGuide26, §4.1]](/references/#tensorcurveguide26)。
- **F4 型と E 型の群**: 全ての準分裂群への strict transfer（全ての素点で局所パラメータを保つ関手的な持ち上げ）は、分裂型の $E_8$ についての、証明されていない 2 つの主張と同値である [[TensorCurveGuide26, §5.4]](/references/#tensorcurveguide26)。
- **局所の幾何との比較**: $\mathcal C_{\mathbb Q}$ の $p$ の近くと、Fargues–Fontaine 曲線との比較はない [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26)。

## 評価の状況

2027-01-01 の時点で、数学者による評価や査読の報告は見つかっていない。リポジトリの README は、原稿を完成した論文ではなく、研究の未整理のデータ（raw research data）と位置づけている。

次の 3 つは別の問題である。2 つの成果の状況を示す。

| 問題 | OpenAI 連作 | [[constantterm26]](/references/#constantterm26) |
|---|---|---|
| 証明が Lean の検査を通るか | 第三者による検査の報告は見つかっていない | 第三者による 8 種の検査のうち 6 種が合格、2 種は判定なし [[SutherlandGLn26]](/references/#sutherlandgln26) |
| 形式化された主張が、名前のとおりの予想を表すか | 確定していない | ζ の Riemann 予想は Mathlib の定義を使う。ほかは確定していない |
| 人間が証明を理解しているか | 査読や専門家の評価は見つかっていない | 定理の内容のサーベイ [[Saha26]](/references/#saha26) はある。証明の解説には、主に AI が書いた [[Rubinstein27]](/references/#rubinstein27) がある |

Lean による検査の詳細は [OpenAI の Lean で形式化された主張](/claims/lean-openai/#検査の状況) にある。


