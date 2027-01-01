---
title: "shtuka"
---

shtuka（ロシア語の「штука」に由来する。フランス語では chtouca）は、曲線上のベクトル束と、その Frobenius による引き戻しを、有限個の点を除いて同一視したものである。関数体の Langlands 対応では、shtuka のモジュライ空間のコホモロジーが、保型側と Galois 側を結ぶ役割を担う。

定義と定理 1 は [[Scholze26, §2.1–2.2]](/references/#scholze26) による。



## 曲線と Frobenius の記号

$X$ を有限体 $\mathbb F_q$ 上の滑らかで射影的な、幾何的に連結な曲線、 $F$ をその関数体とする。 $\mathbb F_q$ 上のスキーム $S$ について $X_S=X\times_{\mathbb F_q}S$ とおき、 $S$ の側だけに作用する $q$ 乗 Frobenius を

$$
F_S=\mathrm{id}_X\times\mathrm{Frob}_S:X_S\to X_S
$$

と書く。

## leg のない shtuka

leg のない階数 $n$ の shtuka とは、 $X_S$ 上の階数 $n$ のベクトル束 $\mathcal E$ と、同型 $\varphi:F_S^\ast\mathcal E\simeq\mathcal E$ の組である。

**定理 1（Drinfeld）**: $k$ を代数閉体とし、 $S=\mathop{\mathrm{Spec}}k$ とすると、leg のない shtuka の圏は、もとの曲線 $X$ 上のベクトル束の圏と同値である。

曲線が 1 点の場合、この定理は線形代数の事実になる。 $k$ 上の有限次元ベクトル空間 $W$ と、Frobenius 半線形な全単射 $\varphi$ があれば、固定部分 $W^{\varphi=1}$ は $\mathbb F_q$ 上のベクトル空間で、 $W=W^{\varphi=1}\otimes_{\mathbb F_q}k$ となる。

一方、Weil による一意化から、 $X$ 上の階数 $n$ のベクトル束の同型類は次の両側剰余類である。 $\mathbb O$ は整アデール環とする。

$$
\mathrm{Bun}_n(\mathbb F_q)\simeq\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)/\mathrm{GL}_n(\mathbb O)
\qquad\text{(1)}
$$

右辺の上の関数は、不分岐な保型形式である。したがって、**leg のない shtuka のモジュライ空間上の関数が、保型形式にあたる**。

## leg のある shtuka

**定義**: $m$ 本の leg をもつ階数 $n$ の shtuka は、次の 3 つからなる。

1. 射 $x_1,\dots,x_m:S\to X$（**leg**）。グラフを $\Gamma_1,\dots,\Gamma_m\subset X_S$ とする。
2. $X_S$ 上の階数 $n$ のベクトル束 $\mathcal E$。
3. グラフの補集合 $U=X_S\setminus\bigcup_i\Gamma_i$ 上の同型 $\varphi:F_S^\ast\mathcal E\vert_U\simeq\mathcal E\vert_U$。

つまり、 $\varphi$ は leg に沿って零点や極をもってよい。Drinfeld の最初の定義は $m=2$ で、 $\mathcal E$ と $F_S^\ast\mathcal E$ が、2 点でそれぞれ長さ 1 だけ異なる場合である。

$$
\mathcal E\hookleftarrow\mathcal E'\hookrightarrow F_S^\ast\mathcal E
$$

階数 1 の場合は、直線束 $\mathcal L$ で $F_S^\ast\mathcal L\otimes\mathcal L^{-1}\simeq\mathcal O(x_1-x_2)$ となるものを考えることになり、幾何的類体論の Lang 被覆が現れる。

## Langlands 対応での役割

leg の位置を記録する射を $f:\mathrm{Sht}_m\to X^m$ とする。コンパクト台コホモロジー $f_!$ には、2 種類の作用がある。

- **Hecke 作用素**: leg と異なる点でベクトル束に modification を施す操作（[束と Hecke modification](/background/bundles-and-hecke/)）。
- **Galois 群**: $X^m$ 上の層とみて、leg ごとに $F$ の Weil 群が作用する。全体では Weil 群の $m$ 個の積が作用し、これには leg ごとの部分的な Frobenius を使う。

両者は可換なので、コホモロジーの中で、Hecke 作用素の固有値の組（保型側）と Galois 表現が対になる。Drinfeld と L. Lafforgue は $m=2$ を使い、V. Lafforgue は leg の数 $m$ と、各 leg での modification の型（双対群の表現）を動かす。

$m=1$ の場合は、小さな修正を除いて志村多様体の類似である [[Scholze26, §1.5]](/references/#scholze26)。数体での Galois 表現の構成が志村多様体のコホモロジーに依存することは、この類似で説明できる。

## 数体上で shtuka の定義が難しい理由

式 (1) の右辺は、数体でも意味をもつ。しかし、shtuka の定義に使った次の 2 つがない。

- **係数体**: $X_S=X\times_{\mathbb F_q}S$ にあたる積。 $\mathop{\mathrm{Spec}}\mathbb Z$ の下にあって、その上の積が 2 次元になるような「定数体」がない。
- **Frobenius**: $S$ の側だけに作用する自己射。

複数の leg をもつ shtuka は $X^m$ の上に乗るので、数体では $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$ にあたる対象が必要になる。そのような対象を与えようとする理論は [Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/) にまとめる。

局所体では、この困難が解決されている。 $p$ 進数体 $\mathbb Q_p$ については、標数 $p$ の perfectoid 空間 $S$ に対する「積 $S\times\mathop{\mathrm{Spa}}\mathbb Z_p$」が定義でき、 $p$ 進 shtuka の理論がある（Scholze と Weinstein、2020 年）[[ScholzeWeinstein20]](/references/#scholzeweinstein20)。大域的な場合について、Scholze は 2026 年の講義ノートの中で "There is a theory of shtukas over Spec(Z)" を「夢」として述べ、"I cannot currently construct the theory" と明記している [[Scholze26, §1.5]](/references/#scholze26)。

## OpenAI 連作と shtuka

OpenAI 連作は、数論的テンソル曲線 $\mathcal C_F$ と積 $\mathcal C_F^n$ を構成したと主張するが、その上の大域的な shtuka を定義したとは述べていない。代わりに、素数ごとに格子の変形の列（gallery）を使い、切断の交点数から、shtuka のコホモロジーが与えるはずの関数を直接作る。leg を 1 つずつ動かす操作は、 $n$ 個の点を 1 つずつ動かす操作になる（[カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/#shtuka-との違い)）。

OpenAI 連作の Lean コードには `ArithmeticShtukas` というフォルダがある。その `ArithmeticShtuka` は、 $p$ での格子の変形の列と、その両端を Frobenius で同一視するデータの組を、座標変換で割った局所的な対象である。

[[constantterm26]](/references/#constantterm26) で shtuka と呼ばれる構造は [付録](/constantterm-gln/codebase/#shtuka-の場所) にまとめた。
