---
title: "Taylor–Wiles の方法"
---

Taylor–Wiles の方法は、Langlands 対応（相互律）のうち「Galois 表現から保型表現へ」の向きを証明する技法である。mod $p$ で保型的な Galois 表現から出発し、その $p$ 進の持ち上げも保型的であることを示す。Fermat の最終定理（Wiles、1995 年。一部は Taylor との共著）は、この技法を楕円曲線に使った帰結である。

モチーフと幾何的な Galois 表現については [モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/) で説明する。



## Langlands 対応の中での位置づけ

楕円曲線 $E/\mathbb Q$ と保型形式は、Galois 表現を仲立ちにして結びつく。

```mermaid
flowchart LR
    E["楕円曲線 E"]
    R["2 次元の p 進<br/>Galois 表現 ρ"]
    A["重み 2 の<br/>固有形式 f"]
    E -->|"① Tate 加群"| R
    A -->|"② Eichler、志村、Deligne"| R
    R -.->|"③ Wiles、Taylor–Wiles"| A
```

- **①（構成できる）**: Tate 加群 $\varprojlim E[p^n]$ への $G_{\mathbb Q}$ の作用から、 $\rho_{E,p}:G_{\mathbb Q}\to\mathrm{GL}_2(\mathbb Z_p)$ が得られる。
- **②（構成できる）**: 固有形式 $f$ から、Galois 表現 $\rho_{f,p}$ が得られる。
- **③（証明が必要）**: $\rho_{E,p}$ が、ある $f$ の $\rho_{f,p}$ と同型であることを示す。Wiles と Taylor–Wiles は、半安定な $E$ についてこれを証明した。

①と③をつなぐと、 $E$ に対応する保型形式 $f$ が得られる。

相互律の言葉では、 $n=2$、 $F=\mathbb Q$、Hodge–Tate 重みが 0 と 1 の場合に、幾何的な $\rho$ が保型的であることを示している。正確には、Hodge–Tate 重みが 0 と 1 なのは $H^1$ の側で、その双対である $\rho_{E,p}$ では 0 と $-1$ になる（[符号の規約](/background/automorphic-and-galois/#重みの種類)）。双対をとっても保型性は変わらない。モジュラリティ定理は谷山–志村予想として独立に知られていたが、Langlands 対応の特別な場合でもある。

$\rho_{E,p}$ が保型的であることは、1 つの素数 $p$ で示せば足りる。 $\rho_{E,p}$ の Frobenius の跡 $a_\ell(E)$ は $p$ によらないので、 $f$ の係数と一致することが 1 つの $p$ から分かる。証明で $p=3$ や $p=5$ を選べるのは、このためである。

## Fermat の最終定理との関係

1. $a^p+b^p=c^p$ に非自明な解があれば、楕円曲線 $y^2=x(x-a^p)(x+b^p)$ が作れる（Frey 曲線）。適当に正規化すると半安定になる。
2. この曲線の mod $p$ 表現は、ほとんど分岐しない。Serre は、こうした mod $p$ 表現がどのレベルのモジュラー形式から来るかを予想し [[Serre87]](/references/#serre87)、Ribet は、もとの曲線がモジュラーならレベル 2 まで下げられることを示した [[Ribet90]](/references/#ribet90)。
3. レベル 2、重み 2 のカスプ形式は存在しない。
4. したがって、半安定な楕円曲線が全てモジュラーなら矛盾する。これを示したのが [[Wiles95]](/references/#wiles95) と [[TaylorWiles95]](/references/#taylorwiles95) である。

## モジュラリティの証明の構造

証明は、まず mod $p$ 表現の保型性を示し、それを $p$ 進表現の保型性へ持ち上げる。

### mod 3 表現の保型性

$E[3]$ への作用 $\overline\rho_{E,3}:G_{\mathbb Q}\to\mathrm{GL}_2(\mathbb F_3)$ を考える。

- $\mathrm{GL}_2(\mathbb F_3)$ は可解群である。
- 自然な射影 $\mathrm{GL}_2(\mathbb Z[\sqrt{-2}])\to\mathrm{GL}_2(\mathbb F_3)$ には分裂があり、 $\overline\rho_{E,3}$ を複素 Artin 表現とみなせる。
- 像が可解な 2 次元の奇な Artin 表現の保型性は、Langlands と Tunnell の定理である [[Tunnell81]](/references/#tunnell81)。

ここで得られる重み 1 の形式と、法 3 で合同な重み 2 の形式をとると、 $\overline\rho_{E,3}$ は保型的だと分かる。Langlands 予想に関する結果は、証明の目標であるだけでなく、**入力としても使われている**。入力の側は、底変換と跡公式の成果である。

### 保型性の持ち上げと R = T

$\overline\rho$ を保型的で既約な剰余表現とする。2 つの環を比べる。

| 環 | 分類の対象 |
|---|---|
| $R$（変形環） | $\overline\rho$ の持ち上げで、 $\rho_{E,p}$ と同じ種類の局所条件を満たす表現 |
| $T$（Hecke 環） | $R$ が分類する表現のうち、モジュラー形式から来る表現 |

モジュラー形式から Galois 表現が作れるので、全射 $R\to T$ がある。これが同型なら、条件を満たす持ち上げは**全て**モジュラー形式から来る。 $\rho_{E,p}$ も $R$ の点なので、 $E$ はモジュラーになる。

$R$ は、余接空間を通して調べる。余接空間の双対は Galois コホモロジー $H^1(\mathbb Q,\mathrm{ad}^0\overline\rho)$ の中の Selmer 群で、これは類群の非可換な類似にあたる。

### Taylor–Wiles 素数と貼り合わせ

$R\simeq T$ を直接示す代わりに、分岐を許す素数を増やして、構造が単純になる状況を作る。Selmer 群の次元を $d$ とする。最小レベルの場合の議論は次のとおりである [[Calegari21, §1.2]](/references/#calegari21)。

1. 各 $N$ について、 $q\equiv1\pmod{p^N}$ を満たす $d$ 個の素数の集合 $Q_N$（**Taylor–Wiles 素数**）で、分岐を許しても余接空間が大きくならないものを選ぶ。
2. $Q_N$ での分岐を許した環 $R_{Q_N}\to T_{Q_N}$ には、群環 $W(k)[(\mathbb Z/p^N)^d]$ が作用する。モジュラー曲線のコホモロジーから、保型側はこの群環上で自由になる。
3. $N\to\infty$ の極限をとる（**貼り合わせ**、patching）。両辺に、 $d$ 変数の冪級数環が現れる。

$$
W(k)[[x_1,\dots,x_d]]\twoheadrightarrow T_\infty,\qquad
T_\infty\ \text{は}\ W(k)[[t_1,\dots,t_d]]\ \text{上で有限かつ自由}
$$

4. 両側の環の次元が等しいので、全射は同型になる。 $t_i=0$ に制限すると $R\simeq T$ が得られる。

$x_i$ の個数（変形の自由度）と $t_i$ の個数（補助素数の個数）が一致することが、議論の核心である。

### 3–5 の切り替え（mod 5 表現の保型性）

$\overline\rho_{E,3}$ が既約でない場合など、持ち上げの条件を満たさないときは、 $p=5$ を使う。しかし $\mathrm{GL}_2(\mathbb F_5)$ は可解でなく、 $\overline\rho_{E,5}$ の保型性を直接は示せない。そこで、別の楕円曲線を経由する。

1. $E'[5]\simeq E[5]$ で、 $\overline\rho_{E',3}$ が条件を満たす楕円曲線 $E'$ を見つける。そのような曲線のモジュライ空間は、モジュラー曲線 $X(5)$ の捻りである。種数が 0 で有理点をもつので、 $E'$ は無数にある。
2. $p=3$ の議論から、 $E'$ はモジュラーである。
3. したがって $\overline\rho_{E,5}\simeq\overline\rho_{E',5}$ は保型的である。
4. $p=5$ で持ち上げの議論を使い、 $E$ がモジュラーだと分かる。

「Galois 表現から楕円曲線を作る」操作が現れるのはこの箇所で、捻るのは Galois 表現ではなく、楕円曲線のモジュライ空間（モジュラー曲線）である。mod 5 表現が先にあり、それを実現する楕円曲線を探す。

$\overline\rho_{E,3}$ と $\overline\rho_{E,5}$ がどちらも可約になる場合は、対応する有理点が有限個しかなく、半安定な曲線は含まれない。

## Langlands 予想の研究への影響

Wiles 以前は、像が可解な 2 次元の Artin 表現や CM の場合などを除くと、Galois から保型への向きを示す一般的な方法がなかった。Taylor–Wiles の方法は、問題を次の 2 つに分けた。

- **剰余表現の保型性**: mod $p$ 表現が保型的か。 $\mathbb Q$ 上の 2 次元の奇な場合は Serre 予想で、後に証明された（Khare と Wintenberger、2009 年）[[KhareWintenberger09]](/references/#kharewintenberger09)。
- **持ち上げ**: 局所条件を制御した変形環と Hecke 環の比較。

その後の発展は、この枠組みの拡張である。

| 発展 | 内容 | 文献 |
|---|---|---|
| 全ての楕円曲線 | 導手が 27 で割れる場合に現れる、 $3$ で激しく（wild に）分岐する表現の局所変形環を調べた | [[BCDT01]](/references/#bcdt01) |
| 潜在的保型性 | 3–5 の切り替えを、有限次拡大で一般の素数の組へ広げた。モジュライ空間に有理点がなくても、拡大体上の点は見つかる | [[Taylor02]](/references/#taylor02)、[[HSBT10]](/references/#hsbt10) |
| 階数 $n$ | 共役自己双対な $n$ 次元の表現へ広げた | [[CHT08]](/references/#cht08) |
| 保型形式が、コホモロジーの複数の次数に現れる場合 | 上の「 $x_i$ と $t_i$ の個数の一致」が崩れる場合に、複体を貼り合わせる | [[CalegariGeraghty18]](/references/#calegarigeraghty18)、[[ACC23]](/references/#acc23) |

この方法が届くのは、保型形式が何らかのコホモロジーに現れる場合である。Calegari は 2021 年の時点で、射影的な像が $A_5$ の偶な 2 次元 Artin 表現（固有値 $1/4$ の Maass 形式に対応する）について、保型性を示せた例が 1 つもないと述べている [[Calegari21, 末尾の節]](/references/#calegari21)。

## OpenAI 連作との関係

OpenAI 連作は、上の偶な場合も含めて、 $\mathrm{GL}_n$ の Langlands 対応を主張する。Taylor–Wiles の方法は、対象によって使われ方が異なる。

| 対象 | Taylor–Wiles の方法 |
|---|---|
| 複素係数の保型表現と、標数 0 の係数の Galois 表現の対応 | 使わない。Galois 表現と、大域 Langlands 群 $Z_F$ の表現の対応を、保型表現を経由せずに両方向で証明する [[TensorCurveGuide26, §2.4]](/references/#tensorcurveguide26)。強 Artin 予想も、 $Z_F$ の表現とカスプ保型表現の対応から従う [[TensorCurveVIII26, 系 16.4]](/references/#tensorcurveviii26) |
| 整係数のコホモロジーと、法 $p$ の Galois 表現 | 使う。志村多様体のコホモロジーで重複度を決める段階に、貼り合わせの議論がある [[TensorCurveGuide26, §6.3]](/references/#tensorcurveguide26) |

1 番目の証明では、幾何的な $\rho$ が保型的であることは、 $\rho$ に対応する $Z_F$ の表現を通して示される。剰余表現の保型性は必要ない（[カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/)）。

## 結び目群の表現の変形

結び目群の表現の変形にも類似の理論がある（[結び目と素数の類似](/background/knots-and-primes/#1-次元の表現から-2-次元の表現へ)）。
