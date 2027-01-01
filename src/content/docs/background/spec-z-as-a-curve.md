---
title: "Viewing Spec Z as a curve: from the field with one element to the arithmetic tensor curve"
---

In the 1940s Weil proved the analogue of the Riemann hypothesis for curves over finite fields. To carry the proof over to $\mathbb Z$, one needs a framework in which $\mathop{\mathrm{Spec}}\mathbb Z$ behaves like a curve. But $\mathop{\mathrm{Spec}}\mathbb Z$ has no counterpart of the field of coefficients, the product with itself or the Frobenius of a curve over a finite field. This page covers three theories that try to supply substitutes, then synthetic intersection theory, which carries out the computations without constructing a space, and finally the arithmetic tensor curve, for which the construction of a space is claimed.

| Theory | Idea | Counterpart of a prime $p$ |
|---|---|---|
| Field with one element | Imagine a field of coefficients $\mathbb F_1$ below $\mathbb Z$ and regard $\mathop{\mathrm{Spec}}\mathbb Z$ as a curve over it | Point of the curve |
| The adele class space of Connes and Consani | Regard the action of the group of positive real numbers on the adele class space as Frobenius | Periodic orbit $C_p$ of length $\log p$ |
| Deninger's dynamical systems | Attach to a number field a space with a foliation and a flow, and regard the flow as Frobenius | Closed orbit of length $\log p$ |

None of these three theories has led to a proof of the Riemann hypothesis for ζ. The OpenAI series, released on December 31, 2026, claims to construct a space with many of the properties Deninger proposed ([The arithmetic tensor curve](#数論的テンソル曲線)).

## What Weil's proof uses

Let $C$ be a curve over a finite field $\mathbb F_q$. Weil's proof counts the intersections of the diagonal with the graph of Frobenius on the surface $C\times_{\mathbb F_q}C$ and derives the location of the zeros from a positivity property of intersection numbers ([The proofs of Weil and of Stepanov and Bombieri](/background/weil-and-stepanov/)). The following are missing for $\mathop{\mathrm{Spec}}\mathbb Z$.

- **Field of coefficients**: A counterpart of $\mathbb F_q$. Since $\mathbb Z$ is the initial object among commutative rings, no ring of coefficients can be placed below it.
- **Product**: Within rings, $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$ is just $\mathop{\mathrm{Spec}}\mathbb Z$ again, not a surface.
- **Frobenius**: A single endomorphism acting on the whole.

[Shtukas are hard to define over number fields](/background/shtukas/#数体上で-shtuka-の定義が難しい理由) for the same reasons.

## The field with one element

The symbol $\mathbb F_1$ does not denote an actual field. It is a name for "coefficients below $\mathbb Z$." There are two motivations [[Borger09, introduction]](/references/#borger09).

- **The limit as the order tends to 1**: Counting formulas in linear algebra over a finite field $\mathbb F_q$ become the combinatorics of finite sets as $q\to1$. This point of view goes back to Tits in 1957.
- **The Riemann hypothesis for ζ**: If $\mathop{\mathrm{Spec}}\mathbb Z$ could be regarded as a curve over $\mathbb F_1$, and $\mathrm{Spec}(\mathbb Z\otimes_{\mathbb F_1}\mathbb Z)$ treated as a surface with an intersection theory, one could hope to imitate Weil's proof.

There is no single agreed definition.

- **Monoids**: Discard addition from a ring and keep only the multiplicative structure.
- **Λ-rings**: Borger took descent data to $\mathbb F_1$ to be a $\Lambda$-ring structure. For flat rings this amounts to giving commuting lifts of Frobenius for all primes [[Borger09]](/references/#borger09).

## The adele class space of Connes and Consani

In a 1999 paper Connes introduced the **adele class space** $\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}$, the quotient of the adele ring of $\mathbb Q$ by $\mathbb Q^\times$. The group $\mathbb R_+^\ast$ of positive real numbers acts on its quotient

$$
X_{\mathbb Q}=\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}/\widehat{\mathbb Z}^\times
$$

and this action plays the role of Frobenius. The quotient is hard to handle as an ordinary topological space and belongs to **noncommutative geometry**, which uses operator algebras [[ConnesConsani24, §1]](/references/#connesconsani24).

- **Explicit formula**: Weil's explicit formula, which relates primes to zeros, is interpreted as a trace formula on this space.
- **Periodic orbits**: Each prime $p$ has a periodic orbit $C_p$ of length $\log p$.
- **Arithmetic Site**: In 2014 Connes and Consani constructed an algebro-geometric counterpart, a topos whose structure sheaf is a sheaf of tropical semirings [[ConnesConsani14]](/references/#connesconsani14). They also defined its product with itself, but state that carrying over Weil's proof requires an analogue of the Riemann–Roch theorem in characteristic 1.

**Relation to knots**: The map $\mathbb Q^\times\backslash\mathbb A_{\mathbb Q}\to X_{\mathbb Q}$ plays the role of the maximal abelian covering. The lift of $C_p$ to this covering is the mapping torus of multiplication by the Frobenius of $p$ on the abelianized étale fundamental group of $\mathop{\mathrm{Spec}}\mathbb Z_{(p)}$ [[ConnesConsani24, Theorem 1.1]](/references/#connesconsani24). The linking numbers of $p$ with other primes appear as the displacement of the lifted orbit.

## Deninger's dynamical systems

Deninger conjectured that a number field has an associated space $X$, a generalization of a 3-manifold, with the following structure [[Deninger23, §3]](/references/#deninger23).

- A **foliation** by leaves of real dimension 2 (Riemann surfaces)
- A **flow** $\varphi^t$ that maps leaves to leaves

| Arithmetic | Dynamical system |
|---|---|
| Prime ideal $\mathfrak p$ | Closed orbit $\gamma$ |
| $\log N\mathfrak p$ | Length $l(\gamma)$ of the closed orbit |
| Archimedean place | Fixed point of the flow |
| Product formula $\sum_p\mathrm{ord}_p(f)\log p-\log\lvert f\rvert_\infty=0$ | Kopei's formula for the orders along closed orbits of a function that is meromorphic along the leaves |
| Euler product of the Riemann zeta function | Ruelle zeta function $\prod_\gamma(1-e^{-sl(\gamma)})^{-1}$ |
| Explicit formula | Trace formula for the cohomology of the foliation |
| Zeros of the zeta function | Eigenvalues of the infinitesimal generator of the flow on the cohomology of the foliation |

The difference from the analogy between knots and primes is that lengths are present. A closed orbit determines a knot, so this correspondence refines the analogy between knots and primes.

**The analogue of the Riemann hypothesis**: If the flow scales the metric on the leaves by $e^{\alpha t}$, the eigenvalues above have real part $\alpha/2$. With $\alpha=1$ the zeros have real part $1/2$, which matches the Riemann hypothesis for ζ. On a smooth compact 3-manifold, however, only $\alpha=0$ is possible. More general spaces are therefore needed, which are locally "the product of a totally disconnected space and a three-dimensional ball" [[Deninger23, §3]](/references/#deninger23).

**Status of the construction**: In a paper released in 2018, Deninger used rational Witt vectors to attach dynamical systems to schemes of finite type over the integers. A prime corresponds not to one closed orbit but to a compact set of closed orbits of the same length, called a packet. The system does not have all the expected properties and is described as an "approximation" of the desired space [[Deninger18, introduction]](/references/#deninger18).

**Relation to Connes and Consani**: For abelian extensions of $\mathbb Q$, Morishita showed that there is a continuous map from Deninger's space to that of Connes and Consani under which the closed orbits attached to primes correspond [[Morishita25, Theorem 3.6]](/references/#morishita25). The two approaches also differ in scope: Deninger's is aimed at $L$-functions of motives, that of Connes at automorphic $L$-functions [[Morishita25, introduction]](/references/#morishita25).

## Synthetic intersection theory and synthetic arithmetic cohomology

In a series of manuscripts from December 2026, OpenAI used a method that **does not construct** the product

$$
\overline{\mathop{\mathrm{Spec}}\mathbb Z}\times_{\mathbb F_1}\overline{\mathop{\mathrm{Spec}}\mathbb Z}
$$

but directly carries out the computations that one would do on it. The bar means that the archimedean place has been added. The method is called synthetic because it does not fix a space first and instead builds the computations from the relations they should satisfy.

### Synthetic intersection theory

**Synthetic intersection theory** provides an analogue of intersection numbers [[EllipticRH26, §1.2]](/references/#ellipticrh26).

On the product $C\times C$ of a curve $C$, the intersection number of two graphs can be computed on one of the factors alone. Consider the map that evaluates sections of a line bundle simultaneously at the points of the two graphs. It fails to be surjective exactly where the graphs meet, and the length of its cokernel is the intersection number.

For $\mathbb Z$, the spaces of sections and the evaluation maps are constructed directly in a category built from lattices, in which ranks and degrees take real values. Positive real frequencies replace the degrees $q^i$ of the powers of Frobenius on a curve over $\mathbb F_q$. Evaluations at two frequencies whose ratio is $p^j$ are congruent modulo $p$, and this plays the role of an intersection above $p$.

### Synthetic arithmetic cohomology

**Synthetic arithmetic cohomology** provides a complex that plays the role of the cohomology of a line bundle [[SynCohI26]](/references/#syncohi26). The lengths that correspond to Betti numbers are real numbers.

For a curve, consider the divisor $a(x\times C)+b(C\times y)-\Delta$, where $x$ and $y$ are points of $C$ and $\Delta$ is the diagonal. Its counterpart is a datum $D$ consisting of bounds $a$ and $b$ for the two poles and an order of vanishing $p(t)\ge0$ prescribed for each translate of the diagonal. Put $P(s)=\int p(t)e^{st}dt$. The Riemann–Roch formula takes the following form [[SynCohI26, §1]](/references/#syncohi26).

| | Euler characteristic |
|---|---|
| Curve of genus $g$ | $(a-g)(b-g)-g$ |
| $\mathbb Z$ | $(a-P(0))(b-P(1))-\frac12\sum_\rho\lvert P(\rho)\rvert^2$ |

Here $\rho$ runs over the nontrivial zeros of $\zeta$. When $a=P(0)$, $H^0$ and $H^2$ vanish and the length of $H^1$ equals the **sum over zeros**. This is analogous to the appearance of the eigenvalues of Frobenius in $H^1$ of a curve.

**The proof of this formula uses the Riemann hypothesis for Artin $L$-functions** [[SynCohI26, §1]](/references/#syncohi26). Deducing the Riemann hypothesis for ζ from it would therefore be circular.

### Main applications

| Release date | Claim | Method |
|---|---|---|
| December 19 | Riemann hypothesis for the $L$-functions of elliptic curves over $\mathbb Q$ and of their symmetric powers [[EllipticRH26]](/references/#ellipticrh26) | Synthetic intersection theory |
| December 19 | For every elliptic curve over $\mathbb Q$, the rank of the Mordell–Weil group equals the order of vanishing of the $L$-function at $s=1$ [[BSD26]](/references/#bsd26) | Synthetic intersection theory |
| December 25 | Birch–Swinnerton-Dyer conjecture for every abelian variety over every number field: the equality of ranks and the formula for the leading coefficient [[StrongBSD26]](/references/#strongbsd26) | Synthetic arithmetic cohomology |

The earlier method of Gross–Zagier and Kolyvagin was limited to order of vanishing at most 1. The proof of December 19 reads the order of vanishing as a limit of degrees of intersections, so it works for any order.

## The arithmetic tensor curve

For each number field $F$, the OpenAI series constructs the arithmetic tensor curve $\mathcal C_F$ and a flow on it [[TensorCurveI26]](/references/#tensorcurvei26). The computations that synthetic intersection theory did directly are carried out on an actual space and its products. For details, see [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/).

### Comparison with the earlier proposals

| | Deninger's proposal | Connes–Consani | Arithmetic tensor curve |
|---|---|---|---|
| Prime $p$ | Closed orbit of length $\log p$ | Periodic orbit $C_p$ of length $\log p$ | Closed orbit of period $\log p$ |
| Archimedean place | Fixed point of the flow | | Fixed point of the flow |
| Kind of space | Generalization of a 3-manifold, with two-dimensional leaves | Quotient treated by operator algebras or a topos | Quotient stack on affine test objects |
| Products | | The product of the Arithmetic Site is defined | $\mathcal C_F^n$, with a flow acting on each factor separately |
| Field extensions | Coverings | Coverings for abelian extensions | Coverings for all finite extensions |
| Zeros | Eigenvalues of the flow on the cohomology of the foliation | Trace formula | Eigenvalues of the flow on harmonic one-forms |
| Riemann hypothesis | Conditional explanation | Not proved | The papers claim to prove the Riemann hypothesis for $L$-functions of $\mathrm{GL}_n$, taking the Riemann hypothesis for Dedekind $\zeta$ functions as an input |

The main difference from Deninger's proposal is that $\mathcal C_F$ is not constructed as a topological space with a foliation. The counterpart of cohomology along the leaves appears as harmonic forms of degrees 0, 1 and 2.

**Relation to the field with one element**: The OpenAI series does not use the field with one element. For a curve $C$ over a finite field, let $\overline C$ be its base change to an algebraic closure. The counterpart of $\mathcal C_F$ is the space obtained by joining each point $z$ of $\overline C$ to $\mathrm{Fr}(z)$ by an interval of length $\log q$ [[TensorCurveGuide26, §1]](/references/#tensorcurveguide26). Dividing this space by the flow gives the quotient of $\overline C$ by the action of Frobenius. The closest analogue of a "curve over the field with one element" can therefore be taken to be the quotient of $\mathcal C_F$ by the flow.

What one could aim for in a number theory with $\mathcal C_F$ as the base space is discussed in [Outlook: number theory over the arithmetic tensor curve](/introduction/outlook/).

### Relation to Scholze's proposal

For a theory of shtukas over $\mathop{\mathrm{Spec}}\mathbb Z$, Scholze is looking for an analytic stack with a flow for each test object $S$. Scholze expects the quotient by the flow of the part near $p$ to be the Fargues–Fontaine curve [[Scholze26, §4.4]](/references/#scholze26).

The comparison of $\mathcal C_{\mathbb Q}$ near $p$ with the Fargues–Fontaine curve is described as open [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26). Scholze also asks for a theory of local systems with complex coefficients that corresponds to cuspidal automorphic representations including those that are not algebraic [[Scholze26, Remark 4.7]](/references/#scholze26). The OpenAI series claims that representations of the global Langlands group $Z_F$ play this role.

For a comparison with [[constantterm26]](/references/#constantterm26), see the [appendix](/constantterm-gln/riemann-hypothesis/#spec-z-を曲線とみなす構想との比較).
