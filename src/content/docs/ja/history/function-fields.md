---
title: "関数体の Langlands 予想の歴史"
---

有限体上の曲線の関数体では、 $\mathrm{GL}_n$ の Langlands 対応が 2002 年に L. Lafforgue によって証明された。一般の簡約群では、保型表現から Galois パラメータへの向きが 2018 年に V. Lafforgue によって証明され、逆向きと関手性の一般的な場合が残っていた。

shtuka の定義は [shtuka](/background/shtukas/) にある。



## 関数体が数体より扱いやすい理由

$X$ を $\mathbb F_q$ 上の射影的で滑らかな曲線、 $F$ をその関数体とする。数体の素数にあたるのは、 $X$ の閉点である。

- **定数体がある**: $X\times_{\mathbb F_q}X$ という曲面があり、交叉理論を使える。Weil は 1940 年代に、これを使って有限体上の曲線の Riemann 予想を証明した。
- **Frobenius がある**: $\ell$ 進エタールコホモロジーへの Frobenius の作用と跡公式から、 $L$ 関数が $q^{-s}$ の有理関数だと分かる。
- **保型形式が幾何的である**: 不分岐な保型形式は、ベクトル束のモジュライの $\mathbb F_q$ 有理点上の関数である。
- **無限素点がない**: 全ての素点が非アルキメデス的で、代数的でない Maass 形式にあたる困難が起きない。 $\mathrm{GL}_n$ では、有限位数の中心指標をもつカスプ保型表現が、全て $\ell$ 進表現に対応する。

## 階数 2 の Langlands 対応（Drinfeld）

Drinfeld は 1974 年に楕円加群（現在の Drinfeld 加群）を導入した [[Drinfeld74]](/references/#drinfeld74)。モジュラー曲線の類似をなすそのモジュライ空間のコホモロジーに、 $\mathrm{GL}_2$ の対応の一部が現れる。ただし、特定の素点で特別な型（Steinberg 型など）をもつ保型表現に限られる。

この制限を除くため、Drinfeld は shtuka を導入した（ $F$ 層とも呼ばれる）[[Drinfeld87]](/references/#drinfeld87)。Drinfeld 加群は、leg の 1 本を固定した shtuka とみなせる。1977 年以降の一連の仕事 [[Drinfeld77]](/references/#drinfeld77)、[[Drinfeld88]](/references/#drinfeld88) で、 $\mathrm{GL}_2$ の Langlands 対応と Ramanujan–Petersson 予想が証明された。

証明では、2 本の leg をもつ shtuka のモジュライ空間のコホモロジーを跡公式で計算し、その中に、保型表現 $\pi$ と、対応する Galois 表現 $\sigma_\pi$ について $\pi\otimes\sigma_\pi\otimes\sigma_\pi^\vee$ の形の部分を見いだす。

## 任意の階数の Langlands 対応（L. Lafforgue）

L. Lafforgue は、この方法を任意の階数 $n$ へ一般化した [[LafforgueL02]](/references/#lafforguel02)。

**定理（Lafforgue、2002）**: 次の 2 つは、不分岐な素点での Frobenius の固有値と Hecke 固有値の一致によって、一対一に対応する。

1. $\mathrm{GL}_n(\mathbb A_F)$ のカスプ保型表現で、中心指標が有限位数のもの。
2. $F$ の Galois 群の $n$ 次元既約 $\ell$ 進表現で、ほとんど至るところ不分岐で、行列式が有限位数のもの。

$n\ge3$ での主な困難は、モジュライ空間が有限型でなく、切り詰めた空間が Hecke 作用素で保たれないことにある。Lafforgue は、切り詰めた空間のコンパクト化を構成して跡公式を計算した。

Galois から保型への向きは、階数についての帰納法による。Galois 表現の $L$ 関数の関数等式は Grothendieck のコホモロジー理論から得られ、局所定数の積公式は Laumon が証明した [[Laumon87]](/references/#laumon87)。これらと、階数 $n-1$ 以下の対応、逆定理を合わせると保型性が従う。数体では、Artin 表現の関数等式は Brauer の誘導定理から得られるが、一般の Galois 表現では、保型性を経由せずに関数等式を得る方法が知られていない。

系として、 $\mathrm{GL}_n$ の Ramanujan–Petersson 予想と、曲線上の、行列式の位数が有限で既約な $\ell$ 進層の純性についての Deligne の予想 [[Deligne80]](/references/#deligne80) が従う。

## 一般の簡約群の Langlands パラメータ（V. Lafforgue）

一般の簡約群 $G$ では、固有値だけでは双対群への準同型が決まらないことがあり、跡公式で多重度を分離することも難しい。V. Lafforgue は、跡公式を使わない方法で次を証明した [[LafforgueV18]](/references/#lafforguev18)。

**定理（V. Lafforgue、2018）**: $G$ のカスプ保型形式の空間は、双対群への半単純な Galois パラメータ $\sigma:\mathrm{Gal}(\overline F/F)\to{}^LG(\overline{\mathbb Q}_\ell)$ で添字づけられた直和に分解し、不分岐な素点で Satake 対応と整合する。

一般の $G$ の shtuka のモジュライ空間は、Varshavsky が構成した [[Varshavsky04]](/references/#varshavsky04)。証明では、leg の数 $m$ を自由に動かすのが要点である。leg を作り、別々の Galois 元で動かし、再び 1 点に集めて消す操作は、leg のない shtuka のコホモロジー、つまり保型形式の空間の作用素になる。これを **excursion 作用素**という。excursion 作用素は互いに可換で、その同時固有値から、不変式論によってパラメータ $\sigma$ が復元される。

この定理は保型から Galois への向きである。逆向きについては、 $G$ が分裂半単純で、Galois 表現が全ての点で不分岐で、像が Zariski 稠密な場合に、有限次拡大で保型的になることが証明された（Böckle、Harris、Khare、Thorne、2019 年）[[BHKT19]](/references/#bhkt19)。

## 幾何学的 Langlands 対応との関係

2020 年以降、関数体の理論は [幾何学的 Langlands 予想](/history/geometric/) の「Frobenius の跡」として整理された。

- Xue は、レベル $N$ の shtuka のコンパクト台コホモロジーが、 $(X\setminus N)^m$ 全体上で、局所系の帰納極限になることを示した [[Xue20]](/references/#xue20)。
- Arinkin、Gaitsgory、Kazhdan、Raskin、Rozenblyum、Varshavsky は、 $\mathrm{Bun}_G$ 上の、冪零な特異台をもつ層の圏の Frobenius の跡が、不分岐な保型形式の空間になることを示した [[AGKRRV21]](/references/#agkrrv21)。
- Gaitsgory と Raskin は、標数 0 の結果を使って、正標数の幾何学的 Langlands 予想の一部を証明した [[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25)。標数には条件が付き、 $\mathrm{GL}_n$ では標数が $n$ より大きいことを仮定する。不分岐な保型形式の空間は、 $G=\mathrm{GL}_n$ では $\widehat G$ 局所系のモジュライの双対化層の大域切断と一致し、一般の $G$ ではその直和因子になる [[Scholze26, §4.3]](/references/#scholze26)。圏同値から保型形式の空間を得る手順は、[幾何学的 Langlands 予想](/history/geometric/#関数体-圏同値から保型形式へ)で説明する。

Yun と Zhang は、 $\mathrm{PGL}_2$ の不分岐な場合に、偶数 $r$ について、leg の数 $r$ の shtuka のモジュライ上のサイクルの交叉数を、 2 次拡大へ底変換した $L$ 関数の中心での $r$ 階微分と結びつけた [[YunZhang17]](/references/#yunzhang17)。数体の Gross–Zagier 公式は、 $r=1$ の場合の類似にあたり、 $r\ge2$ の類似は知られていない。

## 2026 年 12 月に公開された関手性の証明の主張

2026-12-28 に、Jihao Liu が、大域関数体上の一般の簡約群についての関手性の証明を主張する原稿を公開した [[Liu26]](/references/#liu26)。第三者による証明の検証は、2026-12-31 の時点で報告されていない [[Deicyde26]](/references/#deicyde26)。
