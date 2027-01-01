---
title: "History of the Langlands conjectures for number fields"
---

Over number fields, many cases had been proved by the first half of 2026, mainly for regular automorphic representations (those with distinct Hodge–Tate weights) and for $\mathrm{GL}_2$. The correspondence for arbitrary number fields and arbitrary rank, and the Ramanujan conjecture for non-algebraic Maass forms, were open.

For terminology see [Automorphic and Galois representations](/background/automorphic-and-galois/). Surveys include [[Calegari21]](/references/#calegari21) and [[CaraianiShin23]](/references/#caraianishin23).

## Prehistory: the abelian case and dimension two

The Langlands correspondence for $\mathrm{GL}_1$ is class field theory. Artin's reciprocity law of the 1920s matches characters of Galois groups of finite abelian extensions with finite-order characters of the idele class group. Artin also defined $L$-functions for nonabelian Galois representations and conjectured that they are entire for nontrivial irreducible representations (the Artin conjecture).

In dimension two, the relation between modular forms and elliptic curves came to light through the work of Taniyama and Shimura in the 1950s. Eichler and Shimura found two-dimensional Galois representations attached to eigenforms of weight 2 in the $\ell$-adic cohomology of modular curves. Deligne extended this to weights 2 and above [[Deligne71]](/references/#deligne71), and Deligne and Serre to weight 1 [[DeligneSerre74]](/references/#deligneserre74). In weight 1 the image is finite, and one obtains odd Artin representations.

## The Langlands conjectures and the first proofs (1967–1980s)

In a letter to Weil of January 1967, Langlands outlined a program relating automorphic forms on an arbitrary reductive group $G$ to its dual group (for the history see [[Mueller18]](/references/#mueller18)). His lecture notes of 1970 [[Langlands70]](/references/#langlands70) introduced the $L$-group and stated functoriality as a conjecture. The Artin conjecture follows from reciprocity, which ties Galois representations to automorphic representations of $\mathrm{GL}_n$.

The first tests were carried out for $\mathrm{GL}_2$.

- Jacquet and Langlands proved the correspondence between $\mathrm{GL}_2$ and quaternion algebras [[JacquetLanglands70]](/references/#jacquetlanglands70).
- Godement and Jacquet proved the analytic continuation and functional equation of the standard $L$-functions of $\mathrm{GL}_n$ [[GodementJacquet72]](/references/#godementjacquet72).
- Langlands proved cyclic base change for $\mathrm{GL}_2$ with the trace formula and deduced the automorphy of Artin representations with tetrahedral image, among others. Tunnell treated the octahedral case [[Tunnell81]](/references/#tunnell81).
- Arthur and Clozel generalized cyclic base change and automorphic induction to $\mathrm{GL}_n$ [[ArthurClozel89]](/references/#arthurclozel89).

This method passes through solvable extensions. It does not reach two-dimensional representations with image $A_5$, or general representations of higher dimension.

## Automorphy of Galois representations: Wiles and after

Wiles and Taylor proved the modularity of semistable elliptic curves and deduced Fermat's Last Theorem [[Wiles95]](/references/#wiles95), [[TaylorWiles95]](/references/#taylorwiles95). The proof has two steps.

1. **Automorphy of the residual representation**: The mod 3 representation has solvable image, so it is automorphic by the theorem of Langlands and Tunnell.
2. **Lifting**: An isomorphism $R\simeq T$ between the universal deformation ring $R$ of the Galois representation and a Hecke algebra $T$ lifts automorphy to the $3$-adic representation.

The technique of the second step, called the Taylor–Wiles method, became the basis of later proofs ([The Taylor–Wiles method](/background/taylor-wiles/)). The main results are as follows.

| Year | Result | References |
|---|---|---|
| 2001 | Modularity of all elliptic curves over $\mathbb Q$ | [[BCDT01]](/references/#bcdt01) |
| 2009 | Automorphy of two-dimensional odd residual representations over $\mathbb Q$ (Serre's conjecture) | [[KhareWintenberger09]](/references/#kharewintenberger09) and others |
| 2009 | Many cases of the two-dimensional Fontaine–Mazur conjecture with distinct Hodge–Tate weights. When the residual representation is reducible, the ordinary case was treated by Skinner and Wiles (1999) and more general cases in [[Pan19]](/references/#pan19) | [[Kisin09]](/references/#kisin09) |
| 2008–2011 | The Sato–Tate conjecture for elliptic curves and holomorphic modular forms, via potential automorphy | [[CHT08]](/references/#cht08), [[HSBT10]](/references/#hsbt10), [[BLGHT11]](/references/#blght11) |
| 2021 | Automorphy of all symmetric powers of holomorphic modular forms of weight at least 2 without CM | [[NewtonThorne21]](/references/#newtonthorne21) |
| 2021 | Potential modularity of abelian surfaces over totally real fields | [[BCGP21]](/references/#bcgp21) |
| 2025 | A sequel on the modularity of abelian surfaces (preprint) | [[BCGP25]](/references/#bcgp25) |

**Potential automorphy** means that a representation becomes automorphic after the base field is replaced by a suitable finite extension. This is enough for the meromorphic continuation of $L$-functions.

## Galois representations attached to automorphic representations

Over totally real and CM fields, the cohomology of Shimura varieties attaches Galois representations to regular algebraic automorphic representations that satisfy a self-duality condition. Harris, Lan, Taylor and Thorne [[HLTT16]](/references/#hltt16) and Scholze [[Scholze15]](/references/#scholze15) removed the self-duality hypothesis. Scholze's construction also covers torsion cohomology classes of locally symmetric spaces.

Using this, the ten authors of [[ACC23]](/references/#acc23) proved automorphy lifting theorems over CM fields. The potential automorphy of symmetric powers of elliptic curves over CM fields and the Sato–Tate conjecture for them follow. The framework that extends the $R\simeq T$ argument to this setting is due to [[CalegariGeraghty18]](/references/#calegarigeraghty18). Caraiani and Newton treated the modularity of elliptic curves over imaginary quadratic fields [[CaraianiNewton23]](/references/#caraianinewton23).

## Functoriality from the trace formula

Another line of work proves transfers between groups by comparing trace formulas. Ngô proved the fundamental lemma, which had been the obstacle [[Ngo10]](/references/#ngo10), and Arthur classified the automorphic representations of quasi-split orthogonal and symplectic groups in terms of $\mathrm{GL}_N$ [[Arthur13]](/references/#arthur13). Among the results that Arthur's proof takes as input, the twisted weighted fundamental lemma had not been proved as of 2024 [[AGIKMS24, abstract]](/references/#agikms24).

For general Maass forms, Kim and Sarnak derived the bound $\lvert\alpha_p\rvert\le p^{7/64}$ toward the Ramanujan conjecture from Kim's symmetric fourth power lift [[KimSarnak03]](/references/#kimsarnak03).

## Cases open in the first half of 2026

| Open case | Reason |
|---|---|
| Number fields that are neither totally real nor CM | There is no direct connection with Shimura varieties, and hence no place in which to construct Galois representations |
| Non-regular case (repeated Hodge–Tate weights) | The automorphic forms often do not appear directly in the étale cohomology of Shimura varieties |
| Non-algebraic Maass forms | No $\ell$-adic representation is attached, so algebraic geometry is not available |
| General functoriality | Comparison of trace formulas handles only a limited class of $L$-homomorphisms, such as the endoscopic ones |

The OpenAI series and [[constantterm26]](/references/#constantterm26), both released at the end of December 2026, claim to settle every case in this table for $\mathrm{GL}_n$. To non-algebraic Maass forms they attach representations of the global Langlands group in place of Galois representations ([Theorems claimed in the papers](/claims/papers/)).
