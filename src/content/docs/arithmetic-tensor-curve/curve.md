---
title: "Properties of the arithmetic tensor curve"
---

The OpenAI series constructs an **arithmetic tensor curve** $\mathcal C_F$ for every number field $F$. It is a quotient stack with an action of the real numbers $\mathbb R$, called the flow. The finite places of $F$ appear as closed orbits, and the archimedean places as fixed points of the flow. This page describes the properties of $\mathcal C_F$, which are the main ones used in the pages on [local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/), [harmonic forms](/arithmetic-tensor-curve/harmonic-forms/) and [cusp forms](/langlands-correspondence/cusp-forms/).

The construction is treated in [Recovering points from sections](/arithmetic-tensor-curve/points-from-sections/), which explains the idea with polynomials and integer matrices, and in [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/), which carries it out for number fields. The symbols are collected in [Notation and terms](/arithmetic-tensor-curve/notation/).

## The space and the group action

The curves $\mathcal C_F$ of all number fields are quotients of a common space $Y$. The group $\mathbb R\times K$ acts on $Y$, where $K$ is a compact group with a surjection onto the absolute Galois group $G_{\mathbb Q}$ of $\mathbb Q$. For a number field $F$, let $K_F\subset K$ be the preimage of $G_F\subset G_{\mathbb Q}$, and define

$$
\mathcal C_F=[K_F\backslash Y]
$$

The action of $\mathbb R$ descends to $\mathcal C_F$ and is called the flow. A finite extension $F'$ of $F$ corresponds to a subgroup $K_{F'}\subset K_F$, which gives a morphism $\mathcal C_{F'}\to\mathcal C_F$. The space $Y$ is a common covering of all the $\mathcal C_{F'}$ and resembles a universal cover.

Put $Z_F=\mathbb R\times K_F$. In the OpenAI series, $Z_F$ is the global Langlands group of $F$. Let $V$ be a finite-dimensional complex representation of $Z_F$. Dividing the constant sheaf $V$ on $Y$ by $K_F$ gives a local system on $\mathcal C_F$, and the action of $\mathbb R$ lifts the flow to this local system [[TensorCurveGuide26, §1.3]](/references/#tensorcurveguide26). In these notes, a local system with an action of the flow that arises in this way from a representation of $Z_F$ is called an **equivariant local system**. The term is our own. The OpenAI series calls a finite-dimensional representation of $Z_F$ a coefficient. For a curve $C$ over a finite field, a similar object is a Weil sheaf, that is, a sheaf on $\overline C$ with an action of Frobenius.

## Places and coverings

Places and extensions of a number field $F$ appear on $\mathcal C_F$ as follows [[TensorCurveI26, Theorems 1.2 and 21.1, Proposition 19.10, Corollary 21.18]](/references/#tensorcurvei26).

| Arithmetic | Geometry of $\mathcal C_F$ |
|---|---|
| Finite place $v$ | Closed orbit of period $\log q_v$ |
| Archimedean place | Fixed point of the flow |
| Extension $F'/F$ of degree $d$ | Locally constant covering $\mathcal C_{F'}\to\mathcal C_F$ with $d$ sheets |
| Residue degree of a place $w$ above $v$ | Ratio of the periods of the closed orbits |
| Ramification index of $w$ | Index of the automorphism group of a point corresponding to $w$ in the automorphism group of the point corresponding to $v$ |
| Embedding of fields | Morphism of coverings |

A point on the closed orbit of a finite place $v$, or at the fixed point of an archimedean place $v$, is called a point **corresponding to** $v$.

Unlike a covering of ordinary curves, $\mathcal C_{F'}\to\mathcal C_F$ is locally constant even near ramified places. Ramification shows up in the automorphism groups of points.

## Example: splitting of primes in a quadratic field

Consider the double covering corresponding to $\mathbb Q(i)/\mathbb Q$. Choose a point of $\mathcal C_{\mathbb Q}$ corresponding to $p$ and compare its lifts to the two sheets. The behavior depends on how $p$ decomposes.

| $p$ | Type | Lifts to the two sheets | Closed orbits of the places above $p$ |
|---|---|---|---|
| 3 | Inert | The two lifts are distinct and are exchanged by the flow for time $\log3$ | One, of period $2\log3=\log9$ |
| 5 | Split | The two lifts are distinct, and each returns to itself under the flow for time $\log5$ | Two, of period $\log5$ |
| 2 | Ramified | The two lifts coincide. The automorphism group of the lift has index 2 in the automorphism group of the point below | One, of period $\log2$ |

## Differences from ordinary curves

The arithmetic tensor curve $\mathcal C_F$ is not an algebraic curve, and it is not claimed to be an algebraic stack. What Paper I calls a curve is the stack $\mathcal C_F$ together with the data of the flow, sections and degrees. Nor is it claimed that the stack alone determines the degrees of sections [[TensorCurveI26, §21]](/references/#tensorcurvei26). The field $\mathbb F_1$ and schemes over it are not used.

In Deninger's proposal, the space attached to a number field has two-dimensional leaves, and the zeros of the $\zeta$ function appear in the cohomology along the leaves. No leaf structure is defined on $\mathcal C_F$, and the zeros appear in [harmonic forms](/arithmetic-tensor-curve/harmonic-forms/) of degree 1.
