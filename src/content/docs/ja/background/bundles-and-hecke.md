---
title: "束のモジュライと Hecke modification"
---

幾何学的 Langlands 対応では、保型形式を、曲線上の $G$ 束のモジュライ $\mathrm{Bun}_G$ 上の層に置き換える。Hecke 作用素は束に 1 点で modification を施す操作になり、双対群はその modification の分類から現れる。

主な参考文献は [[BenZvi26, §2]](/references/#benzvi26)、[[Frenkel05]](/references/#frenkel05) である。



## 保型形式から層への置き換え

$G$ を分裂する簡約群、 $X$ を有限体 $\mathbb F_q$ 上の曲線とすると、不分岐な保型形式は $\mathrm{Bun}_G(\mathbb F_q)$ 上の関数である（[shtuka](/background/shtukas/) の式 (1)）。

$\mathrm{Bun}_G$ 上の $\ell$ 進層 $\mathcal F$ からは、各点での Frobenius の跡をとって関数が得られる（Grothendieck の **function–sheaf correspondence**）。

$$
f_{\mathcal F}(x)=\sum_i(-1)^i\mathop{\mathrm{tr}}(\mathrm{Frob}_x\mid H^i(\mathcal F_x))
$$

そこで、関数の代わりに層を対象にすれば、 $\mathbb F_q$ を離れて、複素数体上の曲線（Riemann 面）でも同じ問いを立てられる。 $\mathbb C$ 上では $\ell$ 進層の代わりに $D$ 加群（線形微分方程式系）や構成可能層を使う。

## Hecke modification

$\mathrm{GL}_n$ の場合、点 $x\in X$ での型 $r$ の **Hecke modification**とは、ベクトル束の包含 $\mathcal E(-x)\subset\mathcal E'\subset\mathcal E$ で、商 $\mathcal E/\mathcal E'$ が $r$ 次元であるものをいう。 $\mathcal E$ を固定すると、modification は $\mathcal E$ の $x$ でのファイバーの商、つまり Grassmann 多様体の点で決まる。

この対応を使い、 $\mathcal E'$ 上の層を引き戻して $\mathcal E$ 上へ積分する操作が Hecke 関手 $\mathbb H_{r,x}$ である。関数の場合は、Hecke 作用素 $T_p$ の「指数 $p$ の部分格子についての和」にあたる。

## アフィン Grassmannian と幾何的 Satake

一般の $G$ の modification は、局所座標 $t$ を使って**アフィン Grassmannian**

$$
\mathrm{Gr}_G=G((t))/G[[t]]
$$

の点で記述される。 $G[[t]]$ の軌道は、 $G$ の支配的なコウェイトで添字づけられる。 $G$ のコウェイトは双対群 $\widehat G$ のウェイトなので、軌道は $\widehat G$ の既約表現と一対一に対応する。

**幾何的 Satake 対応**: $\mathrm{Gr}_G$ 上の $G[[t]]$ 同変な偏屈層の圏は、畳み込みをテンソル積として、 $\widehat G$ の有限次元表現のテンソル圏と同値である [[Ginzburg95]](/references/#ginzburg95)、[[MirkovicVilonen07]](/references/#mirkovicvilonen07)。

双対群が組合せ的な定義ではなく、層の圏の対称性として現れるのがこの定理の意義である。

## Hecke 固有層

幾何的 Satake により、 $\widehat G$ の表現 $V$ ごとに Hecke 関手 $\mathbb H_V$ が定まり、modification を施す点 $x$ を動かすと $\mathrm{Bun}_G\times X$ 上の層が得られる。

**定義**: $\sigma$ を $X$ 上の $\widehat G$ 局所系（ $\pi_1(X)\to\widehat G$ にあたるもの）とする。層 $\mathcal F_\sigma$ が $\sigma$ を固有値とする **Hecke 固有層**であるとは、全ての $V$ について、整合的な同型

$$
\mathbb H_V(\mathcal F_\sigma)\simeq\mathcal F_\sigma\boxtimes V_\sigma
$$

があることをいう。 $V_\sigma$ は、 $\sigma$ を $V$ に作用させた局所系である。

- 数論では、Hecke 作用素の固有値が数の組で、Frobenius の跡と一致する。
- 幾何では、「固有値」が曲線上の局所系になる。

幾何学的 Langlands 対応の最初の形は、既約な $\sigma$ ごとに Hecke 固有層 $\mathcal F_\sigma$ を構成せよ、という問題である。 $G=\mathrm{GL}_1$ では $\mathrm{Bun}_G$ は Picard 群で、構成は Abel–Jacobi 写像を使う幾何的類体論になる。

## 幾何学的 Langlands 予想（圏同値）

固有層を 1 つずつ作る代わりに、全ての $\sigma$ をまとめて扱う。 $\widehat G$ 局所系のモジュライを $\mathrm{LocSys}_{\widehat G}$ とすると、幾何学的 Langlands 予想の主張は次の形になる。標数 0 の体上では、不分岐な場合の証明が 2024 年に発表された（[幾何学的 Langlands 予想の歴史](/history/geometric/)）。

$$
D(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\widehat G})
$$

右辺で、点 $\sigma$ の上の摩天楼層に対応するものが Hecke 固有層である。Fourier 変換が関数を指数関数の重ね合わせに分解するように、左辺の層を固有層の族に分解する主張だと解釈できる。右辺が単純な準連接層の圏でない理由（添字 Nilp の意味）は、 $\mathrm{LocSys}_{\widehat G}$ の特異点にある（[幾何学的 Langlands 予想の歴史](/history/geometric/)）。
