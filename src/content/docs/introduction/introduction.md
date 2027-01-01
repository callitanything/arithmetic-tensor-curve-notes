---
title: "Introduction: the arithmetic tensor curve and the Langlands correspondence"
---

On December 31, 2026, OpenAI released ["The arithmetic tensor curve"](https://github.com/openai/math/tree/a2bbc6fd79/preprints/The-arithmetic-tensor-curve-December-30-2026) (below, the OpenAI series), a collection of 39 papers with **about 19,000 pages in total**. It claims to prove the Langlands correspondence, the Ramanujan conjecture and the Grand Riemann hypothesis for $\mathrm{GL}_n$ over an arbitrary number field. The proofs use an object built from a number field $F$, the **arithmetic tensor curve** $\mathcal C_F$. These notes summarize the construction of $\mathcal C_F$, the course of the proofs and the results, and supply history and background.

## Function fields

Let $C$ be a smooth projective curve over a finite field $\mathbb F_q$. Weil proved the Riemann hypothesis for the $\zeta$ function of $C$ in the 1940s, using intersection numbers of the diagonal with graphs of Frobenius on the surface $C\times C$. In 2002 L. Lafforgue derived the Langlands correspondence for $\mathrm{GL}_n$ over the function field of $C$ from the cohomology of moduli spaces of shtukas on $C$ ([History of the Langlands conjectures for function fields](/history/function-fields/)).

The spectrum of the ring of integers of a number field is a one-dimensional scheme whose closed points are the nonzero prime ideals, and in this respect it resembles $C$. But $\mathop{\mathrm{Spec}}\mathbb Z$ is not a curve over a finite field. It has no Frobenius, and the product of $\mathop{\mathrm{Spec}}\mathbb Z$ with itself is not a surface. The proofs of Weil and Lafforgue do not carry over to number fields as they stand.

## The arithmetic tensor curve

In the 1990s Deninger conjectured that a number field has an associated space with an action of the real numbers $\mathbb R$, called the flow. Each prime $p$ should appear as a closed orbit of length $\log p$, and the zeros of the $\zeta$ function should appear as eigenvalues of the generator of the flow on cohomology ([Viewing Spec Z as a curve](/background/spec-z-as-a-curve/)). The arithmetic tensor curve $\mathcal C_F$ is a quotient stack with a flow. Finite places give closed orbits, archimedean places give fixed points, and the zeros of completed $L$-functions are read off from the action of the flow on harmonic one-forms on $\mathcal C_F$. A finite extension $F'/F$ corresponds to a finite covering $\mathcal C_{F'}\to\mathcal C_F$.

Write $\overline C$ for the base change of $C$ to an algebraic closure of $\mathbb F_q$, and $\mathrm{Fr}$ for its $q$-power Frobenius. Function fields and number fields then compare as follows.

| Function field | Number field | Page |
|---|---|---|
| The space obtained by joining each point $z$ of $\overline C$ to $\mathrm{Fr}(z)$ by an interval of length $\log q$ | $\mathcal C_F$ | [Properties of the arithmetic tensor curve](/arithmetic-tensor-curve/curve/) |
| The closed orbit of length $f\log q$ given by a closed point of degree $f$ | The closed orbit of length $\log q_v$ given by a finite place $v$, where $q_v$ is the order of the residue field | [Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/) |
| The action of Frobenius on $H^1(\overline C)$ | The action of the flow on harmonic one-forms | [Harmonic forms and zeros](/arithmetic-tensor-curve/harmonic-forms/) |
| $\ell$-adic local systems on $C$ | Local systems on $\mathcal C_F$ with an action of the flow | [Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/) |
| Intersection numbers on $C\times C$, moduli spaces of shtukas | Degrees of sections, intersection numbers for sequences of lattice modifications | [Strategy of the proof](/proof-overview/strategy/) |

## The Langlands correspondence

The curve $\mathcal C_F$ is the quotient of a space $Y$ by a compact group $K_F$, and $Z_F=\mathbb R\times K_F$ acts on $Y$. The group $K_F$ maps onto the absolute Galois group $G_F$. The main theorem of the OpenAI series is stated in terms of $Z_F$.

**Theorem** [[TensorCurveVIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveviii26): Unitary cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_F)$ correspond bijectively to $n$-dimensional irreducible unitary representations of $Z_F$. The correspondence is compatible with the local Langlands correspondence at every place.

Most Maass forms have no corresponding Galois representation, so a group larger than $G_F$ is needed to account for all cuspidal automorphic representations. This group is called the **global Langlands group**. Langlands, Kottwitz and Arthur conjectured its existence and proposed properties for it. According to the theorem above, $Z_F$ is such a group. The $L$-algebraic cuspidal automorphic representations also correspond bijectively to irreducible geometric $\ell$-adic Galois representations.

The Ramanujan conjecture and the Grand Riemann hypothesis follow from the unitarity of the corresponding representations of $Z_F$. For example, the Satake parameters at an unramified place are eigenvalues of a unitary matrix, so they have absolute value $1$. Functoriality follows by taking tensor products, symmetric powers and other constructions on representations of $Z_F$. Langlands observed in 1970 that functoriality implies the Ramanujan conjecture [[Langlands70]](/references/#langlands70), but the proof in the OpenAI series does not go through functoriality.

From Paper IX on, the series treats Selmer groups and heights of rational points, the Fontaine–Mazur conjecture, automorphic representations of general reductive groups, the Langlands correspondence with $p$-adic coefficients, and periods ([Overview of the papers after the Langlands correspondence](/proof-overview/after-langlands/)).

## Status of verification

As of January 1, 2027, we have found no peer review or expert assessment of the OpenAI series. The proofs take the Riemann hypothesis for Dedekind $\zeta$ functions as an input, for which they cite a separate OpenAI manuscript [[ERH26]](/references/#erh26). The Lean code released with the papers formalizes only part of what they claim ([Theorems claimed in the papers](/claims/papers/), [Claims formalized in Lean](/claims/lean-openai/)).

On December 29, 2026, an anonymous author released Lean code that also claims to prove the Langlands correspondence for $\mathrm{GL}_n$ and related results [[constantterm26]](/references/#constantterm26). Its method differs from that of the OpenAI series. These notes cover it in an [appendix](/constantterm-gln/claims/).

## How to read these notes

The [home page](/#読む順) suggests one order for readers who want the background first and another for those who want to go straight to the proofs. If you are willing to take the properties of $\mathcal C_F$ for granted and want to apply them in number theory, see the [user guide](/introduction/user-guide/). If you are interested in algebraic geometry or sheaf theory on $\mathcal C_F$, see [Outlook: number theory over the arithmetic tensor curve](/introduction/outlook/).
