---
title: "The proof of the Riemann hypothesis for ζ in constantterm/gln"
---

The proof of the Riemann hypothesis for ζ in [[constantterm26]](/references/#constantterm26) is **close to the proof of Stepanov and Bombieri** for curves over finite fields. It regards primes as closed orbits and bounds the intersection of two graphs from above by counting dimensions of spaces of sections. It does not use the positivity of an intersection form (the Hodge index theorem). To locate the zeros from an upper bound alone, it uses Landau's lemma.

Many of its techniques are shared with existing proofs. What is new is collected in [a later section](#これまでの証明と比べて新しい点).

The place of this proof within the whole is described in [Proof strategy of constantterm/gln](/constantterm-gln/strategy/), and the methods of the proofs announced around the same time in [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/). This page treats `GaussianFoundations.Main.riemann` (part B), which is the proof used in the 29 theorems.

The two proofs for curves are explained in [The proofs of Weil and of Stepanov and Bombieri](/background/weil-and-stepanov/), and the symbols in the [table of notation](/constantterm-gln/notation/).

## Overall course of the proof

```mermaid
flowchart TD
  S["Complexity lower bound<br/>A crossing cannot be approximated<br/>by combinations of a few small<br/>planar tensor networks"] --> W["Construct World and Code<br/>A family A with congruence<br/>conditions at primes"]
  E["Equidistribution of primes<br/>About as strong as the<br/>prime number theorem"] --> W
  W --> C["Construct Curve<br/>Has Riemann–Roch for sections"]
  C --> B["Upper bound for intersections<br/>Curve.bezout"]
  B --> U["Upper bound for a sum<br/>over primes<br/>WeilBound"]
  U --> L["Landau's lemma"]
  L --> R["Riemann hypothesis for ζ"]
```

| Stage | Content | Lean |
|---|---|---|
| 1. Lower bound | The fourth-order tensor that represents a crossing cannot be approximated by linear combinations of a small number of tensor networks of small bond dimension (a complexity lower bound) | `claim` in `PlanarCrossing/Main.lean` |
| 2. Construction | Construct a linear algebra in which ranks and heights are real numbers (`World`), and a family for which translation by a prime $p$ becomes the identity modulo $p$ (`Code`) | `Cube/`, `ChargedBits/`, `Theta/` |
| 3. Curve | Take a limit of `Code` and construct a `Curve`, whose spaces of sections satisfy a Riemann–Roch theorem | `CodesAndCurves/`, `RiemannRoch/` |
| 4. Bound for intersections | Bound a sum of intersections over closed orbits by a sum of two heights | `bezout` in `Orbits/Bezout.lean` |
| 5. Sum over primes | Turn 4 into an upper bound for a sum over primes | `WeilBound` in `Hecke/Defs.lean` |
| 6. Zeros | Derive the location of the zeros from 5 by Landau's lemma | `landau` in `Hecke/Landau.lean`, `zeta` in `Hecke/Zeta.lean` |

The final theorem is `riemann` in `RiemannHypothesisAndCodes.lean`, which states the `RiemannHypothesis` of Mathlib as it stands. Its proof is `(Join.weilBound ℚ).zeta`, that is, stage 6 applied to the bound of stage 5.

## The complexity lower bound at the starting point

Place indices $x_0,\ldots,x_3$, each taking $2^k$ values, at the vertices of a quadrilateral. The tensor that is 1 when $x_0=x_2$ and $x_1=x_3$, and 0 otherwise, corresponds to the picture of two crossing diagonals ([an example of a complexity lower bound](/background/arithmetic-tensor-geometry/#計算量下界の例-交差した-2-本の辺)).

It is compared with tensor networks that satisfy the following conditions (`IsThin` in Lean). Here $0\le\theta\le1$, and $\delta\gt0$ is a small constant.

| Edges | Upper bound for the bond dimension |
|---|---|
| One pair of opposite edges | $2^{(\theta+\delta)k}$ |
| The other pair of edges | $2^{(1-\theta+\delta)k}$ |
| The two diagonals | $2^{\delta k}$ |

The `claim` of stage 1 states that the following holds for some $\delta$ and $C$. For arbitrarily large $k$, the crossing tensor cannot be produced to within an error of $2^{-Ck}$ by any procedure that uses at most $2^{\delta k}$ such networks. The procedure may use integer-valued tensors that are close to real linear combinations of these networks, and rational linear combinations of those tensors.

The proof is a diagonal argument from complexity theory. If the approximation were possible, computations could be simulated by small planar networks, and applying this to the simulation's own description gives a contradiction.

## The central estimate

Over the rational numbers, the `WeilBound` of stage 5 is an inequality of the following form. There is a nonzero function $f\ge0$ with sufficiently small support such that, for large $z$,

$$
\sum_p\log p\cdot f(\mathrm{cl}_p z^{-1})\le\lvert z\rvert\int\lvert u\rvert f(u)du+C\lvert z\rvert^{1/2}
$$

The left side counts the primes of size close to $\lvert z\rvert$, weighted by $\log p$. On the right side, the first term is the main term of the prime number theorem and the second is an **error of square-root size**, corresponding to $\sqrt q$ for curves. Only the upper bound is claimed.

The square root arises by the same mechanism as for curves. Apply stage 4 with multiplicity 1 on one of the two graphs and multiplicity $h$ on the other. The error is then determined by balancing quantities proportional to $h\lvert z\rvert$ and to $1/h$, and the optimal choice is $h=\lvert z\rvert^{-1/2}$.

## Comparison with the two proofs for curves

| | Weil | Stepanov–Bombieri | [[constantterm26]](/references/#constantterm26) |
|---|---|---|---|
| Points or primes | Fixed points of $\varphi$ | Fixed points of $\varphi$ | Closed orbits of length $\log p$ |
| Frobenius | $\varphi$ | $\varphi$ | The family of translations by $Z$ |
| Space on which the proof takes place | $C\times C$ | $C$ | Two independent copies |
| Key step | Hodge index theorem | Riemann–Roch theorem and a count of vanishing conditions | Riemann's inequality and a count of vanishing conditions |
| Multiplicity | Not used | Zeros of order $\sqrt q$ | Real multiplicity $h=\lvert z\rvert^{-1/2}$ |
| Resulting bound | Upper and lower | Upper only | Upper only |
| What remains | Nothing | A lower bound from Galois coverings | Landau's lemma |

**In common with Stepanov–Bombieri**: The proof counts the dimension of a space of auxiliary sections and compares it with the conditions of vanishing at many points. It does not use positivity of intersection numbers.

**Differences**

- **Two copies**: Bombieri's proof stays on the curve. [[constantterm26]](/references/#constantterm26) uses two independent copies, so the space it works on is closer to Weil's $C\times C$.
- **Lower bound**: For curves a lower bound had to be shown separately. In [[constantterm26]](/references/#constantterm26) Landau's lemma takes its place. The Laplace transform of a nonnegative function has a singularity at the real point on the boundary of its region of convergence. The difference from the upper bound is nonnegative, so the lemma shows that there are no zeros to the right of the critical line. The functional equation does the rest.
- **Counterpart of the genus**: The bound for curves involves the genus $g$, but [[constantterm26]](/references/#constantterm26) has no corresponding integer. The constant in the height estimate takes its place.
- **Construction of the curve**: For curves, $C$ is given from the start. In [[constantterm26]](/references/#constantterm26), constructing a `Curve` for $\mathbb Z$, in stages 1 to 3, is itself a large part of the proof.

## Comparison with proposals for viewing Spec Z as a curve

The Lean files of [[constantterm26]](/references/#constantterm26) do not mention Connes, and the name of Deninger appears only in some definitions and file names. But in supplying substitutes for the field of coefficients, the product and Frobenius, the proof of the Riemann hypothesis for ζ closely resembles the theories of the field with one element, of Connes and Consani, and of Deninger ([Viewing Spec Z as a curve](/background/spec-z-as-a-curve/)).

| Curve over a finite field | Corresponding object in [[constantterm26]](/references/#constantterm26) |
|---|---|
| Linear algebra over the field of coefficients | `World`: a lattice of subobjects whose ranks are real numbers |
| Frobenius | `Flow`: a group with a homomorphism `pos` to the real numbers and a copy of $\mathbb R$ in its center. In the structure `Primes`, the value of `pos` on the class of a prime plays the role of its length |
| Product with itself | Independent copies (interchanged by permutations of `Site`) and estimates of intersections between them |

Regarding primes as closed orbits of length $\log p$ closely resembles Deninger's dynamical systems. The course of the proof is closer to that of Stepanov and Bombieri, which uses an auxiliary function, than to that of Weil, which uses positivity of intersection numbers.

**Real-valued dimensions**: In `World` the rank of a subobject is a real number rather than an integer. In the theory of Connes and Consani too, real-valued dimensions appear in the Riemann–Roch formula for $C_p$ [[ConnesConsani24, §1]](/references/#connesconsani24). No mathematical relation between the two has been confirmed.

[[constantterm26]](/references/#constantterm26) constructs real-valued ranks in different ways in different parts of the proof.

- **The proof of the Riemann hypothesis for ζ**: Divide the rank of a matrix of size $n!$ by $n!$ and take the limit $n\to\infty$.
- **Theorems such as the one that regards cusp forms as representations of covers**: Some parts use a von Neumann algebra with a finite trace $\tau$ (`TracialVonNeumannAlgebra`). The trace $\tau(P)$ of a projection $P$ is a real-valued rank. The proof of the Riemann hypothesis for ζ does not depend on these parts.

The file `GaussianModel/Arakelov/Statement/ZerosAndHeights.lean` contains a definition `deningerCohomology`, which specifies the eigenspaces corresponding to zeros. The name was presumably taken from Deninger's proposal. The object defined is a subspace of the tensor product of a given Weil cohomology with a Hilbert space on which a group acts. The space with a foliation in Deninger's proposal does not appear.

## What is new compared with earlier proofs

Proofs of the Riemann hypothesis for ζ by other methods were also announced in November and December 2026, and they use many of the same individual techniques. What is new by comparison is that the proof **actually constructs an object that plays the role of a curve**, with the primes as closed orbits, and derives the Riemann hypothesis for ζ from a theorem about that object.

### Techniques shared with existing proofs

| Technique or concept | Earlier proofs |
|---|---|
| Complexity lower bound for a crossing | OpenAI's arithmetic tensor geometry, the December proof by Alpöge and others [[Washburn26]](/references/#washburn26) |
| Linear algebra with real-valued ranks and degrees | The December proofs |
| A family indexed by frequencies that becomes congruent modulo $p$ (`Code`), and its spaces of sections | [[EllipticRH26, §10]](/references/#ellipticrh26), which has a concept of the same name, code |
| One-sided bound for a sum over primes, and Landau's lemma | The method of theta lifts, the method of heights |

For `Code` the similarity to [[EllipticRH26]](/references/#ellipticrh26) is particularly strong. Both use a continuous family that has small height at low frequencies and whose values agree under reduction modulo large primes. [[constantterm26]](/references/#constantterm26) does not cite [[EllipticRH26]](/references/#ellipticrh26), so the relation between the two is unknown.

### Points that appear to be new

1. **An object playing the role of a curve is constructed**: [[EllipticRH26]](/references/#ellipticrh26) constructs sections and evaluation maps only on one factor of the product. [[constantterm26]](/references/#constantterm26) constructs `Curve` as a limit of `Code`. This is an object like the function field of a curve, with constants, a flow, places and a Riemann–Roch theorem. Two independent copies serve as the product $C\times C$.
2. **That primes are closed orbits is proved as a theorem**: Closed orbits are defined as equivalence classes of those places of `Curve` that return periodically under the flow. It is proved that, for all but finitely many primes $p$, the element $\mathrm{cl}_p$ of the flow corresponding to $p$ is a power of the period of some closed orbit (`exists_orbit` in `Orbits/Theorems.lean`). A statement corresponding to "a prime is a closed orbit of length $\log p$" in Deninger's proposal becomes a step of the proof.
3. **The use of number theory is confined to one place**: `CodesGiveWeil` is a general theorem stating that the bound for a sum over primes follows once there is a `Code` satisfying the congruence conditions. Number fields do not appear in its statement, and it applies to any system of "primes" that is equidistributed. Properties of number fields are used only at the stage where the `Code` is constructed.
4. **The case of ζ is proved within the same framework**: [[EllipticRH26]](/references/#ellipticrh26) cites the Riemann hypothesis for Dedekind $\zeta$ functions from a separate proof [[ERH26]](/references/#erh26). [[constantterm26]](/references/#constantterm26) treats $\zeta$ and the $L$-functions of all Hecke characters of any number field by the same argument with `Curve`.

The idea of closed orbits also appears in [[SynCohI26]](/references/#syncohi26), but there the Riemann hypothesis for Artin $L$-functions is an input of the proof.

### Its role beyond the Riemann hypothesis for ζ

If the Riemann hypothesis for ζ were the only goal, there would be no need to construct an object playing the role of a curve. Part C proves it without one, in about the same number of lines (about 89,000, including the files it depends on). The advantage of constructing the object is that later stages can use it.

- The proof goes on to the Riemann hypothesis for $L$-functions and the Ramanujan conjecture for all cusp forms on $\mathrm{GL}_n$, including Maass forms, which have no Galois representations.
- It considers "covers" of the curve and regards cusp forms as representations of a group attached to the covers. This group plays the role of the global Langlands group.

For cusp forms, the proofs released by December 25 were limited to cases such as regular algebraic and polarizable ones, and they had no theory corresponding to covers. This is where the greater part of the novelty of [[constantterm26]](/references/#constantterm26) as a whole lies ([Proof strategy of constantterm/gln](/constantterm-gln/strategy/)).

## Relation to the other proof

Part C of [[constantterm26]](/references/#constantterm26) contains a separate proof of the Riemann hypothesis for Dedekind $\zeta$ functions (`NumberField.riemannHypothesis` in `GaussianModel/AbcAndZeta`). It uses [two estimates of a height](/background/proofs-of-rh-2026/#高さを-2-通りに評価する方法12-月alpöge-ら) and is of the same lineage as the December proof by Alpöge and others.

Compared with the version rewritten by Sernau [[Sernau26b]](/references/#sernau26b), the name of the central theorem `exists_castelnuovoSeveri`, the stages of the proof and the division into files agree almost completely. Among declaration names of at least 10 characters, about half of those in `AbcAndZeta` of part C also occur in Sernau's version, against about 2% of those in `Foundations` of part B.

The proof by Alpöge and others and Sernau's version were both released before [[constantterm26]](/references/#constantterm26), so this agreement does not identify the author.

## Where positivity is used

[[constantterm26]](/references/#constantterm26) also contains a structure resembling Weil's proof. The `Energy` in `Zeros/Energy.lean` is a nonnegative quantity that satisfies a formula of the same form as $\mathrm{def}$. It also has the same form as the energy in [[EllipticRH26]](/references/#ellipticrh26).

It is not used, however, in the proof of the Riemann hypothesis for ζ. The theorem `exists_solved` in `Zeros/Primes.lean` has `Riemann` among its hypotheses. This is the condition that the explicit formula holds with only the zeros on the critical line, which presupposes the Riemann hypothesis for ζ. The structure therefore belongs to **a later stage**, after the Riemann hypothesis for ζ has been shown, and is used in the subsequent arguments about cusp forms and Galois representations.

## Points that need particular care

- **Absence of circularity**: Does the equidistribution of primes used in stage 2 tacitly assume the Riemann hypothesis for ζ? According to our reading records, only properties in the region of real part at least 1 are used.
- **The lower bound of stage 1**: This is a complexity lower bound with no direct relation to number theory. Without it, one cannot exclude the case in which the family $A$ of stage 2 is constant.
- **The Riemann–Roch theorem of stage 3**: The definition of `Curve` **contains the theory of sections as data**. The substance is in `RiemannRoch/`, where that theory is actually constructed.
