---
title: "周期と超越数"
---

有理数を係数とする式の積分で書ける数を、Kontsevich と Zagier は**周期**と呼んだ。代数的数のほか、 $\pi$、 $\log2$、 $\zeta(3)$ も周期である。一方、自然対数の底 $e$ と Euler 定数 $\gamma$ は、周期でないと予想されている。

周期は、代数多様体のコホモロジーから現れる。 $\mathbb Q$ 上の代数多様体には、位相空間としての Betti コホモロジーと、微分形式による代数的 de Rham コホモロジーがあり、どちらも $\mathbb Q$ 上のベクトル空間である。2 つは $\mathbb C$ 上で同型になり、その同型を表す行列の成分が周期である。例えば $2\pi i$ は、 $\mathbb C$ から 0 を除いた空間の、原点を回る閉路に沿った $dx/x$ の積分として現れる。

[モチーフ](/background/motives-and-fontaine-mazur/#モチーフ)は、代数多様体のいろいろなコホモロジーに共通する元として構想された。1 つのモチーフは、 $\ell$ 進コホモロジーからは Galois 表現を、Betti と de Rham の比較からは周期を与える。Grothendieck の周期予想は、周期の間の代数的な関係が、全てモチーフから決まると述べる。この予想に従えば、 $\pi$ や $\zeta(3)$ のような数の超越性は、モチーフの対称性を表す群の大きさから分かる。

| 時期 | 出来事 |
|---|---|
| 1873 年 | Hermite が、 $e$ が超越数であることを証明 |
| 1882 年 | Lindemann が、 $\pi$ が超越数であることを証明 |
| 1966 年 | Grothendieck が、代数的 de Rham コホモロジーと Betti コホモロジーの比較定理の論文を出版。同じ年の Lang の本に、Schanuel 予想の記録がある |
| 1978 年 | Apéry が、 $\zeta(3)$ が無理数であることを証明 |
| 2001 年 | Kontsevich と Zagier が、周期についての予想をまとめる |
| 2026 年 12 月 | OpenAI が、Schanuel 予想と、 $\gamma$ の超越性の証明を主張 |

## 周期の定義と例

Kontsevich と Zagier は、有理数係数の多項式の不等式で定まる領域の上で、有理数係数の有理関数を積分した値を、周期と呼んだ。積分は絶対収束するものとし、複素数では、実部と虚部がどちらもこの形になるものをいう [[KontsevichZagier01, §1.1]](/references/#kontsevichzagier01)。

| 数 | 積分による表示 |
|---|---|
| $\pi$ | $\iint_{x^2+y^2\le1}dxdy$ |
| $\log2$ | $\int_1^2\frac{dx}x$ |
| $\zeta(3)$ | $\iiint_{0\lt x\lt y\lt z\lt1}\frac{dxdydz}{(1-x)yz}$ |

代数的数は全て周期である。周期の和と積も周期になる。周期は、代数的数の次に来る数のクラスと考えられる。

$$
\text{整数}\ \subset\ \text{有理数}\ \subset\ \text{代数的数}\ \subset\ \text{周期}\ \subset\ \text{複素数}
$$

周期の全体は可算集合なので、ほとんどの数は周期ではない。しかし、周期でない数の具体例を示すことは難しく、吉永正彦が 2008 年に初めて計算可能な例を与えた [[Yoshinaga08]](/references/#yoshinaga08)。

## 2025 年以前の主な結果

| 数 | 分類 | 証明済みの性質 |
|---|---|---|
| $\pi$ | 周期 | 超越数（Lindemann、1882 年） |
| $\zeta(3)$ | 周期 | 無理数（Apéry、1978 年） |
| $e$ | 周期でないと予想されている | 超越数（Hermite、1873 年） |
| $\gamma$ | 周期でないと予想されている | なし。無理数であることも未解決 [[Lagarias13]](/references/#lagarias13) |

Euler 定数は、次の極限で定義される。

$$
\gamma=\lim_{n\to\infty}\left(1+\frac12+\cdots+\frac1n-\log n\right)=0.5772\ldots
$$

$e$ と $\gamma$ が周期でないという予想は、[[KontsevichZagier01, §1.1]](/references/#kontsevichzagier01) にある。

### Euler 定数についての命題の強さ

上の包含関係に沿って、 $\gamma$ についての命題を弱い順に並べると、次のようになる。下の命題は、それより上の命題を全て含む。

| 命題 | 命題の否定 |
|---|---|
| $\gamma$ は無理数である | $\gamma$ が整数の比で書ける |
| $\gamma$ は超越数である | $\gamma$ が、有理数を係数とする代数方程式の根になる |
| $\gamma$ は周期でない | $\gamma$ が、上の定義の積分で書ける |
| $\gamma$ は、全ての周期が生成する体の上で超越的である | $\gamma$ が、周期を係数とする代数方程式の根になる |

4 番目が成り立てば、 $\gamma$ を、 $\pi$ と $\log2$ と $\zeta(3)$ の多項式や有理式で表すことも、それらの平方根を使って表すこともできない。

### $L$ 関数の係数としての $\gamma$

$\gamma$ は、 $\zeta$ 関数の係数としても現れる。 $\zeta(s)$ の $s=1$ での Laurent 展開は

$$
\zeta(s)=\frac1{s-1}+\gamma+\cdots
$$

で、 $\gamma$ は主要項のすぐ次の係数である。 $L$ 関数の整数点での主要項は、BSD 予想や Beilinson 予想により、周期で書けると期待されてきた（[楕円曲線の有理点と L 関数の特殊値](/background/rational-points-and-l-functions/)）。その次の係数は、これらの予想の対象にならない。

## 周期の間の関係についての予想

周期の間の代数的な関係については、次の 2 つの予想がある。

1 つ目は Kontsevich–Zagier の予想である。同じ周期が、違う積分で書けることがある。Kontsevich と Zagier は、1 つの周期の 2 つの積分表示は、次の 3 つの規則だけで互いに移り合うと予想した [[KontsevichZagier01, 予想 1]](/references/#kontsevichzagier01)。

1. 積分の、被積分関数と領域についての加法性
2. 変数変換
3. Stokes の公式

2 つ目は、Betti コホモロジーと代数的 de Rham コホモロジーの比較 [[Grothendieck66]](/references/#grothendieck66) から得られる行列についての予想である。行列の成分が満たす代数的な関係は、モチーフから決まるものに限られ、1 つのモチーフの周期が生成する体の超越次数は、そのモチーフ的 Galois 群の次元に等しいと予想されている。これを **Grothendieck の周期予想**という。

### 周期と表現の拡大

$\mathbb C$ から 0 を除いた空間で、原点の周りの閉路と、1 から 3 への道を考える。それぞれについて、 $dx/x$ の積分と、両端の差 $[3]-[1]$ の係数（閉路では 0、道では 1）を並べると、行列

$$
\begin{pmatrix}2\pi i&\log3\\0&1\end{pmatrix}
$$

が得られる [[TensorCurveXXIX26, §1]](/references/#tensorcurvexxix26)。右上の成分 $\log3$ は、 $3$ の冪根が定める $\mathbb Q_\ell$ の $\mathbb Q_\ell(1)$ による拡大（[素数の冪根の場合](/extensions-and-selmer-groups/higgs-bundles/#素数の冪根の場合)）の、複素数の側での現れである。3 を 5 に替えると、拡大も周期も変わるが、Frobenius の跡は変わらない。有理点の高さが、表現の拡大の周期として現れる（[3 段の拡大の周期](/heights-and-special-values/heights/#3-段の拡大の周期)）のも、同じ仕組みによる。

## Schanuel 予想

Stephen Schanuel は、指数関数の値について次のことを予想した（Lang の 1966 年の本に記録がある）。複素数 $z_1,\ldots,z_m$ が $\mathbb Q$ 上一次独立ならば、 $2m$ 個の数

$$
z_1,\ldots,z_m,\quad e^{z_1},\ldots,e^{z_m}
$$

のうち少なくとも $m$ 個は代数的に独立である。これを **Schanuel 予想**という。例えば $z_1=1$、 $z_2=\pi i$ とすると、指数関数の値は $e$ と $-1$ なので、 $e$ と $\pi$ が代数的に独立であることが従う。

## OpenAI の原稿での周期と超越数

OpenAI は、2026 年 12 月 12 日に、周期と超越数についての原稿を公開した。主なものは次の 3 つである。

| 原稿 | 主張 |
|---|---|
| [[Schanuel26]](/references/#schanuel26) | Schanuel 予想の肯定的解決 |
| [[PeriodMonodromy26]](/references/#periodmonodromy26) | 数体上の代数多様体の周期が生成する体の超越次数は、 $2$ 進 Galois 表現の像から定まる代数群の次元以上である |
| [[OddZeta26]](/references/#oddzeta26) | $\pi,\zeta(3),\zeta(5),\ldots$ は代数的に独立である |

[[Schanuel26]](/references/#schanuel26) は、 $z$ を $1$ から $e^z$ への道に沿った $du/u$ の積分と見て、[[PeriodMonodromy26]](/references/#periodmonodromy26) の周期の評価を使う。 $e^z$ が代数的数ならば、この積分は周期である。一般には端点 $e^z$ が超越数になるので、端点を代数多様体の上で動かして評価する。

12 月 31 日に公開された論文 XXIX は、数論的テンソル曲線を使って周期の概念を広げ、 $\gamma$ がその全ての周期の体の上で超越的であると主張する。内容は [数論的テンソル曲線の周期](/periods/periods-of-the-curve/) と [Euler 定数と L 関数の展開係数](/periods/euler-constant/) で説明する。

## 保型形式の周期との違い

[相対 Langlands 双対性](/history/relative-langlands/) で扱う保型形式の周期は、保型形式を部分群の上で積分した値で、ここで扱った周期とは定義が異なる。


