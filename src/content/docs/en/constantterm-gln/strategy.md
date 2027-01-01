---
title: "Proof strategy of constantterm/gln"
---

The proof in [[constantterm26]](/references/#constantterm26) has three parts, A, B and C. The two directions of the Langlands correspondence are proved **from different parts**.

- **From automorphic to Galois representations**: Mainly from B, in the order: the Riemann hypothesis for ζ, the Ramanujan conjecture, and a theorem that "cusp forms come from representations of covers."
- **From Galois to automorphic representations**: From C and A.

The contents of the folders and the locations of definitions and theorems are listed in [Structure of the Lean code](/constantterm-gln/codebase/).

This account reflects our understanding as of January 1, 2027. The last part of the page lists what is not yet understood about the methods of proof, such as the interior of A.

## The three parts

| Part | Theorems proved | Relation to earlier theory | Main folders |
|---|---|---|---|
| A | Strong Artin conjecture, base change, automorphic induction, automorphy of tensor products | Extends existing methods such as automorphy lifting and converse theorems | `ArtinConjecture`, `Functoriality`, `Reciprocity/RegularWeight` |
| B | Riemann hypothesis for ζ, Ramanujan conjecture for $\mathrm{GL}_n$, Riemann hypothesis for $L$-functions of cusp forms, theory of covers | The proof of Stepanov and Bombieri for curves over finite fields, and complexity lower bounds for tensor networks | `GaussianModel` (except `AbcAndZeta`) |
| C | Purity and integrality of geometric Galois representations, Riemann hypothesis for their $L$-functions | Existing methods for the Fontaine–Mazur conjecture, and a proof of the Riemann hypothesis for Dedekind $\zeta$ functions of the same lineage as the December proof by Alpöge and others | `Reciprocity/FontaineMazur`, `GaussianModel/AbcAndZeta` |

The main theorems of A depend on neither B nor C. Nor does C depend on B.

```mermaid
flowchart TD
  A["A: base change,<br/>automorphic induction,<br/>tensor products"]
  subgraph B["B: primes as closed orbits"]
    RH["Riemann hypothesis for ζ"] --> G2["GL(2): Riemann hypothesis<br/>for L-functions and<br/>Ramanujan conjecture"]
    G2 --> RAM["Ramanujan conjecture<br/>for GL(n)"]
    RAM --> LN["Riemann hypothesis for<br/>L-functions of GL(n)"]
    RAM --> COV["Cusp forms come from<br/>representations of covers"]
  end
  C["C: purity and integrality of<br/>Galois representations"]
  A --> COV
  COV --> AG["Automorphic representations →<br/>Galois representations"]
  A --> GA["Galois representations →<br/>automorphic representations"]
  C --> GA
  AG --> LLC["Langlands correspondence<br/>for GL(n)"]
  GA --> LLC
```

The arrows show only the main dependencies.

## B: from the Riemann hypothesis for ζ to covers

| Stage | Claim | Lean theorem | Number of files it depends on |
|---|---|---|---|
| 1 | Riemann hypothesis for ζ | `GaussianFoundations.Main.riemann` | 649 |
| 2 | Ramanujan conjecture for cusp forms on $\mathrm{GL}_2$ over any number field, and the Riemann hypothesis for their $L$-functions and symmetric power $L$-functions | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | 5,413 |
| 3 | Ramanujan conjecture for $\mathrm{GL}_n$ (unramified places) | `RamanujanBound.Main.ramanujan` | 6,563 |
| 4 | Riemann hypothesis for standard $L$-functions of cusp forms on $\mathrm{GL}_n$ ($n\ge2$) | `FormsOfAllRanks.Main.riemannHypothesis` | 8,118 |
| 5 | Cusp forms come from representations of covers | `FormsAsCovers.Summit.Main.geometry` and others | 19,068 |

The last column counts the Lean files of this repository that are reached by following imports. It includes the files of the earlier stages and does not directly measure the difficulty of the proof.

### Why the Riemann hypothesis for ζ comes first

Stage 1 sets up the object `Curve`, in which primes are regarded as closed orbits, and the method for bounding intersections. From stage 2 on, the same theory in `Foundations` is used and the objects are extended to cusp forms.

The Riemann hypothesis for ζ is proved without the theory of automorphic forms, so it is the shortest of these proofs. Its outline is given in [The proof of the Riemann hypothesis for ζ](/constantterm-gln/riemann-hypothesis/).

### The place of the Ramanujan conjecture

Stage 3 proceeds as follows (`GaussianModel/Ramanujan/Main.lean`).

1. Show that the Satake parameters have absolute value 1 at places whose norm is not a prime. Only the case $n=2$ uses the result of stage 2.
2. Extend this to the remaining places by quadratic base change.

Stages 4 and 5 both use the theorem of stage 3. Thus, **in general rank, the Ramanujan conjecture comes before the Riemann hypothesis for L-functions of cusp forms**.

Stage 3 does not depend on A. The strategy is not to derive the Ramanujan conjecture from functoriality of symmetric powers.

### Covers

The claim of stage 5 is as follows. There is a group attached to the "covers" of an object whose closed orbits are the primes, and for each cusp form $f$ there is an irreducible unitary representation $\rho$ of an open subgroup of it. At almost all places $v$, the eigenvalues of Frobenius on $\rho$ agree with the Satake parameters of $f$.

This group stands between automorphic and Galois representations. Its role is the one that had been expected of the global Langlands group $\mathcal L_F$ of a number field ([Statement of the Langlands correspondence](/background/automorphic-and-galois/#langlands-対応相互律の主張)).

Among the 29 theorems we have found no claim about the relation between periods and special values of $L$-functions, the subject of [relative Langlands duality](/history/relative-langlands/). Conjectures on this duality over number fields do, however, involve hypothetical global Langlands parameters. If representations of the group of covers can play that role, they could become one of the ingredients for stating the conjectures.

## Proofs of the two directions

### From automorphic to Galois representations

1. Using stage 5, regard an algebraic cusp form as a representation of the group of covers. Base change and automorphic induction from A are used in order to do this over every number field.
2. Show that the eigenvalues of Frobenius on this representation are Weil numbers in some number field.
3. Construct an $\ell$-adic representation with the same characteristic polynomials (`HasCompanions.galois`).

Earlier constructions extracted Galois representations from the cohomology of Shimura varieties and similar spaces ([Construction of Galois representations](/history/number-fields/#保型表現に付随する-galois-表現の構成)). Here representations of the group of covers take that place.

### From Galois to automorphic representations

1. Using C, show that an irreducible geometric $\rho$ is pure up to Tate twist and that the coefficients of the characteristic polynomials of Frobenius lie in a single number field.
2. Construct the corresponding cuspidal automorphic representation by means of base change, automorphic induction and tensor products from A, together with a converse theorem.

The central theorem of this direction (`ReciprocityAllWeights.GaloisAwayFromEll.exists_form`) imports none of stages 1 to 5 of B. It does import the proof in C of the Riemann hypothesis for Dedekind $\zeta$ functions. The results of A enter as hypotheses.

## Two proofs of the Riemann hypothesis for ζ

The Riemann hypothesis for ζ is proved separately in B and in C. In C it is the case of the rational numbers of the Riemann hypothesis for Dedekind $\zeta$ functions.

| | B | C |
|---|---|---|
| Theorem | `GaussianFoundations.Main.riemann` | `NumberField.riemannHypothesis` |
| Object | The $\zeta$ function. The same theory also treats Hecke $L$-functions | The Dedekind $\zeta$ function of any number field |
| Central inequality | `Curve.bezout` and `WeilBound` | `CastelnuovoSeveri` |
| Closest proof for curves | Stepanov–Bombieri | Weil |
| Parts that import it | Stages 2 and later of B | The proofs of purity and integrality in C, and others |

The proof in C imports none of the files in `Foundations`. The Riemann hypothesis for ζ in the Mathlib formulation, which is among the 29 theorems, rests on the proof in B. The proof in C is of the same lineage as the one released in December 2026 by Alpöge and others. It derives an analogue of the Castelnuovo–Severi inequality used in Weil's proof from two estimates of a height ([the methods of the proofs announced in 2026](/background/proofs-of-rh-2026/#高さを-2-通りに評価する方法12-月alpöge-ら)).

## Relation to the Taylor–Wiles method

The following parts are related to [the Taylor–Wiles method](/background/taylor-wiles/).

- The proof of automorphy of tensor products uses automorphy lifting at the stage where auxiliary pairs of automorphic representations are constructed, and then proceeds by converse theorems [[Saha26, §2.2]](/references/#saha26).
- The direction from a geometric $\rho$ to an automorphic representation combines purity, estimates for twists, converse theorems and descent [[Saha26, §5.1]](/references/#saha26).
- The folder `ArtinConjecture` has parts named `PatchedComplexes` and `Selmer`. The names suggest that a patching method is used.

## What is not yet understood

- **How A is proved**: Its main theorems depend on about 35,000 files, more than B. The folder names suggest that automorphy lifting and trace formulas are used.
- **The core of the proofs of stages 2 to 5**: What form the intersection bound of stage 1 takes for cusp forms.
- **The role of the "shtukas" in stage 4**: The theorem of stage 4 is derived from the existence of structures called `Shtukas`. These package a theory of intersections, and their definition differs from that of Drinfeld's shtukas ([Shtukas](/background/shtukas/)).
- **How the two proofs in B and C are related**: Both bound a sum over primes from one side. It is unclear how far the intersection bound in B and the height bound in C are the same argument.

## Other theorems

Among the 29 theorems, the section conjecture is proved in `AnabelianGeometry` and the $p$-curvature conjecture in `PCurvature`. The proof of the $p$-curvature conjecture imports the `Foundations` of B.
