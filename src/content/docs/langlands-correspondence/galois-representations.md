---
title: "Galois 表現と同変局所系の対応"
---

$G_F$ の幾何的な $\ell$ 進表現と、数論的テンソル曲線 $\mathcal C_F$ 上の代数的な同変局所系の間の対応の構成を説明する。同変局所系は、大域 Langlands 群 $Z_F$ の有限次元複素表現から定まる（[空間と群の作用](/arithmetic-tensor-curve/curve/#空間と群の作用)）。論文 V が $\ell$ 進表現の局所的な性質（重みモノドロミー予想と Frobenius の半単純性）を示し、論文 VI がそれを使って対応を構成する。

カスプ保型表現との対応（[カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/)）と合わせると、既約で幾何的な $\ell$ 進表現と、 $L$ 代数的なカスプ保型表現が一対一に対応する [[TensorCurveVIII26, 定理 18.1]](/references/#tensorcurveviii26)。

$Z_F=\mathbb R\times K_F$ は $\mathcal C_F$ の対称性の群で、 $\mathbb R$ の作用を流れという。 $K_F$ はコンパクト群で、 $G_F$ への全射をもつ。有限素点 $v$ は、流れの長さ $\log q_v$ の閉軌道になる。軌道の点を時間 $\log q_v$ だけ流した後、出発点に戻すために作用させる $K_F$ の元を $h_v$ と書く。その他の記号は [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) による。

## 対応の主張

体の同型 $\iota:\overline{\mathbb Q}_\ell\simeq\mathbb C$ を固定する。次の 2 つの同型類の間に、全単射 $V\mapsto R_F(V)$ がある [[TensorCurveVI26, 定理 1.1]](/references/#tensorcurvevi26)。

- $G_F$ の半単純で幾何的な $\ell$ 進表現。**幾何的**とは、有限個の素点の外で不分岐で、 $\ell$ の上の全ての素点で de Rham であることをいう（[モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/)）。
- $Z_F$ の代数的な有限次元複素表現。**代数的**とは、全ての無限素点で、固定群の中の $\mathbb C^\times$ への制限が、指標 $z^a\bar z^b$ （ $a,b\in\mathbb Z$ ）の直和になることをいう。

### 符号の規約

論文 V と VI は数論的 Frobenius を使い、円分指標 $\chi_\ell$ の重みを正にとる。この規約での値を、このファイルでは $a$ と $w$ で表す。 $X$ は $F$ 上の滑らかで固有な多様体とする。

| 記号 | 定義 | $\chi_\ell$ | 楕円曲線の Tate 加群 | $H^i_{\text{ét}}(X_{\overline F},\overline{\mathbb Q}_\ell)$ |
|---|---|---|---|---|
| $a$ | Hodge–Tate 重みの符号を変えた値 | 1 | 0、1 | $-i$ から 0 まで |
| $w$ | $\ell$ の上にない、ほとんど全ての素点 $v$ で、数論的 Frobenius の固有値の絶対値が $q_v^{w/2}$ になる整数 | 2 | 1 | $-i$ |

既約な $V$ では、 $w$ は、全ての埋め込み $F\hookrightarrow\overline{\mathbb Q}_\ell$ にわたる $a$ の平均の 2 倍に等しい。 $\chi_\ell$ に対応する $Z_F$ の表現は、 $x\in\mathbb R$ が $e^x$ 倍で、 $K_F$ が自明に作用する 1 次元の表現である。

### 表現から読み取れる情報

$V$ と $R_F(V)$ の情報は、次のように対応する。

| $G_F$ の $\ell$ 進表現 | $Z_F$ の複素表現 |
|---|---|
| 次元、直和、テンソル積、双対 | 同じ |
| 体の拡大での制限と誘導 | $Z_F$ と $Z_{F'}$ の間の制限と誘導 |
| 有限素点 $v$ での Weil–Deligne 表現 | 固定群 $W_{F_v}\times\mathrm{SU}(2)$ への制限 |
| 符号を変えた Hodge–Tate 重み $a$ | 無限素点での指標 $z^a\bar z^{w-a}$ の指数 $a$ |
| 実素点での複素共役 $c$ の跡 | 実素点の Weil 群の元 $j$ （ $j^2=-1$ ）の跡。 $w=2r$ なら $\mathrm{tr}R_F(V)(j)=(-1)^r\iota(\mathrm{tr}V(c))$、 $w$ が奇数ならどちらの跡も 0 になる |
| Frobenius 重み | 流れの作用 $e^{wx/2}$ の $w$ |

Weil–Deligne 表現は、 $\ell$ の上の素点も含む全ての有限素点で一致する。

## 2 種類の係数を比べる方法

$V$ の行列成分は $\ell$ 進数、 $R_F(V)$ の行列成分は複素数である。 $\iota$ は連続でないので、 $V$ の行列成分を $\iota$ で移しても、一般には $Z_F$ の連続な表現にならない。両者を比較できるのは、Frobenius の跡のように、値が代数的数になる場合である。そこで、対応を素点ごとの Frobenius の共役類によって特徴づける。 $V$ の Frobenius 重みが $w$ だけのとき、 $R_F(V)=e^{wx/2}P_F(V)$ と分ける。 $P_F(V)$ は $K_F$ のユニタリ表現である。 $\ell$ の上になく、 $V$ が不分岐である、ほとんど全ての素点 $v$ で

$$
P_F(V)(h_v)\ \sim\ q_v^{-w/2}\cdot\iota V(\mathrm{Fr}_v)
\qquad\text{(1)}
$$

が成り立つことを要求する。 $\sim$ は、複素行列として共役であることを表す。

この条件を満たす対応は、存在すれば一意である。 $G_F$ の半単純な表現は、Chebotarev の密度定理により、ほとんど全ての素点での跡から決まる。 $K_F$ の表現についても、剰余次数 1 の素点の $h_v$ の共役類が $K_F$ の Haar 測度について等分布するので、同じことが成り立つ [[TensorCurveVI26, 命題 2.2]](/references/#tensorcurvevi26)。

## 論文 V: Frobenius の固有値と半単純性

(1) の右辺がユニタリ行列 $P_F(V)(h_v)$ と共役になるには、 $V(\mathrm{Fr}_v)$ の固有値の絶対値が全て $q_v^{w/2}$ であることと、 $V(\mathrm{Fr}_v)$ が対角化できることが必要である。次の表では、 $V$ を幾何的とし、 $v$ での Weil–Deligne 表現の空間を $\mathrm{WD}_v(V)$ と書く。

| 定理 | 主張 | 出典 |
|---|---|---|
| 重みモノドロミー | $V$ が既約なら、全ての有限素点 $v$ で、 $\mathrm{WD}_v(V)$ のモノドロミーフィルトレーションの $j$ 番目の次数商への、数論的 Frobenius の作用の固有値は代数的数で、全ての複素埋め込みで絶対値が $q_v^{(w-j)/2}$ になる | [[TensorCurveV26, 定理 1.1]](/references/#tensorcurvev26) |
| Frobenius の半単純性 | $V$ が半単純なら、全ての有限素点で、 $\mathrm{WD}_v(V)$ への Weil 群の作用は半単純である | [[TensorCurveV26, 定理 1.2]](/references/#tensorcurvev26) |
| 整数性 | $a$ が全て $[a_0,b_0]$ に入るなら、 $\mathrm{WD}_v(V)$ への数論的 Frobenius の作用の固有値 $\lambda$ について、 $q_v^{-a_0}\lambda$ と $q_v^{b_0}/\lambda$ は代数的整数である | [[TensorCurveV26, 定理 1.3]](/references/#tensorcurvev26) |

最初の定理から、 $p$ 進体上の滑らかで固有な多様体についての重みモノドロミー予想も従う [[TensorCurveV26, 系 52.4]](/references/#tensorcurvev26)。証明は、多様体の族の中で $p$ 進的に近く、数体上で定義されたファイバーに帰着する。

### Frobenius 重みを決める議論

$V$ が代数多様体のコホモロジーに現れる場合、Frobenius の固有値の絶対値は Deligne の定理から決まる。論文 V ではこれを仮定しないので、固有値の絶対値が $q_v$ の冪になることと、その指数が素点によらないことを証明する必要がある。既約な $V$ に対する証明では、固有値の絶対値の上限と、固有値の積を比較する [[TensorCurveV26, §25]](/references/#tensorcurvev26)。 $F=\mathbb Q$ とし、有限個の素数を除いて考える。

1. 固有値の絶対値の上限を与える、素数によらない指数 $\beta$ がある。つまり、 $V(\mathrm{Fr}_p)$ の固有値の絶対値は、どの複素埋め込みでも $p^\beta$ 以下になる。
2. $\beta$ は、 $a$ の平均に等しい。
3. 固有値の積は $\det V(\mathrm{Fr}_p)$ である。 $\det V$ は 1 次元の表現なので、類体論から、その絶対値は $p$ の「 $a$ の合計」乗だと分かる。手順 2 から、これは $p^{\beta\dim V}$ に等しい。

$\dim V$ 個の数が、どれも $p^\beta$ 以下で、積が $p^{\beta\dim V}$ なら、全て $p^\beta$ に等しい。したがって $w=2\beta$ である。

手順 1 と 2 では、異なる素数での Frobenius の跡を比較するために、数論的テンソル曲線を使う。その方法は、次の節の構成と共通である。

## Galois 表現から同変局所系へ

$V$ の像が有限なら、行列成分は代数的数にとれるので、 $\iota$ で複素表現に移し、 $K_F\to G_F$ と合成すればよい。楕円曲線の Tate 加群のように像が無限の場合、この方法は使えない。素点ごとの跡は複素数に移せるが、それらを跡とする 1 つの表現が存在することを示す必要がある。

$V$ の中に Galois 群の作用で保たれる格子をとり、行列を $\ell^m$ を法として考えると、像は有限群になる。この有限群に対応する数論的テンソル曲線の被覆では、点に Galois 群の元がラベルとして付くので、行列の成分は被覆上の関数になる。素数 $p$ の Frobenius だけ離れた 2 点のラベルを $g$、 $h=\mathrm{Fr}_pg$ とすると、2 点での成分から、跡が現れる。

$$
\sum_{i,j}V(h)_{ij}V(g^{-1})_{ji}=\mathrm{tr}V(hg^{-1})=\mathrm{tr}V(\mathrm{Fr}_p)
\pmod{\ell^m}
$$

左辺は 2 点での値だけで表されるので、全ての素数の跡を、 $p$ によらない 1 つの式で扱うことができる。 $F=\mathbb Q$ で $V$ が既約な場合に、次の順に $P_{\mathbb Q}(V)$ を作る。

| 手順 | 内容 | 出典 |
|---|---|---|
| 1. 複素数としての跡 | 2 点での成分を組み合わせて切断に作用させ、切断の変化の大きさから、跡の複素数としての値を読み取る | [[TensorCurveVI26, §1.5]](/references/#tensorcurvevi26) |
| 2. ユニタリ行列 | 素数 $p$ の軌道を 1 周すると、(1) の共役類に属するユニタリ行列が掛かるようなラベルを、切断につける | [[TensorCurveVI26, 定理 39.1]](/references/#tensorcurvevi26) |
| 3. 表現 | 2 のラベルを、初めに固定した数論的テンソル曲線上のラベルに移し、 $K_{\mathbb Q}$ の表現を得る | [[TensorCurveVI26, 定理 40.1]](/references/#tensorcurvevi26) |

$V$ が幾何的であるという仮定は、手順 1 で使われる。精度 $m$ を上げても切断の高さが有界であることは、 $V$ が $\ell$ で de Rham であることから従う [[TensorCurveVI26, 定理 8.1]](/references/#tensorcurvevi26)。

一般の数体 $F$ では、 $V$ を $G_{\mathbb Q}$ に誘導して上の結果を使い、 $V$ に対応する成分を取り出す [[TensorCurveVI26, 定理 41.1]](/references/#tensorcurvevi26)。除いていた有限素点では、論文 V の結果から Weil–Deligne 表現を復元する [[TensorCurveVI26, 定理 65.1]](/references/#tensorcurvevi26)。

## 同変局所系から Galois 表現へ

次に、代数的な複素表現 $S$ から $\ell$ 進表現を構成する。主要な場合は $F=\mathbb Q$、 $w=0$ で、証明は次の順に進む。

1. **跡の代数性**: $S$ と双対 $S^\vee$ を組み合わせて、 $S$ を含む自己双対な表現 $\tau$ を作る。有限個を除く素数 $p$ で、 $\tau(h_p)$ の冪の跡は 1 つの数体に属し、 $\tau(h_p)$ の固有値の高さは、任意の $\epsilon\gt0$ について $O((\log p)^{1+\epsilon})$ である [[TensorCurveVI26, 定理 70.1]](/references/#tensorcurvevi26)。 $S$ が代数的であるという仮定は、ここで使われる。
2. **有限群上の関数**: 跡を素イデアル $\lambda\mid\ell$ の冪を法として考えると、値は有限個になり、数論的テンソル曲線のある有限被覆の対称性の群で定義された関数とみなせる。このような有限被覆は、全て数体の拡大に対応する [[TensorCurveVI26, 定理 82.1]](/references/#tensorcurvevi26)。したがって、この関数は $G_{\mathbb Q}$ 上の関数になる。
3. **表現の跡への分解**: 冪 $\lambda^k$ の $k$ を大きくした極限を $f$ とすると、 $f=\sum_ic_i\mathrm{tr}V_i$ と書ける。 $V_i$ は互いに同型でない既約な $\ell$ 進表現で、 $c_i$ は 0 でない有理数である [[TensorCurveVI26, 定理 93.1]](/references/#tensorcurvevi26)。
4. **de Rham 条件**: 手順 1 の高さの評価から、全ての $V_i$ が幾何的であることが従う [[TensorCurveVI26, 定理 107.1]](/references/#tensorcurvevi26)。
5. **係数の正値性**: $V_i$ は幾何的なので、前節の構成で $Z_{\mathbb Q}$ の表現に移せる。その既約表現への分解と比べると、 $c_i$ は $\tau$ の中での重複度に等しく、正の整数であることが分かる。 $S$ は、 $V_i$ に対応する表現の 1 つである [[TensorCurveVI26, 定理 111.2]](/references/#tensorcurvevi26)。

手順 3 の段階では $c_i$ が負の可能性もあり、 $f$ が表現の跡であるとは限らない。このことは手順 5 で初めて分かる。

ほかの Frobenius 重みの場合は、1 次元または 2 次元の表現とのテンソル積で $w=0$ に帰着する。一般の $F$ の場合は、 $\mathbb Q$ への誘導に帰着する。

Harris–Lan–Taylor–Thorne [[HLTT16]](/references/#hltt16) や Scholze [[Scholze15]](/references/#scholze15) などの従来の方法では、保型表現に付随する Galois 表現は、主に志村多様体のコホモロジーから構成されていた。そのため、 $F$ が総実体か CM 体で、Hodge–Tate 重みが互いに異なるなどの条件が必要だった（[モチーフ・Galois 表現・保型表現の関係](/background/motives-and-fontaine-mazur/#モチーフgalois-表現保型表現の関係)）。論文 VI の構成は多様体のコホモロジーを使わないので、このような条件を必要としない。

## 対応から従う結果

| 結果 | 内容 | 出典 |
|---|---|---|
| $L$ 関数 | 半単純で幾何的で、Frobenius 重みが $w$ だけの $V$ の完備 $L$ 関数は有理型に接続され、関数等式を満たす。零点は全て $\mathop{\mathrm{Re}}s=(1+w)/2$ にあり、位数は[調和形式の空間の次元](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点)に等しい | [[TensorCurveVI26, 定理 1.2]](/references/#tensorcurvevi26) |
| Hasse–Weil 予想 | 滑らかで固有な多様体 $X/F$ の $i$ 次の完備 $L$ 関数も同様である。 $H^i$ の双対（ $w=i$ ）に上の結果を使うので、零点は全て $\mathop{\mathrm{Re}}s=(1+i)/2$ にある | [[TensorCurveVI26, 系 113.3]](/references/#tensorcurvevi26) |
| $\ell$ の変更 | 半単純で幾何的な 1 つの $\ell$ 進表現 $V$ から、全ての素数 $\ell'$ について、全ての有限素点で Weil–Deligne 表現が一致する $\ell'$ 進表現が得られる。係数の体は、1 つの数体の完備化にとれる | [[TensorCurveVI26, 定理 1.3]](/references/#tensorcurvevi26) |
| de Rham 条件の判定 | 有限個の素点の外で不分岐で、半単純な $V$ が $\ell$ の上で de Rham であるのは、 $\ell$ の上になく $V$ が不分岐な素点で、Frobenius の跡が 1 つの数体に属し、高さが $O(\log q_v)$ であるとき、かつそのときに限る | [[TensorCurveVI26, §1.3 の次の小節]](/references/#tensorcurvevi26) |
| Hodge–Tate 重みの対称性 | 埋め込み $\sigma$ での Hodge–Tate 重みは、 $F$ に含まれる最大の総実体または CM 体への $\sigma$ の制限だけで決まる | [[TensorCurveVI26, 定理 112.1]](/references/#tensorcurvevi26) |

$\ell$ の変更は、 $V$ を $Z_F$ の表現 $R_F(V)$ に移し、それに対応する $\ell'$ 進表現をとることで得られる。

## 対応に含まれない主張

- **多様体の存在**: 幾何的な $V$ が多様体のコホモロジーに現れるという Fontaine–Mazur 予想は、この対応からは従わない。一部の場合は論文 XVII が扱う（[OpenAI 連作での Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/#openai-連作での-fontainemazur-予想)）。
- **表現の間の写像**: 対応は同型類の間の全単射である。テンソル積と両立する自然な写像の対応、つまり圏としての対応は、論文 VI では与えられていない [[TensorCurveVI26, §1.4]](/references/#tensorcurvevi26)。係数を $\mathbb C$ に広げた圏同値は、論文 XIII が与える（[Higgs 束と表現の拡大](/extensions-and-selmer-groups/higgs-bundles/)）。
- **Galois 表現の拡大**: 対応の対象は半単純な Galois 表現に限られる。半単純でない Galois 表現は、論文 IX 以降で扱われる。


