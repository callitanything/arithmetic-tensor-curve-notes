---
title: "Study notes on the Langlands correspondence for general linear groups over number fields"
---

At the end of 2026, two bodies of work were released that claim to prove the Langlands correspondence for $\mathrm{GL}_n$ over number fields, the Ramanujan conjecture, the Grand Riemann hypothesis and related results.

- **[The OpenAI series "The arithmetic tensor curve"](https://github.com/openai/math/tree/a2bbc6fd79/preprints/The-arithmetic-tensor-curve-December-30-2026)** (December 31, 2026, 39 papers and Lean code): To a number field it attaches the **arithmetic tensor curve** $\mathcal C_F$, on which places appear as closed orbits and fixed points, and it matches automorphic representations with equivariant local systems on $\mathcal C_F$.
- **[constantterm/gln](https://github.com/constantterm/gln)** (December 29, 2026, anonymous, Lean code only; below, [[constantterm26]](/references/#constantterm26)): A different proof that also treats primes as closed orbits.

These notes center on the OpenAI series and collect its claims, history, terminology, the course of its proofs, and references. The work [[constantterm26]](/references/#constantterm26) serves as a point of comparison and is covered in the appendix, starting with [Theorems claimed in constantterm/gln](/constantterm-gln/claims/).

**Status of checks (as of January 1, 2027)**: There is no report of peer review by mathematicians for either proof. [[constantterm26]](/references/#constantterm26) has passed most of the Lean checks run by a third party. We have found no report of a third-party check of the Lean code of the OpenAI series. For neither work has it been settled whether the formalized statements agree with the classical conjectures whose names they carry.

## Contents

### Introduction and claims

| Page | Content |
|---|---|
| [Introduction](/introduction/introduction/) | How the arithmetic tensor curve relates to the Langlands correspondence, the comparison with curves over finite fields, and the status of verification |
| [User guide](/introduction/user-guide/) | What the arithmetic tensor curve can be used for, how much has been shown, and points that need care |
| [Outlook](/introduction/outlook/) | Prospects for a number theory with the arithmetic tensor curve as its base space: sheaf cohomology, a canonical construction, algebraic geometry, the geometric Langlands correspondence, arithmetic topology, and the theories that are missing |
| [Theorems claimed in the papers](/claims/papers/) | Theorems claimed in the OpenAI **papers** |
| [Claims formalized in Lean](/claims/lean-openai/) | Claims formalized in OpenAI's **Lean** code, and how they differ from the papers |

### History of the Langlands conjectures

| Page | Content |
|---|---|
| [Number fields](/history/number-fields/) | History of the Langlands conjectures for number fields |
| [Function fields](/history/function-fields/) | History of the Langlands conjectures for function fields |
| [Local Langlands conjecture](/history/local-fields/) | History of the local Langlands conjecture |
| [Geometric Langlands conjecture](/history/geometric/) | History of the geometric Langlands conjecture |
| [Relative Langlands duality](/history/relative-langlands/) | The relation between periods and $L$-functions, and dual Hamiltonian spaces |
| [Langlands duality for 3-manifolds](/history/three-manifolds/) | Langlands duality for 3-manifolds (3d Langlands), skein modules, and Donaldson–Thomas theory |
| [Variants of the Langlands correspondence](/history/variants/) | A list of the many forms of the Langlands correspondence |
| [Developments since November 2026](/history/since-2026-11/) | Alpöge, OpenAI, the anonymous [[constantterm26]](/references/#constantterm26), and the arithmetic tensor curve |

### Background: terms of the Langlands correspondence

| Page | Content |
|---|---|
| [Automorphic and Galois representations](/background/automorphic-and-galois/) | Automorphic representations, Satake parameters, Galois representations, $L$-groups, reciprocity and functoriality |
| [Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/) | How motives relate to Galois representations, and the Fontaine–Mazur conjecture |
| [The Taylor–Wiles method](/background/taylor-wiles/) | The Taylor–Wiles method and its place in the Langlands correspondence |
| [Moduli of bundles and Hecke modifications](/background/bundles-and-hecke/) | Moduli of $G$-bundles, Hecke modifications, geometric Satake, and Hecke eigensheaves |
| [Shtukas](/background/shtukas/) | What a shtuka is, and why it is hard to define one over a number field |

### Background: the Riemann hypotheses and tools for proving them

| Page | Content |
|---|---|
| [Kinds of Riemann hypothesis](/background/riemann-hypotheses/) | The Riemann hypotheses for ζ, Dirichlet, Dedekind and Hecke $L$-functions, the Grand Riemann hypothesis, and the analogue over finite fields |
| [The Riemann hypothesis for curves over finite fields](/background/weil-and-stepanov/) | Two proofs of the Riemann hypothesis for curves over finite fields: the method of Weil and the method of Stepanov and Bombieri |
| [Arithmetic tensor geometry](/background/arithmetic-tensor-geometry/) | Complexity of matrix multiplication, the asymptotic spectrum, tensor networks, and divisibility of integers |
| [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/) | The idea of [[ERH26]](/references/#erh26), on which the OpenAI series depends, and a comparison with other methods |

### Background: viewing number fields as geometry

| Page | Content |
|---|---|
| [The analogy between knots and primes](/background/knots-and-primes/) | The analogy between knots and primes (arithmetic topology) |
| [Viewing Spec Z as a curve](/background/spec-z-as-a-curve/) | Proposals for viewing $\mathop{\mathrm{Spec}}\mathbb Z$ as a curve: the field with one element, the adele class space of Connes and Consani, Deninger's dynamical systems, synthetic intersection theory, and a comparison with the arithmetic tensor curve |

### Background: rational points, special values and periods

| Page | Content |
|---|---|
| [Rational points and special values of L-functions](/background/rational-points-and-l-functions/) | Rational points on elliptic curves and special values of $L$-functions: the history from the congruent number problem through heights of rational points and the Birch–Swinnerton-Dyer conjecture to the Bloch–Kato conjecture |
| [Periods and transcendental numbers](/background/periods/) | Definition and examples of periods, conjectures on relations between periods, and Schanuel's conjecture |

### The OpenAI series: construction of the arithmetic tensor curve and the Langlands correspondence

| Page | Content |
|---|---|
| [Strategy of the proof](/proof-overview/strategy/) | The strategy of the OpenAI series: the course of the proof from the arithmetic tensor curve through harmonic forms to cusp forms, and the theorems taken as input |
| [Properties of the arithmetic tensor curve](/arithmetic-tensor-curve/curve/) | Properties of the arithmetic tensor curve $\mathcal C_F$: closed orbits, coverings, and the example of quadratic fields. For symbols see [Notation](/arithmetic-tensor-curve/notation/) |
| [Recovering points from sections](/arithmetic-tensor-curve/points-from-sections/) | The idea of recovering points from sections, with polynomials and integer matrices as examples |
| [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/) | Construction of the arithmetic tensor curve $\mathcal C_F$: the tensor price, the system of sections, the degree formula, and the group and the space |
| [Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/) | How local Langlands groups appear as stabilizers of points of $\mathcal C_F$ |
| [Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/) | The Hilbert space of harmonic one-forms and the zeros of $L$-functions |
| [Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/) | The correspondence between cuspidal automorphic representations and equivariant local systems on the arithmetic tensor curve |
| [Galois representations and equivariant local systems](/langlands-correspondence/galois-representations/) | The correspondence between geometric Galois representations and equivariant local systems on the arithmetic tensor curve, including the weight–monodromy conjecture |
| [Uniqueness and structure of the global Langlands group](/langlands-correspondence/global-langlands-group/) | Independence of the global Langlands group $Z_F$ from the choices in the construction, and the structure of the kernel of its projection to the Weil group |

### The OpenAI series: after the Langlands correspondence

| Page | Content |
|---|---|
| [Papers after the Langlands correspondence](/proof-overview/after-langlands/) | The questions treated in Papers IX–XXIX and the dependencies between the papers |
| [Selmer groups and orders of zeros](/extensions-and-selmer-groups/selmer-groups/) | Orders of zeros of $L$-functions and dimensions of Selmer groups, including the rank part of the Birch–Swinnerton-Dyer conjecture. For symbols see [Notation](/extensions-and-selmer-groups/notation/) |
| [Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/) | The correspondence of Galois representations that are not semisimple with Higgs bundles and logarithmic connections on the arithmetic tensor curve |
| [Heights of rational points and harmonic forms](/heights-and-special-values/heights/) | The length of the harmonic form corresponding to a rational point and the Néron–Tate height. Splitting of the central zero |
| [Leading terms of L-functions and determinants](/heights-and-special-values/special-values/) | Leading terms of $L$-functions in terms of determinants and volumes, with signs and arguments for Artin representations and Hecke characters |
| [Geometric origin of irreducible Galois representations](/geometric-origin/irreducible-representations/) | The problem of obtaining irreducible Galois representations from algebraic varieties, and some cases of the Fontaine–Mazur conjecture |
| [Extensions of Galois representations and cycles](/geometric-origin/extensions-and-cycles/) | The problem of obtaining extensions of Galois representations from pairs of algebraic varieties, and elements of Selmer groups from algebraic cycles |
| [Temperedness for general reductive groups](/reductive-groups/temperedness/) | When automorphic representations of a general reductive group are tempered, with examples of Saito–Kurokawa type |
| [Functoriality and multiplicities of automorphic representations](/reductive-groups/functoriality-and-multiplicity/) | Functoriality to classical groups and $G_2$, multiplicity formulas for the discrete spectrum, and cuspidality |
| [Functoriality for groups of types F4 and E](/reductive-groups/exceptional-groups/) | Reduction of functoriality to groups of types $F_4$ and $E$ to the case of $E_8$, and the weights in the multiplicity formula |
| [Transfer of automorphic forms and counts of integral points](/reductive-groups/poisson-summation/) | Transfer of automorphic forms by Poisson summation, and equations that recover zeros of $L$-functions from counts of integral points |
| [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/) | The correspondence between representations of $p$-adic groups killed by a power of $p$ and sheaves on stacks of Galois representations |
| [Integral cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/) | Cohomology of locally symmetric spaces for $\mathrm{GL}_n$ including torsion, and the level at which a mod $p$ Galois representation appears |
| [Completed cohomology and eigenvarieties](/integral-and-p-adic/eigenvarieties/) | Hecke eigenspaces in completed cohomology and dimensions of eigenvarieties |
| [Cohomology of Shimura varieties](/integral-and-p-adic/shimura-varieties/) | Galois and Hecke actions on the cohomology of Shimura varieties |
| [Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/) | Periods obtained from the arithmetic tensor curve: algebraic relations between periods, and dependence on the choices in the construction |
| [Euler's constant and expansion coefficients of L-functions](/periods/euler-constant/) | Transcendence of Euler's constant, and the coefficient after the leading term of an $L$-function |
| [Expansion coefficients of p-adic L-functions](/periods/p-adic-coefficients/) | Determination and independence of the expansion coefficients of $p$-adic $L$-functions |

### Appendix: constantterm/gln

| Page | Content |
|---|---|
| [Theorems claimed in constantterm/gln](/constantterm-gln/claims/) | Claims of the **Lean code** of [[constantterm26]](/references/#constantterm26) and the status of its checks. For symbols see [Notation](/constantterm-gln/notation/) |
| [Strategy of constantterm/gln](/constantterm-gln/strategy/) | Proof strategy of [[constantterm26]](/references/#constantterm26): functoriality and related results (A), the Riemann hypothesis and the theory of coverings (B), Galois representations (C) |
| [Structure of the Lean code of constantterm/gln](/constantterm-gln/codebase/) | Structure of the Lean code of [[constantterm26]](/references/#constantterm26): where definitions and theorems are, and how to find them |
| [The Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/) | The proof of the Riemann hypothesis for ζ in [[constantterm26]](/references/#constantterm26) |

### Notation and references

| Page | Content |
|---|---|
| [Notation](/notation/) | Table of symbols, including those whose meaning depends on the context |
| [References](/references/) | List of references |

## Reading order

Start with the [introduction](/introduction/introduction/). You can skip anything that uses unfamiliar terms.

**If you want the ideas of the proof first**

1. [The Riemann hypothesis for curves over finite fields](/background/weil-and-stepanov/), [Arithmetic tensor geometry](/background/arithmetic-tensor-geometry/), [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/) (theorems that the papers take as input)
2. [Viewing Spec Z as a curve](/background/spec-z-as-a-curve/)
3. [Strategy of the proof](/proof-overview/strategy/)
4. [Properties of the arithmetic tensor curve](/arithmetic-tensor-curve/curve/), [Recovering points from sections](/arithmetic-tensor-curve/points-from-sections/), [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/), [Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/), [Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/)
5. [Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/), [Galois representations and equivariant local systems](/langlands-correspondence/galois-representations/), [Uniqueness and structure of the global Langlands group](/langlands-correspondence/global-langlands-group/)
6. [Papers after the Langlands correspondence](/proof-overview/after-langlands/), [Selmer groups and orders of zeros](/extensions-and-selmer-groups/selmer-groups/), [Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/), [Heights of rational points and harmonic forms](/heights-and-special-values/heights/), [Leading terms of L-functions and determinants](/heights-and-special-values/special-values/)
7. [Geometric origin of irreducible Galois representations](/geometric-origin/irreducible-representations/), [Extensions of Galois representations and cycles](/geometric-origin/extensions-and-cycles/)
8. [Temperedness for general reductive groups](/reductive-groups/temperedness/), [Functoriality and multiplicities of automorphic representations](/reductive-groups/functoriality-and-multiplicity/), [Functoriality for groups of types F4 and E](/reductive-groups/exceptional-groups/), [Transfer of automorphic forms and counts of integral points](/reductive-groups/poisson-summation/)
9. [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/), [Integral cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/), [Completed cohomology and eigenvarieties](/integral-and-p-adic/eigenvarieties/), [Cohomology of Shimura varieties](/integral-and-p-adic/shimura-varieties/)
10. [Periods and transcendental numbers](/background/periods/), [Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/), [Euler's constant and expansion coefficients of L-functions](/periods/euler-constant/), [Expansion coefficients of p-adic L-functions](/periods/p-adic-coefficients/)

**If you want to use the arithmetic tensor curve as a tool**

Use the dictionary in the [user guide](/introduction/user-guide/) to find the pages that fit your purpose.

**If you want to start from the background on the Langlands correspondence**

1. [Automorphic and Galois representations](/background/automorphic-and-galois/)
2. [Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/), [The Taylor–Wiles method](/background/taylor-wiles/)
3. [Number fields](/history/number-fields/), [Local Langlands conjecture](/history/local-fields/)
4. [Moduli of bundles and Hecke modifications](/background/bundles-and-hecke/), [Shtukas](/background/shtukas/), [Function fields](/history/function-fields/)
5. [Geometric Langlands conjecture](/history/geometric/)
6. [Relative Langlands duality](/history/relative-langlands/), [Variants of the Langlands correspondence](/history/variants/)
7. [The analogy between knots and primes](/background/knots-and-primes/), [Langlands duality for 3-manifolds](/history/three-manifolds/)
8. [Developments since November 2026](/history/since-2026-11/), [Theorems claimed in the papers](/claims/papers/)

**If you want to read constantterm/gln (appendix)**

1. [Theorems claimed in constantterm/gln](/constantterm-gln/claims/), [Strategy of constantterm/gln](/constantterm-gln/strategy/), [Structure of the Lean code of constantterm/gln](/constantterm-gln/codebase/)
2. [Kinds of Riemann hypothesis](/background/riemann-hypotheses/), [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/), [The Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/)

## Other expositions of the OpenAI series

Besides OpenAI's own guide [[TensorCurveGuide26]](/references/#tensorcurveguide26), the following expositions are available.

| Exposition | Scope | Features |
|---|---|---|
| [[Eto27]](/references/#eto27) | Mainly Papers I–IV and VII, from the tensor price to the Grand Riemann hypothesis | Tabulates the inputs used by each theorem and compares the proof with that of [[constantterm26]](/references/#constantterm26). According to its record on the publishing site, the text is mainly AI-generated, and no one has checked and understood the content |
| [[Nelson27]](/references/#nelson27) | $L$-functions of Hecke characters, cusp forms, Galois representations, Selmer groups, and part of the Fontaine–Mazur conjecture | A collection of exercises in 29 chapters. It quotes the main theorems and turns the deductions from them into problems |

## Sources

Labels such as [[Wiles95]](/references/#wiles95) refer to the [list of references](/references/). The last two digits are the year. Papers in the OpenAI series are cited in the form [[TensorCurveVII26]](/references/#tensorcurvevii26) for Paper VII, and by number alone in tables. The pages on history and terminology are surveys of standard facts, and parts of them have not been checked against the text of the works cited. Comparisons between theories that are given without a source are our own interpretation.
