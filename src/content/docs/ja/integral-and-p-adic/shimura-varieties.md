---
title: "志村多様体のコホモロジー"
---

志村多様体は、数体上で定義される代数多様体で、コホモロジーに Galois 群と Hecke 作用素の両方が作用する。モジュラー曲線や Hilbert モジュラー多様体が例である。Langlands と Kottwitz は、Frobenius と Hecke 作用素の跡を、保型表現の跡と比べた。論文 XXVIII は、係数を $p$ 冪を法とする環にし、跡ではなく、個々の作用素の作用を調べる。

[局所対称空間の整係数コホモロジー](/integral-and-p-adic/locally-symmetric-spaces/) で説明した論文 XXVI は、 $\mathrm{GL}_n$ の、代数多様体とは限らない空間を扱う。XXVIII は、一般の簡約群の志村多様体を扱い、Galois 群の作用も記述する。

## 以前の結果との比較

| 主題 | 以前の結果 | 論文 XXVIII の主張 |
|---|---|---|
| Galois パラメータのスタックによる公式 | Emerton と Zhu の提案を、Emerton、Gee、Hellmann [[EGH22]](/references/#egh22) が予想として定式化した。Johansson、Newton、Wang-Erickson [[JNW26]](/references/#jnw26) が、 $\mathrm{PGL}_2$ のモジュラー曲線の極小 tame レベルで、 $p\ge5$ と剰余表現についての仮定の下で示した | 全ての純志村データと全ての素数 $p$ で、法 $p$ の公式を示す |
| コホモロジーが中央の次数に集まる条件 | Caraiani と Tamiozzo が、Hilbert モジュラー多様体で、 $p$ が奇素数で、剰余表現の像が非可解な場合に示した | 全ての純志村データで、Galois パラメータについての条件の下で示す |
| 整係数の、コンパクト台のコホモロジーから通常のコホモロジーへの写像 | XXVIII の序論には、一般の場合の結果は挙げられていない | 全ての純志村データと全ての $p$ で、写像を同型を除いて決定する |

志村多様体を定める群と付加データの組を**志村データ**という。志村多様体がコンパクトでない場合、コンパクト台のコホモロジーと通常のコホモロジーは異なる。

## 例

### 3 個の点への Galois 群の作用

志村多様体のうち最も簡単なのは、群がトーラスの場合の、有限個の点である。群を $\mathbb G_m$、レベルを 7 とすると、志村多様体は、 $\mathbb Q(\zeta_7)$ に含まれる 3 次の実部分体の、3 つの埋め込みになる。[局所対称空間の例](/integral-and-p-adic/locally-symmetric-spaces/#固有値では分からない作用) と同じ 3 個の点だが、ここでは Galois 群も作用する。

2 による Hecke 作用素を $T$ とし、 $\zeta_7$ を $\zeta_7^2$ に移す Galois 群の元を $\sigma$ とする。どちらも、3 個の点の巡回を引き起こす。XXVIII の規約では、関数の空間に $\sigma$ は $T^{-1}$ として作用する [[TensorCurveXXVIII26, 命題 2.1]](/references/#tensorcurvexxviii26)。係数を $\mathbb F_3$ にすると、 $T$ と $T^{-1}$ の固有値はどちらも 1 だけで、固有値からは 2 つを区別できない。 $T=1+u$ とおくと、関数の空間は $\mathbb F_3[u]/(u^3)$ と同型になり、 $T^{-1}=1-u+u^2$ である。 $u$ の作用まで見れば、2 つを区別できる。

### モジュラー曲線の次数 0

モジュラー曲線では、中央の次数は 1 である。次数 0 のコホモロジーは定数関数からなり、レベルと素な素数 $q$ の Hecke 作用素 $T_q$ は $q+1$ 倍で作用する。この値は、円分指標を $\varepsilon$ として、可約な 2 次元 Galois 表現 $1\oplus\varepsilon$ の、算術的 Frobenius の跡に等しい。このように、中央以外の次数の Hecke 固有値には、可約な Galois 表現が対応する。

## 法 $p$ の公式

### 主張

志村データの群を $G$、志村多様体の複素次元を $m$、反射体（reflex field）を $E$ とする。 $p$ を含む素数の十分大きい有限集合 $S$ を固定し、その外では hyperspecial なレベルをとる。中心のレベルは十分小さく固定する。 $k=\overline{\mathbb F}_p$ とし、レベル $U$ の志村多様体を $Y_U$ と書く。XXVIII の定理 9.3 は、次の同型を主張する。

$$
R\Gamma_c(Y_{U,\overline E},k){[m]}(m)\simeq R\mathrm{Hom}_{\mathcal X_S}(\Psi_U,V\otimes\mathcal L)
$$

左辺は、コンパクト台のコホモロジーを計算する複体に、次数のずらし $[m]$ と Tate 捻り $(m)$ を施したものである。右辺は、 $\mathrm{GL}_n$ の局所対称空間の[公式](/integral-and-p-adic/locally-symmetric-spaces/#公式) と同じ形をしている。

| | 局所対称空間（論文 XXVI） | 志村多様体（論文 XXVIII） |
|---|---|---|
| スタック $\mathcal X_S$ | $S$ の外で不分岐な $\mathrm{GL}_n$ の Galois 表現 | $S$ の外で不分岐な、 $G$ の双対群に値をとる Galois パラメータ |
| 第 1 変数 | 局所的な層 $P_v^\vee$ の引き戻しのテンソル積 | 同様の引き戻しのテンソル積で、レベル $U$ の条件を入れた $\Psi_U$ |
| 第 2 変数 | 無限素点の寄与 $W$ | 志村データの余指標が定めるベクトル束 $V$ と、有限位数の直線束 $\mathcal L$ |
| Galois 群の作用 | なし | $E$ の絶対 Galois 群が $V$ に作用する |
| 左辺 | 通常のコホモロジーの双対 | コンパクト台のコホモロジー |

第 2 変数に $V$ が加わることで、志村多様体のコホモロジーへの Galois 作用が表される。レベルを変える写像と、 $S$ の素数での Hecke 作用素は $\Psi_U$ に作用し、 $S$ の外の Hecke 作用素は $\mathcal X_S$ 上の関数の積として作用する。 $\Psi_U$ を作るとき、 $p$ では [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) を、 $S$ のほかの素数では Fargues と Scholze の spectral action（[証明の考え方](/integral-and-p-adic/local-correspondence/#証明の考え方)）を使う。

前の 3 個の点の例では、 $V$ は階数 1 で、志村データの余指標で決まる。[02 での計算](/integral-and-p-adic/locally-symmetric-spaces/#3-個の点の例) と同じく、関数の空間は $\mathrm{Spec}(\mathbb F_3[u]/(u^3))$ の構造層の大域切断になり、 $T$ は関数 $1+u$ で作用する。これに加えて、 $\sigma$ が、 $V$ を通して $1-u+u^2$ で作用する。

### 中央の次数への集中

固定した素数の外の Hecke 固有値の組に対し、Frobenius の共役類がそれと合う、法 $p$ の Galois パラメータを全て考える。そのどれも、像が双対群の真の放物型部分群を正規化しないとする。 $\mathrm{GL}_2$ の場合は、対応する Galois 表現が既約であることにあたる。このとき、XXVIII は次を主張する [[TensorCurveXXVIII26, 系 192.2、192.3]](/references/#tensorcurvexxviii26)。

- この固有値は、どちらのコホモロジーでも、中央の次数 $m$ だけに現れる。
- 整係数のコホモロジーの捩れには現れない。
- 定数係数のコホモロジーに現れる場合は、同じレベルの標数 0 の固有値に持ち上がる。

対偶をとると、中央以外の次数や、捩れに現れる固有値には、像が双対群の真の放物型部分群を正規化するパラメータが対応する。 $\mathrm{GL}_2$ の場合は、可約な Galois 表現である。

## 整係数の写像

### 法 $p$ の情報との違い

$\mathbb Z_p$ から $\mathbb Z_p$ への $p$ 倍写像と $p^2$ 倍写像は、 $p$ を法とすると、どちらも 0 になる。しかし、余核は $\mathbb Z/p$ と $\mathbb Z/p^2$ で、異なる。法 $p$ の公式からは整係数のコホモロジーが決まらないので、XXVIII は別の方法で調べる。

XXVIII は、 $\mathbb Z/p^h$ 係数のコンパクト台の複体から通常の複体への写像を、全ての $h$ について同時に決定すると主張する [[TensorCurveXXVIII26, 系 197.2]](/references/#tensorcurvexxviii26)。「決定する」とは、次の入力から、写像を、有限アデール群と Galois 群の作用、レベルの変更、係数の還元も含めて、同型を除いて復元できることをいう。

| 随伴群の単純因子 | 入力 |
|---|---|
| $A_1$ 型以外 | 定値な形式の関数の空間と、そこへの Hecke 作用素、中心、レベルの変更の作用。連結成分の番号を合わせるための基準点 |
| $A_1$ 型 | 階数の高い古典群の志村多様体から得た、Galois パラメータのスタックによる公式 |

### 定値な形式からの復元

$G$ の内部形式のうち、実数体上で中心を除いてコンパクトなものを、**定値な形式**と呼ぶ。定値な形式の局所対称空間は有限個の点で、コホモロジーは関数の空間だけになる。正の次元の志村多様体のコホモロジーが、有限集合の関数から決まる理由は、次のように説明される [[TensorCurveXXVIII26, §1.3]](/references/#tensorcurvexxviii26)。

- **中央の次数**: 2 つの群の関数やコホモロジーを、局所対応でスタック $\mathcal X_S$ 上の層に移すと、 $p$ の外のレベルと大域的な情報を表す部分は、2 つの群で共通になる。定値な形式からこの共通の部分を求めると、志村多様体の中央の次数のコホモロジーが決まる [[TensorCurveXXVIII26, 補題 194.1]](/references/#tensorcurvexxviii26)。
- **ほかの次数**: コンパクト台の複体と通常の複体は、中央の次数からの写像についての普遍性で特徴づけられる。このため、中央の次数から、2 つの複体と、その間の写像が決まる [[TensorCurveXXVIII26, 定理 28.5、112.3]](/references/#tensorcurvexxviii26)。

$A_1$ 型の因子があると、2 つ目の議論に必要な評価が足りない。 $A_1$ 型の志村多様体には、モジュラー曲線や Hilbert モジュラー多様体がある。この場合は、より高い階数の古典群の志村多様体の境界から、比較を導く [[TensorCurveXXVIII26, 定理 190.2]](/references/#tensorcurvexxviii26)。この部分で、論文 XXVI の結果を使う（[2 つの論文の相互引用](/integral-and-p-adic/locally-symmetric-spaces/#論文-xxvi-と-xxviii-の相互引用)）。

法 $p$ の公式でも、直線束 $\mathcal L$ の階数を決めるために、定値な形式での保型表現の[重複度](/reductive-groups/functoriality-and-multiplicity/)を数える。 $E_7$ 型では、必要な範囲で、重複度の公式の重みが 1 であることを別に示す [[TensorCurveXXVIII26, 定理 109.1]](/references/#tensorcurvexxviii26)。

## 局所的な対応に持ち上がらない作用

論文 XXVIII は、 $p$ でのレベルを全て合わせた複体の自己準同型のうち、 $G(\mathbb Q_p)$ の作用と両立するものの全体を、合成を保って層の側に移せるかも調べる。法 $p$ の Galois 表現に対応する点だけに台をもつ層を使う場合、 $\mathbb Q(\sqrt5)$ の Hilbert モジュラー曲面では、答えが素数によって変わる [[TensorCurveXXVIII26, 定理 209.1、系 210.1]](/references/#tensorcurvexxviii26)。

| 素数 $p$ | 全ての次数の自己準同型の移送 |
|---|---|
| 11（ $\mathbb Q(\sqrt5)$ で分解する） | 可能 |
| 3（ $\mathbb Q(\sqrt5)$ で惰性的） | 次数 0 に限れば可能だが、全ての次数では不可能 |

## 残る課題

- 法 $p$ の公式は、固定した素数の集合ごとの主張である。集合を大きくしたときの、公式どうしの両立は主張されていない [[TensorCurveXXVIII26, §1.2]](/references/#tensorcurvexxviii26)。
- $A_1$ 型以外では、XXVIII は、定値な形式からの復元とは別に、整係数の写像を Galois パラメータのスタックで表す公式も示す。この公式には、 $p$ 以外の素数でのレベルの選び方などに条件が付く。


