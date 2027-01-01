---
title: "Spec Z を曲線とみなす構想: 一元体から数論的テンソル曲線まで"
---

有限体上の曲線については、Weil が 1940 年代に Riemann 予想の類似を証明した。その証明を $\mathbb Z$ に移すには、 $\mathop{\mathrm{Spec}}\mathbb Z$ を曲線のように扱う枠組みが要る。しかし、有限体上の曲線がもつ係数体、自分自身との積、Frobenius にあたるものが、 $\mathop{\mathrm{Spec}}\mathbb Z$ にはない。ここでは、それらに代わるものを与えようとする 3 つの理論、空間を作らずに計算だけを行う綜合的交叉理論、空間を構成したと主張する数論的テンソル曲線の順にまとめる。

| 理論 | 構想 | 素数 $p$ の対応物 |
|---|---|---|
| 一元体 | $\mathbb Z$ より下にある係数体 $\mathbb F_1$ を考え、 $\mathop{\mathrm{Spec}}\mathbb Z$ をその上の曲線とみなす | 曲線の点 |
| Connes–Consani のアデール類空間 | アデール類空間への正の実数の群の作用を、Frobenius とみなす | 長さ $\log p$ の周期軌道 $C_p$ |
| Deninger の力学系 | 葉層構造と流れをもつ空間を数体に付随させ、流れを Frobenius とみなす | 長さ $\log p$ の閉軌道 |

この 3 つの理論では、ζ の Riemann 予想の証明には至っていない。2026 年 12 月 31 日に公開された OpenAI 連作は、Deninger の構想の性質の多くをもつ空間を構成したと主張する（[数論的テンソル曲線](#数論的テンソル曲線)）。



## Weil の証明が使うもの

$C$ を有限体 $\mathbb F_q$ 上の曲線とする。Weil の証明は、曲面 $C\times_{\mathbb F_q}C$ 上で、対角線と Frobenius のグラフの交点を数え、交点数の正値性から零点の位置を導く（[Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/)）。 $\mathop{\mathrm{Spec}}\mathbb Z$ には、次のものがない。

- **係数体**: $\mathbb F_q$ にあたるもの。 $\mathbb Z$ は可換環の始対象なので、環の範囲ではその下に係数を置けない。
- **積**: $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$ は、環の範囲では $\mathop{\mathrm{Spec}}\mathbb Z$ に戻り、曲面にならない。
- **Frobenius**: 全体に作用する 1 つの自己射。

[数体上で shtuka の定義が難しい理由](/background/shtukas/#数体上で-shtuka-の定義が難しい理由) も同じである。

## 一元体

$\mathbb F_1$ は実在の体ではなく、「 $\mathbb Z$ より下の係数」の呼び名である。動機は 2 つある [[Borger09, 序論]](/references/#borger09)。

- **位数を 1 に近づける極限**: 有限体 $\mathbb F_q$ 上の線形代数の数え上げの公式は、 $q\to1$ で有限集合の組合せ論になる。Tits が 1957 年に示した見方に由来する。
- **ζ の Riemann 予想**: $\mathop{\mathrm{Spec}}\mathbb Z$ を $\mathbb F_1$ 上の曲線とみなし、 $\mathrm{Spec}(\mathbb Z\otimes_{\mathbb F_1}\mathbb Z)$ を交叉理論のある曲面として扱えれば、Weil の証明をまねできると期待される。

定義の案は 1 つに定まっていない。

- **モノイド**: 環から加法を除き、乗法だけを残した構造を使う。
- **Λ 環**: Borger は、 $\mathbb F_1$ への降下のデータを $\Lambda$ 環の構造とした。平坦な環では、互いに可換な Frobenius の持ち上げを全ての素数について与えることにあたる [[Borger09]](/references/#borger09)。

## Connes–Consani のアデール類空間

Connes は 1999 年の論文で、 $\mathbb Q$ のアデール環を $\mathbb Q^\times$ で割った**アデール類空間** $\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}$ を導入した。その商

$$
X_{\mathbb Q}=\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}/\widehat{\mathbb Z}^\times
$$

に、正の実数の群 $\mathbb R_+^\ast$ が作用する。この作用が Frobenius の役割を果たす。通常の位相空間としては扱いにくい商で、作用素環を使う**非可換幾何**の対象になる [[ConnesConsani24, §1]](/references/#connesconsani24)。

- **明示公式**: 素数と零点を結ぶ Weil の明示公式が、この空間上の跡公式として解釈される。
- **周期軌道**: 素数 $p$ ごとに、長さ $\log p$ の周期軌道 $C_p$ がある。
- **Arithmetic Site**: 代数幾何の側の姿として、トロピカル半環を構造層にもつトポスを、Connes と Consani が 2014 年に構成した [[ConnesConsani14]](/references/#connesconsani14)。その自分自身との積も定義されたが、Weil の証明を移すには、標数 1 の Riemann–Roch の定理にあたるものが必要だと述べられている。

**結び目との関係**: $\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}\to X_{\mathbb Q}$ は、最大アーベル被覆の役割を果たす。 $C_p$ をこの被覆へ持ち上げると、 $\mathop{\mathrm{Spec}}\mathbb Z_{(p)}$ のアーベル化したエタール基本群に $p$ の Frobenius を掛ける写像の、写像トーラスになる [[ConnesConsani24, 定理 1.1]](/references/#connesconsani24)。 $p$ と他の素数との絡み数が、軌道の持ち上げのずれとして現れる。

## Deninger の力学系

Deninger は、数体に、次の構造をもつ、3 次元多様体を一般化した空間 $X$ が付随すると予想した [[Deninger23, §3]](/references/#deninger23)。

- 実 2 次元の葉（Riemann 面）による**葉層構造**
- 葉を葉に移す**流れ** $\varphi^t$

| 数論 | 力学系 |
|---|---|
| 素イデアル $\mathfrak p$ | 閉軌道 $\gamma$ |
| $\log N\mathfrak p$ | 閉軌道の長さ $l(\gamma)$ |
| 無限素点 | 流れの固定点 |
| 積公式 $\sum_p\mathrm{ord}_p(f)\log p-\log\lvert f\rvert_\infty=0$ | 葉に沿って有理型な関数の、閉軌道での位数についての Kopei の公式 |
| Riemann ゼータ関数の Euler 積 | Ruelle ゼータ関数 $\prod_\gamma(1-e^{-sl(\gamma)})^{-1}$ |
| 明示公式 | 葉層のコホモロジーについての跡公式 |
| ゼータ関数の零点 | 葉層のコホモロジーへの流れの作用の、無限小生成元の固有値 |

結び目と素数の類似との違いは、長さが入ることである。閉軌道は結び目を定めるので、この対応は結び目と素数の類似を精密にしたものになる。

**Riemann 予想にあたるもの**: 流れが葉の計量を $e^{\alpha t}$ 倍するなら、上の固有値の実部は $\alpha/2$ になる。 $\alpha=1$ なら零点の実部が $1/2$ になり、ζ の Riemann 予想の形と合う。しかし、滑らかなコンパクト 3 次元多様体では $\alpha=0$ に限られる。そのため、局所的に「完全不連結な空間と 3 次元の球の積」になる、より一般の空間が必要になる [[Deninger23, §3]](/references/#deninger23)。

**構成の現状**: Deninger は 2018 年に公開した論文で、有理 Witt ベクトルを使い、整数環上の有限型のスキームに力学系を付随させた。素数は 1 本の閉軌道ではなく、同じ長さの閉軌道が集まったコンパクトな集合（packet）に対応する。期待される性質の全てを満たすものではなく、目標の空間の「近似」とされている [[Deninger18, 序論]](/references/#deninger18)。

**Connes–Consani との関係**: Morishita は、 $\mathbb Q$ のアーベル拡大について、Deninger の空間から Connes–Consani の空間への連続写像があり、素数に付随する閉軌道が対応することを示した [[Morishita25, 定理 3.6]](/references/#morishita25)。適用範囲にも差がある。Deninger の方法はモチーフの $L$ 関数を、Connes の方法は保型 $L$ 関数を対象とする [[Morishita25, 序論]](/references/#morishita25)。

## 綜合的交叉理論と綜合的数論コホモロジー

OpenAI は 2026 年 12 月の一連の原稿で、積

$$
\overline{\mathop{\mathrm{Spec}}\mathbb Z}\times_{\mathbb F_1}\overline{\mathop{\mathrm{Spec}}\mathbb Z}
$$

を**構成せずに**、その上で行うはずの計算だけを直接行う方法を使った。上線は無限素点を加えることを表す。空間を先に定めず、満たすべき関係から計算を組み立てるので、綜合的（synthetic）と呼ばれる。

### 綜合的交叉理論

**綜合的交叉理論**（synthetic intersection theory）は、交点数にあたるものを与える [[EllipticRH26, §1.2]](/references/#ellipticrh26)。

曲線 $C$ の積 $C\times C$ で、2 つのグラフの交点数は、片方の因子上だけで計算できる。直線束の切断を 2 つのグラフの点で同時に評価する写像は、グラフが交わる点でだけ全射でなくなる。その余核の長さが交点数になる。

$\mathbb Z$ の場合は、切断の空間と評価写像を、格子から作った圏の中に直接作る。その圏では、階数と次数が実数値をとる。 $\mathbb F_q$ 上の曲線での Frobenius の冪の次数 $q^i$ の代わりに、正の実数の周波数を使う。比が $p^j$ の 2 つの周波数での評価は、 $p$ を法として合同になる。これが $p$ の上での交わりにあたる。

### 綜合的数論コホモロジー

**綜合的数論コホモロジー**（synthetic arithmetic cohomology）は、直線束のコホモロジーにあたる複体を与える [[SynCohI26]](/references/#syncohi26)。Betti 数にあたる長さは実数である。

曲線の因子 $a(x\times C)+b(C\times y)-\Delta$ （ $x$、 $y$ は $C$ の点、 $\Delta$ は対角線）にあたるものは、2 つの極の上限 $a$、 $b$ と、対角線の平行移動ごとに指定した、消滅の位数 $p(t)\ge0$ の組 $D$ である。 $P(s)=\int p(t)e^{st}dt$ とおく。Riemann–Roch の公式は次の形になる [[SynCohI26, §1]](/references/#syncohi26)。

| | Euler 標数 |
|---|---|
| 種数 $g$ の曲線 | $(a-g)(b-g)-g$ |
| $\mathbb Z$ | $(a-P(0))(b-P(1))-\frac12\sum_\rho\lvert P(\rho)\rvert^2$ |

$\rho$ は $\zeta$ の自明でない零点を動く。 $a=P(0)$ のときは、 $H^0$ と $H^2$ が消え、 $H^1$ の長さが**零点についての和**に等しくなる。曲線の $H^1$ に Frobenius の固有値が現れることの類似である。

**この公式の証明は、Artin $L$ 関数の Riemann 予想を使う** [[SynCohI26, §1]](/references/#syncohi26)。このため、この公式から ζ の Riemann 予想を導くと循環論法になる。

### 主な応用

| 公開日 | 主張 | 証明方法 |
|---|---|---|
| 12 月 19 日 | $\mathbb Q$ 上の楕円曲線とその対称冪の $L$ 関数の Riemann 予想 [[EllipticRH26]](/references/#ellipticrh26) | 綜合的交叉理論 |
| 12 月 19 日 | $\mathbb Q$ 上の任意の楕円曲線で、Mordell–Weil 群の階数と、 $L$ 関数の $s=1$ での零点の位数が等しいこと [[BSD26]](/references/#bsd26) | 綜合的交叉理論 |
| 12 月 25 日 | 任意の数体上の任意のアーベル多様体の Birch–Swinnerton-Dyer 予想。階数の等式と、主要項の係数の公式 [[StrongBSD26]](/references/#strongbsd26) | 綜合的数論コホモロジー |

従来の Gross–Zagier と Kolyvagin の方法は、零点の位数が 1 以下の場合に限られていた。12 月 19 日の証明は、零点の位数を交点の次数の極限として読むので、位数の大きさによらない。




## 数論的テンソル曲線

OpenAI 連作は、数体 $F$ ごとに、数論的テンソル曲線（arithmetic tensor curve） $\mathcal C_F$ と、その上の流れを構成する [[TensorCurveI26]](/references/#tensorcurvei26)。綜合的交叉理論で直接行っていた計算を、実際の空間と、その積の空間で行う。詳しくは [数論的テンソル曲線の構成](/arithmetic-tensor-curve/construction/) で説明する。

### 構想との比較

| | Deninger の構想 | Connes–Consani | 数論的テンソル曲線 |
|---|---|---|---|
| 素数 $p$ | 長さ $\log p$ の閉軌道 | 長さ $\log p$ の周期軌道 $C_p$ | 周期 $\log p$ の閉軌道 |
| 無限素点 | 流れの固定点 | | 流れの固定点 |
| 空間の種類 | 2 次元の葉をもつ、3 次元多様体の一般化 | 作用素環やトポスで扱う商 | アフィンな試験対象上の商スタック |
| 積 | | Arithmetic Site の積を定義 | $\mathcal C_F^n$。因子ごとに流れを作用させられる |
| 体の拡大 | 被覆 | アーベル拡大に対応する被覆 | 全ての有限次拡大に対応する被覆 |
| 零点 | 葉層のコホモロジーへの流れの固有値 | 跡公式 | 調和 1 形式への流れの固有値 |
| Riemann 予想 | 条件付きの説明 | 証明に至っていない | 論文は、Dedekind $\zeta$ 関数の Riemann 予想を前提として、 $\mathrm{GL}_n$ の $L$ 関数の Riemann 予想を証明したと主張する |

Deninger の構想との主な違いは、葉層構造をもつ位相空間としては作られていないことである。葉に沿ったコホモロジーにあたるものは、調和形式の次数 0、1、2 として現れる。

**一元体との関係**: OpenAI 連作は一元体を使わない。有限体上の曲線 $C$ では、代数閉体へ底変換した $\overline C$ の点 $z$ と $\mathrm{Fr}(z)$ を長さ $\log q$ の区間で結んだ空間が、 $\mathcal C_F$ に相当する [[TensorCurveGuide26, §1]](/references/#tensorcurveguide26)。この空間を流れで割ると、 $\overline C$ を Frobenius の作用で割った商になる。したがって、「一元体上の曲線」に最も近いのは、 $\mathcal C_F$ を流れで割った商とみなせる。

$\mathcal C_F$ を底空間とする数論で何を目指せるかは、[数論的テンソル曲線を底空間とする数論の展望](/introduction/outlook/) にまとめる。

### Scholze の構想との関係

Scholze は、 $\mathop{\mathrm{Spec}}\mathbb Z$ 上の shtuka の理論のために、試験対象 $S$ ごとに、流れをもつ解析的スタックを求めている。 $p$ の近くの部分を流れで割ると、Fargues–Fontaine 曲線になることを期待する [[Scholze26, §4.4]](/references/#scholze26)。

$\mathcal C_{\mathbb Q}$ の $p$ の近くと、Fargues–Fontaine 曲線との比較は未解決とされる [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26)。Scholze は、代数的でないカスプ保型表現にも対応する、複素係数の局所系の理論も求めている [[Scholze26, 注意 4.7]](/references/#scholze26)。OpenAI 連作は、大域 Langlands 群 $Z_F$ の表現がその役割を果たすと主張する。




[[constantterm26]](/references/#constantterm26) との比較は [付録](/constantterm-gln/riemann-hypothesis/#spec-z-を曲線とみなす構想との比較) にある。
