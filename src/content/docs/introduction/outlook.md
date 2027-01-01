---
title: "Outlook: number theory over the arithmetic tensor curve"
---

In the arithmetic of function fields, the curve is more than a tool for studying $L$-functions. It is also the base space over which algebraic geometry is carried out. The arithmetic tensor curve $\mathcal C_F$ can be seen as a concrete candidate for the long-standing idea of treating $\mathop{\mathrm{Spec}}\mathbb Z$ like a curve over $\mathbb F_1$. This page describes what one could aim for in a number theory with $\mathcal C_F$ as the base space of a number field, and what is missing. For results about $\mathcal C_F$ that can be used now, see the [user guide](/introduction/user-guide/).

The existence and the properties of $\mathcal C_F$ are claims of the OpenAI series. As of January 1, 2027, there is no report of peer review or of verification by experts. Ideas and problems given without a reference are our own.

## Comparison with function fields

Over the function field of a curve $C$ over $\mathbb F_q$, arithmetic problems translate into geometry on $C$. An elliptic curve over $\mathbb F_q(C)$ becomes a surface over $C$, and unramified automorphic forms for $G$ become functions on the $\mathbb F_q$-points of $\mathrm{Bun}_G$, the moduli of $G$-bundles on $C$. To do the same for number fields, Manin asked for a geometry with absolute products of $\mathop{\mathrm{Spec}}\mathbb Z$, Deninger proposed a dynamical system whose closed orbits are the primes, and Connes introduced the adele class space, which he later developed with Consani ([Viewing Spec Z as a curve](/background/spec-z-as-a-curve/)). Paper I cites these ideas as motivation for $\mathcal C_F$ [[TensorCurveI26, §1]](/references/#tensorcurvei26).

The base change $\overline C$ of $C$ to an algebraic closure carries the $q$-power Frobenius $\mathrm{Fr}$. The counterpart of $\mathcal C_F$ is the space obtained by joining each point $z$ of $\overline C$ to $\mathrm{Fr}(z)$ by an interval of length $\log q$ [[TensorCurveGuide26, §1]](/references/#tensorcurveguide26). We write $M_C$ for this space. A closed point of degree $f$ becomes a closed orbit of length $f\log q$ in $M_C$. Dividing $M_C$ by the flow gives the quotient of $\overline C$ by the action of Frobenius, which carries almost the same information as $C$. The closest analogue of a "curve over $\mathbb F_1$" is therefore the quotient $[Z_F\backslash Y]$ of $\mathcal C_F$ by the flow. Here $Y$ is the covering of $\mathcal C_F=[K_F\backslash Y]$, and $Z_F=\mathbb R\times K_F$ is the global Langlands group. Unlike a closed point of $C$, a finite place in this quotient retains a local Langlands group as its stabilizer, and an archimedean place retains a stabilizer that includes the flow.

The table lists geometric objects and theories used over function fields, with the constructions available on $\mathcal C_F$ and the parts that are missing.

| Function field | Construction on $\mathcal C_F$ | Missing theory |
|---|---|---|
| The curve $C$ | $\mathcal C_F$ and its finite coverings, depending on a choice of auxiliary data | A construction independent of choices |
| Intersection theory on the product $C\times C$ | The products $\mathcal C_F^n$, and intersection numbers of classes built from graphs of the flow and of the action of $K_F$ [[TensorCurveIV26, Theorem 18.6]](/references/#tensorcurveiv26) | A definition of general cycles and their intersection theory |
| Sheaf cohomology on $C$ | Harmonic forms of degrees 0, 1 and 2, with Poincaré duality [[TensorCurveIX26, Theorem 3.2]](/references/#tensorcurveix26) | Sheaf cohomology with coefficients defined without harmonic forms |
| Families of algebraic varieties over $C$ | Equivariant local systems corresponding to cohomology, harmonic one-forms corresponding to rational points, cup products giving heights | Families of varieties as spaces over $\mathcal C_F$ |
| $\mathrm{Bun}_G$ and moduli of shtukas | Moduli of sequences of lattice modifications, with intersection numbers, constructed prime by prime | Moduli of $G$-bundles on $\mathcal C_F$ |
| Completion at a closed point | Closed orbits, local Langlands groups, residues along orbits [[TensorCurveIX26]](/references/#tensorcurveix26) | A neighborhood of a closed orbit as a space |

## Sheaf cohomology

The other theories would rest on sheaf cohomology on $\mathcal C_F$. Its present state can be described in three parts.

**Harmonic forms are the hypercohomology of special coefficients.** From the values of harmonic forms, Paper IV constructs a presheaf $\mathscr E^\bullet$ of differential graded algebras. The space of harmonic forms of degree $j$ is the hypercohomology of the weight $j$ part $\mathscr E^\bullet_j$ of $\mathscr E^\bullet$ [[TensorCurveIV26, Theorem 16.4 and Lemma 18.2]](/references/#tensorcurveiv26).

$$
\mathbb H^j(\mathcal C_F,\mathscr E^\bullet_j\otimes V)\simeq H^j_F(V)\qquad(j=0,1,2)
$$

Here $V$ is a finite-dimensional representation of $K_F$, and $H^j_F(V)$ is the space of harmonic forms of degree $j$ with coefficients in $V$. Cup products and a Künneth formula are also obtained. But $\mathscr E^\bullet$ is itself defined by means of harmonic forms, so this does not show that harmonic forms are determined by the geometry of $\mathcal C_F$ alone.

**Constant coefficients do not see the zeros.** The stack $\mathcal C_F$ is defined on a category of test objects based on affine schemes, with the trivial Grothendieck topology. In this topology the higher cohomology of constant presheaves on $Y$ vanishes [[TensorCurveIV26, Proposition 9.11]](/references/#tensorcurveiv26). The cohomology of $\mathcal C_F$ with coefficients in $V$ is therefore the group cohomology of $K_F$ regarded as a discrete group. The flow does not enter this computation, and the zeros of $L$-functions do not appear.

**Over a function field, functions along the flow serve as coefficients.** On $M_C$ too, the flow acts trivially on cohomology with constant coefficients, and the zeros do not appear. Take instead the sheaf of functions on $M_C$ that are locally constant in the direction of $\overline C$ and smooth along the flow. Its cohomology gives a space of functions on a circle with values in $H^1(\overline C)$. For each eigenvalue $\alpha$ of Frobenius, every $s$ with $q^s=\alpha$ then occurs as an eigenvalue of the generator of the flow.

**First problem**: Define coefficients on $\mathcal C_F$ that play the role of the sheaf of functions along the flow, without using harmonic forms. This will probably require a new choice of test objects and Grothendieck topology, one that reflects the topologies of the flow and of $K_F$. A comparison theorem between the cohomology of these coefficients and $H^j_F(V)$ would give a geometric meaning to the cup products and the duality constructed with $\mathscr E^\bullet$.

## A canonical base space

A function field determines a unique smooth projective curve of which it is the function field. The construction of $\mathcal C_F$, by contrast, involves choices, among them the auxiliary data called a tensor price. It is not known whether the spaces obtained from different choices are equivalent together with their flows, sections and degrees [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26). What has been shown to agree are individual invariants extracted from $\mathcal C_F$, such as the global Langlands group, orders of zeros, and heights.

If $\mathcal C_F$ were determined independently of the choices, quantities built from sections and degrees would also become invariants of the number field $F$. There are two conceivable approaches.

- Construct canonical equivalences between the $\mathcal C_F$ obtained from different choices.
- Construct a family of spaces that treats all choices at once, and show that all its fibers are canonically equivalent.

**First problem**: For the $\mathcal C_{\mathbb Q}$ constructed from two different tensor prices, determine which sections have the same degree and which can have different degrees.

## Algebraic geometry over $\mathcal C_F$

An elliptic curve $E$ over $\mathbb F_q(C)$ extends to an elliptic surface $\mathcal E\to C$. Rational points of $E$ become sections of $\mathcal E$, and heights can be computed as intersection numbers on the surface. In the OpenAI series heights are obtained as cup products of harmonic one-forms, but no space over $\mathcal C_F$ corresponding to $\mathcal E$ has been constructed.

If a variety $X$ over a number field gave rise to a space $\mathcal X\to\mathcal C_F$, the following problems might be approached geometrically.

- **Diophantine problems**: The analogue of the abc conjecture for polynomials over a field of characteristic 0 (the Mason–Stothers theorem) has a short proof by differentiation. The ring of integers $\mathbb Z$ has no nonzero derivations. An arithmetic version of the Kodaira–Spencer class, which measures the variation of a family of varieties, has long been hoped for because of its possible applications to Diophantine problems, but Faltings showed that it does not exist in the naive formulation. Scholze lists among his goals a framework in which this class can be defined over all of $\mathop{\mathrm{Spec}}\mathbb Z$ [[Scholze26, §1.2]](/references/#scholze26). For $\mathcal C_F$ too, the question is whether one can define differentiation in the direction of the base.
- **Construction of cycles**: Obtain elements of Selmer groups from cycles on $\mathcal X$. The OpenAI series computes the dimensions of Selmer groups, but constructing enough cycles on a given variety remains open in general.

In manuscripts dated December 11, 2026, before the OpenAI series, OpenAI claimed proofs of the abc conjecture [[ABC26]](/references/#abc26) and of Vojta's conjecture [[Vojta26]](/references/#vojta26). Like the OpenAI series, they use functions that measure the size of tensors, but they do not use $\mathcal C_F$. Whether these inequalities can be explained by the geometry of $\mathcal X$ would be a test of how useful algebraic geometry over $\mathcal C_F$ is.

**First problem**: For an elliptic curve $E$, construct $\mathcal E\to\mathcal C_F$ such that its sections correspond to the rational points of $E$ and the intersection numbers of sections give the Néron–Tate height.

## The geometric Langlands correspondence on $\mathcal C_F$

The Langlands correspondence of the OpenAI series is a bijection between individual cuspidal automorphic representations and individual irreducible unitary representations of $Z_F$. The geometric Langlands correspondence lifts such a bijection to an equivalence of categories, between sheaves on $\mathrm{Bun}_G$ and sheaves on a stack of Langlands parameters. Over function fields, the trace of Frobenius on this equivalence describes the space of automorphic forms ([History of the geometric Langlands conjecture](/history/geometric/)). Unlike a bijection, it also covers families and extensions of representations and the part that is not cuspidal.

To state a claim of this kind for number fields, one needs the following.

- **Automorphic side**: Moduli of $G$-bundles on $\mathcal C_F$ and a theory of sheaves on them.
- **Galois side**: Moduli of Langlands parameters, including those that are not semisimple. Since $K_F$ is compact, homomorphisms from $Z_F$ to $\widehat G$ have no deformations apart from twists by the action of $\mathbb R$, so homomorphisms alone give an almost discrete space. The logarithmic connections of Papers IX and XIII, and the derived stack of global Galois parameters used in Paper XXVIII, are candidates for a starting point.
- **Connection with the local theory**: A comparison of a neighborhood of the closed orbit of a prime $p$ with the Fargues–Fontaine curve, to link up with the geometrization of the local Langlands correspondence [[FarguesScholze21]](/references/#farguesscholze21). This comparison is open [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26).

With a theory of shtukas over $\mathop{\mathrm{Spec}}\mathbb Z$ as the goal, Scholze is looking for an analytic stack with a flow. The quotient by the flow of the part where the absolute value of $p$ satisfies $0\lt\lvert p\rvert\lt1$ is expected to be the Fargues–Fontaine curve [[Scholze26, §4.4]](/references/#scholze26). This stack is given for each test object $S$, so it is a different kind of object from $\mathcal C_{\mathbb Q}$. To connect the two, one would have to construct a similar family for $\mathcal C_{\mathbb Q}$.

**First problem**: For $G=\mathrm{GL}_1$, define the moduli of line bundles on $\mathcal C_F$ and determine whether it yields the idele class group $F^\times\backslash\mathbb A_F^\times$.

## Arithmetic topology

Arithmetic topology compares the ring of integers of a number field to a 3-manifold and primes to knots ([The analogy between knots and primes](/background/knots-and-primes/)). The space $M_C$ resembles a 3-manifold, with two dimensions from $\overline C$ and one from the flow. In its counterpart $\mathcal C_{\mathbb Q}$ the primes are again closed orbits, of length $\log p$. It may therefore be possible to recast the analogy between knots and primes as the geometry of $\mathcal C_{\mathbb Q}$.

The simplest example of the analogy is quadratic residues. Let $p$ and $q$ be distinct primes congruent to 1 modulo 4. In the double covering $\mathcal C_{\mathbb Q(\sqrt p)}\to\mathcal C_{\mathbb Q}$ corresponding to the quadratic field $\mathbb Q(\sqrt p)$, the preimage of the closed orbit of $q$ is as follows [[TensorCurveI26, Theorem 21.1]](/references/#tensorcurvei26).

| $\left(\frac pq\right)$ | Preimage of the closed orbit of $q$ | Analogue in the double branched cover of a knot |
|---|---|---|
| $1$ | Two closed orbits of length $\log q$ | Even linking number |
| $-1$ | One closed orbit of length $2\log q$ | Odd linking number |

The Legendre symbol records whether the closed orbit of $q$ closes up after one turn in the covering.

The linking number of two knots in the 3-sphere can be defined without coverings, as the intersection number of one knot with a surface bounded by the other. To give the same definition for closed orbits of $\mathcal C_{\mathbb Q}$, one needs homology with coefficients in the integers or in $\mathbb Z/2$, two-dimensional chains bounded by closed orbits, and an intersection theory for them. Harmonic forms have complex coefficients and do not give linking numbers modulo 2. With such theories one could also try to formulate analogues of Milnor invariants, or the arithmetic Chern–Simons theory of Kim [[Kim20]](/references/#kim20), as geometry on $\mathcal C_F$. We have found no discussion in this direction in the OpenAI series.

**First problem**: Define a linking number modulo 2 for two closed orbits of $\mathcal C_{\mathbb Q}$ and show that it agrees with $\left(\frac pq\right)$.

## Dependencies between the theories

```mermaid
flowchart TD
  T0["Choice of topology<br/>and coefficients"] --> S["Sheaf cohomology"]
  T0 --> L["Neighborhoods of closed orbits<br/>as spaces"]
  S --> X["Families of varieties,<br/>cycles, differentiation"] --> V["Algebraic geometry<br/>over C_F"]
  S --> B["Moduli of G-bundles and of<br/>Langlands parameters"] --> G["Geometric Langlands<br/>correspondence on C_F"]
  L --> G
  S --> K["Integral homology,<br/>intersection theory of chains"] --> K2["Arithmetic topology"]
  L --> K2
  A["Canonical base space"] -.-> V
  A -.-> G
  A -.-> K2
```

Solid arrows show what is needed to define a theory. Dashed arrows show what is needed to regard its results as invariants of the number field. Even without a canonical base space, the other theories can be studied after fixing one choice of auxiliary data. The choice of topology and coefficients is the starting point common to all of them.
