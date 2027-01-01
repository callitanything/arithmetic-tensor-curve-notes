---
title: "Shtukas"
---

A shtuka (from the Russian "штука"; in French, chtouca) is a vector bundle on a curve together with an identification, away from finitely many points, of the bundle with its pullback by Frobenius. In the Langlands correspondence for function fields, the cohomology of moduli spaces of shtukas connects the automorphic side with the Galois side.

The definitions and Theorem 1 follow [[Scholze26, §2.1–2.2]](/references/#scholze26).

## Notation for the curve and Frobenius

Let $X$ be a smooth projective geometrically connected curve over a finite field $\mathbb F_q$, and let $F$ be its function field. For a scheme $S$ over $\mathbb F_q$ put $X_S=X\times_{\mathbb F_q}S$, and write

$$
F_S=\mathrm{id}_X\times\mathrm{Frob}_S:X_S\to X_S
$$

for the $q$-power Frobenius acting only on the $S$ side.

## Shtukas without legs

A shtuka of rank $n$ without legs is a pair consisting of a vector bundle $\mathcal E$ of rank $n$ on $X_S$ and an isomorphism $\varphi:F_S^\ast\mathcal E\simeq\mathcal E$.

**Theorem 1 (Drinfeld)**: Let $k$ be an algebraically closed field and $S=\mathop{\mathrm{Spec}}k$. Then the category of shtukas without legs is equivalent to the category of vector bundles on the original curve $X$.

When the curve is replaced by a point, the theorem becomes a fact of linear algebra. Given a finite-dimensional vector space $W$ over $k$ with a Frobenius-semilinear bijection $\varphi$, the fixed part $W^{\varphi=1}$ is a vector space over $\mathbb F_q$ and $W=W^{\varphi=1}\otimes_{\mathbb F_q}k$.

On the other hand, by Weil's uniformization, the isomorphism classes of vector bundles of rank $n$ on $X$ form the following double coset space, where $\mathbb O$ is the ring of integral adeles.

$$
\mathrm{Bun}_n(\mathbb F_q)\simeq\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)/\mathrm{GL}_n(\mathbb O)
\qquad\text{(1)}
$$

Functions on the right-hand side are unramified automorphic forms. Thus **functions on the moduli space of shtukas without legs correspond to automorphic forms**.

## Shtukas with legs

**Definition**: A shtuka of rank $n$ with $m$ legs consists of the following three data.

1. Morphisms $x_1,\dots,x_m:S\to X$ (the **legs**), with graphs $\Gamma_1,\dots,\Gamma_m\subset X_S$.
2. A vector bundle $\mathcal E$ of rank $n$ on $X_S$.
3. An isomorphism $\varphi:F_S^\ast\mathcal E\vert_U\simeq\mathcal E\vert_U$ on the complement $U=X_S\setminus\bigcup_i\Gamma_i$ of the graphs.

In other words, $\varphi$ may have zeros and poles along the legs. Drinfeld's original definition is the case $m=2$ in which $\mathcal E$ and $F_S^\ast\mathcal E$ differ by length 1 at each of two points.

$$
\mathcal E\hookleftarrow\mathcal E'\hookrightarrow F_S^\ast\mathcal E
$$

In rank 1 one considers line bundles $\mathcal L$ with $F_S^\ast\mathcal L\otimes\mathcal L^{-1}\simeq\mathcal O(x_1-x_2)$, and the Lang covering of geometric class field theory appears.

## Role in the Langlands correspondence

Let $f:\mathrm{Sht}_m\to X^m$ be the morphism that records the positions of the legs. Two kinds of operators act on the cohomology with compact support $f_!$.

- **Hecke operators**: They modify the vector bundle at points different from the legs ([Moduli of bundles and Hecke modifications](/background/bundles-and-hecke/)).
- **The Galois group**: Viewed as a sheaf on $X^m$, the cohomology carries an action of the Weil group of $F$ for each leg. Altogether the product of $m$ copies of the Weil group acts. This uses the partial Frobenius of each leg.

The two actions commute, so the cohomology pairs systems of Hecke eigenvalues (the automorphic side) with Galois representations. Drinfeld and L. Lafforgue use $m=2$. V. Lafforgue varies the number $m$ of legs and the type of modification at each leg, given by a representation of the dual group.

Up to small corrections, the case $m=1$ is the analogue of a Shimura variety [[Scholze26, §1.5]](/references/#scholze26). This analogy explains why the construction of Galois representations over number fields relies on the cohomology of Shimura varieties.

## Why shtukas are hard to define over number fields

The right-hand side of (1) makes sense for number fields as well. But two ingredients in the definition of a shtuka are missing.

- **A field of constants**: The analogue of the product $X_S=X\times_{\mathbb F_q}S$. There is no "field of constants" below $\mathop{\mathrm{Spec}}\mathbb Z$ over which the product would be 2-dimensional.
- **Frobenius**: An endomorphism acting only on the $S$ side.

Shtukas with several legs live over $X^m$, so for number fields one needs an object playing the role of $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$. Theories that aim to provide such an object are collected in [Viewing Spec Z as a curve](/background/spec-z-as-a-curve/).

Over local fields this difficulty has been resolved. For the field $\mathbb Q_p$ of $p$-adic numbers, one can define a "product $S\times\mathop{\mathrm{Spa}}\mathbb Z_p$" for perfectoid spaces $S$ of characteristic $p$, and there is a theory of $p$-adic shtukas (Scholze and Weinstein, 2020) [[ScholzeWeinstein20]](/references/#scholzeweinstein20). In the global case, Scholze's 2026 lecture notes describe "There is a theory of shtukas over Spec(Z)" as a "dream" and state explicitly "I cannot currently construct the theory" [[Scholze26, §1.5]](/references/#scholze26).

## The OpenAI series and shtukas

The OpenAI series claims to construct the arithmetic tensor curve $\mathcal C_F$ and the products $\mathcal C_F^n$, but it does not say that it defines global shtukas on them. Instead, it uses sequences of lattice modifications (galleries) prime by prime, and builds directly from intersection numbers of sections the functions that the cohomology of shtukas would be expected to give. Moving the legs one at a time becomes moving $n$ points one at a time ([Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/#shtuka-との違い)).

The Lean code of the OpenAI series has a folder named `ArithmeticShtukas`. The `ArithmeticShtuka` defined there is a local object: a sequence of lattice modifications at $p$ together with data identifying its two ends by Frobenius, taken modulo changes of coordinates.

The structures called shtukas in [[constantterm26]](/references/#constantterm26) are described in the [appendix](/constantterm-gln/codebase/#shtuka-の場所).
