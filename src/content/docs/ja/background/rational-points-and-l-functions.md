---
title: "楕円曲線の有理点と L 関数の特殊値"
---

Birch–Swinnerton-Dyer 予想（以下、BSD 予想）は、楕円曲線の独立な有理点の個数が、 $L$ 関数の中心での零点の位数に等しいと述べる。 $L$ 関数は、各素数を法とする点の個数から作られる。1960 年代に立てられてから 2026 年まで、階数が 2 以上の場合を一般に扱う方法はなかった。

BSD 予想を一般の Galois 表現に広げたのが、Bloch–Kato 予想である。OpenAI 連作の論文 XI〜XVIII は、これらの予想に関わる主張を含む。

| 時期 | 出来事 |
|---|---|
| 1922–1929 年 | Mordell と Weil が、有理点の群が有限生成であることを証明 |
| 1960 年代前半 | Birch と Swinnerton-Dyer が、計算機実験から BSD 予想を立てる |
| 1965 年頃 | Néron と Tate が、有理点の高さを二次形式として定める |
| 1977–1990 年 | Coates と Wiles、Gross と Zagier、Kolyvagin が、保型的な楕円曲線で、零点の位数が 1 以下の場合を証明 |
| 1970–1990 年 | Stark、Beilinson、Bloch と Kato が、予想を他の $L$ 関数と、 $s$ の他の整数値へ広げる |
| 2026 年 12 月 | OpenAI が、位数に制限のない場合の証明を主張 |

## 合同数の問題

有理点の問題の古い例に、合同数の問題がある。3 辺の長さが全て有理数である直角三角形の面積になる正の整数を、**合同数**という。5 は合同数である。

$$
\left(\frac32\right)^2+\left(\frac{20}3\right)^2=\left(\frac{41}6\right)^2,\qquad
\frac12\cdot\frac32\cdot\frac{20}3=5
$$

この三角形は、Fibonacci が 13 世紀に見つけた。1 が合同数でないことは、Fermat が無限降下法で証明した [[Wiles06, §1]](/references/#wiles06)。

$n$ が合同数であることは、楕円曲線 $y^2=x^3-n^2x$ が無限個の有理点をもつことと同値である。上の三角形の斜辺の半分の 2 乗 $(41/12)^2=1681/144$ は、 $y^2=x^3-25x$ の有理点の $x$ 座標になる。この点は、点 $P=(25/4,75/8)$ の 2 倍である（[この点の高さ](/heights-and-special-values/heights/#例-楕円曲線の点の高さ)）。

Tunnell は 1983 年に、 $n$ が合同数なら満たされる、有限回の計算で確認できる条件を与えた [[Tunnell83]](/references/#tunnell83)。 $n$ が平方因子をもたない奇数の場合、条件は、

$$
2x^2+y^2+8z^2=n
$$

の整数解の個数が、 $8z^2$ を $32z^2$ に替えた式の整数解の個数の 2 倍であることである。逆に、この条件を満たせば合同数であることは、BSD 予想を仮定した場合にだけ示されていた [[Wiles06, §1]](/references/#wiles06)。

## 有理点の群と高さ

$E$ を数体 $F$ 上の楕円曲線とする。2 点を通る直線と $E$ の 3 つ目の交点から、有理点の加法が定まり、 $E(F)$ はアーベル群になる。Mordell は 1922 年に、 $F=\mathbb Q$ のとき、この群が有限生成であることを証明した [[Mordell22]](/references/#mordell22)。Weil は 1929 年に、数体上の一般の曲線の Jacobi 多様体に広げた [[Weil29]](/references/#weil29)。したがって、

$$
E(F)\simeq\mathbb Z^r\oplus(\text{有限群})
$$

と書ける。 $r$ を**階数**という。この定理の証明からは、 $r$ を確実に計算する手順は得られない。

有限生成であることの証明では、有理点の**高さ**を使う。高さは、座標の分子と分母の大きさを測る量で、高さが一定以下の有理点は有限個しかない。2 以上の整数 $m$ について $E(F)/mE(F)$ が有限であることと合わせると、高さの小さい有限個の点で全ての点を生成できる。

Néron と Tate は 1960 年代に、高さを調整して、点の加法について正確な二次形式にした [[Neron65]](/references/#neron65)。この Néron–Tate の高さにより、 $E(F)$ を有限位数の部分で割った群は、 $r$ 次元の Euclid 空間の格子になる。格子の基底の内積を並べた行列の行列式を、**regulator** という。

高さは、有理点が**有限個**であることを示す研究でも使われてきた。Faltings は 1983 年に、アーベル多様体そのものの高さを定義して、種数が 2 以上の曲線の有理点は有限個であるという Mordell 予想を証明した [[Faltings83]](/references/#faltings83)。楕円曲線には、有理点が有限個の場合と無限個の場合があり、どちらになるかを BSD 予想が扱う。

## BSD 予想

### 計算機実験

素数 $p$ を法とする点の個数を、無限遠点も含めて $N_p$ とする。有理点が多い曲線では、法 $p$ の点も多くなると期待できる。Birch と Swinnerton-Dyer は、Cambridge 大学の計算機 EDSAC で $N_p$ を計算し、積の増え方が階数で決まると予想した [[BSD65]](/references/#bsd65)。

$$
\prod_{p\le X}\frac{N_p}p\sim C(\log X)^r
$$

良い還元をもつ $p$ では、 $L(E,s)$ の Euler 因子の $s=1$ での値は $p/N_p$ である。階数が 1 以上のとき、積が $X\to\infty$ で発散することは、形式的には $L(E,1)=0$ にあたる。これを $L$ 関数の言葉で述べたものが、BSD 予想である。

### 予想の 2 つの部分

- **階数の部分**: $L(E/F,s)$ の $s=1$ での零点の位数は、階数 $r$ に等しい。Clay 数学研究所の懸賞問題は、 $F=\mathbb Q$ のこの部分である [[Wiles06]](/references/#wiles06)。
- **主要項の部分**: $(s-1)^r$ の係数は、regulator、Tate–Shafarevich 群 $\mathrm{III}$ の位数、無限素点での $E$ の周期（ $F=\mathbb Q$ では実周期）、 $F$ の判別式、悪い還元をもつ素点ごとの局所因子などで書ける。 $\mathrm{III}$ が有限であることも、予想に含まれる。

主要項の公式には、数体 $F$ の類数公式の各項にあたる量が現れる。

| | 数体 $F$ の類数公式 | BSD 予想 |
|---|---|---|
| $L$ 関数と点 | $\zeta_F(s)$ の $s=0$ | $L(E/F,s)$ の $s=1$ |
| 零点の位数 | 単数群の階数 | 有理点の群の階数 |
| 高さの行列式 | 単数の regulator | 有理点の regulator |
| 有限群の位数 | 類数 | $\mathrm{III}$ の位数 |
| 分母 | 1 の冪根の個数 | 有限位数の有理点の個数の 2 乗 |

実周期と局所因子は、 $s=0$ での類数公式にはない項である。 $F=\mathbb Q$ のとき、実周期は、楕円曲線の微分形式を実数の点の上で積分した値である（[周期と超越数](/background/periods/)）。

予想が立てられた当時は、虚数乗法をもつ場合などを除き、 $L(E,s)$ が $s=1$ まで延長できることも分かっていなかった。 $\mathbb Q$ 上の楕円曲線でこれを保証したのは、Wiles に始まり 2001 年に完成した保型性の定理である [[Wiles95]](/references/#wiles95)、[[BCDT01]](/references/#bcdt01)。Langlands 対応の一部が、BSD 予想を述べる前提になっている。

## 2025 年以前の主な結果

| 年 | 人 | 結果 |
|---|---|---|
| 1977 | Coates、Wiles | $E/\mathbb Q$ が虚数乗法をもち、 $L(E,1)\ne0$ なら、 $E(\mathbb Q)$ は有限 [[CoatesWiles77]](/references/#coateswiles77) |
| 1986 | Gross、Zagier | 虚 2 次体上で考えた $L$ 関数の $s=1$ での微分は、Heegner 点の高さの定数倍に等しい [[GrossZagier86]](/references/#grosszagier86) |
| 1989–1990 | Kolyvagin | Gross–Zagier の公式と合わせ、保型的な $E/\mathbb Q$ の零点の位数が 1 以下なら、階数の等式が成り立ち、 $\mathrm{III}$ は有限 [[Kolyvagin89]](/references/#kolyvagin89)、[[Wiles06]](/references/#wiles06)。位数 0 の場合に置かれた解析的な仮定は、直後に別の研究で確認された。2001 年の保型性の定理により、 $\mathbb Q$ 上の全ての楕円曲線に適用できるようになった |
| 2001 | 張寿武（Shou-Wu Zhang） | Gross–Zagier と Kolyvagin の結果を、総実体上の、ある条件を満たす保型的なアーベル多様体に拡張 [[ZhangSW01]](/references/#zhangsw01) |
| 2004 | 加藤和也 | 別の方法（ $K_2$ の元から作る Euler 系）で、 $L$ 関数の値と Selmer 群を結びつける [[Kato04]](/references/#kato04) |
| 2014 | Bhargava、Skinner、Zhang（Wei Zhang） | $\mathbb Q$ 上の楕円曲線を、方程式の係数の大きさの順に並べると、66% 以上で階数の等式が成り立つ [[BSZ14]](/references/#bsz14) |
| 2020 | Skinner | 逆に、階数が 1 で $\mathrm{III}$ が有限なら、ある条件のもとで、零点の位数は 1 [[Skinner20]](/references/#skinner20) |

### 位数が 2 以上の場合の困難

Gross–Zagier の公式は、 $L$ 関数の 1 階微分を、**Heegner 点**という 1 つの具体的な有理点の高さで表す。Heegner 点は、モジュラー曲線の特別な点から作る。零点の位数が 2 以上なら、1 階微分は 0 なので、公式から Heegner 点の高さは 0 になり、この点は有限位数である。独立な点を 2 つ以上作る方法は知られていなかった。

関数体では、階数が零点の位数以下であることを Artin と Tate が 1960 年代に示した。等号は、 $\mathrm{III}$ の有限性と同値である [[Wiles06]](/references/#wiles06)。数体では、この不等式も一般には示されていなかった。 $\mathbb Q$ 上の楕円曲線では、上の表の結果から、階数が 2 以上なら零点の位数も 2 以上であることまでは分かるが、階数が 3 以上のときに、位数が階数以上であることを示す方法はなかった。

## 他の L 関数への一般化

BSD 予想は、 $s$ が整数のときの $L$ 関数の振る舞いを数論的な量で表す、一連の予想の 1 つとみなされるようになった。

| 予想 | 対象 | 内容 |
|---|---|---|
| Stark 予想（1970 年代）[[Stark80]](/references/#stark80) | Artin $L$ 関数の $s=0$ | 主要項を、単数の対数の行列式と代数的数の積で表す |
| Beilinson 予想（1980 年代）[[Beilinson85]](/references/#beilinson85) | 代数多様体の $L$ 関数の整数 $s$ | 主要項を、高次の regulator と有理数の積で表す |
| Bloch–Kato 予想（1990 年）[[BlochKato90]](/references/#blochkato90) | モチーフの $L$ 関数の整数 $s$ | 零点の位数を Selmer 群の次元で表し、Beilinson 予想では決まらない有理数の部分も定める |
| 同変玉河数予想 [[BurnsFlach01]](/references/#burnsflach01) | Galois 群などの作用をもつモチーフ | Bloch–Kato 予想を、群の作用ごとに精密化する |

Bloch–Kato 予想の零点の位数の部分は、幾何的な $\ell$ 進表現 $V$ について

$$
\mathrm{ord}_{s=0}L(V,s)=\dim H^1_f(F,V^\vee(1))-\dim H^0(F,V^\vee(1))
$$

と述べられる [[Bellaiche09, 予想 4.1]](/references/#bellaiche09)。 $V=\mathbb Q_\ell$ なら Dirichlet の単数定理になる。 $V=V_\ell E$ なら、 $V^\vee(1)\simeq V$ なので右辺は $\dim H^1_f(F,V_\ell E)$ になり、 $\mathrm{III}$ の有限性を認めれば BSD 予想の階数の部分になる。

左辺は局所的な情報から作った関数の位数で、右辺は、主に、大域的な表現の拡大がなす空間の次元である。右辺が左辺以上であることを示すには拡大を作る必要があり、以下であることを示すには拡大を制限する必要がある。従来は、前者に保型形式の合同、後者に Euler 系という、別々の方法が使われてきた [[Bellaiche09, §4.1]](/references/#bellaiche09)。

## 2026 年の主張

2026 年の 12 月に、OpenAI は次の原稿を続けて公開した。いずれも査読を経ていない。

| 公開日 | 対象 | 主張 |
|---|---|---|
| 12 月 19 日 | $\mathbb Q$ 上の楕円曲線 | BSD 予想の階数の部分 [[BSD26]](/references/#bsd26) |
| 12 月 25 日 | 数体上のアーベル多様体 | BSD 予想の階数の部分と主要項の部分 [[StrongBSD26]](/references/#strongbsd26) |
| 12 月 31 日 | 数体上の幾何的な $\ell$ 進表現 | Bloch–Kato 予想の零点の位数の部分（[論文 XI〜XIII](/extensions-and-selmer-groups/selmer-groups/)） |
| 12 月 31 日 | 数体上のアーベル多様体 | 有理点を調和 1 形式として表し、その内積が Néron–Tate の高さの内積に一致する（[論文 XIV](/heights-and-special-values/heights/)） |

表の上の 2 つは、OpenAI 連作とは別の原稿である。OpenAI 連作では、論文 XI〜XIII が対象をアーベル多様体から幾何的な $\ell$ 進表現に広げ、論文 XIV が、有理点ごとに $\mathcal C_F$ 上の調和 1 形式を構成する。

いずれの原稿の主定理も、Heegner 点のように座標を計算できる有理点を与えるものではない。


