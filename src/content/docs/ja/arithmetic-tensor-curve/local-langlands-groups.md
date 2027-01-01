---
title: "局所 Langlands 群: 数論的テンソル曲線の点の固定群"
---

数体 $F$ の素点 $v$ は、数論的テンソル曲線 $\mathcal C_F$ の閉軌道（ $v$ が有限素点の場合）または固定点（無限素点の場合）に対応する。そこに属する点を、 $\mathcal C_F=[K_F\backslash Y]$ の被覆 $Y$ に持ち上げる。 $Y$ に作用する群 $Z_F=\mathbb R\times K_F$ の中で、その点を固定する部分群は、**局所 Langlands 群**になる [[TensorCurveIII26, 定理 1.1]](/references/#tensorcurveiii26)。この固定群を $D_v$ と書く。

$$
D_v\simeq
\begin{cases}
W_{F_v}\times\mathrm{SU}(2)&(v\ \text{は有限素点})\\
W_{F_v}&(v\ \text{は無限素点})
\end{cases}
\qquad\text{(1)}
$$

$Z_F$ は大域 Langlands 群であり、(1) によって局所 Langlands 群の埋め込みをもつ。 $Z_F$ の表現を $D_v$ に制限すると、素点 $v$ での局所パラメータが得られる。

## 固定群の元の分類

有限素点 $v$ の閉軌道上に点をとる。固定群は、次の 2 種類の元で生成される。

| 固定群の元 | 意味 |
|---|---|
| $\mathbb R$ 成分が $\log q_v$ の元 | 時間 $\log q_v$ だけ流して軌道を 1 周した後、 $K_F$ の元の作用で出発点に戻す。Weil 群での像は、数論的 Frobenius の持ち上げになる |
| $\mathbb R$ 成分が 0 の元 | $K_F$ の元だけで点を固定する。全体は、惰性群 $I_v$ と $\mathrm{SU}(2)$ の積になる |

$\mathbb R$ 成分が $\log q_v$ の元の 1 つを $z_v=(\log q_v,h_v)$ と書く。原稿では first return と呼ばれる。 惰性群 $I_v$ と $\mathrm{SU}(2)$ がともに自明に作用する（ $v$ で不分岐な）表現では、 $z_v$ の作用は共役を除いて 1 つに定まる。

惰性群の、上付き番号による分岐フィルトレーションも、切断の測定から復元される。

## 固定群の決定

固定群は、切断の次数から求められる。切断の空間に、 $z\in\mathbb R\times K$ だけ離れた 2 つの零点の条件を課すと、 $z$ が固定群に属する場合に限って、2 つの条件が素点 $v$ で重なり、次数が変化する。この変化を測度で表すと、その台が固定群になる [[TensorCurveI26, 命題 20.2]](/references/#tensorcurvei26)。

有限 Galois 拡大に対しては、この測度を具体的に計算できる。その結果、軌道の点は $\overline{\mathbb Q}$ の素点を 1 つ定め、固定群のうち $\mathbb R$ 成分が 0 の部分の $G_{\mathbb Q}$ での像は、その素点の惰性群に一致する [[TensorCurveI26, 定理 20.5]](/references/#tensorcurvei26)。

## SU(2) の因子

有限素点では、固定群から Weil 群への射影は $\mathrm{SU}(2)$ を核にもつ。Weil–Deligne 表現のモノドロミー作用素 $N$ は、この $\mathrm{SU}(2)$ の作用から定まる。

素数 $p$ の固定群に $\mathrm{SU}(2)$ が含まれることは、 $p$ で分裂乗法的還元をもつ楕円曲線

$$
y^2+xy=x^3+p
$$

を使って示される [[TensorCurveIII26, 定理 14.1]](/references/#tensorcurveiii26)。この曲線は $Z_{\mathbb Q}$ の 2 次元表現を定める。切断の次数から、固定群の元の上の確率測度が定まる。この測度で、 $\mathbb R$ 成分が $\log p$ の元の跡を平均すると $p^{-1/2}$、 $2\log p$ の元では $p^{-1}$ になる。平均が 0 でないことから、惰性群は自明に作用する。もし $\mathrm{SU}(2)$ も自明に作用するなら、2 つの平均は、1 つの行列 $B\in\mathrm{SL}_2(\mathbb C)$ の $\mathrm{tr}B$ と $\mathrm{tr}(B^2)=(\mathrm{tr}B)^2-2$ に等しいはずだが、上の値はこの関係を満たさない。

## Euler 因子

$Z_F$ のユニタリ表現 $V$ を $v$ の固定群に制限し、 $\mathrm{SU}(2)$ の $k$ 次対称冪ごとに $\bigoplus_kE_k\otimes\mathrm{Sym}^k\mathbb C^2$ と分ける。Euler 因子は次のようになる [[TensorCurveGuide26, §1.3]](/references/#tensorcurveguide26)。

$$
L_v(V,s)=\prod_k\det\bigl(1-q_v^{-s-k/2}\mathrm{Fr}_v\mid E_k^{I_v}\bigr)^{-1}
$$

ここで $\mathrm{Fr}_v$ は、数論的 Frobenius の持ち上げの作用である。

## 大域 Langlands 群としての性質

大域 Langlands 群は、 $\mathrm{GL}_n$ のカスプ保型表現に対応する表現をもち、全ての局所 Langlands 群からの準同型をもつ群として、存在が予想されていた（[Langlands 対応の主張](/background/automorphic-and-galois/#langlands-対応相互律の主張)）。論文 VIII によれば、 $Z_F$ はこの性質をもつ（[カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/)）。Weil 群 $W_F$ への射影と、 $Z_F$ の一意性については、[大域 Langlands 群の一意性と構造](/langlands-correspondence/global-langlands-group/) で説明する。

## 結び目との類似

閉軌道の固定群は、結び目の管状近傍の境界の基本群に似ている。 $\mathbb R$ 成分が $\log q_v$ の元が、結び目に沿うロンジチュード（longitude）、惰性群の元が、結び目を囲むメリディアン（meridian）にあたる（[結び目と素数の類似](/background/knots-and-primes/)）。体の拡大での素点の分解は、軌道の周期と、固定群どうしの指数から読み取れる。

2 つの閉軌道の絡み数に対応する不変量は、OpenAI 連作では定義されていない。絡み数の類似である Legendre 記号は $\mathbb Z/2$ を係数とする不変量だが、 $\mathcal C_F$ について計算されているのは複素係数のコホモロジーである（[数論的位相幾何についての展望](/introduction/outlook/#数論的位相幾何)）。



