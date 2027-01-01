---
title: "Kinds of Riemann hypothesis"
---

Statements called "the Riemann hypothesis" differ in the $L$-functions whose zeros they concern. In these notes we always name the object, as in "the Riemann hypothesis for ζ."

## Conjectures on $L$-functions of number fields

Each of these says that all nontrivial zeros of the $L$-functions in question have real part $1/2$, where the $L$-functions are normalized so that the axis of symmetry is $\mathop{\mathrm{Re}}s=1/2$.

| Name in these notes | Object | Common English name |
|---|---|---|
| Riemann hypothesis for ζ | The Riemann $\zeta$ function | Riemann hypothesis (RH) |
| Riemann hypothesis for Dirichlet $L$-functions | $L$-functions of Dirichlet characters of $\mathbb Q$ | generalized Riemann hypothesis (GRH) |
| Riemann hypothesis for Dedekind $\zeta$ functions | $\zeta_F$ for a number field $F$ | extended Riemann hypothesis (ERH) |
| Riemann hypothesis for Hecke $L$-functions | $L$-functions of Hecke characters of number fields | GRH or ERH |
| Grand Riemann hypothesis | Automorphic $L$-functions of arbitrary rank $n$ | grand Riemann hypothesis |

**The scope of GRH and ERH depends on the source.** They may refer only to Dirichlet $L$-functions, or to Hecke $L$-functions or more general $L$-functions. Since the abbreviations alone do not determine the object, we do not use them in these notes.

The inclusions are as follows. The conjecture at the head of an arrow is a special case of the one at its tail.

```mermaid
flowchart LR
  G["Grand Riemann hypothesis"] --> H["Hecke L-functions<br/>(rank 1)"]
  H --> D["Dirichlet L-functions<br/>(rational numbers)"]
  H --> K["Dedekind ζ functions<br/>(trivial character)"]
  D --> Z["ζ"]
  K --> Z
```

There are also Riemann hypotheses for the Hasse–Weil $L$-functions of algebraic varieties and for the $L$-functions of pure Galois representations. They follow from the Grand Riemann hypothesis whenever the Langlands correspondence identifies these functions with automorphic $L$-functions.

## Analogues over finite fields

These statements concern the zeta functions of algebraic varieties over finite fields. Unlike the conjectures above, all of them have been proved.

| Name in these notes | Content | Proof |
|---|---|---|
| Riemann hypothesis for curves over finite fields | The zeros of the zeta function of a curve have real part $1/2$ | Genus 1 by Hasse (1930s), the general case by Weil (1940s) |
| Weil conjectures | Rationality, the functional equation, the analogue of the Riemann hypothesis and other properties of the zeta function of a smooth projective variety | The analogue of the Riemann hypothesis by Deligne (1974) |

**"The Weil conjectures" is not another name for a single Riemann hypothesis.** The analogue of the Riemann hypothesis is one part of them. The proofs for curves are explained in [The proofs of Weil and of Stepanov and Bombieri](/background/weil-and-stepanov/).

## Riemann hypotheses in the OpenAI series

In the OpenAI series one must distinguish the Riemann hypotheses that are taken as inputs from those it claims to prove.

| $L$-functions | Papers | Lean |
|---|---|---|
| The $\zeta$ function and Dedekind $\zeta$ functions | Input, cited from [[ERH26]](/references/#erh26) | Not an input. Proof claimed |
| $L$-functions of unitary Hecke characters | Proof claimed [[TensorCurveII26]](/references/#tensorcurveii26) | Proof claimed |
| Standard $L$-functions of cuspidal automorphic representations of $\mathrm{GL}_n$ and $L$-functions of pairs (Grand Riemann hypothesis) | Proof claimed [[TensorCurveVII26]](/references/#tensorcurvevii26) | Proof claimed for $L$-functions with finitely many places removed |
| Hasse–Weil $L$-functions of smooth proper varieties | Proof claimed [[TensorCurveVI26]](/references/#tensorcurvevi26) | Proof claimed |

Details of the claims are in [Theorems claimed in the papers](/claims/papers/) and [Claims formalized in OpenAI's Lean code](/claims/lean-openai/).

The cases that [[constantterm26]](/references/#constantterm26) claims to prove are listed in the [appendix](/constantterm-gln/claims/#証明に現れる-riemann-予想).
