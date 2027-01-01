---
title: "Notation of constantterm/gln and Lean identifiers"
---

This page collects the symbols and Lean identifiers that concern only [[constantterm26]](/references/#constantterm26). Symbols common to all the notes are in [Notation](/notation/).

## Symbols used in the proof of the Riemann hypothesis for ζ

These are used in [The proof of the Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/). Names of Lean files are given as paths relative to `GaussianModel/Foundations/`.

| Symbol | Lean | Meaning |
|---|---|---|
| $Z$ | `Flow` | The group of the flow. It has a homomorphism `pos` to the real numbers with compact kernel |
| $\lvert z\rvert$ | `Z.exp z` | $e^{\mathrm{pos}(z)}$ |
| $\mathrm{cl}_p$ | `Primes.cls` | The element of $Z$ corresponding to a prime $p$. Its length $\mathrm{pos}(\mathrm{cl}_p)$ corresponds to $\log p$ |
| $\mathrm{rk}$ | `rk` | The rank of a subobject, a real number |
| $\mathrm{ht}$ | `ht` | The height of a subobject, a nonnegative real number |
| $A(z)$ | `Code.A`, `Curve.A` | A family of subobjects that varies with an element $z$ of $Z$ |
| $\psi$ | `ψ` | A nonnegative continuous function with compact support on $Z$, used to put multiplicities on graphs |
| $K(\psi)$ | `Curve.K` | The subobject corresponding to sections that vanish on graphs with multiplicity $\psi$ |

## Lean identifiers in the statements

In [[constantterm26]](/references/#constantterm26) the same short name can have different definitions in different namespaces. Within `Challenge.lean` alone, `Rep` has at least 8 definitions, and `Fam` and `Rec` have at least 2 each. We tell identifiers apart by namespace and line number.

| Identifier | Namespace | Line | Corresponding object |
|---|---|---|---|
| `Rep F n` | `AutomorphicRepresentation` | 8638 | Automorphic representation $\pi$ of $\mathrm{GL}_n(\mathbb A_F)$ |
| `Fam F n` | `AutomorphicRepresentation` | 8796 | Family of local parameters at all places. At finite places these are Weil–Deligne representations |
| `Rec` | `LocalCorrespondence` | 8242 | Candidate for the local Langlands correspondence. The variable is named `rec` |
| `IsLocalLanglandsData a ε rec` | `LocalCorrespondence` | 8273 | The condition that `rec` is the local Langlands correspondence |
| `Isobaric rec ψ u` | `MainClauses.ArithmeticGeometry.Model` | 23577 | The family of parameters `ψ` comes from an isobaric sum |
| `Matching ι ρ ψ` | `MainClauses.ArithmeticGeometry.Model` | 23713 | Eigenvalues agree at almost all places. Equation (1) in [Theorems claimed in constantterm/gln](/constantterm-gln/claims/) |
| `Geometric ρ` | `MainClauses.ArithmeticGeometry.Model` | 23677 | $\rho$ is geometric |
| `Fld`, `Qb` | `CharactersWithLocalConditions` | 1008, 1002 | A subfield of $\overline{\mathbb Q}$, and $\overline{\mathbb Q}$ |
| `PadicAlgCl ℓ` | (Mathlib) | | $\overline{\mathbb Q}_\ell$ |

The structures `Lin`, `World`, `Flow`, `Code`, `Theta` and `Cover`, which are central to the proof, are specific to this code and do not match existing mathematical terms. The roles of `World` and `Flow` are explained in [the comparison with proposals for viewing Spec Z as a curve](/constantterm-gln/riemann-hypothesis/#spec-z-を曲線とみなす構想との比較).
