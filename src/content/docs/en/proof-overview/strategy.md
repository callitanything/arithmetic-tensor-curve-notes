---
title: "Strategy of the proof"
---

This page describes the course of the proof in Papers I–VIII of the OpenAI series. These are the papers that claim to prove the Langlands correspondence, the Ramanujan conjecture and the Grand Riemann hypothesis for $\mathrm{GL}_n$. Papers IX and later are summarized in [Overview of the papers after the Langlands correspondence](/proof-overview/after-langlands/).

The proof first constructs the arithmetic tensor curve $\mathcal C_F$ and the global Langlands group $Z_F$. It then matches cuspidal automorphic representations and Galois representations, each in turn, with representations of $Z_F$. A representation of $Z_F$ can be viewed as an equivariant local system on $\mathcal C_F$, that is, a local system with an action of the flow. For the proof in [[constantterm26]](/references/#constantterm26), see [Proof strategy of constantterm/gln](/constantterm-gln/strategy/).

## Dependencies between the papers

```mermaid
flowchart TD
  ERH["Input: Riemann hypothesis for<br/>Dedekind ζ functions,<br/>holomorphy of Artin L-functions"] --> S
  P["Tensor price: a function measuring<br/>the complexity of tensors"] --> S["System of sections<br/>and markings (I)"]
  S --> D["Degree formula for sections (I)"]
  D --> C["Global Langlands group Z_F and<br/>arithmetic tensor curve (I, III)"]
  D --> H["Hilbert space of harmonic<br/>one-forms (II)"]
  C --> L["Zeros of L-functions of<br/>representations of Z_F (IV)"]
  H --> L
  C --> G["Algebraic representations and<br/>Galois representations (V, VI)"]
  L --> G
  G --> V["From cuspidal automorphic representations<br/>to representations of Z_F (VII)"]
  L --> V
  V --> R["Ramanujan conjecture,<br/>Grand Riemann hypothesis (VII)"]
  V --> E["Langlands correspondence<br/>and functoriality (VIII)"]
  G --> E
```

The figure shows only the main dependencies. Paper I also uses the degree formula of synthetic arithmetic cohomology [[SynCohI26]](/references/#syncohi26) and results of the manuscript [[EllipticRH26]](/references/#ellipticrh26) on $L$-functions of elliptic curves.

## The stages

| Stage | Input | Output | Papers |
|---|---|---|---|
| 1. System of sections | A tensor price satisfying a condition at the prime 2 | A category of "bundles" that can be evaluated at all places. Ranks and degrees are real numbers | I §2–§8 |
| 2. Degree formula | Spaces of sections with vanishing conditions | The multiplicity $m_\rho(t)$ for each representation, a nonnegative integer | I §9–§15 |
| 3. Arithmetic tensor curve | The degree formula and the coincidence of sections at primes | The group $Z_F$, closed orbits, $\mathcal C_F$ | I §16–§23 |
| 4. Local Langlands groups | Lengths of sections near a place | The stabilizer $W_{F_v}\times\mathrm{SU}(2)$ | III |
| 5. Harmonic forms | Functors from vector bundles on an elliptic curve to arithmetic bundles | The Hilbert space $\mathcal H$ and the unitary action of the flow | II |
| 6. Zeros | A unitary representation $V$ of $Z_F$ | The correspondence between zeros of $L$-functions and harmonic forms | IV |
| 7. Cuspidal automorphic representations | Cusp forms for $\mathrm{GL}_n$ | $n$-dimensional unitary representations of $Z_F$ | VII |
| 8. The inverse correspondence | Irreducible unitary representations of $Z_F$ | The corresponding cuspidal automorphic representations | VIII |
| 9. Galois representations | Geometric $\ell$-adic representations | Algebraic representations of $Z_F$. The inverse correspondence is also constructed | V, VI |

Stages 1 to 4 are explained in [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/) and [Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/), stages 5 and 6 in [Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/), stages 7 and 8 in [Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/), and stage 9 in [Galois representations and equivariant local systems](/langlands-correspondence/galois-representations/).

## Comparison with curves over finite fields

| Curves over finite fields | The OpenAI series |
|---|---|
| The curve, its products, Frobenius | Stages 1–3. The arithmetic tensor curve is built from sections |
| Weil's proof (the Riemann hypothesis for curves) | Stages 2 and 5. The case of Dedekind $\zeta$ functions, however, is taken as an input |
| Deligne's proof (general coefficients) | Stages 2 and 6, with unitary representations as coefficients. Stage 2 determines the location of the zeros, and stage 6 extends the result to $L$-functions that include the factors at ramified and archimedean places |
| The proofs of Drinfeld and L. Lafforgue (the Langlands correspondence) | Stages 7 and 8. Sequences of lattice modifications and intersection numbers of sections replace the moduli of shtukas |

Stage 2 estimates the dimensions of spaces of sections with vanishing conditions. Among the proofs for curves over finite fields it is closest to the method of Stepanov and Bombieri, and Paper I says that it was inspired by this method [[TensorCurveI26, §1.4]](/references/#tensorcurvei26).

## Inputs of the proof

The OpenAI series cites the Riemann hypothesis for Dedekind $\zeta$ functions and the holomorphy of Artin $L$-functions as results of separate manuscripts. Paper I uses them to construct the system of sections and the degree formula, and the Riemann hypothesis for $L$-functions of cuspidal automorphic representations of $\mathrm{GL}_n$ comes out as a consequence. The location of zeros is assumed only for $\zeta$ functions and $L$-functions of Artin representations ([Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/)).

The manuscripts that serve as inputs do not cite the OpenAI series. However, the manuscript [[EllipticRH26]](/references/#ellipticrh26) on elliptic curves, which Paper I uses, and [[BSD26]](/references/#bsd26) cite each other, and it has not been checked whether their proofs are circular. The Lean code of the OpenAI series also gives its own proof of the Riemann hypothesis for the $\zeta$ function ([Differences in method of proof between the papers and the Lean code](/claims/lean-openai/#論文と-lean-コードの証明方法の違い)).

## Proof of the correspondence with Galois representations

The correspondence between algebraic representations of $Z_F$ and geometric $\ell$-adic representations (Paper VI) is proved without cuspidal automorphic representations. The proof of the correspondence with cuspidal automorphic representations (Papers VII and VIII) uses this result.

- **From Galois representations to equivariant local systems**: Paper V establishes the absolute values of the eigenvalues of Frobenius and semisimplicity. The traces of Frobenius are then realized as a character of $K_F$ by comparing sections at two points of the arithmetic tensor curve.
- **From equivariant local systems to Galois representations**: One shows that the traces at primes are algebraic and bounds their heights, and then constructs a continuous function on the Galois group by $\ell$-adic interpolation. This function is decomposed into traces of irreducible Galois representations, and each component is shown to be geometric.

Neither proof uses the correspondence with cuspidal automorphic representations [[TensorCurveGuide26, §2.4]](/references/#tensorcurveguide26). The cohomology of Shimura varieties and automorphy lifting by the Taylor–Wiles method do not appear in Papers V and VI either.
