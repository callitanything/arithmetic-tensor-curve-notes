---
title: "Langlands 対応以後の論文の全体像"
---

OpenAI 連作の論文 I〜VIII では、 $\mathrm{GL}_n$ のカスプ保型表現、数論的テンソル曲線 $\mathcal C_F$ 上の既約な同変局所系、Galois 表現の対応が得られる（[全体の証明戦略](/proof-overview/strategy/)）。論文 IX〜XXIX は、この対応を使って、表現の拡大、有理点の高さ、一般の簡約群などを扱う。ここでは、それらの論文を 7 つの主題に分け、主な結果と依存関係をまとめる。

| 主題 | 対象 | 関連する予想 | 論文 |
|---|---|---|---|
| A. 表現の拡大と零点の位数 | 半単純でない Galois 表現と、それに対応する $\mathcal C_F$ 上の対象。Selmer 群の次元と $L$ 関数の零点の位数の関係 | Birch–Swinnerton-Dyer 予想の階数の部分、Bloch–Kato 予想の零点の位数の部分 | IX、XI、XII、XIII |
| B. 高さと特殊値 | 有理点の高さと、 $L$ 関数の主要項の係数 | Birch–Swinnerton-Dyer 予想の主要項の公式、Stark 予想、Beilinson 予想、同変玉河数予想 | XIV、XV、XV.A、XV.B、XVIII |
| C. 幾何的起源 | Galois 表現とその拡大を、代数多様体のコホモロジーから構成する問題 | Fontaine–Mazur 予想、Bloch–Kato 予想のうち、Selmer 群と代数的サイクルに関する部分 | XVI、XVI.A〜XVI.D、XVII |
| D. 一般の簡約群 | $\mathrm{GL}_n$ 以外の簡約群の関手性、緩増加性、保型表現の重複度 | Langlands の関手性予想、一般化 Ramanujan 予想、Arthur の重複度公式 | XIX〜XXIV、XXVI.A |
| E. 整係数と $p$ 進 | $p$ 冪を法とする係数や $p$ 進係数の Langlands 対応 | $p$ 進 Langlands 対応、圏論的 $p$ 進 Langlands 対応（Emerton–Gee–Hellmann 予想） | XXV〜XXVIII |
| F. 大域 Langlands 群の構造 | 大域 Langlands 群 $Z_F$ の一意性と、群としての構造 | 大域 Langlands 群の存在と構造（Langlands、Kottwitz、Arthur の構想） | X、X.A |
| G. 周期 | $\mathcal C_F$ から得られる周期と、その tensor price への依存 | Euler 定数 $\gamma$ の超越性、 $\gamma$ が周期でないという Kontsevich–Zagier の予想、Grothendieck の周期予想 | XXIX |

「関連する予想」の列には、一部の場合だけが証明される予想や、別の原稿の結果を引用している予想も含めた。論文が主張する正確な範囲は、以下の各節に示す。

## 主題間の依存関係

```mermaid
flowchart TD
  G["Galois 表現との対応（I〜VI）"] --> A
  G --> L["カスプ保型表現との対応（VII、VIII）"]
  X["F. 大域 Langlands 群の構造<br/>X、X.A"] --> A
  L --> X
  A["A. 表現の拡大と零点の位数<br/>IX、XI〜XIII"] --> B["B. 高さと特殊値<br/>XIV、XV、XVIII"]
  A --> C["C. 幾何的起源<br/>XVI、XVII"]
  L --> D["D. 一般の簡約群<br/>XIX〜XXIV"]
  D --> E["E. 整係数と p 進<br/>XXV〜XXVIII"]
  A --> P["G. 周期<br/>XXIX"]
  B --> P
  P --> E
```

図には主な依存関係だけを示した。A〜E は 2 つの系統に分かれ、F と G の結果はその両方で使われる。

- **数論幾何の系統（A、B、C）**: 主に Galois 表現と $Z_F$ の表現の対応（論文 VI）に基づく。論文 XI と XII は、カスプ保型表現との対応を証明する論文 VII、VIII を引用していないが、XI と XII がどちらも引用する X.A は VIII の結果を使う。
- **保型形式の系統（D、E）**: カスプ保型表現から $Z_F$ の表現を構成する論文 VII の方法を、一般の簡約群に拡張した論文 XXI に基づく。

## A. 表現の拡大と零点の位数

論文 VI の対応は Frobenius の跡を比較して得られるので、半単純な Galois 表現しか扱えない。アーベル多様体の有理点や代数体の単数は、自明な表現の非自明な拡大を定めるが、跡だけを見ても、この拡大と直和は区別できない。論文 IX と XI〜XIII は、表現の拡大に対応する $\mathcal C_F$ 上の対象を定義し、Selmer 群の次元を $L$ 関数の零点の位数で表す。

```mermaid
flowchart LR
  VI["VI"] --> IX["IX 対数的接続"]
  V["V"] --> XI["XI 上からの評価"]
  VI --> XI
  XA["X.A"] --> XII["XII 下からの評価"]
  XI --> XII
  IX --> XIII["XIII Bloch–Kato 予想"]
  XI --> XIII
  XII --> XIII
  V --> XIII
```

| 論文 | 主張 |
|---|---|
| IX | $\mathcal C_F$ 上の対数的接続の圏を作る。その圏での拡大の空間の次元が、 $L$ 関数の零点の位数から決まる。Galois 表現の拡大との比較は論文 XIII で行う |
| XI | Frobenius 重みが $-1$ の Galois 表現について、Selmer 群の次元は、零点の位数以下である |
| XII | 半単純なら、逆向きの不等式も成り立つ |
| XIII | 一般の幾何的な Galois 表現の圏が、係数を $\mathbb C$ に広げると、対数的接続の圏と同値になる。Bloch–Kato 予想のうち、零点の位数の部分が、一般の重みで成り立つ |

解説は、XI と XII が [Selmer 群と零点の位数](/extensions-and-selmer-groups/selmer-groups/)、IX と XIII が [Higgs 束と表現の拡大](/extensions-and-selmer-groups/higgs-bundles/) にある。

## B. 高さと特殊値

A の結果からは Selmer 群の次元が分かるが、個々の元については分からない。論文 XIV は、Selmer 群の元に調和 1 形式を対応させ、有理点の高さを調和 1 形式の内積として表す。論文 XV、XV.A、XV.B は、 $L$ 関数の主要項を扱う。

```mermaid
flowchart LR
  XII["XII"] --> XIV["XIV 高さ"]
  XIII["XIII"] --> XIV
  XIV --> XV["XV 主要項と体積"]
  XIV --> XVA["XV.A Artin L 関数"]
  XIV --> XVB["XV.B Hecke L 関数"]
  XVA --> XVB
  IX["IX"] --> XVIII["XVIII 有理点と零点の分裂"]
  XIV --> XVIII
```

| 論文 | 主張 |
|---|---|
| XIV | Selmer 群の元ごとに調和 1 形式を決める。有理点では、その内積が Néron–Tate の高さになる |
| XV | アーベル多様体の $L$ 関数の主要項を、流れの生成元の正則化された行列式で表す。Birch–Swinnerton-Dyer 予想の主要項の公式は、別の原稿 [[StrongBSD26]](/references/#strongbsd26) から使う |
| XV.A | Artin $L$ 関数の全ての整数での主要項を、符号と偏角も含めて、1 つのベクトルの周期と regulator で表す。Stark 予想のうち、 $s=0$ での主要項の有理性の部分を含む |
| XV.B | XV.A を、代数的 Hecke 指標など、潜在的にアーベルな Galois 表現に広げる |
| XVIII | 良い還元をもつ素点での Euler 因子を変化させると、虚数乗法をもたない、 $\mathbb Q$ 上の階数 $r$ の楕円曲線の中心の零点は、 $r$ 個に分かれる。有理点に対応する調和形式も $r$ 個の成分に分かれ、その長さの 2 乗の和が高さの 2 倍になる |

解説は、XIV と XVIII が [有理点の高さと調和形式](/heights-and-special-values/heights/)、XV、XV.A、XV.B が [L 関数の主要項と行列式](/heights-and-special-values/special-values/) にある。関連する予想と研究史は [楕円曲線の有理点と L 関数の特殊値](/background/rational-points-and-l-functions/) にまとめた。

## C. 幾何的起源

Galois 表現が幾何的であるとは、有限個の素点の外で不分岐で、 $\ell$ の上の素点で de Rham であることをいう。Fontaine–Mazur 予想は、既約で幾何的な Galois 表現が代数多様体のコホモロジーに現れると主張する（[モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/)）。論文 XVII はこの予想の一部を証明し、論文 XVI と XVI.A〜XVI.D は、Galois 表現の拡大について同様の問題を扱う。

```mermaid
flowchart LR
  XIII["XIII"] --> XVI["XVI サイクルの台"]
  XIV["XIV"] --> XVI
  XIII --> XVIA["XVI.A 高次 Chow 群の次数"]
  XIII --> XVIB["XVI.B 正の Tate twist"]
  XVIA --> XVIB
  XVIA --> XVIC["XVI.C 楕円曲線の積"]
  XVIB --> XVIC
  XVIB --> XVID["XVI.D Tate 加群の逐次拡大"]
  XVIC --> XVID
  XVIB --> XVII["XVII Fontaine–Mazur 予想"]
  XIII --> XVII
  VI["V、VI"] --> XVII
```

| 論文 | 主張 |
|---|---|
| XVI | 十分大きい素数 $p$ について、滑らかで射影的な多様体 $X$ の奇数次のコホモロジーの、 $\mathbb Q_p/\mathbb Z_p$ 係数の Selmer 群の元を、 $X$ のどの余次元の閉部分集合に台をもつ類として実現できるかを決定する。代数的サイクルから得られる元を、この条件で特徴づける |
| XVI.A | 与えられた表現の拡大を、高次 Chow 群のサイクルから得るときの、最小の次数を決める |
| XVI.B | 正の Tate twist がある場合に、Galois 表現の幾何的な拡大は、代数多様体の対の相対コホモロジーから得られる |
| XVI.C | $\mathbb Q$ 上の 2 つの楕円曲線の積について、regulator 写像が全射であることを示す |
| XVI.D | $\mathbb Q$ 上の楕円曲線の Tate 加群の逐次拡大として得られる幾何的な Galois 表現は、代数多様体の対のコホモロジーから得られる |
| XVII | Hodge–Tate 重みの全体が $\lbrace0,1\rbrace$ （円分指標の重みを 1 とする）である既約で幾何的な Galois 表現は、係数を広げると、アーベル多様体の Tate 加群の直和因子になる（この場合の Fontaine–Mazur 予想） |

Selmer 群の全ての元が代数的サイクルから得られるかどうかと、一般の Hodge–Tate 重みの Fontaine–Mazur 予想は、未解決である。解説は [既約な Galois 表現の幾何的起源](/geometric-origin/irreducible-representations/) と [Galois 表現の拡大とサイクル](/geometric-origin/extensions-and-cycles/) にある。

応用として、Ueda は、奇素数 $p$ に対し、 $\mathbb Z$ 上の $p$ 可除群が $\mathbb Q_p/\mathbb Z_p$ と $\mu_{p^\infty}$ のいくつかの直積に限られることを、論文 VI、VIII、XVII のいずれか 1 つの定理を仮定して証明した [[Ueda27]](/references/#ueda27)。Tate は、これら以外の $p$ 可除群が存在するかを問うていた。

## D. 一般の簡約群

$\mathrm{GL}_n$ の積の間の関手性は、論文 VIII で、 $Z_F$ の表現のテンソル積などから導かれる。一般の簡約群では、カスプ保型表現が緩増加とは限らず、1 つのパラメータに複数の保型表現が対応する。そのため、関手性だけでなく、緩増加性の条件と、離散スペクトルでの重複度も調べる必要がある。

```mermaid
flowchart LR
  VIII["VIII"] --> XIX["XIX 保型形式の積分作用素"]
  VIII --> XX["XX 整数点の個数"]
  VII["VII、VII.A、VII.B"] --> XXI["XXI 緩増加性"]
  XXI --> XXII["XXII 関手性と重複度"]
  XXII --> XXIII["XXIII カスプ性と底変換"]
  XIX --> XXIII
  XXII --> XXIV["XXIV E8 型への帰着"]
  XXII --> XXVIA["XXVI.A F4 型と E 型の重み"]
  XXV["XXV"] --> XXVIA
```

| 論文 | 主張 |
|---|---|
| XIX | 関手性を、保型表現の対応としてだけでなく、保型形式を保型形式に移す積分作用素として実現する。Braverman–Kazhdan 型の Poisson 和公式を使う |
| XX | 階数の上限 $N$ ごとに、 $\mathbb Z$ 上の滑らかな 4 次超曲面を 1 つ作る。その正の整数点の個数が、 $\mathbb Q$ 上の階数 $N$ 以下の全てのカスプ保型 $L$ 関数の零点を決める |
| XXI | 離散スペクトルに属する表現が、1 つの素点で Whittaker 模型をもつか、無限個の素点で緩増加なら、全ての素点で緩増加である |
| XXII | 任意の連結簡約群から、双対群の単純因子が A〜D 型または $G_2$ 型の準分裂群への関手性を、全ての素点で局所パラメータを保つ形で示す。一般の簡約群の離散スペクトルの重複度を、 $Z_F$ のパラメータについての和で表す |
| XXIII | A〜D 型の群への関手性が、全ての有限次拡大で、カスプ保型表現を常にカスプ保型表現に移すための条件を決める |
| XXIV | 全ての準分裂群への関手性を、分裂型の $E_8$ についての 2 つの主張に帰着する。2 つの主張は証明されていない |
| XXVI.A | $F_4$、 $E_6$、 $E_7$、 $E_8$ 型で、XXII の重複度の公式に現れる重みを調べる。 $F_4$ 型では、Weil 群を通るパラメータについて、無限素点での条件の下で重みが 1 になる。 $E$ 型では、追加の仮定を置く |

解説は、XXI が [一般の簡約群の緩増加性](/reductive-groups/temperedness/)、XXII と XXIII が [関手性と保型表現の重複度](/reductive-groups/functoriality-and-multiplicity/)、XXIV と XXVI.A が [F4 型と E 型の群の関手性と重み](/reductive-groups/exceptional-groups/)、XIX と XX が [保型形式の移送と整数点の個数](/reductive-groups/poisson-summation/) にある。

## E. 整係数と $p$ 進

局所対称空間の整係数コホモロジーには捩れがあり、 $p$ を法とする係数では、Hecke 作用素の作用は固有値だけからは決まらない。論文 XXV〜XXVIII では、コホモロジー群の代わりに複体を、Hecke 固有値の代わりに Galois パラメータのスタック上の層を使う。主な定理は、圏論的 $p$ 進 Langlands 対応に近い形で述べられる。

```mermaid
flowchart LR
  XXV["XXV 局所の対応"] --> XXVI["XXVI GL_n の大域的な比較"]
  VIIA["VII.A"] --> XXVI
  XXV --> XXVIII["XXVIII 志村多様体"]
  XXII["XXI、XXII、XXVI.A"] --> XXVIII
  XXVI <--> XXVIII
  XXV --> XXVII["XXVII eigenvariety"]
  XXVI --> XXVII
  XXIX["XXIX"] --> XXVII
```

| 論文 | 主張 |
|---|---|
| XXV | $p$ 進体上の簡約群の、 各元が $p$ の冪で消える滑らかな表現の導来圏を、Galois パラメータのスタック上の層の圏に、充満忠実に埋め込む |
| XXVI | $\mathrm{GL}_n$ の局所対称空間の整係数の複体を、Hecke 作用素の作用も含めて、Galois パラメータと局所表現で記述する |
| XXVII | 完備コホモロジーの Hecke 固有空間への、 $p$ での群の作用を決める。Hansen が予想した eigenvariety の次元の公式を、絶対既約で、奇で幾何的な Galois 表現に対応する点で示す |
| XXVIII | 志村多様体のコンパクト台のコホモロジーを、 $p$ を法とする係数で、Galois 作用と Hecke 作用も含めて計算する。コンパクト台のコホモロジーから通常のコホモロジーへの写像を、 $p$ 冪を法とする係数で、同型を除いて決定する |

XXVI と XXVIII は互いに引用し合っている。ガイドによれば、XXVIII は XXVI の局所的な結果を使って志村多様体の境界を調べ、XXVI の大域的な比較はその結果を使う。証明が循環していないかどうかは確認されていない。

解説は、XXV が [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/)、XXVI が [局所対称空間の整係数コホモロジー](/integral-and-p-adic/locally-symmetric-spaces/)、XXVII が [完備コホモロジーと eigenvariety](/integral-and-p-adic/eigenvarieties/)、XXVIII が [志村多様体のコホモロジー](/integral-and-p-adic/shimura-varieties/) にある。

## F. 大域 Langlands 群の構造

$\mathcal C_F$ と大域 Langlands 群 $Z_F$ の構成は、tensor price と呼ばれる補助的なデータの選択に依存する。論文 X は、 $Z_F$ が同型を除いてこの選択によらないことを示し、論文 X.A は、 $Z_F$ から Weil 群 $W_F$ への全射の核の構造を決定する。

```mermaid
flowchart LR
  I["I"] --> XA["X.A 核の単連結性"]
  VIII["VIII"] --> XA
  XA --> X["X 一意性"]
  VIII --> X
  IX["IX"] --> X
```

| 論文 | 主張 |
|---|---|
| X.A | $Z_F\to W_F$ の核は、単連結なコンパクト単純群の積である。Arthur が大域 Langlands 群に求めた性質にあたる |
| X | tensor price の選択を変えても、 $Z_F$ は $W_F$ 上の群として同型になる |

解説は [大域 Langlands 群の一意性と構造](/langlands-correspondence/global-langlands-group/) にある。

## G. 周期

論文 XXIX は、 $\mathcal C_F$ を使って、Betti、de Rham、 $\ell$ 進の構造をあわせもつ対象の圏を構成する。代数多様体のコホモロジーから得られる対象は、この圏に含まれる。Betti 構造と de Rham 構造を比較する行列の成分を、このノートでは「 $\mathcal C_F$ の周期」と呼ぶ。有理数を係数とする式の積分で書ける Kontsevich–Zagier の周期を含むが、2 つが同じ体を生成するかは分かっていない（[2 種類の周期](/periods/periods-of-the-curve/#kontsevichzagier-の周期との関係)）。周期についての主な結果は次のとおりで、証明には XIII、XV.A、XV.B の結果が使われる。

- **構成の選択への依存**: 代数多様体から得られる対象の周期は、tensor price の選択によらない。全ての対象で周期が一致するかは、分かっていない。
- **代数的な関係**: 圏の対象を有限個とると、その周期が生成する体の超越次数は、対応するテンソル圏の対称性の群の次元に等しい。Grothendieck の周期予想に似た等式だが、この群がモチーフ的 Galois 群と一致するかどうかは示されていない。
- **Euler 定数**: $\gamma$ と $\log(2\pi)$ は、 $\mathbb Q$ 上の全ての対象の周期で生成される体の上で、代数的に独立である。特に、 $\gamma$ は超越数である。

解説は [数論的テンソル曲線の周期](/periods/periods-of-the-curve/)、[Euler 定数と L 関数の展開係数](/periods/euler-constant/)、[p 進 L 関数の展開係数](/periods/p-adic-coefficients/) にある。周期の定義と関連する予想は [周期と超越数](/background/periods/) にまとめた。

## 主題別の読む順

| 主題 | 論文 |
|---|---|
| 有理点と $L$ 関数 | XI → XII → XIV → XVIII |
| Galois 表現の圏と $\mathcal C_F$ の幾何 | IX → XIII |
| モチーフ | XIII → XVII → XVI |
| 一般の簡約群 | XXI → XXII |
| 整係数のコホモロジーと、圏論的 Langlands | XXV → XXVI |

各論文の主定理の番号は [論文で主張されている定理](/claims/papers/#定理の一覧) に、未解決の問題は [OpenAI 連作で未解決とされている問題](/claims/papers/#openai-連作で未解決とされている問題) にまとめた。


