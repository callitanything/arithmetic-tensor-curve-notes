---
title: "Theorems claimed in constantterm/gln"
---

The file `Challenge.lean` of [[constantterm26]](/references/#constantterm26) (37,779 lines) places 29 theorems in the namespace `Results`. Five of them restate or combine others, so 24 are independent in content. At the center are the following four claims, for an arbitrary number field $F$ and arbitrary rank $n$.

1. **Langlands correspondence**: Algebraic automorphic representations and geometric $\ell$-adic representations correspond bijectively, in both directions.
2. **Functoriality**: Between products of restrictions of scalars of $\mathrm{GL}_n$, automorphic representations can be transferred along $L$-homomorphisms ([definition](/background/automorphic-and-galois/#langlands-双対群と関手性)).
3. **Ramanujan conjecture**: Unitary cuspidal automorphic representations are tempered at every place.
4. **Grand Riemann hypothesis**: All zeros of standard $L$-functions and of Rankin–Selberg $L$-functions lie on the critical line ([Kinds of Riemann hypothesis](/background/riemann-hypotheses/)).

The terms are explained in [Automorphic and Galois representations](/background/automorphic-and-galois/).

## Content of the main theorems

Let $F$ be a number field, $G_F$ its absolute Galois group and $\ell$ a prime, and fix an isomorphism of fields $\iota:\overline{\mathbb Q}_\ell\simeq\mathbb C$. Line numbers in parentheses give the position of the definition in `Challenge.lean`.

### Reciprocity (the Langlands correspondence)

`AdicReciprocity` (line 23721) claims a bijection between the following two sets.

- Isomorphism classes of semisimple geometric $\ell$-adic representations $\rho:G_F\to\mathrm{GL}_n(\overline{\mathbb Q}_\ell)$. Here **geometric** means continuous, unramified outside finitely many places, and de Rham at the places above $\ell$.
- Isomorphism classes of $L$-algebraic isobaric sums $\Pi$ (formal direct sums of cuspidal automorphic representations) of rank $n$.

The condition defining the correspondence is that, at all but finitely many places $v$, the characteristic polynomial of the geometric Frobenius $\Phi_v$ agrees with that of the Satake parameters $A_v(\Pi)$.

$$
\iota\det(X-\rho(\Phi_v))=\det(X-A_v(\Pi))
\qquad\text{(1)}
$$

The representation $\rho$ is irreducible if and only if $\Pi$ is cuspidal. There is no hypothesis that $F$ is totally real or CM, that the Hodge–Tate weights are distinct, or that the representation is self-dual. The corresponding Weil–Deligne representations are claimed to agree at every finite place, including those above $\ell$ [[Saha26, Theorem 5.2]](/references/#saha26).

### The Ramanujan conjecture

`Ramanujan` (line 23632) claims that, for every $n$ and every unitary cuspidal automorphic representation $\pi$ of $\mathrm{GL}_n(\mathbb A_F)$, $\pi$ is tempered at every place and its Satake parameters at unramified places all have absolute value $1$. For Maass forms over $\mathbb Q$, Selberg's eigenvalue conjecture $\lambda\ge 1/4$ follows.

### The Grand Riemann hypothesis

`GrandRiemann` (line 23636) claims, for unitary isobaric sums and pairs of them, the analytic continuation and functional equation of the completed $L$-function, and that after removal of the poles all zeros lie on $\mathop{\mathrm{Re}}s=1/2$. The last conjunct of the theorem `riemann_hypothesis_standard_and_pairs` (line 37634), which contains `GrandRiemann`, is the Riemann hypothesis for ζ as defined in Mathlib, `_root_.RiemannHypothesis`.

### The strong Artin conjecture

`StrongArtin` (line 23645) claims that every continuous complex representation $r:G_F\to\mathrm{GL}_n(\mathbb C)$ has a corresponding isobaric sum, which is cuspidal if and only if $r$ is irreducible. The image is characterized by the condition that the parameters at archimedean places are trivial on $\mathbb C^\times$.

### Equivalent conditions of Fontaine–Mazur type

The conjecture itself is explained in [Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/).

`Challenge.lean` contains three propositions named `FontaineMazur`. The one at line 33872 gives equivalent conditions for coming from a variety, in the case of Frobenius weight 1 and Hodge–Tate weights 0 and 1. The two that treat the general case (lines 25646 and 31282) do not claim that a representation comes from a variety. For a semisimple continuous $\rho$, these two state mainly that the following conditions are equivalent.

- $\rho$ is geometric.
- $\rho$ corresponds to an $L$-algebraic isobaric sum.
- $\rho$ belongs to a compatible system of representations over all primes $\ell'$.
- Each irreducible component satisfies, up to Tate twist, arithmetic conditions (integrality and purity).

This is an equivalence between Galois and automorphic representations. A correspondence with motives is claimed only for Hodge–Tate weights 0 and 1.

**Hodge–Tate weights 0 and 1** (`FontaineMazurWeightsZeroOne`, line 29367): If all Hodge–Tate weights of an irreducible geometric $\rho$ are 0 or 1, then one of the following holds.

1. The image of $\rho$ is finite (an Artin motive).
2. The image becomes finite after twisting $\rho$ once by the cyclotomic character (a Tate twist of an Artin motive).
3. $\rho$ arises from the first cohomology of an abelian variety.

## All 29 theorems

The "Basis" column gives the source of the "Content" column.

- **Definition**: The Lean definitions of the main conjuncts.
- **Survey**: The theorem of [[Saha26]](/references/#saha26) with the number shown.
- **Name**: Inferred from the names of the theorem and its conjuncts. The exact content has not been checked.

### The Langlands correspondence and functoriality

| Line | Theorem | Content | Basis |
|---|---|---|---|
| 37621 | `words` | Setup of the terms: existence and uniqueness of the local Langlands correspondence for $\mathrm{GL}_n$, multiplicity one, comparison of period rings, and others | Definition (local correspondence), name |
| 37672 | `automorphic_to_galois` | From automorphic to $\ell$-adic representations. The correspondence `AdicReciprocity` in both directions, local-global compatibility | Definition |
| 37661 | `galois_to_automorphic` | Geometric $\ell$-adic representations are automorphic, and pure if irreducible | Definition |
| 37658 | `functoriality_all_representations` | Functoriality between products of restrictions $\mathrm{Res}_{F'/F}\mathrm{GL}_n$, and lifts along representations of the $L$-group | Survey 2.1 |
| 37639 | `base_change_induction_strong_artin` | Base change, automorphic induction, strong Artin conjecture, descent | Definition |
| 37650 | `cusp_forms_equiv_irreducible_representations` | Existence of the global Langlands group, and the correspondence between its representations and automorphic forms | Survey 1.1 |
| 37627 | `cusp_forms_are_covers` | Cusp forms are obtained from unitary representations of groups attached to "covers" | Definition (first conjunct) |

### Analytic properties of automorphic forms

| Line | Theorem | Content | Basis |
|---|---|---|---|
| 37630 | `ramanujan_selberg` | Generalized Ramanujan conjecture, Selberg's eigenvalue conjecture | Definition |
| 37634 | `riemann_hypothesis_standard_and_pairs` | Grand Riemann hypothesis for standard $L$-functions and $L$-functions of pairs, and the Riemann hypothesis for ζ in Mathlib | Definition |
| 37664 | `riemann_hypothesis_automorphic_and_sato_tate` | Grand Riemann hypothesis for $L$-functions of functorial lifts, generalized Sato–Tate | Survey 3.2, 6.1, 6.3 |
| 37647 | `eigenvalue_one_quarter_implies_artin` | Algebraicity of the Hecke eigenvalues of Maass forms with eigenvalue $1/4$, and the corresponding Artin representations | Definition (algebraicity), survey 4.2 |
| 37770 | `arthurForm` | Ramanujan conjecture of Arthur type for split reductive groups | Name |
| 37775 | `genericTempered` | Temperedness for split reductive groups in the generic case of Iwahori type | Name |

### Galois representations and motives

| Line | Theorem | Content | Basis |
|---|---|---|---|
| 37643 | `purity_and_riemann_hypothesis` | Functional equation of the $L$-functions of pure Galois representations, and the Riemann hypothesis for these $L$-functions | Survey 5.3, 5.5 |
| 37677 | `arithmetic_representations_de_rham` | The de Rham property from conditions on Frobenius, equivalent conditions of Fontaine–Mazur type | Definition (in part), survey 5.3 |
| 37681 | `weight_monodromy_theorem` | Weight–monodromy conjecture over number fields and $p$-adic fields | Survey 5.4 |
| 37684 | `artin_type_implies_artin` | Finiteness of the image of Galois representations whose Hodge–Tate weights are all 0 (the condition in Lean is that the inertia groups above $\ell$ have finite image), and the correspondence between automorphic forms of Artin type and Artin representations | Definition (finiteness), survey 4.3 |
| 37686 | `weights_zero_one_iff_abelian_varieties` | Pure irreducible representations of Frobenius weight 1 with Hodge–Tate weights 0 and 1 arise from abelian varieties | Survey 5.7 |
| 37692 | `hasse_weil_smooth_proper` | Automorphy and functional equation of the Hasse–Weil $L$-functions of smooth proper schemes, and the Riemann hypothesis for these $L$-functions | Survey 5.6 |

### The section conjecture and the $p$-curvature conjecture

| Line | Theorem | Content | Basis |
|---|---|---|---|
| 37699 | `section_conjecture_theorem` | Grothendieck's section conjecture for hyperbolic curves over number fields (proper, open, birational), "anabelian reciprocity" | Definition (the hypotheses), survey 8.1, 8.2 |
| 37725 | `p_curvature_theorem` | The Grothendieck–Katz $p$-curvature conjecture | Definition |

The claim of `p_curvature_theorem` concerns integrable connections on a smooth integral scheme over a field of characteristic 0: the $p$-curvature vanishes for almost all primes if and only if the connection becomes trivial on a finite étale covering.

### Properties of objects constructed in the proof

The next three are not classical conjectures. They state properties of objects constructed in the proof.

| Line | Theorem | Content | Basis |
|---|---|---|---|
| 37753 | `points_are_zeros_definition` | The multiplicities of the eigenvalues of an operator on a certain $H^1$ equal the orders of the zeros of the completed $\zeta$ function | Definition (in part) |
| 37755 | `shtukas_definition` | Existence of a "shtuka" attached to a Galois representation | Definition (beginning) |
| 37757 | `periodRings` | Construction of the period rings of $p$-adic Hodge theory | Name |

How the "shtuka" of `shtukas_definition` is related to Drinfeld's shtukas over function fields is discussed in [Where shtukas appear](/constantterm-gln/codebase/#shtuka-の場所).

### Restatements and combinations of other theorems

| Line | Theorem | Composed of |
|---|---|---|
| 37730 | `ramanujan` | `ramanujan_selberg` |
| 37732 | `riemannForMotives` | `purity_and_riemann_hypothesis`, `galois_to_automorphic`, `hasse_weil_smooth_proper` |
| 37734 | `automorphyOfMotives` | `galois_to_automorphic`, `hasse_weil_smooth_proper` |
| 37736 | `grandRiemann` | `riemann_hypothesis_standard_and_pairs`, `riemann_hypothesis_automorphic_and_sato_tate` |
| 37738 | `eigenvalueOneQuarter` | `eigenvalue_one_quarter_implies_artin`, `artin_type_implies_artin` |

## Riemann hypotheses in the proof

[[constantterm26]](/references/#constantterm26) contains the following theorems, which concern different objects. Parts B and C are distinguished in [Proof strategy of constantterm/gln](/constantterm-gln/strategy/).

| Object | Lean theorem | Part |
|---|---|---|
| $\zeta$ function (`RiemannHypothesis` in Mathlib) | `GaussianFoundations.Main.riemann` | B |
| Hecke $L$-functions of any number field | `GaussianFoundations.Main.hecke` | B |
| Dedekind $\zeta$ function of any number field | `NumberField.riemannHypothesis` | C |
| $L$-functions of cusp forms on $\mathrm{GL}_2$ and of their symmetric powers | `RankTwoForms.Main.riemann_hypothesis_gl2_cusp_forms` | B |
| Standard $L$-functions of cusp forms on $\mathrm{GL}_n$ ($n\ge2$) | `FormsOfAllRanks.Main.riemannHypothesis` | B |
| Automorphic $L$-functions and $L$-functions of pairs (Grand Riemann hypothesis) | `Results.riemann_hypothesis_standard_and_pairs` | A, B and C combined |
| $L$-functions of pure Galois representations | `Results.purity_and_riemann_hypothesis` | A, B and C combined |

Only the first of these theorems uses the Mathlib definition as it stands.

## Claims not included in the 29 theorems

- **Langlands correspondence for general reductive groups**: Reciprocity is claimed for $\mathrm{GL}_n$. Functoriality covers products of $\mathrm{Res}_{F'/F}\mathrm{GL}_n$. As far as we could check, functoriality between arbitrary reductive groups is not included.
- **Full correspondence with motives**: That geometric $\ell$-adic representations arise from algebraic varieties (the full Fontaine–Mazur conjecture) is claimed only for Hodge–Tate weights 0 and 1 ([Equivalent conditions of Fontaine–Mazur type](#fontainemazur-型の同値条件)).
- **The abc, Zilber–Pink and Mumford–Tate conjectures**: The repository has folders with proofs of these, but they are not among the 29 theorems. Third-party checks cover only the claims in `Challenge.lean`.

## Overlap with variants of the Langlands correspondence

Among the [variants of the Langlands correspondence](/history/variants/), the following overlap with the 29 theorems.

- **Local fields**: The theorem `words` has a conjunct `LLC` (lines 8004 and 8289 of `Challenge.lean`) that contains the existence and uniqueness of the correspondence for $\mathrm{GL}_n$ over local fields obtained as completions of number fields. This formalizes a known theorem. The claim of the global Langlands correspondence is stated using this correspondence `rec`.
- **Arthur's conjectures**: There is a theorem named `arthurForm`. Judging from the name, it appears to be a Ramanujan conjecture of Arthur type for split reductive groups.
- **Others**: We have found no claim among the 29 theorems about function fields, geometric Langlands, $p$-adic Langlands or relative Langlands.

## Status of the Lean checks

The following is taken from [[SutherlandGLn26]](/references/#sutherlandgln26), as updated on December 31, 2026, at 23:42 UTC.

| Item | Content |
|---|---|
| Target | Commit `2e2c0bfdd88e`, 129,496 Lean files, 18,164,373 lines |
| Environment | Lean v4.34.1 and Mathlib of the same version number |
| Axioms allowed | `propext`, `Classical.choice`, `Quot.sound` |
| Result | Of 8 checks, 6 passed. The other 2 gave no verdict because the output exceeded the capacity of the checker. None was rejected |

The occurrences of `sorry` in `Challenge.lean` come from a format in which the proofs are placed in a separate module (`Results.All`). They are not gaps in the proof.

**What these checks do not show**: The claims are written in terms of 37,779 lines of the author's own definitions built on top of Mathlib. Sutherland states explicitly: "Whether they say what their names suggest is a separate question, which these checks do not answer." The exception is the Riemann hypothesis for ζ, which uses the Mathlib definition as it stands. None of the custom definitions enters into the meaning of that claim.

As of December 31, 2026, the press coverage and the reports of checks ([[Howlett26]](/references/#howlett26), [[Constantin26]](/references/#constantin26), [[SutherlandGLn26]](/references/#sutherlandgln26)) contain no judgment by a named expert on whether the definitions are faithful. In a reading done with AI while preparing these notes, the definitions of automorphic representations and of the local correspondence were judged standard for three claims: the Grand Riemann hypothesis, the Ramanujan conjecture, and the passage from automorphic to Galois representations. The definition of de Rham representations, on the other hand, differs from the usual one, and its agreement with the usual definition is claimed separately within `words`.

## Version to which the line numbers refer

Line numbers refer to the `Challenge.lean` whose SHA-256 begins with `7192667d`. Versions `2e2c0bfdd88e` and `9924a353b78b` differ only in the README [[Saha26, §1.1]](/references/#saha26).
