---
title: "History of the Langlands conjectures for function fields"
---

For function fields of curves over finite fields, L. Lafforgue proved the Langlands correspondence for $\mathrm{GL}_n$ in 2002. For general reductive groups, V. Lafforgue proved the direction from automorphic representations to Galois parameters in 2018, while the converse direction and functoriality remained open in general.

Shtukas are defined in [Shtukas](/background/shtukas/).

## Why function fields are easier than number fields

Let $X$ be a smooth projective curve over $\mathbb F_q$ and $F$ its function field. The closed points of $X$ play the role of the primes of a number field.

- **There is a field of constants**: The surface $X\times_{\mathbb F_q}X$ exists, and intersection theory is available on it. Weil used this in the 1940s to prove the Riemann hypothesis for curves over finite fields.
- **There is a Frobenius**: The action of Frobenius on $\ell$-adic étale cohomology and the trace formula show that $L$-functions are rational functions of $q^{-s}$.
- **Automorphic forms are geometric**: Unramified automorphic forms are functions on the $\mathbb F_q$-rational points of a moduli space of vector bundles.
- **There are no archimedean places**: All places are nonarchimedean, and the difficulty posed by non-algebraic Maass forms does not arise. For $\mathrm{GL}_n$, every cuspidal automorphic representation with central character of finite order corresponds to an $\ell$-adic representation.

## The Langlands correspondence in rank 2 (Drinfeld)

In 1974 Drinfeld introduced elliptic modules, now called Drinfeld modules [[Drinfeld74]](/references/#drinfeld74). Their moduli spaces are analogues of modular curves, and part of the correspondence for $\mathrm{GL}_2$ appears in their cohomology. This part is limited to automorphic representations of a special type, such as Steinberg, at a particular place.

To remove this restriction, Drinfeld introduced shtukas, also called $F$-sheaves [[Drinfeld87]](/references/#drinfeld87). A Drinfeld module can be regarded as a shtuka with one leg fixed. A series of works from 1977 on [[Drinfeld77]](/references/#drinfeld77), [[Drinfeld88]](/references/#drinfeld88) proved the Langlands correspondence and the Ramanujan–Petersson conjecture for $\mathrm{GL}_2$.

The proof computes the cohomology of the moduli space of shtukas with two legs by means of the trace formula. In this cohomology it finds a part of the form $\pi\otimes\sigma_\pi\otimes\sigma_\pi^\vee$, where $\pi$ is an automorphic representation and $\sigma_\pi$ the corresponding Galois representation.

## The Langlands correspondence in arbitrary rank (L. Lafforgue)

L. Lafforgue generalized this method to arbitrary rank $n$ [[LafforgueL02]](/references/#lafforguel02).

**Theorem (Lafforgue, 2002)**: The following two kinds of objects correspond bijectively, in such a way that Frobenius eigenvalues and Hecke eigenvalues agree at unramified places.

1. Cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_F)$ with central character of finite order.
2. Irreducible $n$-dimensional $\ell$-adic representations of the Galois group of $F$ that are unramified almost everywhere and have determinant of finite order.

For $n\ge3$ the main difficulty is that the moduli spaces are not of finite type, and their truncations are not preserved by Hecke operators. Lafforgue constructed compactifications of the truncated spaces and computed the trace formula.

The direction from Galois to automorphic representations goes by induction on the rank. Grothendieck's cohomology theory gives the functional equation of the $L$-function of a Galois representation, and Laumon proved the product formula for the local constants [[Laumon87]](/references/#laumon87). Automorphy follows by combining these with the correspondence in ranks up to $n-1$ and a converse theorem. Over number fields, the functional equation for Artin representations follows from Brauer's induction theorem, but for general Galois representations no way is known to obtain the functional equation without going through automorphy.

As corollaries one obtains the Ramanujan–Petersson conjecture for $\mathrm{GL}_n$, and Deligne's conjecture [[Deligne80]](/references/#deligne80) on the purity of irreducible $\ell$-adic sheaves on curves with determinant of finite order.

## Langlands parameters for general reductive groups (V. Lafforgue)

For a general reductive group $G$, eigenvalues alone do not always determine a homomorphism to the dual group, and it is also hard to separate multiplicities with the trace formula. V. Lafforgue proved the following by a method that does not use the trace formula [[LafforgueV18]](/references/#lafforguev18).

**Theorem (V. Lafforgue, 2018)**: The space of cuspidal automorphic forms for $G$ decomposes as a direct sum indexed by semisimple Galois parameters $\sigma:\mathrm{Gal}(\overline F/F)\to{}^LG(\overline{\mathbb Q}_\ell)$ into the dual group, compatibly with the Satake correspondence at unramified places.

The moduli spaces of shtukas for general $G$ were constructed by Varshavsky [[Varshavsky04]](/references/#varshavsky04). The key to the proof is to let the number $m$ of legs vary freely. One creates legs, moves them by different Galois elements, and brings them back together at one point to annihilate them. This gives an operator on the cohomology of shtukas without legs, that is, on the space of automorphic forms, called an **excursion operator**. Excursion operators commute with one another, and invariant theory recovers the parameter $\sigma$ from their simultaneous eigenvalues.

The theorem gives the direction from automorphic to Galois. In the converse direction, suppose that $G$ is split semisimple and that the Galois representation is unramified at all points with Zariski dense image. Then the representation becomes automorphic over a finite extension, as Böckle, Harris, Khare and Thorne proved in 2019 [[BHKT19]](/references/#bhkt19).

## Relation to the geometric Langlands correspondence

Since 2020 the theory over function fields has been reorganized as the "trace of Frobenius" on the [geometric Langlands conjecture](/history/geometric/).

- Xue showed that the cohomology with compact support of shtukas with level $N$ is an inductive limit of local systems over all of $(X\setminus N)^m$ [[Xue20]](/references/#xue20).
- Arinkin, Gaitsgory, Kazhdan, Raskin, Rozenblyum and Varshavsky showed that the trace of Frobenius on the category of sheaves on $\mathrm{Bun}_G$ with nilpotent singular support is the space of unramified automorphic forms [[AGKRRV21]](/references/#agkrrv21).
- Gaitsgory and Raskin used the results in characteristic 0 to prove part of the geometric Langlands conjecture in positive characteristic [[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25). There are conditions on the characteristic: for $\mathrm{GL}_n$ it is assumed to be greater than $n$. For $G=\mathrm{GL}_n$ the space of unramified automorphic forms agrees with the global sections of the dualizing sheaf on the moduli of $\widehat G$-local systems, and for general $G$ it is a direct summand of them [[Scholze26, §4.3]](/references/#scholze26). The passage from the equivalence of categories to the space of automorphic forms is explained in [History of the geometric Langlands conjecture](/history/geometric/#関数体-圏同値から保型形式へ).

In the unramified case for $\mathrm{PGL}_2$, Yun and Zhang related, for even $r$, intersection numbers of cycles on the moduli of shtukas with $r$ legs to the $r$-th derivative at the center of the $L$-function of the base change to a quadratic extension [[YunZhang17]](/references/#yunzhang17). The Gross–Zagier formula over number fields is the analogue of the case $r=1$. No analogue for $r\ge2$ is known there.

## A claimed proof of functoriality released in December 2026

On December 28, 2026, Jihao Liu released a manuscript that claims to prove functoriality for general reductive groups over global function fields [[Liu26]](/references/#liu26). As of December 31, 2026, no third-party verification of the proof has been reported [[Deicyde26]](/references/#deicyde26).
