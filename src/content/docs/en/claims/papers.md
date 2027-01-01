---
title: "Theorems claimed in the papers"
---

The OpenAI series "The arithmetic tensor curve" (released December 31, 2026, 39 main papers) claims to construct an **arithmetic tensor curve** $\mathcal C_F$ for every number field $F$ and to deduce from it the Langlands correspondence for $\mathrm{GL}_n$ and other results. The five central claims are as follows.

1. **Construction of the arithmetic tensor curve**: There is a quotient stack $\mathcal C_F$ on which places appear as closed orbits or fixed points, with symmetry group $Z_F=\mathbb R\times K_F$.
2. **Langlands correspondence**: Unitary cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_F)$ correspond bijectively to $n$-dimensional irreducible unitary representations of $Z_F$, so that $Z_F$ is a global Langlands group.
3. **Ramanujan conjecture**: Unitary cuspidal automorphic representations are tempered at every place.
4. **Grand Riemann hypothesis**: All zeros of standard and Rankin–Selberg $L$-functions lie on the critical line.
5. **Correspondence with Galois representations**: Irreducible geometric $\ell$-adic representations correspond bijectively to $L$-algebraic cuspidal automorphic representations.

Some claims are stated in papers written in natural language, others are formalized in Lean. The two sets do not coincide, so these notes treat them separately.

| Page | Subject |
|---|---|
| This page | Claims of the OpenAI papers |
| [Claims formalized in Lean](/claims/lean-openai/) | Claims of OpenAI's Lean code, and how they differ from the papers |
| [Theorems claimed in constantterm/gln](/constantterm-gln/claims/) | Claims of the anonymous work [[constantterm26]](/references/#constantterm26), which consists of Lean code only, without a paper |

The terms are explained in [Automorphic and Galois representations](/background/automorphic-and-galois/).

## The main theorems

### The Langlands correspondence

Let $\pi$ be a unitary cuspidal automorphic representation of $\mathrm{GL}_n(\mathbb A_F)$. There is an $n$-dimensional irreducible unitary representation $P_\pi$ of $Z_F$ attached to it, and $\pi\mapsto P_\pi$ is a bijection on isomorphism classes [[TensorCurveVIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveviii26).

The stabilizer of a point of $\mathcal C_F$ corresponding to a finite place $v$ is isomorphic to $W_{F_v}\times\mathrm{SU}(2)$. The restriction of $P_\pi$ to this group is the parameter of $\pi_v$ under the local Langlands correspondence. At an archimedean place one restricts to $W_{F_v}$.

No algebraicity is assumed of $\pi$, so Maass forms are included.

### The algebraic case and Galois representations

There are bijections between the following three sets of isomorphism classes [[TensorCurveVIII26, Theorem 18.1]](/references/#tensorcurveviii26).

```mermaid
flowchart LR
  U["Irreducible geometric<br/>ℓ-adic Galois representations"] <-->|"Paper VI"| R["Irreducible representations of Z_F<br/>algebraic at archimedean places"]
  R <-->|"Paper VIII"| A["L-algebraic cuspidal<br/>automorphic representations"]
```

Here $F$ is an arbitrary number field, and the Hodge–Tate weights are not assumed to be distinct. The local Weil–Deligne representations agree at every finite place, including those above $\ell$.

### The Ramanujan conjecture and the Grand Riemann hypothesis

Both follow from the argument that constructs a unitary representation of $Z_F$ from $\pi$ [[TensorCurveVII26, Theorems 1.1 and 1.2]](/references/#tensorcurvevii26).

- The Satake parameters at an unramified place are eigenvalues of a unitary operator, so they have absolute value 1.
- The completed $L$-function of $\pi$ equals the $L$-function of this representation of $Z_F$, whose zeros have real part $1/2$ by Papers I and IV. The zeros can also be expressed as eigenvalues of the generator of the flow on harmonic forms on $\mathcal C_F$.

## List of theorems

The "Lean" column shows whether a Lean statement has been released for third parties to check against. "Partial" means that its scope is narrower than that of the claim in the paper ([details of the differences](/claims/lean-openai/#照合用の主張)).

### The arithmetic tensor curve and the global Langlands group

| Content | Paper | Lean |
|---|---|---|
| The arithmetic tensor curve $\mathcal C_F$, its closed orbits, and the coverings corresponding to field extensions | I, Theorems 1.2 and 21.1 | No. The proof files contain a different definition |
| Stabilizers of points are local Langlands groups | III, Theorem 1.1 | No |
| Existence of the global Langlands group, and the correspondence of representations | VIII, Theorems 1.1 and 1.2 | Partial |
| The group $Z_F$ does not depend on the choices in the construction | X, Theorem 1.1 | No |
| The kernel of $Z_F\to W_F$ is a product of simply connected compact simple groups | X.A, Theorem 1.1 | No |

### Automorphic forms

| Content | Paper | Lean |
|---|---|---|
| The Riemann hypothesis for $L$-functions of Hecke characters, and a self-adjoint operator whose eigenvalues are the imaginary parts of the zeros | II, Theorem 1.2 | Partial |
| The Grand Riemann hypothesis for $\mathrm{GL}_n$ (including Rankin–Selberg $L$-functions) | VII, Theorems 1.1 and 11.1 | Partial |
| The Ramanujan conjecture for $\mathrm{GL}_n$, Selberg's eigenvalue conjecture | VII, Theorem 1.2 and Corollary 10.3 | Yes for the Ramanujan conjecture |
| Functoriality between products of $\mathrm{GL}_n$, base change, automorphic induction | VIII, Theorem 1.3 | Partial |
| The strong Artin conjecture | VIII, Corollary 16.4 | Partial |
| The Ramanujan conjecture for representations in the discrete spectrum of a reductive group that are generic at some quasi-split place | XXI, Theorem 1.3 | No |
| Functoriality to quasi-split groups whose dual group is of types A–D and $G_2$ | XXII, Theorem 1.1 | No |

### Galois representations and motives

| Content | Paper | Lean |
|---|---|---|
| The correspondence between geometric Galois representations and algebraic cuspidal automorphic representations | VI, Theorem 1.1; VIII, Theorem 18.1 | Partial |
| The weight–monodromy conjecture, semisimplicity of Frobenius | V, Theorems 1.1 and 1.2 | Partial |
| The functional equation of Hasse–Weil $L$-functions of smooth proper varieties, and the Riemann hypothesis for these $L$-functions | VI, Theorem 1.2 and Corollary 113.3 | Partial |
| The part of the Bloch–Kato conjecture on orders of vanishing | XIII, Theorem 1.1 | Partial |
| The Fontaine–Mazur conjecture for representations unramified above the coefficient prime | XIII, Theorem 2.5; XVII, Proposition 2.5 | Yes |
| The Fontaine–Mazur conjecture for Hodge–Tate weights 0 and 1 | XVII, Theorem 1.1 | No |
| Recovery of heights of rational points on abelian varieties as inner products of harmonic forms | XIV, Theorem 1.1 | No |

### Other results

| Content | Paper |
|---|---|
| Comparison of the Hecke action on the cohomology of locally symmetric spaces for $\mathrm{GL}_n$, including torsion, with Galois parameters | XXV–XXVIII |
| Euler's constant $\gamma$ is transcendental over the ring of periods. In particular, $\gamma$ is a transcendental number | XXIX, Corollary 131.2 |

## The papers compared with the two bodies of Lean code

| Item | OpenAI papers | OpenAI Lean code | [[constantterm26]](/references/#constantterm26) (Lean code) |
|---|---|---|---|
| The Riemann hypothesis for ζ | Used as an input (from a separate manuscript [[ERH26]](/references/#erh26)) | Claims a proof. It is not among the reference statements as a separate item | Claims a proof |
| The Grand Riemann hypothesis for $\mathrm{GL}_n$ | Claim a proof for completed $L$-functions | Claims a proof for $L$-functions with finitely many places removed | Claims a proof for completed $L$-functions, together with the functional equation |
| The Ramanujan conjecture for $\mathrm{GL}_n$ | Claim a proof at all places | Claims a proof at all places | Claims a proof at all places |
| Correspondence between cuspidal automorphic representations and representations of a group | Local parameters agree at all places | Agreement at unramified places | The group is one attached to a "covering" |
| Correspondence with Galois representations | Weil–Deligne representations agree at all finite places | At ramified places, only a criterion for isomorphism | Said to agree at all finite places [[Saha26]](/references/#saha26) |
| Construction of a space attached to a number field | Claimed | In the proof files, not in the reference statements | `Curve` is in the proof files |
| Orders of vanishing in the Bloch–Kato conjecture | Includes the case of mixed Frobenius weights | The case of Frobenius weight $-1$ | Not found among the 29 main theorems |
| The section conjecture, the $p$-curvature conjecture | Not found | Not found | Claims a proof |
| General reductive groups | Functoriality to quasi-split groups whose dual group has simple factors of types A–D and $G_2$, a multiplicity formula for all connected reductive groups (with undetermined weights in types $F_4$ and $E$), and criteria for temperedness | No | Temperedness for split groups, among other results |

## Problems the OpenAI series leaves open

- **Uniqueness of the arithmetic tensor curve**: $\mathcal C_F$ depends on the choice of auxiliary data called a tensor price. It is not known whether another choice gives an equivalent $\mathcal C_F$, including the flow, sections and degrees [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26).
- **The general Fontaine–Mazur conjecture**: For Hodge–Tate weights other than 0 and 1, only some cases are treated [[TensorCurveGuide26, §4.1]](/references/#tensorcurveguide26).
- **Groups of types F4 and E**: Strict transfer (a functorial lift that preserves local parameters at all places) to all quasi-split groups is equivalent to two unproved assertions about split $E_8$ [[TensorCurveGuide26, §5.4]](/references/#tensorcurveguide26).
- **Comparison with local geometry**: There is no comparison between a neighborhood of $p$ in $\mathcal C_{\mathbb Q}$ and the Fargues–Fontaine curve [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26).

## Status of assessment

As of January 1, 2027, we have found no report of an assessment by mathematicians or of peer review. The README of the repository describes the manuscripts as raw research data rather than finished papers.

The following three questions are distinct. The table gives the status of each for the two bodies of work.

| Question | OpenAI series | [[constantterm26]](/references/#constantterm26) |
|---|---|---|
| Does the proof pass the Lean check? | No report of a third-party check has been found | Of eight kinds of third-party check, six passed and two gave no verdict [[SutherlandGLn26]](/references/#sutherlandgln26) |
| Do the formalized statements express the conjectures whose names they carry? | Not settled | The Riemann hypothesis for ζ uses the definition in Mathlib. The others are not settled |
| Do humans understand the proof? | No peer review or expert assessment has been found | There is a survey of the content of the theorems [[Saha26]](/references/#saha26). Expositions of the proof include [[Rubinstein27]](/references/#rubinstein27), written mainly by AI |

The Lean checks are discussed further in [Claims formalized in OpenAI's Lean code](/claims/lean-openai/#検査の状況).
