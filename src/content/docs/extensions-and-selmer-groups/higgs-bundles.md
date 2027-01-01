---
title: "Higgs 束と表現の拡大"
---

[Langlands 対応](/langlands-correspondence/galois-representations/) は、既約で幾何的な Galois 表現と、数論的テンソル曲線 $\mathcal C_F$ 上の既約で代数的な同変局所系を対応させる。この対応を直和で広げても、得られるのは半単純な Galois 表現だけである。[Selmer 群のノート](/extensions-and-selmer-groups/selmer-groups/) で扱った論文 XI と XII は、独立な表現の拡大の個数を求めるが、個々の拡大が $\mathcal C_F$ 上の何に対応するかは決めない。

論文 IX は、 $\mathcal C_F$ 上の **Higgs 束**を定義し、表現の拡大にあたる情報を、行列に値をとる 1 形式（Higgs 場）として記録する。論文 XIII は、幾何的な $\ell$ 進表現の全体が、半単純でないものも含めて、この Higgs 束に対応すると主張する。この対応により、表現の拡大は 1 形式の行列で表され、次のことが分かる。

- 重みが $-2$ 以下の係数による拡大は、素点での留数で決まる。
- 拡大は、何段でも続けて作ることができる。
- $L$ 関数と全ての素点での情報が同じ 2 つの Galois 表現も、Higgs 場で区別できる場合がある（[例](#higgs-場から分かる情報)）。

| Galois 表現 $M$ | $\mathcal C_F$ 上の Higgs 束 |
|---|---|
| $M$ の半単純化 | 束 $\mathcal V$ |
| 拡大の情報（行列の対角線の外の成分） | Higgs 場 $\theta$ |
| $M$ が半単純 | $\theta=0$ |

記号と、重みの符号の規約は [記号と用語: 表現の拡大、高さ、幾何的起源](/extensions-and-selmer-groups/notation/) による。

## 例: 留数が定める拡大

### 複素平面の場合

$\mathbb C$ から原点を除いた空間の上で、多価関数 $\log z$ を考える。原点の周りを 1 周すると、 $\log z$ は $\log z+2\pi i$ になる。したがって、 $\log z$ と定数関数 1 が張る 2 次元の空間に、1 周することは行列

$$
\begin{pmatrix}1&2\pi i\\0&1\end{pmatrix}
$$

で作用する。これは、自明な 1 次元表現の、自明な 1 次元表現による、分裂しない拡大である。

この拡大は、1 形式 $\omega=dz/z$ から決まる。 $\omega$ の留数は、 $z=0$ で $1$、 $z=\infty$ で $-1$ である。2 つの留数の和が 0 になるのは、Riemann 球面上の有理型 1 形式に対する留数定理による。

### 素数の冪根の場合

$F=\mathbb Q$ とし、 $\ell$ と異なる素数 $p$ をとる。 $p$ の $\ell^m$ 乗根 $p^{1/\ell^m}$ に $G_{\mathbb Q}$ を作用させると、1 の冪根がかかる。全ての $m$ についてまとめると、 $\mathbb Q_\ell$ の $\mathbb Q_\ell(1)$ による拡大

$$
g\mapsto\begin{pmatrix}\chi_\ell(g)&c(g)\\0&1\end{pmatrix}
$$

が得られる。 $\chi_\ell$ は円分指標である。 $p$ の惰性群は $p^{1/\ell^m}$ を動かすので、この拡大は分裂しない。

$\mathcal C_{\mathbb Q}$ の側で、 $\mathbb Q_\ell(1)$ と $\mathbb Q_\ell$ に対応する $Z_{\mathbb Q}$ の表現を比べる。 $x\in\mathbb R$ は、前者に $e^x$ 倍で、後者に 1 倍で作用する。2 つの作用が異なるので、 $Z_{\mathbb Q}$ の表現としての拡大は必ず分裂し、右上の成分 $c$ にあたる情報は残らない。

論文 IX は、 $\mathcal C_{\mathbb Q}$ 上の 1 形式 $\omega$ を、表現とは別のデータとして加える。 $p$ の閉軌道と、無限素点の固定点に印を付け、そこでの留数で $\omega$ を指定する。 $p$ の冪根の拡大に対応する $\omega$ の留数は、 $p$ で $1$、 $\infty$ で $-1$ である [[TensorCurveIX26, 例 8.4]](/references/#tensorcurveix26)。

| | 複素平面 | 素数の冪根 |
|---|---|---|
| 留数が 1 の場所 | $z=0$ | 素数 $p$ |
| 留数が $-1$ の場所 | $z=\infty$ | 無限素点 |
| 留数が表す作用 | 原点の周りを 1 周する作用 | $p$ の惰性群の作用 |

## 流れで動かない 1 形式

$U$ を、Frobenius 重みが $w$ だけの半単純な幾何的 $\ell$ 進表現とする。自明な表現の $U$ による拡大にあたるのは、 $R_F(U)$ を係数とする、流れで動かない閉じた 1 形式 $\omega$ である。有限個の有限素点の集合 $S$ を選び、 $S$ の閉軌道と、全ての無限素点の固定点に留数をもつことを許す。このような $\omega$ の空間は、重みによって次のように決まる [[TensorCurveIX26, 定理 1.1]](/references/#tensorcurveix26)。

| 重み $w$ | $\omega$ の空間 | 例 |
|---|---|---|
| $w\ge0$ | 0 だけ | $U=\mathbb Q_\ell$ |
| $w=-1$ | 流れで動かない調和 1 形式の空間 $H^1_F(R_F(U))_0$。 $S$ によらない | $U=V_\ell A$ |
| $w\le-2$ | 留数の組の空間（ $w\le-3$ では、留数の定義を一般化する）。有限素点での留数は自由に選べる | $U=\mathbb Q_\ell(1)$ |

$U=\mathbb Q_\ell(1)$ のときは、留数 $r_v$ に、留数定理にあたる条件

$$
\sum_vd_vr_v=0
$$

が付く。 $v$ は $S$ の素点と無限素点をわたり、 $d_v$ は局所体 $F_v$ の、 $\mathbb Q_p$ または $\mathbb R$ 上の次数である。条件は 1 つなので、空間の次元は、 $S$ の素点と無限素点の個数の和から 1 を引いた数になる。この数は、Dirichlet の単数定理が与える、 $S$ 単数群の階数に等しい。Kummer 理論では、 $S$ 単数から $\mathbb Q_\ell(1)$ による拡大が得られるので、次元の計算はこれと整合する。

## Higgs 束の定義

コンパクト Riemann 面 $X$ 上の Higgs 束は、正則ベクトル束 $\mathcal E$ と、正則 1 形式を成分とする行列 $\theta:\mathcal E\to\mathcal E\otimes\Omega^1_X$ の組である。Hitchin、Donaldson、Corlette、Simpson による非可換 Hodge 対応は、 $X$ の基本群の表現と、安定性などの条件を満たす Higgs 束を対応させる。

$\mathcal C_F$ 上の Higgs 束は、次の 2 つからなる [[TensorCurveIX26, §13.6]](/references/#tensorcurveix26)。

- **束** $\mathcal V$: 大域 Langlands 群 $Z_F$ の有限次元表現のうち、幾何的な Galois 表現に対応する既約表現の直和から作る、 $\mathcal C_F$ 上の同変局所系
- **Higgs 場** $\theta:\mathcal V\to\mathcal V\otimes\Xi_S$: 1 形式を成分とする行列。 $\mathcal V$ の既約成分 $V_i$ から $V_j$ への成分は、 $\mathrm{Hom}(V_i,V_j)$ を係数とする、前節の流れで動かない 1 形式である。このような 1 形式を、全ての既約な係数について集めた層を $\Xi_S$ と書く

重み $a$ の部分から重み $b$ の部分への $\theta$ の成分は、重み $b-a$ の係数をもつ。重みが 0 以上の係数には 0 でない $\omega$ がないので、 $\theta$ は重みを必ず下げる。重みは有限個しかないので、 $\theta$ は冪零である。

楕円曲線 $E$ の有理点 $P$ が定める拡大では、束は $R_F(V_\ell E)$ と自明な係数の直和で、Higgs 場の 0 でない成分は 1 つだけである。

$$
\begin{pmatrix}g|_{V_\ell E}&c_P(g)\\0&1\end{pmatrix}
\quad\longleftrightarrow\quad
\theta=\begin{pmatrix}0&\omega_P\\0&0\end{pmatrix}
$$

$V_\ell E$ の重みは $-1$ なので、 $\omega_P$ は調和 1 形式である。

Riemann 面の場合とは、 $\theta=0$ の意味が異なる。Riemann 面では、基本群の既約な表現でも、ユニタリでなければ $\theta\ne0$ になる。 $\mathcal C_F$ では、 $\theta=0$ は半単純であることと同値で [[TensorCurveIX26, 定理 13.7]](/references/#tensorcurveix26)、 $\theta$ は拡大だけを記録する。

### 幾何学的 Langlands 対応での Higgs 束

Higgs 束は、Hitchin が 1987 年に、Riemann 面上のゲージ理論の方程式から導入した。以後、[幾何学的 Langlands 対応](/history/geometric/) とその周辺で、中心的な対象の 1 つになっている。

| 研究 | Higgs 束の役割 |
|---|---|
| Beilinson と Drinfeld（1990 年代） | $G$ 束の Higgs 場から作る Hitchin のハミルトニアンを量子化し、Hecke 固有層を構成する |
| Kapustin と Witten（2006 年）[[KapustinWitten07]](/references/#kapustinwitten07) | $G$ と $\widehat G$ の Higgs 束のモジュライ空間の間のミラー対称性として、幾何学的 Langlands 対応を説明する。同じゲージ理論を [3 次元多様体](/history/three-manifolds/) で考えると、Higgs 場は、平坦な $\widehat G_{\mathbb C}$ 接続の虚部として現れる |
| Ngô（2008 年発表）[[Ngo10]](/references/#ngo10) | 有限体上の曲線の Higgs 束のモジュライ空間を使い、基本補題を証明する |

論文 IX の Higgs 束は、名前と形を、非可換 Hodge 対応から受け継いでいる。幾何学的 Langlands 対応とは、使い方が異なる。

| | 幾何学的 Langlands 対応 | $\mathcal C_F$ |
|---|---|---|
| 考える対象 | Higgs 束のモジュライ空間 | 個々の Higgs 束と、その圏 |
| $\theta$ の固有値 | Hitchin 写像で、モジュライ空間の座標になる | $\theta$ が冪零なので、全て 0 |
| $\theta$ が表す情報 | $\mathrm{Bun}_G$ の余接方向 | 表現の拡大 |

## 逐次拡大と平坦な接続

### カップ積による障害

3 つの係数を $V_0$、 $V_1$、 $V_2$ とし、 $V_0$ の $V_1$ による拡大 $\omega_1$ と、 $V_1$ の $V_2$ による拡大 $\omega_2$ を考える。この 2 つを続けて、1 つの 3 段の拡大にできるかを問う。

1 形式の行列 $\alpha$ から接続 $d+\alpha$ を作ると、平坦である条件は $d\alpha+\alpha^2=0$ である。 $\alpha$ の成分に $\omega_1$ と $\omega_2$ だけを置くと、 $\alpha^2$ にカップ積 $\omega_2\smile\omega_1$ が現れる。この積を打ち消すには、 $d\beta=-\omega_2\smile\omega_1$ を満たす 1 形式 $\beta$ を、 $\alpha$ の残りの成分に置く。コンパクト Riemann 面では、積が $H^2$ で 0 でなければ、そのような $\beta$ はない。点を 1 つ以上除くと、 $H^2=0$ になるので、 $\beta$ は必ずある。

$\mathcal C_F$ でも、調和 1 形式どうしのカップ積は 0 になるとは限らない。論文 IX は、 $\mathbb Q(i)$ 上の楕円曲線 $y^2=x^3-25x$ から、積が 0 でない 2 つの調和 1 形式の例を作る [[TensorCurveIX26, 例 11.5]](/references/#tensorcurveix26)。

### 無限素点での補正

$\mathcal C_F$ では、無限素点の固定点での留数が、Riemann 面から除いた点の役割をする。2 次の形式 $\eta$ に対し、無限素点に定数の留数を置いて、 $dh(\eta)=\eta$ を満たす 1 形式 $h(\eta)$ を作ることができる。Higgs 場 $\theta$ を表す閉じた 1 形式の行列を $a$ とすると、

$$
d+a-h(a^2)
$$

は平坦な接続になる。補正は 1 回で終わり、有限素点での留数は変わらない。

この接続を、有限素点と無限素点で留数をもつことから、**対数的接続**という。Higgs 束に対数的接続を対応させる関手は、テンソル積を保つ圏同値である [[TensorCurveIX26, 定理 1.2、定理 13.7]](/references/#tensorcurveix26)。どの Higgs 場からも平坦な接続が得られるので、拡大を何段続けても障害は生じない。

論文 IX は、1 形式とカップ積を、 $\mathcal C_F$ の調和形式と、印を付けた軌道のデータから作った複体で計算する。この複体が、 $\mathcal C_F$ から軌道を除いた空間の層コホモロジーを与えることは、主張していない。

## Galois 表現との対応

論文 XIII の主定理は、次の圏同値である [[TensorCurveXIII26, 定理 1.2、系 83.3]](/references/#tensorcurvexiii26)。ここでは、埋め込み $\overline{\mathbb Q}_\ell\hookrightarrow\mathbb C$ を 1 つ選び、幾何的な $\ell$ 進表現の圏の係数を $\mathbb C$ に広げる。

```mermaid
flowchart LR
  G["幾何的な ℓ 進表現<br/>（係数を複素数に広げる）"] <-->|"XIII"| C["数論的テンソル曲線上の<br/>対数的接続"]
  C <-->|"IX"| H["数論的テンソル曲線上の<br/>Higgs 束"]
```

圏同値は、テンソル積、重み、体の拡大による制限と誘導を保つ。有限素点 $v$ では、 $M$ の局所モノドロミーが、 $\mathcal V$ のモノドロミーと、 $\theta$ の $v$ での留数が定める作用の和になる。

### 証明の方法

| 段階 | 内容 |
|---|---|
| 1. 重み | 幾何的な Galois 表現が、2 つの既約な表現の分裂しない拡大であるとき、部分表現の重みは、商の重みより必ず小さい（定理 2.5）。 $\theta$ が重みを下げることに対応する |
| 2. 1 段の拡大 | 重み $-2$ 以下の係数では、有限素点での留数が一致するように、Galois 表現の側と $\mathcal C_F$ の側の拡大の空間を対応させる。重み $-1$ の係数では、論文 XI と XII により2 つの空間の次元が等しいので、線形同型を 1 つ選ぶ |
| 3. 逐次拡大 | Galois 表現の側でも、拡大を続けることに障害がない（系 5.2）。そのため、1 段の拡大の対応を、圏同値に延長できる。延長は一意ではない |

段階 1 から、重みの等しい既約な Galois 表現どうしの拡大は、拡大も幾何的であれば、必ず分裂することも分かる。段階 3 の系 5.2 は、幾何的な Galois 表現の圏のコホモロジー次元が 1 であるという、Fontaine の予想にあたる。

### 選択の自由度

この圏同値は標準的ではない。とくに重み $-1$ では、次元だけを根拠に線形同型を選んでいる。全ての調和 1 形式を 2 倍するように選び直しても、有限素点での局所的な作用は変わらない [[TensorCurveXIII26, §1.5]](/references/#tensorcurvexiii26)。このため、有理点 $P$ に対応する $\omega_P$ の長さは、圏同値だけからは決まらない。論文 XIV は、Néron–Tate の高さを使って、この長さを決める（[有理点の高さと調和形式](/heights-and-special-values/heights/)）。さらに、1 段の拡大の対応と、有限素点での局所的な作用を全て固定しても、3 段以上の拡大の対応には選択の余地が残る [[TensorCurveXIII26, 定理 85.2]](/references/#tensorcurvexiii26)。

## Higgs 場から分かる情報

素点ごとの情報だけでは、拡大を区別できない場合がある。 $F=\mathbb Q$ とし、 $\mathbb Q_\ell^2$ の $\mathbb Q_\ell(1)$ による 2 つの拡大 $M_1$ と $M_2$ を、2 つの数の冪根から作る。素数 $p$ での留数は、2 つの数が $p$ で割り切れる回数を並べた行ベクトルである。

| | 冪根をとる 2 つの数 | 3 での留数 | 5 での留数 | $\dim M^{G_{\mathbb Q}}$ | $\dim H^1_f(\mathbb Q,M)$ |
|---|---|---|---|---|---|
| $M_1$ | $15$ と $1$ | $(1,0)$ | $(1,0)$ | 1 | 1 |
| $M_2$ | $3$ と $5$ | $(1,0)$ | $(0,1)$ | 0 | 0 |

3 でも 5 でも、留数は 0 でない 1 つの行ベクトルである。基底を素点ごとに取り替えれば、 $(0,1)$ は $(1,0)$ に移るので、どの素点でも、 $M_1$ と $M_2$ が定める Weil–Deligne 表現は同型になる。 $L$ 関数も一致し、 $L(M^!,s)$ の $s=0$ での位数は、どちらも 0 である。位数の公式（[一般の重みの場合](/extensions-and-selmer-groups/selmer-groups/#一般の重みの場合)）が与えるのは 2 つの次元の差だけなので、 $1-1$ と $0-0$ は区別できない。

Higgs 場は、全ての素点での留数を、1 つの束 $\mathcal V$ に作用する行列として記録する。同じ基底で 3 と 5 の留数を比べられるので、2 つの行ベクトルが平行かどうかが分かる。 $M_1$ では平行で、 $M_2$ では平行でない。2 つの次元は、どちらも、3 と 5 での留数を縦に並べた行列の階数を 2 から引いた数になる [[TensorCurveXIII26, 命題 8.1]](/references/#tensorcurvexiii26)。


