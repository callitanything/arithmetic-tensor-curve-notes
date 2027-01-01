---
title: "数論的テンソル曲線の性質"
---

OpenAI 連作は、数体 $F$ ごとに**数論的テンソル曲線**（arithmetic tensor curve） $\mathcal C_F$ を構成する。 $\mathcal C_F$ は実数 $\mathbb R$ の作用（流れ）をもつ商スタックで、 $F$ の有限素点は閉軌道、無限素点は流れの固定点として現れる。このファイルでは $\mathcal C_F$ の性質を説明する。[局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/)、[調和形式](/arithmetic-tensor-curve/harmonic-forms/)、[カスプ形式](/langlands-correspondence/cusp-forms/) のノートで使うのは、主にこれらの性質である。

構成方法は [切断による点の復元](/arithmetic-tensor-curve/points-from-sections/) と [数論的テンソル曲線の構成](/arithmetic-tensor-curve/construction/) で扱う。前者は多項式と整数行列の例による説明、後者は数体での構成である。記号は [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) にまとめた。

## 空間と群の作用

全ての数体の $\mathcal C_F$ は、共通の空間 $Y$ の商として得られる。 $Y$ には $\mathbb R\times K$ が作用する。 $K$ はコンパクト群で、 $\mathbb Q$ の絶対 Galois 群 $G_{\mathbb Q}$ への全射をもつ。数体 $F$ に対し、 $G_F\subset G_{\mathbb Q}$ の逆像を $K_F\subset K$ とし、

$$
\mathcal C_F=[K_F\backslash Y]
$$

と定める。 $\mathbb R$ の作用は $\mathcal C_F$ に引き継がれ、これを流れという。 $F$ の有限次拡大 $F'$ には部分群 $K_{F'}\subset K_F$ が対応し、射 $\mathcal C_{F'}\to\mathcal C_F$ が得られる。 $Y$ は、全ての $\mathcal C_{F'}$ に共通の被覆で、普遍被覆のような空間である。

$Z_F=\mathbb R\times K_F$ とおく。OpenAI 連作では、 $Z_F$ が $F$ の大域 Langlands 群になる。 $Z_F$ の有限次元複素表現 $V$ に対し、 $Y$ 上の定数層 $V$ を $K_F$ で割ると、 $\mathcal C_F$ 上の局所系が得られ、 $\mathbb R$ の作用によって流れがこの局所系に持ち上がる [[TensorCurveGuide26, §1.3]](/references/#tensorcurveguide26)。このように $Z_F$ の表現から定まる、流れの作用をもつ局所系を、このノートでは**同変局所系**と呼ぶ。同変局所系はこのノートの独自用語で、OpenAI 連作では $Z_F$ の有限次元表現を coefficient と呼ぶ。有限体上の曲線 $C$ では、 $\overline C$ 上の層に Frobenius の作用を付けた Weil 層が、これに似た対象である。

## 素点と被覆

数体 $F$ の素点や拡大は、 $\mathcal C_F$ では次のように現れる [[TensorCurveI26, 定理 1.2、21.1、命題 19.10、系 21.18]](/references/#tensorcurvei26)。

| 数論 | $\mathcal C_F$ の幾何 |
|---|---|
| 有限素点 $v$ | 周期 $\log q_v$ の閉軌道 |
| 無限素点 | 流れの固定点 |
| 次数 $d$ の拡大 $F'/F$ | $d$ 枚の、局所定数な被覆 $\mathcal C_{F'}\to\mathcal C_F$ |
| $v$ の上の素点 $w$ の剰余次数 | 閉軌道の周期の比 |
| $w$ の分岐指数 | $v$ に対応する点の自己同型群の中での、 $w$ に対応する点の自己同型群の指数 |
| 体の埋め込み | 被覆の間の射 |

有限素点 $v$ の閉軌道や、無限素点 $v$ の固定点に属する点を、 $v$ に**対応する点**と呼ぶ。

通常の曲線の被覆とは異なり、 $\mathcal C_{F'}\to\mathcal C_F$ は分岐する素点の近くでも局所定数である。分岐は、点の自己同型群の違いに現れる。

## 例: 2 次体での素数の分解

$\mathbb Q(i)/\mathbb Q$ に対応する 2 重被覆を考える。 $p$ に対応する $\mathcal C_{\mathbb Q}$ の点を 1 つ選び、2 枚のそれぞれに持ち上げた点を比べると、 $p$ の分解の型によって次の違いがある。

| $p$ | 分解の型 | 2 枚に持ち上げた点 | $p$ を割る素点の閉軌道 |
|---|---|---|---|
| 3 | 惰性 | 2 枚の点は異なり、時間 $\log3$ だけ流すと入れ替わる | 周期 $2\log3=\log9$ が 1 本 |
| 5 | 分解 | 2 枚の点は異なり、時間 $\log5$ だけ流すとそれぞれ元に戻る | 周期 $\log5$ が 2 本 |
| 2 | 分岐 | 2 枚の点は一致する。持ち上げた点の自己同型群は、下の点の自己同型群の中で指数 2 をもつ | 周期 $\log2$ が 1 本 |

## 通常の曲線との違い

$\mathcal C_F$ は代数曲線ではなく、代数的スタックであるとも主張されていない。論文 I が曲線と呼ぶのは、スタック $\mathcal C_F$ に、流れ、切断、次数のデータを合わせたものである。切断の次数がスタックだけから決まるとも主張されていない [[TensorCurveI26, §21]](/references/#tensorcurvei26)。また、 $\mathbb F_1$ やその上のスキームは使われない。

Deninger の構想では、数体に付随する空間は 2 次元の葉をもち、 $\zeta$ 関数の零点は葉に沿うコホモロジーに現れる。 $\mathcal C_F$ には葉の構造が定義されておらず、零点は次数 1 の[調和形式](/arithmetic-tensor-curve/harmonic-forms/)に現れる。


