---
title: "局所対称空間の整係数コホモロジー"
---

$\mathrm{GL}_n$ の局所対称空間のコホモロジーには、Hecke 作用素が作用する。複素数を係数とすると、Hecke 固有値は保型表現から来る。整数を係数とすると、有限位数の元（捩れ）が現れ、標数 0 の保型表現からは来ない Hecke 固有値も生じる。論文 XXVI は、任意の数体 $F$ について、コホモロジーを計算する複体を、Hecke 作用素の作用も含めて、Galois 表現と [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) で記述する。

## 以前の結果との比較

Galois 表現と、法 $p$ のコホモロジーの関係には、2 つの向きの問題がある。

| 問題 | 以前の結果 | 論文 XXVI の主張 |
|---|---|---|
| Hecke 固有値から Galois 表現を作る | Ash が予想し、Scholze [[Scholze15]](/references/#scholze15) が、総実体と CM 体で、捩れも含めて構成した | 任意の数体で、法 $p$ の Hecke 固有値に半単純な Galois 表現が付随する |
| Galois 表現から、それが現れるレベルを決める | $\mathrm{GL}_2/\mathbb Q$ では、Serre [[Serre87]](/references/#serre87) が重みとレベルを予想し、Khare と Wintenberger [[KhareWintenberger09]](/references/#kharewintenberger09)、Kisin が証明した | 任意の $F$ と $n$ で、絶対既約な Galois 表現が現れる最初の次数と、そこでの固有空間を決める |

固有値だけでなく、コホモロジーの全体を Galois 表現のスタック上の層で表すという形の予想は、Zhu [[Zhu20]](/references/#zhu20) が shtuka について、Emerton、Gee、Hellmann [[EGH22]](/references/#egh22) が志村多様体について立てた。XXVI の公式は、その $\mathrm{GL}_n$ の局所対称空間での類似にあたる。

## 局所対称空間と次数

有限素点でのレベル $U\subset\mathrm{GL}_n(\mathbb A_F^\infty)$ に対し、

$$
X_U=\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)/(U\cdot U_\infty\cdot\mathbb R_{>0})
$$

とおく。 $U_\infty$ は無限素点での極大コンパクト部分群である。 $F$ の実素点の個数を $r_1$、複素素点の個数を $r_2$ とし、

$$
a_n=r_1\left\lfloor\frac{n^2}4\right\rfloor+r_2\binom n2
$$

とおく。複素数を係数とすると、カスプ保型表現が現れる最初の次数は $a_n$ である。

| $F$ | $n$ | $X_U$ | $a_n$ |
|---|---|---|---|
| $\mathbb Q$ | 2 | モジュラー曲線の複素点を、複素共役にあたる対合で割った空間（2 次元） | 1 |
| 虚 2 次体 | 2 | 3 次元双曲空間の商 | 1 |
| $\mathbb Q$ | 3 | 5 次元の空間 | 2 |

$F=\mathbb Q$、 $n=2$ では、 $p$ が奇数なら、2 通りの符号で係数を捻った $X_U$ のコホモロジーを合わせると、モジュラー曲線のコホモロジーになる。モジュラー曲線は $\mathbb Q$ 上の代数多様体なので、そのコホモロジーには $\mathbb Q$ の絶対 Galois 群が作用する。虚 2 次体の場合や $n\ge3$ の場合、 $X_U$ は代数多様体にならず、この方法では Galois 群の作用が得られない。XXVI の主張する比較は、 $X_U$ のコホモロジーを Galois 表現と結びつける、別の方法を与える。

## 例

### 固有値では分からない作用

$F=\mathbb Q$、 $n=1$ とし、レベル 7 をとると、 $X_U$ は 3 個の点からなる集合 $(\mathbb Z/7)^\times/\lbrace\pm1\rbrace$ になる。素数 2 の Hecke 作用素 $T$ は、3 個の点を巡回させる。 $\mathbb F_3$ に値をとる関数の空間では、 $T^3=1$ から

$$
(T-1)^3=T^3-1=0
$$

となり、 $T$ の固有値は 1 だけである。しかし $T\ne1$ で、 $(T-1)^2$ も 0 でない。固有値だけを残すと、 $T$ が恒等写像かどうかも分からない [[TensorCurveXXVI26, §1.3]](/references/#tensorcurvexxvi26)。XXVI が、固有値だけでなく複体を比べるのは、この情報を保つためである。

### 標数 0 から来ない類

虚 2 次体では、法 $p$ の 1 次のコホモロジーが、整係数の捩れだけから生じることがある。 $\mathbb Z[i]$ のイデアル $\mathfrak n=(10+i)$ は、ノルム 101 の素イデアルである。 $\mathrm{PSL}_2(\mathbb Z[i])$ の中で、左下の成分が $\mathfrak n$ に属する行列のなす部分群を $\Gamma_0(\mathfrak n)$ とすると、

$$
H_1(\Gamma_0(\mathfrak n),\mathbb Z)\simeq\mathbb Z/2\oplus\mathbb Z/2\oplus\mathbb Z/850,\qquad850=2\cdot5^2\cdot17
$$

である。この群は有限なので、 $H^1(\Gamma_0(\mathfrak n),\mathbb C)=0$ になる。一方、 $H^1(\Gamma_0(\mathfrak n),\mathbb F_{17})$ は 1 次元で、Hecke 作用素はスカラーで作用する。この固有値は、同じレベルの $H^1(\Gamma_0(\mathfrak n),\mathbb C)$ の固有値の還元としては得られない。

## 法 $p$ の Galois 表現が現れる場所

### 主張

$F$ の有限素点の有限集合 $S$ をとり、 $p$ の上の素点を全て含める。 $\overline r$ を、有限体 $k$ を係数とする $n$ 次元の絶対既約な Galois 表現で、有限素点については $S$ の外で不分岐とする。 $p$ が奇数なら、各実素点での複素共役の固有値 $\pm1$ の重複度の差が 1 以下であるとする。 $X_U$ のコホモロジーでは、実素点ごとに、極大コンパクト部分群 $\mathrm O(n)$ の連結成分の群 $\lbrace\pm1\rbrace$ の指標で係数を捻ることができる。 $n$ が奇数なら、この指標の符号を、重複度の大きいほうの固有値に合わせる。 $n$ が偶数なら、どちらの符号でもよい。

$S$ の外の素点の Hecke 作用素が、 $\overline r$ の幾何的 Frobenius の特性多項式で定まる固有値をもつ部分を、 $\overline r$ の部分と呼ぶ。XXVI は次のように主張する [[TensorCurveXXVI26, 定理 8.2、407.2]](/references/#tensorcurvexxvi26)。

1. $a_n$ より小さい次数には、 $\overline r$ の部分が現れない。
2. $p$ または $n$ が奇数のとき、 $S$ の外で $U_v=\mathrm{GL}_n(\mathcal O_v)$ となるレベル $U=\prod_vU_v$ では、次数 $a_n$ の固有空間は $\bigotimes_{v\in S}\Pi_v^{U_v}$ に同型である。 $\Pi_v$ は、 $\overline r$ の $v$ での制限に対応する、 $\mathrm{GL}_n(F_v)$ の法 $p$ の表現である。
3. $S$ の素点の、互いに可換な Hecke 作用素を何個かとる。それらの固有値の組で、 $\overline r$ の部分のどこかの次数に現れるものは、次数 $a_n$ の固有空間に既に現れる。

$\Pi_v$ の作り方は、素点によって異なる。 $p$ の上の素点では、論文 XXV の[パケット](/integral-and-p-adic/local-correspondence/#整係数のパケット) を使う。 $S$ のほかの素点では、係数の素数が剰余標数と異なるので、論文 XXV は使えない。XXVI は、 $F_v$ の Weil 群の表現のスタック上に、同じ役割の層を作る。

2 から、 $\overline r$ がレベル $U$ に現れるのは、全ての $v\in S$ で $\Pi_v^{U_v}\ne0$ のとき、かつそのときに限る。大域的な条件が、素点ごとの条件に分かれる。 $p=2$ で $n$ が偶数のときは、2 の空間がいくつか並ぶことがあるが、現れるための条件は変わらない。

$n=2$ とする。 $F=\mathbb Q$、 $p\ge5$ では、 $\overline r$ の部分は次数 1 だけに現れる。次数 0 と 2 に現れる Hecke 固有値は、可約な Galois 表現に対応するからである（[モジュラー曲線の次数 0](/integral-and-p-adic/shimura-varieties/#モジュラー曲線の次数-0)）。虚 2 次体では、 $\overline r$ の部分が次数 2 に現れることもある。

## 複体の比較

### 公式

$\overline r$ が既約でない場合や、係数が $\mathcal O_s=\mathcal O/\varpi^s$ （記号は [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/#係数と圏) による）の場合には、固有空間だけでは作用の全体が決まらない。XXVI は、 $S$ の素点でのレベルを全て合わせた複体 $C=\varinjlim_UR\Gamma(X_U,\mathcal O_s)$ の、 $\overline r$ の部分 $C_{\overline r}$ を、次のように表す [[TensorCurveXXVI26, 定理 407.2]](/references/#tensorcurvexxvi26)。

$$
C_{\overline r}^\vee{[-a_n]}\simeq\mathrm{Exp}\Bigl(R\mathrm{Hom}_{\mathcal X_S}\Bigl(\bigotimes_{v\in S}\mathrm{Res}_v^*P_v^\vee,W\Bigr)\Bigr)
$$

| 記号 | 意味 |
|---|---|
| $C_{\overline r}^\vee{[-a_n]}$ | $C_{\overline r}$ の双対。次数 $a_n$ のコホモロジーの双対が、次数 0 になるようにずらす |
| $\mathcal X_S$ | $S$ の外で不分岐な大域 Galois 表現のうち、還元の半単純化が $\overline r$ で、実素点の条件を満たすもののスタック |
| $P_v$ | $v$ での[パケットの層](/integral-and-p-adic/local-correspondence/#パケットの層と環)。 $p$ の上にない素点では、XXVI が作る対応する層 |
| $\mathrm{Res}_v^*$ | 大域 Galois 表現を $v$ に制限する写像による引き戻し |
| $W$ | 無限素点の寄与。実素点では、複素共役の固有空間の行列式から作る層、複素素点では、普遍的な表現の行列式の冪 |
| $\mathrm{Exp}$ | $P_v$ の自己準同型環の加群を、 $\mathrm{GL}_n(F_v)$ の表現に移す操作。XXV の $P_0$ とのテンソル積にあたる |

レベル $U$ のコホモロジーは、 $S$ での $U$ の不変部分をとって得られる。 $S$ の外の Hecke 作用素は、 $\mathcal X_S$ 上の関数の積、つまり普遍的な Galois 表現の Frobenius の特性多項式の係数の積で作用する。コンパクト台のコホモロジーから通常のコホモロジーへの写像も、同じ方法で表される。[固有空間についての主張](#主張) は、 $\overline r$ が絶対既約な場合に、この公式から最初の次数の固有空間を取り出したものである。

### 3 個の点の例

[レベル 7 の例](#固有値では分からない作用) では、 $n=1$、 $p=3$、 $S=\lbrace3,7\rbrace$、 $a_1=0$ である。 $\overline r$ は自明な指標とする。公式の各項は次のようになる。

- $\mathcal X_S$ は、3 と 7 の外で不分岐で、複素共役で 1 になり、法 3 で自明な指標の空間である。 $P_v$ と $W$ は、どれも構造層になる。
- レベル 7 の条件を課すと、群 $(\mathbb Z/7)^\times/\lbrace\pm1\rbrace\simeq\mathbb Z/3$ の指標の空間 $\mathrm{Spec}(\mathbb F_3[u]/(u^3))$ が残る。
- Hecke 作用素 $T$ は、指標に、素数 2 の Frobenius での値を対応させる関数 $1+u$ になる。

この空間の $\mathbb F_3$ 値点は、自明な指標の 1 個しかない。固有値は、この点での $T$ の値 1 にあたる。 $\mathbb F_3[u]/(u^3)$ の元としての $1+u$ を見れば、 $T$ の冪零な部分も分かる。

## 証明の考え方

$X_U$ は一般に代数多様体でないため、Galois 表現と直接は比較できない。XXVI は、比較ができる体から始めて、 $F$ に移す [[TensorCurveXXVI26, §1.4〜1.5]](/references/#tensorcurvexxvi26)。

1. **総実体で比べる**: $\mathrm{GL}_n$ の局所対称空間は、より大きい群の志村多様体の境界に現れる。この方法は Clozel が提案し、Harris、Lan、Taylor、Thorne [[HLTT16]](/references/#hltt16) と Scholze [[Scholze15]](/references/#scholze15) が使った。総実体では、[論文 XXVIII](/integral-and-p-adic/shimura-varieties/) の結果から、法 $p$ の比較が得られる。
2. **任意の数体に移す**: 総実体で得た Hecke 作用素の間の関係式を使い、 $F$ の円分拡大の塔の高い段で比較を示して、 $F$ に下ろす。
3. **係数と成分を復元する**: 法 $p$ の比較を $\mathcal O/\varpi^s$ に持ち上げ、途中で除いた成分を復元する [[TensorCurveXXVI26, 定理 369.1]](/references/#tensorcurvexxvi26)。

### 論文 XXVI と XXVIII の相互引用

手順 1 で使う XXVIII の定理は、XXVI の結果を使って示される。XXVI の序論は、そこで使うのは XXVI の局所的な結果と、仮定付きの復元の定理だけで、一般の比較（定理 407.2）は使わないと述べている。XXVIII が番号を示して引用する XXVI の定理の中にも、定理 407.2 はない。引用の連鎖の全体に循環がないことは、確認されていない。

## 絶対 Galois 群の復元

XXVI は、局所対称空間のコホモロジーから $F$ の絶対 Galois 群 $G_F$ を復元できると主張する [[TensorCurveXXVI26, 定理 408.2]](/references/#tensorcurvexxvi26)。 $G_F$ が作用するのは、 $X_U$ のコホモロジーそのものではなく、 $p$ の上の素点で、ある加群との $\mathrm{Hom}$ をとった空間 $H_n$ である。

$H_n$ は、全てのレベルの次数 $a_n$ のコホモロジーを合わせたものから作る。 $G_F$ の元は、全ての $n\ge2$ について、 $H_n$ の自己準同型を定める。逆に、 $p$ の外の素点での群作用と可換な自己準同型の組が、 $G_F$ の 1 つの元から来るかどうかは、有限個のベクトルの組ごとに、共通の 1 つの素点の Hecke 多項式で 0 になるという条件で判定できる。ただし、この条件は、組そのものだけでなく、 $p$ の上の 1 つの素点の暴惰性群の元を掛けた組の全てに課す。 $G_F$ の元がこの条件を満たすことは、Chebotarev の密度定理による。

## 残る課題

- 次数 $a_n$ の固有空間の記述は、 $\overline r$ が絶対既約な場合に限る。可約な場合に得られるのは、複体の比較である。
- レベル $U$ に現れる条件を具体的な $\overline r$ で調べるには、 $\Pi_v^{U_v}$ の計算が必要になる。 $v$ が $p$ の上にあるとき、 $\Pi_v$ は局所対応の層のファイバーとして与えられ、個々の場合の計算は別の問題として残る。


