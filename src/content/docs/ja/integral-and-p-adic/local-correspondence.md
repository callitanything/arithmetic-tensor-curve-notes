---
title: "p 進係数の局所対応"
---

$K$ を $\mathbb Q_p$ の有限次拡大とし、 $J$ を $K$ 上の連結簡約群の $K$ 有理点のなす群とする。複素数を係数とする局所 Langlands 対応は、 $J$ の既約で滑らかな表現を、 $L$ 群に値をとる $K$ のパラメータによって、有限個ずつの組に分類する。 $\mathrm{GL}_n$ では、パラメータは $n$ 次元の Weil–Deligne 表現で、表現と一対一に対応する。論文 XXV は、係数を、 $p$ の冪を法とする環や $p$ 進体に替えた対応を扱う。係数の素数が $K$ の剰余標数 $p$ と一致する場合で、半単純でない表現や捩れが重要になる。XXV は、表現を 1 つずつ対応させる代わりに、 $J$ の表現の導来圏を、Galois 表現のモジュライ空間上の層の圏に埋め込む。

大域的な応用は、[局所対称空間](/integral-and-p-adic/locally-symmetric-spaces/)、[eigenvariety](/integral-and-p-adic/eigenvarieties/)、[志村多様体](/integral-and-p-adic/shimura-varieties/) で扱う。

## 以前の結果との比較

| 結果 | 群 | 対応の形 |
|---|---|---|
| Colmez、Dospinescu、Paškūnas [[CDP14]](/references/#cdp14) | $\mathrm{GL}_2(\mathbb Q_p)$ | 絶対既約で許容的なユニタリ Banach 表現（通常型を除く）と、絶対既約な 2 次元 Galois 表現の全単射 |
| Paškūnas [[Paskunas13]](/references/#paskunas13) | $\mathrm{GL}_2(\mathbb Q_p)$、中心指標を固定、 $p\ge5$ | 表現の圏のブロックの中心を、Galois 表現の変形環として決定 |
| Emerton、Gee、Hellmann [[EGH22]](/references/#egh22) | $\mathrm{GL}_n(K)$ | 滑らかな表現の導来圏から、Galois 表現のスタック上の連接層の導来圏への、充満忠実な関手を予想 |
| Johansson、Newton、Wang-Erickson [[JNW26]](/references/#jnw26) | $\mathrm{GL}_2(\mathbb Q_p)$、中心指標を固定、 $p\ge5$ | 局所許容な表現の導来圏について、充満忠実な関手を構成 |
| Dotto、Emerton、Gee [[DottoEmertonGee26]](/references/#dottoemertongee26) | $\mathrm{GL}_2(\mathbb Q_p)$、中心指標を固定、 $p\ge5$ | $p$ 冪で消える滑らかな表現の導来圏の全体に拡張 |
| 論文 XXV | $p$ 進体上の連結簡約群。素数 $p$ と中心指標に制限を置かない | 滑らかな表現の導来圏を、準連接層の導来圏に充満忠実に埋め込む |

関手が**充満忠実**であるとは、2 つの対象の間の射の全体が、移した先でも変わらないことをいう。導来圏の間の関手の場合は、全ての次数の $\mathrm{Ext}$ 群も変わらない。表現の拡大の情報は、 $\mathrm{Ext}^1$ として、層の側に全て残る。予想の背景は [p 進局所 Langlands 対応](/history/local-fields/#p-進局所-langlands-対応) にある。

## 係数と圏

以下では、次の記号を使う。

| 記号 | 意味 |
|---|---|
| $\mathcal O$、 $\varpi$、 $k$ | 係数とする $p$ 進体の整数環、その素元、剰余体 |
| $\mathcal O_s$ | $\mathcal O/\varpi^s$ |
| $J$ の滑らかな表現 | 各ベクトルが、ある開部分群で固定される表現 |
| $\mathcal X_K$ | $K$ の Galois 表現（一般の群では、双対群に値をとるパラメータ）のモジュライスタック |
| $\varepsilon$ | $p$ 進円分指標 |

スタック $\mathcal X_K$ は、Galois 表現の同型類の集合に、自己同型と無限小変形の情報を加えたものである。どちらも、Galois 表現の拡大を調べるのに必要になる。半単純化が等しい 2 つの Galois 表現も、同型でなければ、 $\mathcal X_K$ では区別される。 $\mathcal X_K$ 上の準連接層は、 $\mathcal X_K$ の各点にベクトル空間を対応させる。その次元は、点によって変わってもよい。

## 例: 1 次元の場合

$J=K^\times$ とする。 $K^\times$ は、整数環の単数群 $\mathcal O_K^\times$ と、素元 $\pi$ が生成する無限巡回群の直積である。 $K^\times$ の指標は、 $\mathcal O_K^\times$ への制限と、 $\pi$ の値で決まる。

$\mathcal O_K^\times$ は、有限群 $C_0$ と、 $d=[K:\mathbb Q_p]$ 個の $\mathbb Z_p$ の直積である。各 $\mathbb Z_p$ の生成元の値を $1+T_i$、 $\pi$ の値を $Z$ と書くと、指標の空間の座標環は

$$
R_s=\mathcal O_s[C_0][[T_1,\ldots,T_d]][Z^{\pm1}]
$$

になる。滑らかな表現のベクトルは十分小さい開部分群で固定されるので、 $T_i$ はベクトルごとに冪零に作用する。この条件を課した $R_s$ 加群の導来圏が、 $K^\times$ の滑らかな表現の導来圏と同値になる [[TensorCurveXXV26, 定理 2.1]](/references/#tensorcurvexxv26)。 $Z$ には冪零の条件がない。

局所類体論により、 $K^\times$ の指標は 1 次元の Galois 表現に対応するので、 $R_s$ が定める空間は、1 次元の Galois 表現のモジュライ空間になる。開部分群 $U$ に対し、関数の空間 $\mathcal O_s[K^\times/U]$ は、 $U$ で自明な指標の全体がなす閉部分空間の構造層に移る。

## 滑らかな表現の導来圏の埋め込み

XXV は、 $J$ の滑らかで、各ベクトルが $p$ の冪で消える表現の導来圏から、 $\mathcal X_K$ 上の捻れた準連接層の導来圏への関手 $N$ を構成し、充満忠実であると主張する [[TensorCurveXXV26, 定理 1.1]](/references/#tensorcurvexxv26)。「捻れ」は、 $J$ が準分裂な群のどの内部形式かを、層の側で記録するデータである。

係数の $p$ 冪を制限しない場合（ $s=\infty$ ）を述べる。十分小さい開部分群 $U$ についての表現 $k[J/U]$ は、次数 0 だけにある層に移る。 $N$ の像は、このような層から、余極限と錐をとる操作で生成される部分圏である。一般の表現は、 $k[J/U]$ の形の表現とその余極限を並べた複体で表されるので、次数 0 の表現が、次数 $-a$ から 0 までにわたる複体に移ることがある。 $a$ は随伴群の $K$ 上の階数で、 $\mathrm{GL}_n(K)$ では $a=n-1$ である。 $\mathrm{GL}_n(K)$ では、次数 $-a$ にコホモロジーをもつ例があるので、この対応は導来圏で述べる必要がある。

## 整係数のパケット

### Galois 表現に対応する表現

$\mathcal X_K$ の点、つまり $\mathcal O$ を係数とする Galois 表現 $x$ を 1 つとる。 $N$ から、 $x$ に対応する $J$ の表現 $\Pi_x$ が、次のように得られる。

| 操作 | 結果 |
|---|---|
| $\mathcal O_s[J/U]$ を $N$ で移し、 $x$ でのファイバーをとる | $U$ と $s$ ごとの加群 |
| $U$ を小さくし、 $s$ を大きくする逆極限をとる | $J$ が連続に作用する副有限な $\mathcal O$ 加群 $B_x$ |
| $B_x$ 上の連続な線形汎関数をとる | **パケット** $\Pi_x=\mathrm{Hom}^{\mathrm{cts}}_{\mathcal O}(B_x,\mathcal O)$ |

$J$ の作用は、剰余類の空間 $J/U$ の間の写像から生じる。複素係数のパケットは有限個の表現の集合だが、ここでは 1 つの表現を指す。 $x$ を $\varpi^s$ で還元した点のパケットは、値を $\mathcal O_s$ にした汎関数の空間になる。 $J=K^\times$ では、 $B_x$ は階数 1 の $\mathcal O$ 加群で、 $\Pi_x$ は、局所類体論で $x$ に対応する指標である。

### 還元で増える汎関数

$\mathcal O_s$ に値をとる汎関数は、 $\mathcal O$ に値をとる汎関数の還元になるとは限らない。 $J$ の作用を忘れ、 $B=\mathcal O\oplus\mathcal O/\varpi$ とする。 $\mathcal O$ に値をとる汎関数は第 1 成分だけで決まり、階数 1 の $\mathcal O$ 加群をなす。 $k=\mathcal O/\varpi$ に値をとる汎関数の空間は 2 次元になる。増えた 1 次元は、捩れ部分 $\mathcal O/\varpi$ から来る。

XXV の定理 1.2 は、一般の $B$ でも、捩れだけが原因であることを述べる。 $\mathcal O_s$ に値をとる汎関数が $\mathcal O_{s+r}$ に値をとる汎関数に持ち上がるのは、 $B$ の元のうち $\varpi^r$ で消えるものを全て 0 に移すとき、かつそのときに限る。

### パケットの層と環

法 $p$ の半単純な Galois 表現を 1 つ固定し、還元の半単純化がそれに等しい Galois 表現の全体を考える。XXV は、この範囲のパケットを 1 つの連接層 $P$ にまとめ、 $P$ の自己準同型環 $\Lambda$ を調べる [[TensorCurveXXV26, 定理 1.3]](/references/#tensorcurvexxv26)。 $P$ の $x$ でのファイバーを $P_x$ と書くと、 $x$ によらない 1 つの加群 $P_0$ があり、

$$
B_x=P_0\mathbin{\widehat\otimes}_\Lambda P_x
$$

となる。 $P_0$ には、 $J$ と $\Lambda$ がどちらも右から、互いに可換に作用する。 $x$ による違いは $P_x$ に、 $J$ の作用は $P_0$ に分かれる。

| | $J=K^\times$ の場合 | 一般の場合 |
|---|---|---|
| $P$ | 構造層 | 連接層。ファイバーの次元は点によって変わる |
| $\Lambda$ | 固定した指標の近くでの、座標環 $R_s$ の完備化 | 非可換な環。中心は、Galois 表現の、共役で不変な関数の環 |

パケットから、核、余核、有限個の直和をとって得られる表現の圏は、長さ有限の右 $\Lambda$ 加群の圏を、法 $p$ の半単純表現の全てにわたって合わせたものと同値になる。 $\mathrm{GL}_n(K)$ では、 $\Lambda$ の中心は、固定した半単純表現の擬表現（Galois 表現から、特性多項式の情報だけを残したもの）の普遍変形環である。Paškūnas が $\mathrm{GL}_2(\mathbb Q_p)$ のブロックで得た記述の、一般の階数での類似になっている。

### 2 つの指標の直和での例

$B_x$ の捩れは、 $P_x$ の捩れから計算できる。 $\mathrm{GL}_n(K)$ では、 $P$ が $x$ の近くで局所自由になるのは、円分指標で捻った準同型 $x\to x(1)$ のうち、冪零なものが 0 だけのとき、かつそのときに限る [[TensorCurveXXV26, 定理 92.14]](/references/#tensorcurvexxv26)。

$K=\mathbb Q_p$、 $p\ge5$ とし、Galois 表現 $1\oplus\varepsilon^p$ を考える。 $p$ 進体の係数では、2 つの指標の比 $\varepsilon^p$ は $\varepsilon$ と異なるので、0 でない冪零な準同型はなく、 $P$ は局所自由である。 $\mathbb F_p^\times$ の元は $p$ 乗しても変わらないので、法 $p$ では比が $\varepsilon$ に等しくなり、0 でない冪零な準同型が現れる。このため、 $P$ のファイバーの次元は、法 $p$ の点で増える。増えた分が、 $P_x$ の $p$ で消える捩れになる [[TensorCurveXXV26, 例 92.18]](/references/#tensorcurvexxv26)。この例では、 $p$ 進体上のパケットを還元しても、法 $p$ の Galois 表現のパケットの全体は得られない。

## 証明の考え方

$J$ の表現は、[Fargues–Fontaine 曲線](/history/local-fields/#局所-langlands-対応の幾何化fargues-と-scholze)上の束のモジュライ $\mathrm{Bun}$ の、1 つの部分に台をもつ層として表される。 $\mathrm{Bun}$ の全体で考えると Hecke 作用素があり、 $\mathcal X_K$ 上のベクトル束が、 $\mathrm{Bun}$ 上の層に作用する（spectral action）。XXV は、この作用を使って、 $\mathrm{Bun}$ 上のコンパクトな対象の圏と、 $\mathcal X_K$ 上のある連接複体の圏が同値になることを示す [[TensorCurveXXV26, 定理 36.7、37.2]](/references/#tensorcurvexxv26)。

$k[J/U]$ の像が次数 0 だけにあることは、像の台の余次元の評価から従う [[TensorCurveXXV26, 定理 45.1]](/references/#tensorcurvexxv26)。この評価には、 $\mathcal X_K$ の法 $p$ の部分の次元の上限が必要で、総実体の Galois 表現と保型形式を使って示す [[TensorCurveXXV26, 定理 44.3]](/references/#tensorcurvexxv26)。

$\ell\ne p$ の整係数の予想への [Li、Cho、Zhang の反例](/history/local-fields/#圏論的局所-langlands-予想の現状) は、層の側に、 $\mathrm{Ext}$ が無限に多くの次数で 0 にならない対象があることを使っていた。XXV の比較では、そのような対象は、コンパクトな対象の像に含まれない。

## 局所解析的表現

係数を $p$ 進体にすると、滑らかな表現のほかに、 $J$ の作用が局所的に収束する冪級数で書ける**局所解析的表現**がある。対応する Galois 側の対象は、Robba 環と呼ばれる環上の加群で、 $(\varphi,\Gamma)$ 加群と呼ばれるものである。 $K$ の $p$ 進 Galois 表現は $(\varphi,\Gamma)$ 加群を定めるが、Galois 表現から来ない $(\varphi,\Gamma)$ 加群もある。

この場合、充満忠実性はそのままでは成り立たない。0 でないのに、Galois 側で 0 に移る表現があるためである [[TensorCurveXXV26, 例 143.4]](/references/#tensorcurvexxv26)。XXV は、そのような表現の圏で割ると、関手が充満忠実になることを示す [[TensorCurveXXV26, 定理 1.4]](/references/#tensorcurvexxv26)。許容な局所解析的表現への射は、割る前と変わらない。この結果は、[eigenvariety](/integral-and-p-adic/eigenvarieties/) の局所的な計算に使われる。

## 残る課題

- 次数の範囲 $[-a,0]$ の下端が実際に現れることは、 $\mathrm{GL}_n$ などの一部の群で示されている。一般の群では、追加の仮定を置く [[TensorCurveXXV26, 定理 45.1]](/references/#tensorcurvexxv26)。
- 環 $\Lambda$ で記述できるのは、パケットから核、余核、直和で得られる表現に限る。 $J$ の滑らかな表現の全体は、導来圏の埋め込み $N$ だけで扱われる。


