---
title: "Structure of the Lean code of constantterm/gln"
---

[[constantterm26]](/references/#constantterm26) consists of 129,497 Lean files, including `Challenge.lean` at the root. Definitions and theorems on one subject are spread over several folders. The Riemann hypotheses are in different places for different objects, and the shtukas in different places for the different definitions. This page describes the contents of the folders and the locations of the main concepts.

The mathematical course of the proof is described in [Proof strategy of constantterm/gln](/constantterm-gln/strategy/), and the content of the claims in [Theorems claimed in constantterm/gln](/constantterm-gln/claims/).

## Points to note when reading

- **There is no explanatory text**: The version used here, `2e2c0bfdd88e`, has no README (the next version, `9924a353b78b`, adds one that lists the claims in a few lines), and there is not a single Lean docstring. The intent of a concept has to be inferred from its definition and its use.
- **Claims and proofs are in different places**: The claims are collected in the single file `Challenge.lean`, and the proofs are in `Results`. `Challenge.lean` copies the definitions needed for the claims from the various folders, which is why the same definition occurs in two places.
- **Folder names differ from namespaces**: For example, the namespace of `GaussianModel/Foundations` is `GaussianFoundations`.
- **Different definitions share a name**: Names such as `Shtuka`, `Curve`, `Ramanujan` and `RiemannHypothesis` can be told apart only by their namespaces.

## Files to open first

| Purpose | File |
|---|---|
| Read the claims | `Challenge.lean` from line 37,621 on (the 29 theorems) |
| See which parts a theorem is derived from | `Results/Main.lean`, `Results/Definitions.lean`, `Results/Beyond.lean` |
| Read a proof from the beginning | `GaussianModel/Foundations/RiemannHypothesisAndCodes.lean` (the Riemann hypothesis for ζ. It depends on 649 files, few among the main theorems) |
| Entry to part A | `heads` in `ArtinConjecture/AllFields/EveryField/Main.lean` |
| Entry to part C | `Reciprocity/FontaineMazur/Character/Main.lean`, `GaussianModel/AbcAndZeta/Zeta/RiemannHypothesis/Main.lean` |

In many folders `Statement.lean` contains the definitions of the claims and `Main.lean` the main theorem. These two are a good place to start in an unfamiliar folder.

## Top-level folders

| Folder | Files | Content | Part |
|---|---|---|---|
| `AnabelianGeometry` | 42,847 | Section conjecture, anabelian geometry | Other |
| `GaussianModel` | 26,908 | From the Riemann hypothesis for ζ to the theory of covers | B (`AbcAndZeta` is C) |
| `ArtinConjecture` | 24,666 | Strong Artin conjecture, automorphic induction, base change | A |
| `AutomorphicForms` | 7,839 | Connects the results of A and B | A, B and C combined |
| `Functoriality` | 6,318 | Local Langlands correspondence, trace formulas, functoriality | A |
| `AbcConjecture` | 5,183 | abc conjecture | Outside the 29 theorems |
| `Reciprocity` | 5,016 | `RegularWeight` is A, `FontaineMazur` is C, and `AllWeights` is the proof of the correspondence in both directions | A, C |
| `AlgebraicGeometry` | 2,747 | Foundations of scheme theory, resolution of singularities | Shared |
| `AbelianVarieties` | 2,470 | Mumford–Tate conjecture, isogeny estimates | Shared |
| `Results` | 1,742 | Final stage of the proofs of the 29 theorems | A, B and C combined |
| `Motives` | 1,235 | Representations of Frobenius weight 1 and abelian varieties, `ShtukaOf` | Other |
| `ZilberPink` | 939 | Zilber–Pink conjecture | Outside the 29 theorems |
| `ForMathlib` | 767 | General lemmas missing from Mathlib | Shared |
| `PCurvature` | 659 | The $p$-curvature conjecture | Other |
| `PadicHodgeTheory` | 160 | Period rings, de Rham representations | Shared |

Library names in `lakefile.toml` such as `s0_L0` group files by compilation settings and do not correspond to mathematical divisions.

## Inside GaussianModel

The folders are listed roughly in the order in which the proof proceeds.

| Folder | Main namespace | Content |
|---|---|---|
| `Foundations` | `GaussianFoundations` | Theory of `World`, `Code` and `Curve`. Riemann hypothesis for ζ and for Hecke $L$-functions |
| `MaassForms` | `Maass` | First application to Maass forms |
| `RankTwo` | `RankTwoForms` | Riemann hypothesis and Ramanujan conjecture for $\mathrm{GL}_2$ |
| `Ramanujan` | `RamanujanBound` | Ramanujan conjecture for $\mathrm{GL}_n$ |
| `AllRanks` | `Grand` (the claims are in `FormsOfAllRanks`) | Riemann hypothesis for standard $L$-functions of $\mathrm{GL}_n$ |
| `TensorProducts` | `GaussianTensorProducts` | Riemann hypothesis for tensor product $L$-functions over $\mathbb Q$ |
| `SteinbergRankThree`, `SteinbergForms` | Same names | Forms with a place of Steinberg type |
| `LanglandsGroup` | `LanglandsGroupTheory` | Groups attached to covers |
| `FormsAsCovers` | `FormsAsCovers` | Cusp forms come from representations of covers |
| `FiniteCovers` | `FiniteCoverTheory` | Purity, algebraicity, construction of $\ell$-adic representations |
| `Cohomology`, `Varieties`, `Arakelov` | `GaussianCohomology`, `GaussianVarieties`, `Arakelov` | Cohomology of varieties, and archimedean places |
| `QuaternionForms`, `ArthurParameters`, `RationalPoints`, `Corollaries` | Same names for the first two, then `GaussianFoundations`, `ModelCorollaries` | Individual applications |
| `AbcAndZeta` | `ModP`, `FiltrationCone` and others | A separate proof of the Riemann hypothesis for Dedekind $\zeta$ functions (part C) |

## Where the Riemann hypotheses are

Each object is treated in its own folder. The last two rows assemble these results into the Grand Riemann hypothesis.

| Object | Theorem | File |
|---|---|---|
| ζ | `GaussianFoundations.Main.riemann` | `GaussianModel/Foundations/RiemannHypothesisAndCodes.lean` |
| Hecke $L$-functions of any number field | `GaussianFoundations.Main.hecke` | Same file |
| Dedekind $\zeta$ function of any number field (the separate proof in part C) | `NumberField.riemannHypothesis` | `GaussianModel/AbcAndZeta/Zeta/RiemannHypothesis/Main.lean` |
| Cusp forms on $\mathrm{GL}_2$ | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | `GaussianModel/RankTwo/Main.lean` |
| Forms on division algebras with a place of Steinberg type | `SteinbergForms.claims` | `GaussianModel/SteinbergForms/Main.lean` |
| Cusp forms on $\mathrm{GL}_n$ ($n\ge2$) | `FormsOfAllRanks.Main.riemannHypothesis` | `GaussianModel/AllRanks/Main.lean` |
| Tensor products of cusp forms over $\mathbb Q$ | `GaussianTensorProducts.Main.riemannHypothesis` | `GaussianModel/TensorProducts/Main.lean` |
| Pure $\ell$-adic representations | `riemannHypothesisForPureRepresentations` | `Reciprocity/FontaineMazur/Character/Main.lean` |
| Isobaric sums and pairs of them | `grand_riemann_hypothesis_holds` | `Results/Clauses/LFunctions/GrandRiemannHypothesis/Main.lean` |
| Functorial lifts | `grandRiemann` | `Results/AllFields/SatoTate/GrandRiemannTheorem.lean` |

- The theorems of part B ($\mathrm{GL}_2$, $\mathrm{GL}_n$, tensor products, Steinberg type) import the files on ζ and Hecke $L$-functions in `Foundations`. The theorem on pure $\ell$-adic representations does not import them. It imports the separate proof in part C.
- The `riemannHypothesis` in `GaussianModel/Cohomology/Weil/Zeta.lean` is a claim about projective varieties over finite fields (part of the Weil conjectures). It does not concern $L$-functions of number fields.
- The `SmoothCurve.riemann` in `GaussianModel/Foundations/Moduli/Main.lean` is a theorem of the form: given a structure `SmoothCurve`, the Riemann hypothesis for ζ follows.

## Where shtukas appear

The string "shtuka" occurs in 2,357 files. The definitions fall into several different structures. The usual definition of a shtuka is given in [Shtukas](/background/shtukas/).

### Content of the main structures

| Name | Content | Use |
|---|---|---|
| `Grand.Shtukas` | For rank $r$, an intersection theory of dimension $2r$ with a sign condition of Hodge index type | Proof of the Riemann hypothesis for $L$-functions of cusp forms and of `cusp_forms_are_covers` |
| `ShtukaOf` | A family of lattices indexed by real numbers, attached to a Galois representation | The claim of `shtukas_definition` |
| `ShtukaCondition` | A family of filtrations indexed by positive real numbers, with legs and types of modification | Only a definition. There is no theorem on existence or classification |
| `Carrier.Shtuka` | A local object given by matrices over Witt vectors and Frobenius | The argument about Arthur parameters |

The closest to Drinfeld's definition is the local `Carrier.Shtuka`, which is not a global object over a number field. `ShtukaCondition` can be read as using scaling by positive real numbers in place of Frobenius, with the failure of invariance concentrated at the legs. But it does not appear in `Challenge.lean`, and third-party checks do not cover it.

In footnote 6 of the 2026 lecture notes [[Scholze26]](/references/#scholze26), Scholze mentions that a proposed definition of shtukas over $\mathop{\mathrm{Spec}}\mathbb Z$ has appeared in [[constantterm26]](/references/#constantterm26), "resolving virtually all the questions mentioned above, via very heavy use of AI," and adds, "The relation to the contents of this course is not clear to me."

### Files containing the definitions

| Definition | File | Where used |
|---|---|---|
| `ShtukaCondition` | `Results/Clauses/Shtukas/Defs.lean` | Definition only. Not used in any theorem |
| `ShtukaOf` | `Motives/AbelianVarieties/Shtukas/Statement/RepresentationHasShtuka.lean` | `shtukas_definition`. The surrounding theory is used for the theorem on abelian varieties |
| `Grand.Shtukas` | `GaussianModel/AllRanks/Defs/Shtukas.lean` | Riemann hypothesis for $L$-functions of $\mathrm{GL}_n$, `cusp_forms_are_covers` |
| `Grand.Sht`, `leg₁`, `leg₂` | `GaussianModel/AllRanks/ShtukaField/` | A "function field" with two legs. Used in the construction of `Grand.Shtukas` above and in `FormsAsCovers` |
| `Cover.Shtukas` | `GaussianModel/FormsAsCovers/Cover/Main.lean` | Correspondence between cusp forms and covers |
| `Ambient.Shtuka` | `GaussianModel/ArthurParameters/AmbientVariety/Defs.lean` | Theorems of Arthur type |
| `Carrier.Shtuka` | `GaussianModel/ArthurParameters/ShtukaModuli/ShtukaFamilies.lean` | Same as above. Closest to Drinfeld's definition |
| `Leaf.Shtuka` | `GaussianModel/SteinbergForms/Leaf/Defs.lean` | Forms of Steinberg type |

For following the proof of the Langlands correspondence, the important ones are `Grand.Shtukas` and `Grand.Sht` and what is built on them. In the claims of `Challenge.lean`, only `ShtukaOf` and its relatives appear.

## Definitions that share a name

| Name | Definition in part B | Examples of other definitions |
|---|---|---|
| `World` | `GaussianModel/Foundations/Defs/TensorSubobjectAxioms.lean` | `Reciprocity/RegularWeight/Statements/EndStatements/GaloisDefinitions.lean`, `Functoriality/SmallRank/Statements/AutomorphyLifting/GaloisModel.lean` |
| `Curve` | `GaussianModel/Foundations/Curve/Defs.lean` | More than 10 places, such as `AnabelianGeometry/TeichmullerForms/Defs.lean` |
| `Code` | `GaussianModel/Foundations/Defs/Code.lean` | `GaussianModel/RankTwo/Planes/Shadows/Defs.lean` |
| `Energy` | `GaussianModel/Foundations/Zeros/Energy.lean` | `Reciprocity/FontaineMazur/DeRham/Loss/Defs.lean` |
| `Ramanujan` (claim) | `GaussianModel/Ramanujan/Statement.lean` | The one corresponding to the claim in `Challenge.lean` is `Results/Clauses/AutomorphicForms/AbstractNumberField/Statement.lean` |

## How to find definitions and theorems

Running `git grep` at the root of the repository searches all of it quickly.

```bash
# Find a definition. Exclude Challenge.lean, which contains copies
git grep -nE "^(noncomputable )?(structure|class|def|abbrev) ([A-Za-z.]+\.)?Shtukas\b" -- '*.lean' ':!Challenge.lean'

# Find the folder of a namespace
git grep -l "^namespace Grand" -- '*.lean'

# Find the files that use a theorem
git grep -n "RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms" -- '*.lean'
```

If following the imports from file A does not reach B, the proof in A does not depend on B. If it does reach B, this does not mean that A actually uses it.
