---
title: "2026 年に発表された ζ の Riemann 予想の証明"
---

OpenAI 連作 "The arithmetic tensor curve" の論文は、Dedekind $\zeta$ 関数の Riemann 予想を [[ERH26]](/references/#erh26) から引用し、前提として使う（[証明の前提](/proof-overview/strategy/#証明の前提)）。ここでは、[[ERH26]](/references/#erh26) の証明の考え方と、同じ時期に発表された他の証明との違いをまとめる。

2026 年 11 月から 12 月に発表された証明には、少なくとも 4 つの方法がある。どれも有限体上の曲線の場合の証明（[Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/)）を手本とし、**素数の和を、平方根の大きさの誤差で評価する**。違いは、曲線の場合に使う「高い重複度」または「曲線の積」を、 $\mathbb Z$ 上で何で代用するかにある。

発表の順序と検査の状況は [2026 年 11 月以降の発展](/history/since-2026-11/) に、予想の種類は [Riemann 予想の種類](/background/riemann-hypotheses/) にある。OpenAI 連作の Lean コードは、[[ERH26]](/references/#erh26) とは別の方法で、ζ の Riemann 予想を証明する（[論文と Lean コードの証明方法の違い](/claims/lean-openai/#論文と-lean-コードの証明方法の違い)）。

## 出発点: 何を示せばよいか

### 素数の和の片側評価

$\Lambda$ を von Mangoldt 関数（素数の冪 $p^k$ で $\log p$、ほかの整数で 0）とする。滑らかな重み $w\ge0$ をうまく選ぶと、ζ の Riemann 予想は次の評価から従う。

$$
\sum_n\Lambda(n)w(n/X)\le X\int_0^\infty w(y)dy+O(X^{1/2+\varepsilon})
$$

必要なのは**上からの評価だけ**である。両辺の差は 0 以上なので、Landau の補題により、差の Mellin 変換の最初の特異点は実軸上にある。 $\zeta$ は 0 と 1 の間の実数で 0 にならないので、臨界線の右側に零点がないことが従う。残りは関数等式による。

### 整数の場合の難しさ

Stepanov の方法では、全ての有理点で高い位数で消える関数を作り、零点の個数と極の位数を比べる。整数では、関数の代わりに 0 でない整数 $n$ を使う。 $n$ が素数 $p$ について $p^{k_p}$ で割り切れるなら、

$$
\sum_pk_p\log p\le\log\lvert n\rvert
$$

となる。左辺が零点の個数、右辺が極の位数にあたる。

たとえば、 $0,1,\ldots,M$ から作った Vandermonde 行列式は、 $M$ 以下の全ての素数で割り切れる。割り切れる回数と大きさを比べると、Mertens の定理の上からの評価が得られる [[ERH26, §1]](/references/#erh26)。

$$
\sum_{p\le M}\frac{\log p}{p}\le\log M+O(1)
$$

これは ζ の Riemann 予想には弱い。曲線の場合に精度を上げたのは、高い重複度である。整数には標数 $p$ の $p$ 乗写像がないので、同じ方法で重複度を高くできない。

## 数論的テンソル幾何による方法（12 月 12 日、OpenAI）

[[ERH26]](/references/#erh26) は、**Stepanov–Bombieri の証明を手本とする**と明記している。以下では、 $\mathbb Q$ の場合を説明する [[ERH26, §1]](/references/#erh26)。

証明は背理法で、次の順に進む。

1. 臨界線の外に零点があれば、素数の和が主要項をわずかに超える。
2. 素数を高い重複度で数え、超過を拡大する。
3. 整数の値を記録するテンソルで、階数にあたる量の増加を 2 通りに評価し、矛盾を導く。

### 示したい不等式

補助的な素数 $q$ を 1 つ固定する。素数定理から、 $X\to\infty$ のとき、区間 $(X,qX]$ にある素数についての $(\log p)/p$ の和は $\log q$ に近づく。

臨界線の外に零点があると仮定すると、明示公式の中で、その零点の項が $X$ について振動する。項が正になるところだけを選ぶと、大きさが $X$ の程度の区間の合併で、長さの合計が対数で測って $\log q$ 以下、和が $\log q+\varepsilon$ 以上（ $\varepsilon\gt0$ ）になるものがとれる。 $\varepsilon$ は $X$ とともに変わり、 $X\to\infty$ で 0 に近づいてもよいので、これだけでは素数定理と矛盾しない。

$\varepsilon$ を捉えるには、主要項 $\log q$ が打ち消し合う、精度の高い評価が要る。曲線の場合には、有理点を重複度 $r$ で数えることで主要項が打ち消し合った。整数でも、素数を重複度 $m$ で数え、次の表の右の列の不等式にあたる評価を目標にする。

| | 有限体 $\mathbb F_Q$ 上の、種数 $g$ の曲線（Bombieri） | 整数（目標） |
|---|---|---|
| 数えるもの | 有理点。 $Q+\Delta$ 個 | 素数。 $(\log p)/p$ の和が $\log q+\varepsilon$ |
| 重複度 | $r=\sqrt Q$ | $m$ |
| 不等式 | $r(Q+\Delta)\le rQ+(2g+1)Q$ | $m(\log q+\varepsilon)\le m\log q+A\log q$ |
| 不等式から従う評価 | $\Delta\le(2g+1)\sqrt Q$ | $\varepsilon\le(A\log q)/m$ |

$A$ は、余分に使う $q$ 進の桁の数である。臨界線の外に零点があれば、 $m$ を素数の大きさ $X$ の平方根よりわずかに小さくとり、 $m\varepsilon$ が $m$ の正の冪以上になるように区間を選べる。 $A$ は $\sqrt{\log m}$ の整数部分とする。 $m\varepsilon$ は $A\log q$ よりはるかに大きいので、この不等式が成り立てば矛盾が生じる [[ERH26, §2.3]](/references/#erh26)。実際の証明では、この不等式そのものは示さない。 $m\varepsilon$ が $A\log q$ より大きいことを使って、次に述べる階数の増加を上から評価し、矛盾を導く。

### 重複度の作り方

Bombieri は Frobenius を 2 回使う。有理点で値が変わらないことと、 $r$ 乗が加法を保つことである。整数では、この 2 つに**別々の素数**を使う。

1. **数えたい素数** $p$: Fermat の小定理 $a^p\equiv a\pmod p$ が、有理点で値が変わらないことにあたる。
2. **固定した素数** $q$: $m$ を $q$ の冪とすると、 $b^m\equiv b\pmod q$ となる。 $q$ 進の桁 $b$ を $m$ 乗しても、 $q$ を法とした値は変わらない。これを使って $m$ 乗の形を作る。

### 階数の増加による矛盾

Bombieri の証明では、補助関数が 0 でないことを別に示す。零点が極より多い関数は 0 になるので、0 でない関数を作れば、零点の個数が抑えられる。

整数の場合に同じ役割をするのは、整数の値を記録したテンソルに、正確な値を加えたときの、階数にあたる量の増加である。記録する値 1 個あたりの増加を $e$ とする。階数にあたる量には、添字を平面の点に置いたテンソルを測る汎関数を使う。OpenAI 連作の tensor price と同じ種類の量である（[数論的テンソル幾何](/background/arithmetic-tensor-geometry/)）。

| 評価 | 理由 |
|---|---|
| $X\to\infty$ で、 $e$ の上極限は 0 以下 | 素数の和の超過があると、割り切れる量の合計が値の大きさを上回り、正確な値を加えても情報が増えない |
| $e\ge c_0A-o(A)$。 $c_0\gt0$ は定数 | 余分な $A$ 個の桁が独立に残るテンソルを、具体的に作る。素数の和は使わない |

$A\to\infty$ なので、2 つの評価は両立しない。したがって、臨界線の外に零点はない [[ERH26, §2.5]](/references/#erh26)。一般の数体でも、方針は同じである。

## 他の 3 つの方法

### テータリフトによる方法（11 月、Alpöge と Claude）

Dirichlet $L$ 関数を対象とする。整数を微分することにあたる操作がないので、ユニタリ群の間の**テータリフト 1 回を、重複度 1 つ分**とみなし、長さ $X$ の素数の和に対して約 $\sqrt X$ 回つなげる。保型形式のなす格子の余体積を上と下から評価すると、素数の和の片側評価が得られる [[Banks26, §1.3]](/references/#banks26)。

Alpöge は、この証明を「Stepanov の議論の子孫」と説明している [[Alpoge26]](/references/#alpoge26)。きっかけは OpenAI の 10 月 1 日の原稿である。その原稿は、補助的な行列式が素数の高い冪で割り切れることを、Frobenius による合同式で示し、Landau–Siegel 零点がないことを導く [[LandauSiegel26]](/references/#landausiegel26)。Alpöge は、これを「重複度のない Stepanov」と読み、重複度を加える方法を探した。

OpenAI は 9 月 30 日と 10 月 5 日にも、全ての Dirichlet $L$ 関数（ζ を含む）が、それぞれ $\mathop{\mathrm{Re}}s\gt7/8$、 $\mathop{\mathrm{Re}}s\gt11/12$ に零点をもたないと主張する原稿を書いている（quasi-Riemann 予想）。指標の族についての平均を使う方法で、Stepanov の方法とは異なる [[QuasiRH26]](/references/#quasirh26)、[[QuasiRH26b]](/references/#quasirh26b)。

### 高さを 2 通りに評価する方法（12 月、Alpöge ら）

任意の数体の Dedekind $\zeta$ 関数を対象とする。Sernau が付けた解説によると、**Weil の証明を手本とする** [[Sernau26b]](/references/#sernau26b)、[[Rubinstein26b, §IV]](/references/#rubinstein26b)。

積 $C\times C$ 上の因子 $D$ の役割を、試験関数 $f$ がする。示すのは、 $D\cdot D\le2d_1d_2$ （ $d_1$、 $d_2$ は $D$ の 2 つの次数）の類似である。Galois 群の元についての添字を省くと、次の形になる。

$$
\sum_m\Lambda(m)\int f(m\mu)f(\mu)d\mu\le\int f(\mu)d\mu\int f(\mu)\frac{d\mu}{\mu}+\text{(誤差)}
$$

曲線の場合の正値性（Hodge 指数定理）は使えないので、1 つの対象の高さを、整数環の元の大きさによって上から、各素数での重複度によって下から評価する。

### 綜合的交叉理論による方法（12 月 19 日と 25 日、OpenAI）

Weil の証明をさらに直接まねる。積 $\mathop{\mathrm{Spec}}\mathbb Z\times_{\mathbb F_1}\mathop{\mathrm{Spec}}\mathbb Z$ を構成する代わりに、その上の計算に必要なデータだけを、格子の圏の中に作る（[綜合的交叉理論と綜合的数論コホモロジー](/background/spec-z-as-a-curve/#綜合的交叉理論と綜合的数論コホモロジー)）。

Hodge 指数定理の正値性にあたる量（エネルギー）が 0 以上であることを示す。上からの評価だけでなく、符号の変わる和の打ち消しも得られるので、 $\mathbb Q$ 上の楕円曲線の $L$ 関数を扱える [[EllipticRH26]](/references/#ellipticrh26)。12 月 25 日の原稿は、総実体と CM 体上の、正則代数的で polarizable なカスプ保型表現へ広げた [[StrongBSD26]](/references/#strongbsd26)。

この方法で直接証明するのは、楕円曲線などの $L$ 関数の場合である。12 月 25 日の原稿は、Artin $L$ 関数の Riemann 予想を前提に含む。

## 4 つの方法の比較

| | 数論的テンソル幾何 | テータリフト | 高さの 2 通りの評価 | 綜合的交叉理論 |
|---|---|---|---|---|
| 手本 | Stepanov–Bombieri | Stepanov–Bombieri | Weil | Weil |
| 0 でない関数の代わり | 整数値のテンソル | 保型形式の格子 | $p$ 倍が Frobenius のように働く「桁の点」 | 格子の圏の中の切断の空間 |
| 精度のもと | $q$ 進の桁の $m$ 乗 | 約 $\sqrt X$ 回のリフト | 2 つの山をもつ試験関数 | エネルギーが 0 以上であること |
| 得られる素数の評価 | 上だけ | 上だけ | 上だけ | 両側 |
| 零点への移り方 | 明示公式と背理法 | Landau の補題 | Landau の補題 | Laplace 変換の正則性 |

どの方法も、割り切れる回数と大きさを比べる積公式を使う。

[[constantterm26]](/references/#constantterm26) には、ζ の Riemann 予想の証明が 2 つ入っている。1 つは高さを 2 通りに評価する方法、もう 1 つは素数を閉軌道とみなす別の方法である（[constantterm/gln の ζ の Riemann 予想の証明](/constantterm-gln/riemann-hypothesis/)）。




