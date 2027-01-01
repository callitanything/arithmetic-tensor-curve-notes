---
title: "完備コホモロジーと eigenvariety"
---

モジュラー形式の重みを $p$ 進的に動かすと、Hecke 固有値も連続に動き、族になることがある。このような族の全体を表す空間を **eigenvariety** という。論文 XXVII は、 $\mathrm{GL}_n$ の eigenvariety について、絶対既約な $p$ 進 Galois 表現 $r$ を 1 つ固定し、 $r$ に対応する点がどれだけあるか、各点の近くで空間が何次元かを調べる。

出発点は、重みを選ぶ前の対象である**完備コホモロジー**である。XXVII は、その $r$ の部分を、[p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) で決める。使う比較の公式は、[局所対称空間の整係数コホモロジー](/integral-and-p-adic/locally-symmetric-spaces/#複体の比較) で説明した論文 XXVI のものである。

## 以前の結果との比較

| 主題 | 以前の結果 | 論文 XXVII の主張 |
|---|---|---|
| 完備コホモロジーの固有空間 | $\mathrm{GL}_2/\mathbb Q$ で、Emerton が局所的な表現の積になると予想し、剰余表現についての仮定の下で示した | 任意の数体と $n\ge2$ で、最初の次数の固有空間を決める |
| 固有値が現れる条件 | $\mathrm{GL}_2/\mathbb Q$ の eigenvariety（eigencurve）は Coleman と Mazur [[ColemanMazur98]](/references/#colemanmazur98) が最初に構成した。一般の $n$ での条件は Hansen [[Hansen17]](/references/#hansen17) が予想した | 絶対既約な $r$ について、必要十分条件を与える |
| eigenvariety の次元 | 下からの評価は Newton が示した。次元の公式は、Urban の予想の特別な場合として Hansen [[Hansen17, 予想 1.1.4]](/references/#hansen17) が述べ、コホモロジーの次数の幅が 1 以下の場合に、条件を満たす古典点を通る成分について示した | 絶対既約で、奇で幾何的な $r$ の点で、次元の公式を示す |

## 例: Ramanujan の Δ

Ramanujan のカスプ形式 $\Delta$ は、重み 12、レベル 1 で、素数 2 での Hecke 多項式は

$$
X^2+24X+2^{11}
$$

である。2 つの根 $A$、 $B$ の 2 進付値は 3 と 8 になる。和が $-24$ で、その付値は 3、積の付値は 11 だからである。

レベルを $\Gamma_0(2)$ に上げると、 $\Delta(z)$ と $\Delta(2z)$ が、2 以外の素数で同じ固有値をもつ。素数 2 の作用素 $U_2$ の固有ベクトルは、次の 2 つになる。

| 固有形式 | $U_2$ の固有値 | 傾き（固有値の付値） |
|---|---|---|
| $\Delta(z)-B\Delta(2z)$ | $A$ | 3 |
| $\Delta(z)-A\Delta(2z)$ | $B$ | 8 |

1 つの $\Delta$ が、eigenvariety の 2 つの点を与える。重みを動かすと、2 つの点は異なる族に属しうる。

この選択は、 $\Delta$ に付随する 2 進 Galois 表現 $r_\Delta$ の、素数 2 での制限に現れる。この制限は crystalline で、 $p$ 進 Hodge 理論により、2 次元のベクトル空間 $D_{\mathrm{cris}}(r_\Delta)$ が対応する。この空間には Frobenius が作用し、固有値 $A$、 $B$ の固有直線が 2 本ある。どちらの固有直線も、 $r_\Delta$ の部分表現からは来ない。しかし、Galois 表現を Robba 環上の $(\varphi,\Gamma)$ 加群（[局所解析的表現](/integral-and-p-adic/local-correspondence/#局所解析的表現)）に直すと、どちらの直線からも、部分加群による 2 段のフィルトレーションが得られる。このように、各段の商が階数 1 の $(\varphi,\Gamma)$ 加群になるフィルトレーションを **triangulation** という [[TensorCurveXXVII26, §1.1]](/references/#tensorcurvexxvii26)。

| 保型形式の側 | Galois 表現の側 |
|---|---|
| $U_2$ の固有値 $A$、 $B$ の選択 | triangulation の選択 |
| 重みと $U_2$ の固有値 | 各段の商が定める、 $\mathbb Q_2^\times$ の指標の順序付きの列 |

## 完備コホモロジー

### 定義

$p$ の外のレベル（tame レベル）を固定し、 $p$ でのレベルを小さくしていく。 $\mathcal O/\varpi^s$ 係数のコホモロジーの、 $p$ でのレベルについての順極限をとり、次に $s$ についての逆極限をとって、最後に $p$ を可逆にしたものを完備コホモロジーという。 $p$ でのレベルを固定しないので、 $\prod_{v\mid p}\mathrm{GL}_n(F_v)$ が連続に作用する $p$ 進 Banach 空間になる。この構成では、保型形式の重みを選ばない。

### 固有空間

$r$ を、有限個の素点の外で不分岐な、 $n$ 次元の絶対既約な $p$ 進 Galois 表現とする。各実素点での複素共役の固有値 $\pm1$ の重複度の差が 1 以下のとき、 $r$ は**奇**であるという。 $F$ の実素点と複素素点の個数を $r_1$、 $r_2$ とし、

$$
a_n=r_1\left\lfloor\frac{n^2}4\right\rfloor+r_2\binom n2
$$

とおく。[局所対称空間のコホモロジー](/integral-and-p-adic/locally-symmetric-spaces/#局所対称空間と次数) で、カスプ保型表現が現れる最初の次数である。

$r$ が奇で、コホモロジーの係数の無限素点での符号が $r$ と合うとき、次数 $a_n$ の $r$ の固有空間は、

$$
L(r)\otimes\widehat{\bigotimes_{v\mid p}}\Pi_v(r_v)
$$

になる [[TensorCurveXXVII26, 定理 2.2]](/references/#tensorcurvexxvii26)。 $\Pi_v(r_v)$ は、 $r$ の $v$ での制限 $r_v$ に局所対応で対応する Banach 表現（[パケット](/integral-and-p-adic/local-correspondence/#整係数のパケット) の $p$ を可逆にしたもの）で、 $L(r)$ は、tame レベルと、 $p$ の外の素点での $r$ の制限から決まる有限次元の空間である。 $L(r)=0$ の場合、 $r$ が奇でない場合、または符号が合わない場合は、 $r$ はどの次数にも現れない。

tame レベルを $r$ の導手に合わせると、 $L(r)$ は 1 次元になる [[TensorCurveXXVII26, 命題 2.4]](/references/#tensorcurvexxvii26)。 $\mathrm{GL}_2/\mathbb Q$ の新形式が、導手のレベルで、定数倍を除いて 1 つに決まることに対応する。

$r$ が幾何的、つまり $p$ の上の全ての素点で de Rham なら、固有空間は次数 $a_n$ だけに現れる。このとき、 $r$ の変形空間が滑らかになるためである [[TensorCurveXXVII26, 命題 5.2]](/references/#tensorcurvexxvii26)。

## 固有値が現れる条件

$p$ の上の各素点 $v$ で、対角行列の Hecke 作用素の固有値と重みを指定する。これは、 $F_v^\times$ の指標の順序付きの列を与えることと同じである。例えば $\Delta$ の 2 つの固有形式は、 $A$ と $B$ の順序が逆の、2 つの列を与える。

対角行列の作用素の固有値が 0 でない部分を、有限傾斜のコホモロジーという。有限傾斜のコホモロジーに、 $r$ と指標の列が同時に現れる条件は、次の 3 つである [[TensorCurveXXVII26, 定理 15.2]](/references/#tensorcurvexxvii26)。

1. $r$ が奇で、無限素点の符号が合う。
2. $L(r)\ne0$ である。
3. $p$ の上の各素点で、指標の列が、 $r_v$ の triangulation から得られる列に、次の操作を有限回（0 回でもよい）行って得られる。操作では、 $F_v$ の 1 つの埋め込みを選ぶ。列の中の後の指標の重みが、前の指標の重みより正の整数だけ大きいとき、2 つの指標の重みを入れ替える。

$\Delta$ の 2 つの列は、どちらも triangulation から直接得られる。

条件が成り立つとき、 $r$ と指標の列は、

$$
l_0=r_1\left\lceil\frac n2\right\rceil+r_2n-1
$$

として、次数 $a_n$ から $a_n+l_0$ までの全ての次数に現れる。完備コホモロジーの場合と違って次数が広がるのは、指標の列を指定する条件が加わるからである。

## eigenvariety の次元

### 公式

重みの空間は、 $p$ の上の素点での対角行列のうち、成分が単数のものの指標を動かす空間で、次元は $[F:\mathbb Q]n$ である。重みを自由に動かしても、 $r$ を含む族が、その全ての方向に延びるとは限らない。XXVII は、 $r$ が絶対既約で、奇で幾何的なら、 $r$ の点を通る eigenvariety の全ての枝の次元が

$$
[F:\mathbb Q]n-l_0=1+r_1\left\lfloor\frac n2\right\rfloor+r_2n
$$

であると主張する [[TensorCurveXXVII26, 定理 16.1]](/references/#tensorcurvexxvii26)。重みの空間の次元から、 $r$ が現れる次数の幅 $l_0$ を引いた数になる。

| $F$ | $n$ | 現れる次数 | 重みの空間の次元 | eigenvariety の次元 |
|---|---|---|---|---|
| $\mathbb Q$ | 2 | 1 | 2 | 2 |
| 虚 2 次体 | 2 | 1、2 | 4 | 3 |
| $\mathbb Q$ | 3 | 2、3 | 3 | 2 |

$\mathrm{GL}_2/\mathbb Q$ の次元 2 は、2 つの重みを独立に動かした場合の数である。行列式による捻りを除くと、通常の eigencurve の次元 1 になる。虚 2 次体では、重みの 4 次元の空間の中で、族は 3 次元の範囲にしか延びない。

Hansen の予想は、中心にある単数の作用について条件を課した、より小さい重みの空間で述べられている。XXVII は、この違いを補正して、カスプ保型表現に対応する点で、Hansen の次元の公式を示す [[TensorCurveXXVII26, 定理 21.4]](/references/#tensorcurvexxvii26)。

### 証明の考え方

$r$ の点の近くで、eigenvariety は、 $r$ の大域的な変形と指標の列の組のうち、[固有値が現れる条件](#固有値が現れる条件)の 2 と 3 にあたる条件を満たすものの空間と一致する [[TensorCurveXXVII26, 定理 15.3]](/references/#tensorcurvexxvii26)。したがって、次元の問題は、Galois 表現の変形の問題になる。下からの評価は、変形の空間を定める方程式の個数から得られる。上からの評価には、大域的な変形を $p$ での変形に制限する写像の係数が、ある[周期](/periods/periods-of-the-curve/)の体上で代数的に独立であるという、論文 XXIX の定理を使う。 $r$ が奇なら、2 つの評価は一致する。

### 次元と次数の関係

重みの空間からの次元の減少と、次数の幅は、どちらも $l_0$ である。 $r$ が現れる次数は、対象によって次のように変わる [[TensorCurveXXVII26, 系 20.3]](/references/#tensorcurvexxvii26)。

| 対象 | $r$ が現れる次数（絶対既約、奇、幾何的な場合） |
|---|---|
| 完備コホモロジー | $a_n$ |
| 重みを動かす族の、 $r$ の点の近くの部分 | $a_n+l_0$ |
| 重みを固定した、有限傾斜のコホモロジー | $a_n,a_n+1,\ldots,a_n+l_0$ |

## Serre の重み

法 $p$ の Galois 表現 $\overline r$ については、XXVII は、どの係数のコホモロジーに現れるかを扱う。 $\mathrm{GL}_2/\mathbb Q$ では、Serre [[Serre87]](/references/#serre87) が、法 $p$ の Galois 表現が現れるモジュラー形式の重みを予想した。一般の $n$ では、モジュラー形式の重みの代わりに、有限群 $\mathrm{GL}_n(k_v)$ の既約な法 $p$ の表現 $\sigma_v$ を使う。 $k_v$ は、 $p$ の上の素点 $v$ の剰余体である。

有限個の半単純な $\overline r$ に対し、符号の条件が合うとき、tame レベルを共通に十分深くとる。このとき、 $\mathrm{GL}_n(\mathcal O_v)$ の表現とみた係数 $\bigotimes_{v\mid p}\sigma_v$ のコホモロジーの、どれかの次数に $\overline r$ が現れるのは、 $p$ の上の全ての素点 $v$ で、 $\sigma_v$ の双対が、 $\overline r$ の制限に対応する $\mathrm{GL}_n(F_v)$ の表現 $\Pi_v$ に、 $\mathrm{GL}_n(\mathcal O_v)$ の表現として含まれるとき、かつそのときに限る [[TensorCurveXXVII26, 命題 7.1、定理 8.6]](/references/#tensorcurvexxvii26)。

## 残る課題

- 次元の公式は、 $r$ が幾何的な点で示されている。下からの評価は、 $r$ が絶対既約な点で成り立つが、上からの評価は、論文 XXIX の定理を使うので、幾何的な点に限る。
- 幾何的な点は、eigenvariety の中で稠密とは限らない。このため、幾何的な点で示した性質を、稠密性によってほかの点に広げられるとは限らない [[TensorCurveXXVII26, 命題 21.5]](/references/#tensorcurvexxvii26)。
- 次元と次数の主張は、絶対既約な $r$ に限る。


