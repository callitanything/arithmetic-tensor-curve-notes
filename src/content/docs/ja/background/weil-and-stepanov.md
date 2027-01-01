---
title: "有限体上の曲線の Riemann 予想: Weil の証明と Stepanov–Bombieri の証明"
---

有限体上の曲線については、Riemann 予想にあたる定理が証明されている（種数 1 の場合は Hasse が 1930 年代に、一般の場合は Weil が 1940 年代に証明した）。証明には大きく 2 つの方法がある。Weil の方法（1948 年に詳細を出版）は、曲面 $C\times C$ 上の交点数の**正値性**を使う。Stepanov（1969 年）と Bombieri（1974 年）の方法は、多くの点で高い位数で消える**補助関数**を作り、零点の個数と極の位数を比べる。2026 年に発表された、数体の $L$ 関数についての Riemann 予想の証明は、この 2 つのどちらに近いかで整理できる。



## 定理の内容

$C$ を有限体 $\mathbb F_q$ 上の、滑らかで射影的な、幾何的に連結な曲線、 $g$ をその種数、 $N_r$ を $\mathbb F_{q^r}$ 上の点の個数とする。次が成り立つような、 $r$ によらない代数的整数 $\omega_1,\dots,\omega_{2g}$ がある。

$$
N_r=q^r+1-\sum_{i=1}^{2g}\omega_i^r
$$

Riemann 予想にあたるのは、 $\lvert\omega_i\rvert=q^{1/2}$ である。 $\zeta_C(s)$ の零点の実部が $1/2$ であることと同値になる。全ての $r\ge1$ についての、点の個数の評価

$$
\lvert N_r-q^r-1\rvert\le2g q^{r/2}
$$

とも同値で、どちらの方法も点の個数を評価する。

## Weil の方法: 交点数の正値性

$\mathbb F_q$ 上の点は、 $q$ 乗 Frobenius $\varphi$ の固定点である。曲面 $C\times C$ 上で、対角線 $\Delta$ と $\varphi$ のグラフ $\Gamma_\varphi$ の交点として数えられる。

$$
N_1=\Delta\cdot\Gamma_\varphi
$$

$C\times C$ の因子 $D$ について、2 つの方向のファイバーとの交点数を $d_1$、 $d_2$ とし、

$$
\mathrm{def}(D)=2d_1d_2-D\cdot D
$$

とおく。鍵になるのは、 $\mathrm{def}(D)\ge0$ という Castelnuovo–Severi の不等式である（標数 0 では Castelnuovo が 1906 年に、一般の標数では Weil が証明した）。現在は、曲面の交点形式の符号についての **Hodge 指数定理**から導かれる。

1. $\mathrm{def}$ は正値な 2 次形式なので、Cauchy–Schwarz の不等式が使える。
2. $\mathrm{def}(\Delta)=2g$、 $\mathrm{def}(\Gamma_\varphi)=2gq$ と計算できる。
3. したがって $\lvert N_1-q-1\rvert\le\sqrt{2g\cdot2gq}=2g\sqrt q$ となる。

上からの評価と下からの評価が、同時に得られる。この正値性を高次元の代数多様体へ広げようとするのが、Grothendieck の標準予想である。

## Stepanov–Bombieri の方法: 補助関数

Stepanov が 1969 年に特別な曲線で始め、Bombieri が一般の曲線についての短い証明に仕上げた。 $C\times C$ の交叉理論を使わず、 $C$ 上の Riemann–Roch の定理だけで済む。

**考え方**: 0 でない有理関数 $f$ が、1 点 $x_0$ を除く全ての $\mathbb F_q$ 上の点で $m$ 位以上の零点をもつとする。零点の個数と極の個数は、重複度を込めて等しいので、

$$
m(N_1-1)\le\deg(f)
$$

となる。 $\deg(f)$ は、 $f$ の極の位数の和である。 $m$ が大きく、極の少ない $f$ を作れれば、 $N_1$ を上から評価できる。

**補助関数の作り方**: 1 点 $x_0$ だけに極をもつ関数の空間から、次元を数えて見つける。

1. 関数 $\sigma_i$、 $s_i$ を選び、 $f=\sum_i\sigma_i^{p^\mu}(s_i\circ\varphi)$ の形を考える。
2. $\varphi$ の固定点では、 $s_i\circ\varphi$ と $s_i$ の値が等しい。そこで $\sum_i\sigma_i^{p^\mu}s_i=0$ となるように選ぶと、 $f$ は全ての固定点で 0 になる。
3. $f$ は $p^\mu$ 乗の形をしているので、零点の位数は自動的に $p^\mu$ 以上になる。
4. 条件を満たす組があることは、Riemann–Roch の定理で空間の次元を比べて示す。 $\sigma_i$ の極の位数を小さく抑えておけば、 $f$ が恒等的に 0 になることはない。

$p^\mu=\sqrt q$ と選ぶと、 $q$ が $p$ の偶数乗で、 $q\gt(g+1)^4$ のとき、 $N_1\lt q+(2g+1)\sqrt q+1$ が得られる [[Bombieri74, 定理 1]](/references/#bombieri74)。

**下からの評価**: この方法で直接得られるのは、上からの評価だけである。Bombieri は、 $C$ を射影直線の Galois 被覆と関係づけた。被覆の Galois 群の元で Frobenius をひねったものについても、上からの評価が成り立つ。それらの和が射影直線の点の個数から分かるので、1 つ 1 つの下からの評価も従う。

## 2 つの方法の比較

| | Weil | Stepanov–Bombieri |
|---|---|---|
| 証明の舞台となる空間 | 曲面 $C\times C$ | 曲線 $C$ |
| 証明の要点 | Hodge 指数定理（交点形式の正値性） | Riemann–Roch の定理（空間の次元の比較） |
| $\sqrt q$ の由来 | $\Delta$ と $\Gamma_\varphi$ についての Cauchy–Schwarz の不等式 | 零点の位数を $\sqrt q$ に選ぶこと |
| 直接得られる評価 | 上と下の両方 | 上だけ。下は Galois 被覆から |
| 一般化 | 標準予想として高次元への見通しを与える | 初等的で、曲面の交叉理論が要らない |

Stepanov–Bombieri の方法も、 $C\times C$ 上で言い換えられる。対角線上で消え、 $\varphi$ のグラフ上では恒等的に 0 でない関数を作り、それをグラフに制限して、対角線との交点での零点を数えることにあたる。違いは、交点数を**上から抑えるだけ**で済ませるか、**正値な形式**まで作るかにある。

## 整数の場合への移し方

$\mathbb Z$ に移すとき、2 つの方法は別の困難にぶつかる。

- **Weil の方法**: $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$ にあたる曲面と、その上の正値性が必要になる（[Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)）。綜合的交叉理論は、曲面を作らずに、この計算だけを行う。
- **Stepanov–Bombieri の方法**: 曲面は要らないが、素数で「高い位数で消える」ことに代わるものが必要になる。 $f$ を $p^\mu$ 乗の形にする手順は、標数 $p$ に固有である。

2026 年に発表された証明は、次のように分類できる。

| 証明 | 近い方法 | 根拠 |
|---|---|---|
| Alpöge と Claude（11 月 20 日） | Stepanov–Bombieri | 発表で「Stepanov の議論の子孫」と説明し、テータリフトの連鎖を重複度にたとえている [[Alpoge26]](/references/#alpoge26) |
| Alpöge、匿名の共同研究者、Claude（12 月 7 日） | Weil | Sernau が付けた解説が、Weil の証明の不等式の類似と述べる [[Sernau26b]](/references/#sernau26b) |
| OpenAI の、Dedekind $\zeta$ 関数の Riemann 予想（12 月 12 日） | Stepanov–Bombieri | 原稿が、手本として明記している [[ERH26, 序論]](/references/#erh26) |
| OpenAI の、楕円曲線とその対称冪の $L$ 関数の Riemann 予想（12 月 19 日） | Weil | 原稿が、構想の説明で Weil の証明を手本とし、Hodge 指数の不等式の類似を置く [[EllipticRH26, 序論]](/references/#ellipticrh26) |
| [[constantterm26]](/references/#constantterm26) の部分 B（12 月 29 日） | Stepanov–Bombieri | [付録](/constantterm-gln/riemann-hypothesis/) で比較する |
| [[constantterm26]](/references/#constantterm26) の部分 C（12 月 29 日） | Weil | 12 月 7 日の証明と同じ系統（[constantterm/gln の ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/#もう-1-つの証明との関係)） |
| OpenAI 連作（12 月 31 日）の、切断の次数の公式 | Stepanov–Bombieri | 原稿が、着想の源として挙げている [[TensorCurveI26, §1.4]](/references/#tensorcurvei26) |

それぞれの方法の内容は [2026 年に発表された ζ の Riemann 予想の証明](/background/proofs-of-rh-2026/) で説明する。


