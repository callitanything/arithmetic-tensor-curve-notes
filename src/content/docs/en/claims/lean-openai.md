---
title: "Claims formalized in OpenAI's Lean code"
---

The OpenAI series comes with Lean code. It covers Papers I–VIII and XI–XIII and includes 11 statements for third parties to check against (`lean/ComparatorChallenges/`). This page summarizes these 11 reference statements and how they differ from the papers. For the claims of the papers themselves, see [Theorems claimed in the papers](/claims/papers/).

## Main differences from the papers

| Item | Papers | Lean code |
|---|---|---|
| Scope of the claims | Include the correspondence at ramified and archimedean places, completed $L$-functions, and self-adjoint operators | The 11 statements contain only part of this |
| The arithmetic tensor curve $\mathcal C_F$ | Its construction is stated as a theorem | Does not appear in the 11 statements ([Formalization of the arithmetic tensor curve](#数論的テンソル曲線の形式化)) |
| The Riemann hypothesis for ζ | Taken as an input | Proved in the code ([Differences in method of proof](#論文と-lean-コードの証明方法の違い)) |

## The reference statements

Here $F$ is an arbitrary number field and $n$ an arbitrary positive integer. The column "Not covered" lists what the corresponding claim of the papers contains and the Lean statement does not.

### Automorphic representations

| File | Statement in the Lean code | Not covered |
|---|---|---|
| `HeckeRiemannHypothesis` | The Euler product of a unitary Hecke character continues meromorphically, and all its zeros with $0\lt\mathop{\mathrm{Re}}s\lt1$ lie on the critical line. The trivial character gives the Dedekind $\zeta$ function | The functional equation, the operator whose eigenvalues are the imaginary parts of the zeros |
| `GrandRiemannHypothesis` | For standard and Rankin–Selberg $L$-functions with finitely many places removed, in the region $\mathop{\mathrm{Re}}s\gt0$ all zeros lie on the critical line, and all poles are simple and lie on $\mathop{\mathrm{Re}}s=1$ | Completed $L$-functions, the functional equation |
| `GeneralizedRamanujan` | The local components of a unitary cuspidal automorphic representation are tempered at every place. The Satake parameters at unramified places have absolute value 1 | |
| `GlobalLanglandsGroup` | There is a compact group $K$ such that $n$-dimensional irreducible unitary representations of $\mathbb R\times K$ correspond bijectively, up to isomorphism, to unitary cuspidal automorphic representations. The Satake parameters agree at unramified places | Agreement with local parameters at ramified and archimedean places, embeddings of local Langlands groups, the relation with the arithmetic tensor curve |
| `LanglandsFunctoriality` | For every continuous homomorphism from a product of groups $\mathrm{GL}_{n_j}(\mathbb C)$ to $\mathrm{GL}_m(\mathbb C)$, a tuple of cuspidal automorphic representations can be transferred to an isobaric sum. The Satake parameters agree at unramified places | Base change, automorphic induction, the correspondence at ramified places |
| `StrongArtin` | An irreducible complex representation of a finite Galois group has a corresponding cuspidal automorphic representation. The two are unramified at the same places, and there the eigenvalues of Frobenius agree with the Satake parameters | Local parameters at ramified places |

`GlobalLanglandsGroup` also states that the component group of $K$ is the absolute Galois group, and that the elements playing the role of Frobenius and the subgroups playing the role of inertia groups map to the usual ones in every finite Galois extension.

### Galois representations and motives

| File | Statement in the Lean code | Not covered |
|---|---|---|
| `GaloisReciprocity` | Irreducible geometric $p$-adic representations correspond bijectively to pairs of a unitary cuspidal automorphic representation $\pi$ and an integer $w$ such that the twist of $\pi$ by $\lvert\det\rvert^{-w/2}$ is algebraic. The statement includes agreement at unramified places (also above $p$), agreement of Hodge–Tate weights with the parameters at archimedean places, and agreement of signs at real places | That the **values** of the local Langlands correspondence agree at ramified places |
| `WeightMonodromy` | If a geometric $p$-adic representation of a number field is irreducible, or has a constant Frobenius weight at almost all places, then a condition of the form of the weight–monodromy conjecture holds at all finite places, including those above $p$. For semisimple Galois representations the action of Frobenius is also semisimple | The claim about varieties over $p$-adic fields |
| `HasseWeil` | The $L$-function in each degree of a smooth proper variety of pure dimension continues meromorphically and satisfies a functional equation, and the zeros of its completion have constant real part | Automorphy. That the Euler factors at places of bad reduction, the archimedean factors and the conductor are determined by the cohomology of the variety |
| `BlochKato` | For a geometric Galois representation of Frobenius weight $-1$, the order of vanishing at $s=0$ equals the dimension of the Selmer group | Other weights |
| `UnramifiedFontaineMazur` | If a continuous $p$-adic representation is unramified outside the places above finitely many primes, and is also unramified above $p$, then its image is finite | |

At ramified places, `GaloisReciprocity` takes the following form: the local components of two cuspidal automorphic representations are isomorphic if and only if the two corresponding Weil–Deligne representations are isomorphic. It does not say that the values of the correspondence agree with the usual local Langlands correspondence.

## Formalization of the arithmetic tensor curve

The construction of the space is in the proof files. The summary theorem is `CommonCover.proved` in `FundamentalCurve/CommonCover.lean`, which contains the following.

- The group $K$, and the fact that its component group is $G_{\mathbb Q}$
- The fact that $Y$ is the universal cover of the quotient stack $[Z_F\backslash Y]$ by the global Langlands group $Z_F$
- The correspondence between places and minimal closed flow-invariant parts
- The $\mathbb R$-components of the stabilizers, and the projection to the Weil group

The proofs of the 11 reference statements do not import the file of this theorem. The proof of `GlobalLanglandsGroup`, for example, depends on about 37,000 files. They include the construction of the group $K$ but not `CommonCover`. Even if the 11 statements pass the check, the construction of the space will not thereby have been checked.

The definition of the space also differs from that in the papers.

| | Paper I | Lean |
|---|---|---|
| Topology | The trivial Grothendieck topology | A topology of fppf type in the direction of the affine base |
| Connectedness of $Y$ | There are no nonconstant locally constant functions on $Y$ (Lemma 21.17) | In addition, torsors on $Y$ are trivial (simple connectedness) |
| Universal cover | Not stated | $Y\to[Z_F\backslash Y]$ is the universal cover |

We have found no theorem comparing the two definitions. It is not known whether the properties proved in Lean also hold for the $Y$ of the papers.

## Differences in method of proof between the papers and the Lean code

| Item | Papers | Lean |
|---|---|---|
| The Riemann hypothesis for ζ | Cited from [[ERH26]](/references/#erh26) | `HeckeLFunctions/PulseClosure.lean` and other files prove Mathlib's `RiemannHypothesis` without hypotheses. They do not import the Lean code of [[ERH26]](/references/#erh26) and bound a sum over primes directly from above |
| The Riemann hypothesis for Dedekind $\zeta$ functions | Same as above | `HeckeLFunctions/DedekindGRH.lean`, by a different method that does not use the proof for ζ |
| Manuscripts referred to in the docstrings | The released Papers I–XXIX | Manuscripts numbered "Paper 1" to "Paper 9" and so on. The docstrings also use labels of sections that do not occur in the released papers |

In many places the numbers and labels in the docstrings of the Lean code do not match those of the released papers. This suggests that the Lean code was written to follow manuscripts organized differently from the released versions.

For this reason, a successful check of the Lean theorems does not confirm that the individual lemmas of the papers are correct.

## Status of the checks

The status as of January 1, 2027 is as follows.

| Item | Status |
|---|---|
| Size | About 64,000 files and 7.2 million lines in `lean/OAI/NumberTheory/Langlands/`. With related files in the folders of other fields, about 67,000 files and 7.7 million lines |
| Axioms allowed | `propext`, `Classical.choice`, `Quot.sound` |
| `sorry` and custom axioms | None found in the proof files (by text search) |
| Third-party check | No report has been found |
| Do the definitions agree with the standard ones? | Not settled |

The occurrences of `sorry` in `ComparatorChallenges/` omit proofs in order to isolate the statements. They are not gaps in the proofs.

**Readability of the definitions**: The files of the 11 statements have between 26 and 1,180 lines each and import only Mathlib. They are shorter than the statement file of [[constantterm26]](/references/#constantterm26) (37,779 lines) and easier to read and check. On the other hand, cuspidal automorphic representations, Satake parameters, $p$-adic period rings and other notions are defined from scratch. The conclusions of the statements include the existence of such data and the standard conditions they satisfy.
