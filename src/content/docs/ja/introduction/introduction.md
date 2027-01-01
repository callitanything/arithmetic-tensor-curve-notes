---
title: "序論: 数論的テンソル曲線と Langlands 対応"
---

OpenAI は 2026 年 12 月 31 日に、39 本の論文、**合計約 19,000 ページ**からなる ["The arithmetic tensor curve"](https://github.com/openai/math/tree/a2bbc6fd79/preprints/The-arithmetic-tensor-curve-December-30-2026)（以下、OpenAI 連作）を公開した。任意の数体上の $\mathrm{GL}_n$ について、Langlands 対応、Ramanujan 予想、Grand Riemann 予想を証明したと主張するもので、証明には、数体 $F$ から作られる**数論的テンソル曲線**（arithmetic tensor curve） $\mathcal C_F$ が使われる。このノートでは、 $\mathcal C_F$ の構成と証明の流れ、得られる結果を要約し、歴史と背景知識を補う。

## 関数体の場合

$C$ を有限体 $\mathbb F_q$ 上の射影的で滑らかな曲線とする。 $C$ の $\zeta$ 関数に対する Riemann 予想は、Weil が 1940 年代に、曲面 $C\times C$ 上の対角線と Frobenius のグラフの交点数を使って証明した。 $C$ の関数体上の $\mathrm{GL}_n$ の Langlands 対応は、L. Lafforgue が 2002 年に、 $C$ 上の shtuka のモジュライ空間のコホモロジーから導いた（[関数体の Langlands 予想の歴史](/history/function-fields/)）。

数体の場合、整数環のスペクトルは 0 でない素イデアルを閉点とする 1 次元のスキームで、この点では $C$ と似ている。しかし、 $\mathop{\mathrm{Spec}}\mathbb Z$ は有限体上の曲線ではないので Frobenius をもたず、 $\mathop{\mathrm{Spec}}\mathbb Z$ どうしの直積も曲面にならない。 Weil や Lafforgue の証明は、このままでは数体に移せない。

## 数論的テンソル曲線

Deninger は 1990 年代に、数体には実数 $\mathbb R$ の作用（流れ）をもつ空間が付随し、素数 $p$ は長さ $\log p$ の閉軌道として、 $\zeta$ 関数の零点はコホモロジーへの作用で、流れの生成作用素の固有値として現れると予想した（[Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)）。 $\mathcal C_F$ は流れをもつ商スタックで、有限素点は閉軌道、無限素点は固定点になり、完備 $L$ 関数の零点は $\mathcal C_F$ 上の調和 1 形式への流れの作用から求まる。有限次拡大 $F'/F$ には、有限次の被覆 $\mathcal C_{F'}\to\mathcal C_F$ が対応する。

$C$ を $\mathbb F_q$ の代数閉包に底変換した曲線を $\overline C$、その $q$ 乗 Frobenius を $\mathrm{Fr}$ とすると、関数体と数体の対応は次のようになる。

| 関数体 | 数体 | 解説 |
|---|---|---|
| $\overline C$ の各点 $z$ と $\mathrm{Fr}(z)$ を、長さ $\log q$ の区間で結んだ空間 | $\mathcal C_F$ | [数論的テンソル曲線の性質](/arithmetic-tensor-curve/curve/) |
| 次数 $f$ の閉点が定める、長さ $f\log q$ の閉軌道 | 有限素点 $v$ が定める、長さ $\log q_v$ の閉軌道（ $q_v$ は剰余体の位数） | [局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/) |
| $H^1(\overline C)$ への Frobenius の作用 | 調和 1 形式への流れの作用 | [調和形式と零点](/arithmetic-tensor-curve/harmonic-forms/) |
| $C$ 上の $\ell$ 進局所系 | $\mathcal C_F$ 上の、流れの作用をもつ局所系 | [カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/) |
| $C\times C$ 上の交点数、shtuka のモジュライ空間 | 切断の次数、格子の変形の列の交点数 | [全体の証明戦略](/proof-overview/strategy/) |

## Langlands 対応

$\mathcal C_F$ は、ある空間 $Y$ をコンパクト群 $K_F$ で割った商として作られ、 $Y$ には $Z_F=\mathbb R\times K_F$ が作用する。 $K_F$ は絶対 Galois 群 $G_F$ への全射をもつ。OpenAI 連作の主定理は、この $Z_F$ を使って次のように述べられる。

**定理** [[TensorCurveVIII26, 定理 1.1、1.2]](/references/#tensorcurveviii26): $\mathrm{GL}_n(\mathbb A_F)$ のユニタリなカスプ保型表現と、 $Z_F$ の $n$ 次元既約ユニタリ表現は一対一に対応する。この対応は、全ての素点で局所 Langlands 対応と両立する。

Maass 形式の多くは Galois 表現と対応しないため、全てのカスプ保型表現を扱うには $G_F$ より大きい群が必要になる。この群は**大域 Langlands 群**と呼ばれ、Langlands、Kottwitz、Arthur が存在を予想し、性質を提案してきた。上の定理によれば、 $Z_F$ が大域 Langlands 群になる。 $L$ 代数的なカスプ保型表現に限ると、既約で幾何的な $\ell$ 進 Galois 表現とも一対一に対応する。

Ramanujan 予想と Grand Riemann 予想は、対応する $Z_F$ の表現のユニタリ性から得られる。たとえば、不分岐素点での Satake パラメータはユニタリ行列の固有値になるので、その絶対値は $1$ である。関手性も、 $Z_F$ の表現のテンソル積や対称冪をとることで従う。Langlands は 1970 年に、関手性から Ramanujan 予想が導かれることを指摘したが [[Langlands70]](/references/#langlands70)、OpenAI 連作の証明は関手性を経由しない。

論文 IX 以降では、Selmer 群と有理点の高さ、Fontaine–Mazur 予想、一般の簡約群の保型表現、 $p$ 進係数の Langlands 対応、周期が扱われる（[Langlands 対応以後の論文の全体像](/proof-overview/after-langlands/)）。

## 検証の状況

2027-01-01 の時点で、OpenAI 連作に対する査読や専門家の評価は見つかっていない。証明は、Dedekind $\zeta$ 関数の Riemann 予想を前提としており、これについては OpenAI の別の原稿 [[ERH26]](/references/#erh26) を引用している。論文とともに公開された Lean コードは、論文の主張の一部だけを形式化したものである（[論文で主張されている定理](/claims/papers/)、[Lean で形式化された主張](/claims/lean-openai/)）。

2026 年 12 月 29 日には、匿名の著者も、 $\mathrm{GL}_n$ の Langlands 対応などを証明したと主張する Lean コードを公開した [[constantterm26]](/references/#constantterm26)。証明方法は OpenAI 連作と異なる。このノートでは [付録](/constantterm-gln/claims/) で扱う。

## このノートの読み方

背景から順に読む場合と、証明を中心に読む場合の順序を、[README](/#読む順) に示した。 $\mathcal C_F$ の性質を認めて数論に応用する場合は [ユーザーガイド](/introduction/user-guide/) を、 $\mathcal C_F$ 上の代数幾何や層の理論に関心がある場合は [数論的テンソル曲線を底空間とする数論の展望](/introduction/outlook/) を参照されたい。


