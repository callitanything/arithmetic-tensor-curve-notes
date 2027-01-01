---
title: "調和形式と L 関数の零点"
---

Hilbert と Pólya に由来する構想では、 $L$ 関数の零点を自己共役作用素の固有値として説明する。自己共役作用素の固有値は実数なので、零点が臨界線上にあることが従う。OpenAI 連作では、数論的テンソル曲線 $\mathcal C_F$ 上の**調和 1 形式**の Hilbert 空間と、そこに作用する流れの生成元によって、この構想が実現される。

ただし、零点の位置の証明には、この Hilbert 空間は使われない。論文 I は、Dedekind $\zeta$ 関数の Riemann 予想などを仮定し、[切断の次数の公式](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式)から、零点の実部が $1/2$ であることと、零点の位数を表す重複度 $m_\rho(t)$ を得る。論文 II は、 $m_\rho(t)$ が調和 1 形式の空間での固有空間の次元に等しいことを示す。

| [段階](/proof-overview/strategy/#段階ごとの内容) | 構成・証明の対象 | 曲線で対応する対象 | 論文 |
|---|---|---|---|
| 5. 調和形式 | elliptic family | 曲線から楕円曲線への写像 | II §3 |
| | Hilbert 空間 $\mathcal H$ の内積 | 写像の次数が定める二次形式 | II §3 |
| | $\mathcal H$ の元が定める切断 | 写像の、曲線の点での値 | II §20–§22 |
| | 流れのユニタリな作用 | $H^1$ への Frobenius の作用 | II §3、§20 |
| 6. 零点 | 重複度 $m_\rho(t)$ の整数性 | Frobenius の固有値の重複度 | I §14 |
| | 調和形式の個数 | $H^1$ の次元 | II §4–§18 |
| | $L$ 関数の零点と極の位数 | 係数つきのコホモロジーと $L$ 関数 | II §25、IV |
| | 積 $\mathcal C_F\times\mathcal C_F$ での交点数 | $C\times C$ での、グラフと対角線の交点数 | IV §18–§19 |

## 例: 有限体上の曲線の零点

$C$ を $\mathbb F_q$ 上の射影的で滑らかな曲線、 $\Phi$ を $H^1$ への Frobenius の作用とする。 $C$ の $\zeta$ 関数の分子は $\det(1-q^{-s}\Phi)$ なので、零点は、 $\Phi$ の固有値 $\alpha$ によって $q^s=\alpha$ と書ける。1 つの $\alpha$ から、虚部が $2\pi/\log q$ ずつ離れた無限個の零点が生じる。

個々の零点を固有値として得るには、 $H^1$ に値をとる $\mathbb R$ 上の関数で

$$
f(y+\log q)=\Phi f(y)
$$

を満たすものの空間を考える。 $x\in\mathbb R$ を、平行移動 $f(y)\mapsto f(y+x)$ で作用させる。 $w$ を固有値 $\alpha$ の固有ベクトルとすると、 $q^s=\alpha$ のとき $f(y)=e^{sy}w$ はこの空間に属し、平行移動で $e^{sx}$ 倍になる。したがって、 $\Phi$ が半単純なら、 $\mathbb R$ の作用の生成元の固有値は、重複度も含めて零点の全体になる [[TensorCurveGuide26, §1.2]](/references/#tensorcurveguide26)。

数体では、閉軌道の長さ $\log q_v$ に共通の単位がないので、この方法は使えない。論文 II は、 $\mathbb R$ が作用する Hilbert 空間を、楕円曲線を使って構成する。

## 段階 5: 調和形式の Hilbert 空間

### 楕円曲線への写像に代わる関手

曲線 $C$ から楕円曲線 $M$ への写像 $P:C\to M$ を考える。 $M$ の原点に対応する直線束を $\mathcal O_M([0])$ とすると、 $P$ の高さと座標は、ベクトル束の引き戻し $P^\ast$ から計算できる [[TensorCurveII26, §1]](/references/#tensorcurveii26)。

| $P$ のデータ | $P^\ast$ による計算方法 | 役割 |
|---|---|---|
| $P$ の高さ | 直線束 $P^\ast\mathcal O_M([0])$ の次数 | 内積を作る |
| $P$ の座標 | 引き戻した切断の比 | 曲線の点での値を与える |

段階 2 の重複度 $m_\rho(t)$ は零点の個数を表すだけで、対応する固有ベクトルを $\mathcal C_F$ 上の対象として与えるわけではない。 $\mathcal C_F$ から $M$ への写像があれば、内積も点での値も得られるが、そのような写像は与えられていない。

そこで論文 II は、写像 $P$ の代わりに、引き戻し $P^\ast$ と同じ性質をもつ関手を使う。 $P^\ast$ は $M$ 上のベクトル束の圏から $C$ 上のベクトル束の圏への完全関手であり、数体では、 $C$ 上のベクトル束を [arithmetic bundle](/arithmetic-tensor-curve/construction/#切断の体系と-arithmetic-bundle) に置き換えた完全関手を考えればよい。 $M$ には $y^2=x^3-x$ を使う。この曲線は $i:(x,y)\mapsto(-x,iy)$ による虚数乗法をもち、そこから $\mathcal H$ の複素構造が得られる。

点の和や差、平均も扱えるように、 $M$ を $M^n$ に広げ、 $\mathbb Q(i)$ の元の組を係数として指定する。曲線の場合に、写像 $P_1,\ldots,P_n$ の一次結合をとることに対応する。

| $n$ | 係数の組 | 対応する点（曲線の場合） |
|---|---|---|
| 1 | $1$ | $P_1$ |
| 1 | $i$ | $iP_1$ （虚数乗法で移した点） |
| 2 | $(1,-1)$ | $P_1-P_2$ |
| 2 | $(\frac12,\frac12)$ | $P_1$ と $P_2$ の平均 |

分母のある係数を使うため、整数倍写像 $M^n\to M^n$ を被覆とみなし、被覆上のベクトル束も関手の定義域に含める。このように定義域を広げた、 $M^n$ 上のベクトル束から arithmetic bundle への完全関手を **elliptic family** という [[TensorCurveII26, 定義 3.3]](/references/#tensorcurveii26)。同じ考え方は、楕円曲線の階数と零点の位数に関する証明 [[BSD26]](/references/#bsd26) でも使われた。

### 高さから作る内積

写像 $C\to M$ の全体は $M$ の加法によって群になり、高さはその上の半正定値な二次形式になる。したがって、和と差の高さから内積が定まる。

elliptic family の場合も、高さ $h$ を、 $\mathcal O_M([0])$ の引き戻しに対応する arithmetic bundle の次数から、自明な直線束に対応する arithmetic bundle の次数を引き、階数で割ったものと定義する。2 つの elliptic family は別々の関手なので、そのままでは差をとれないが、別々のテンソル因子に置くと、2 つの独立な変数をもつ 1 つの elliptic family にまとめられる。高さがそれぞれ $h_1$、 $h_2$ で、差の高さが $h_{12}$ のとき、対応するベクトル $v_1$、 $v_2$ の内積の実部を

$$
\mathop{\mathrm{Re}}\langle v_1,v_2\rangle=\frac12(h_1+h_2-h_{12})
$$

と定める [[TensorCurveII26, 定理 3.6]](/references/#tensorcurveii26)。長さが 0 のベクトルの全体で割り、完備化したものが Hilbert 空間 $\mathcal H$ である。

曲線上の写像の場合と異なり、高さ $h$ は $\lVert v\rVert^2$ と一致するとは限らない。しかし、同じ elliptic family の $N$ 個の複製の平均をとると、 $v$ は変わらず、高さは

$$
\lVert v\rVert^2+\frac{h-\lVert v\rVert^2}{N}
$$

になる。高さは 0 以上なので、 $N\to\infty$ とすると $\lVert v\rVert^2\ge0$ が従う。線形結合についても同様で、内積は半正定値である [[TensorCurveII26, 補題 3.7]](/references/#tensorcurveii26)。

### 数論的テンソル曲線上の切断としての実現

写像 $P:C\to M$ は、 $C$ の点 $c$ での値 $P(c)\in M$ をもつ。同様に、 $\mathcal H$ の元は $\mathcal C_F$ の被覆 $Y$ 上の切断を定める。elliptic family を $Y$ の点で評価した値は複製の選び方に依存するが、多くの複製の平均をとると、選び方による違いの高さは 0 に近づく。この極限によって、 $u\in\mathcal H$ の各点での値が 1 つに定まり、 $Y$ 上の切断 $b(u)$ が得られる。

コンパクト Riemann 面の調和 1 形式は、正則 1 形式と反正則 1 形式の和に分かれる。これにならい、2 つの成分の組を考える。 $\mathcal H$ には、高さの内積から、 $J^2=-1$ を満たす反ユニタリ作用素 $J$ が定まる。虚数乗法 $i$ の作用について、 $b(u)$ の固有値 $i$ の成分と、 $b(Ju)$ の固有値 $-i$ の成分をとり、その組 $\eta_u$ を**調和 1 形式**と呼ぶ [[TensorCurveII26, 定義 22.2]](/references/#tensorcurveii26)。2 つの調和 1 形式の積は 2 次の形式になり、 $\eta_u$ と $\eta_{Ju}$ の積の積分が $\lVert u\rVert^2$ になる。 $u$ に調和 1 形式を対応させる写像は等長なので [[TensorCurveII26, 定理 22.3]](/references/#tensorcurveii26)、以下では $\mathcal H$ の元を調和 1 形式とみなす。

### 流れの作用

有限体上の曲線では、Riemann 予想により、 $H^1$ への Frobenius の作用 $\Phi$ の固有値の絶対値は $\sqrt q$ である。 $\Phi$ が半単純なら、適当な内積について $q^{-1/2}\Phi$ はユニタリになる。Deninger は、数体に付随する空間でも、流れが計量を一定の比率で拡大することを求めた。滑らかなコンパクト 3 次元多様体には、そのような流れは存在しない（[Deninger の力学系](/background/spec-z-as-a-curve/#deninger-の力学系)）。

$\mathcal C_F$ では、内積を多様体の計量ではなく切断の次数から作るので、この性質が成り立つ。点を時間 $x$ だけ流す写像を $\phi_x$ とすると、引き戻し $\phi_x^\ast$ は arithmetic bundle の階数を保ち、次数を $e^x$ 倍する。したがって、内積も $e^x$ 倍になり、 $e^{-x/2}\phi_x^\ast$ はユニタリである。自己共役作用素 $D$ を使って

$$
e^{-x/2}\phi_x^\ast=e^{ixD}
\qquad\text{(1)}
$$

と書ける。引き戻しの生成元 $\frac12+iD$ の固有値は、全て実部が $1/2$ である。

## 段階 6: 零点と調和形式の対応

### 重複度が整数になる理由

Frobenius の固有値の重複度は固有空間の次元なので、整数である。一方、 $m_\rho(t)$ は[切断の次数の公式](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式)の係数として現れる実数で、ベクトル空間の次元として定義されたものではない。

$m_\rho(t)$ が整数であることは、切断の空間の階数が 0 以上であることから導かれる。周波数 $t\ne0$ と表現 $\rho$ を 1 つ選び、そこに零点の条件を集中させる。 $r$ 個の独立な複製をとって、複製の間にも条件を課すと、切断の空間の階数は、 $k=m_\rho(t)$ として

$$
k(k-1)\cdots(k-r+1)
$$

に近づく。全ての $r$ でこの積が 0 以上になるので、 $k$ は 0 以上の整数に限られる。たとえば $k=3/2$ なら、 $r=3$ で負になる [[TensorCurveI26, 定理 14.1]](/references/#tensorcurvei26)。

### 調和形式の個数

$\mathcal H$ の構成には $m_\rho(t)$ を使っていないので、零点に対応する固有ベクトルが $\mathcal H$ に必要な個数だけあるかどうかは、別に証明する必要がある。論文 II は、周波数 $t$ と表現 $\rho$ に対応する成分が、 $\mathcal H$ にちょうど $m_\rho(t)$ 回現れることを示す [[TensorCurveII26, 定理 1.1]](/references/#tensorcurveii26)。証明は、上下からの評価による。

- **上からの評価**: 楕円曲線を係数にもつ切断にも零点の条件を課し、次数を比べる。 $D$ が連続スペクトルをもたないことも、ここから従う。
- **下からの評価**: 複数の独立な複製をとって、階数と次数の変化を測り、必要な個数のベクトルを作る。

### $L$ 関数の零点

曲線上の $\ell$ 進層の $L$ 関数は、その層を係数とするコホモロジーへの Frobenius の作用で表され、零点は $H^1$ から、極は $H^0$ と $H^2$ から生じる。

$\mathcal C_F$ では、大域 Langlands 群 $Z_F$ の有限次元ユニタリ表現 $V$ が定める同変局所系を係数とする。素点 $v$ での $L$ 因子は、 $V$ を [局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/) に制限して定義する。 $V^\vee$ を係数とする $j$ 次の調和形式のうち、 $x\in\mathbb R$ が $e^{sx}$ 倍で作用するものの空間を $H^j_F(V^\vee)_s$ と書く。完備 $L$ 関数 $\Lambda(V,s)$ の零点と極の位数は、次の式で与えられる [[TensorCurveIV26, 定理 1.1]](/references/#tensorcurveiv26)。

$$
\mathrm{ord}_s\Lambda(V,\cdot)=\dim H^1_F(V^\vee)_s-\dim H^0_F(V^\vee)_s-\dim H^2_F(V^\vee)_s
\qquad\text{(2)}
$$

零点は 1 次の調和形式から生じ、(1) により、その実部は $1/2$ である。極は 0 次と 2 次の調和形式から生じる。 $V$ が自明な表現のとき、 $x\in\mathbb R$ は、0 次の形式（定数）に 1 倍で、2 次の形式に、次数と同じ $e^x$ 倍で作用するので、極は $s=0$ と $s=1$ にある。ユニタリな $V$ でも、極の実部は 0 と 1 である。

$V$ が 1 次元の場合は、ユニタリな Hecke 指標の $L$ 関数の Riemann 予想になる [[TensorCurveII26, 定理 1.2]](/references/#tensorcurveii26)。 $V$ が自明な表現のときの $L$ 関数は Dedekind $\zeta$ 関数で、その Riemann 予想は証明の前提に含まれる（[証明の前提](/proof-overview/strategy/#証明の前提)）。

### 積での交点数と明示公式

$C\times C$ 上で、 $q^m$ 乗 Frobenius のグラフと対角線の交点は、 $C$ の $\mathbb F_{q^m}$ 有理点である。その個数は、閉点からも $H^1$ からも計算でき、次の等式が成り立つ。

$$
\sum_{\deg v\mid m}\deg v=1+q^m-\mathrm{tr}(\Phi^m)
$$

左辺は、次数が $m$ の約数である閉点 $v$ についての和である。

$\mathop{\mathrm{Spec}}\mathbb Z$ どうしの積は $\mathop{\mathrm{Spec}}\mathbb Z$ に戻るので、片方の因子だけを動かすことはできない。これに対して、 $\mathcal C_F=[K_F\backslash Y]$ の積は

$$
\mathcal C_F^n\simeq[K_F^n\backslash Y^n]
$$

となり、因子ごとに別々の時間だけ流すことができる [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26)。 $\mathcal C_F\times\mathcal C_F$ 上で、時間 $x$ の流れのグラフ $\lbrace(\phi_x(c),c)\rbrace$ を考える。1 つのグラフだけでは 0 でないコホモロジー類が得られないので、滑らかな関数 $f(x)$ を重みとして、時間について平均する [[TensorCurveIV26, §1.3]](/references/#tensorcurveiv26)。

$f$ の台は有界で、 $x>0$ に含まれるとする。平均したグラフの類と対角線の交点数は、2 通りに計算できる [[TensorCurveIV26, 系 18.5]](/references/#tensorcurveiv26)。係数が自明な場合は、次の等式になる。

$$
\int f(x)(1+e^x)dx-\sum_{s}\int f(x)e^{sx}dx
=\sum_{v\nmid\infty}\sum_{n\ge1}(\log q_v)f(n\log q_v)+(\text{無限素点の項})
\qquad\text{(3)}
$$

左辺の $s$ は、完備 Dedekind $\zeta$ 関数の零点全体を、重複度をこめてわたる。

| | 曲線 $C$ | $\mathcal C_F$ |
|---|---|---|
| 0 次と 2 次のコホモロジー | $1+q^m$ | $\int f(x)(1+e^x)dx$ |
| 1 次のコホモロジー | $\mathrm{tr}(\Phi^m)$ | 零点 $s$ についての和 |
| 対角線との交わり | 次数が $m$ の約数である閉点 | 長さ $\log q_v$ の閉軌道を $n$ 周して戻る点と、固定点 |

(3) は Weil の明示公式である。Deninger は、明示公式を、素点が閉軌道になる空間の跡公式として解釈することを提案していた。論文 IV によれば、(3) は $\mathcal C_F$ の積での交点数から得られる。一般のユニタリな $V$ でも、 $V$ の $L$ 関数について同様の式が成り立つ。

Weil は $C\times C$ での交点数の正値性から Riemann 予想を証明したが、OpenAI 連作では、零点の位置は[切断の空間の次数](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式)に関する不等式から決まり、積での交点数は使われない。


## 有理点と調和形式

Deninger は、楕円曲線 $E/\mathbb Q$ の有理点の空間 $E(\mathbb Q)\otimes\mathbb C$ が、 $E$ に付随すると予想されるコホモロジーの 2 次の部分で、流れの生成元の固有値 1 の固有空間と同型になると予想した。OpenAI 連作でこれにあたるのは、流れで不変な調和 1 形式の空間である。任意のアーベル多様体 $A/F$ の有理点 $P$ に対して、流れで不変な調和 1 形式 $u_P$ が定まる。豊富で対称な直線束 $L$ について

$$
\langle u_P,u_Q\rangle_L=\hat h_L(P+Q)-\hat h_L(P)-\hat h_L(Q)
$$

が成り立ち、内積から Néron–Tate の高さが求まる [[TensorCurveXIV26, §1]](/references/#tensorcurvexiv26)（[有理点の高さと調和形式](/heights-and-special-values/heights/)）。

対応 $P\mapsto u_P$ は、 $A(F)\otimes\mathbb C$ から、流れで不変な調和 1 形式の空間への同型になる。証明には、OpenAI の別の原稿 [[ShaFiniteness26]](/references/#shafiniteness26) による Tate–Shafarevich 群の有限性も使われる。(2) と合わせると、Birch–Swinnerton-Dyer 予想の階数の部分が得られる（[Selmer 群と零点の位数](/extensions-and-selmer-groups/selmer-groups/)）。


