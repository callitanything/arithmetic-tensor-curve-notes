---
title: "Notation and terms: the arithmetic tensor curve"
---

This page collects the symbols used in the pages on the construction of the arithmetic tensor curve and on the Langlands correspondence. Symbols common to all the notes are in [Notation](/notation/).

## Symbols

| Symbol | Meaning |
|---|---|
| $\mathcal C_F$ | The arithmetic tensor curve of a number field $F$. The quotient stack $[K_F\backslash Y]$ |
| $Y$ | The presheaf of points. Common to all number fields |
| $Z=\mathbb R\times K$ | The group acting on $Y$. The action of $\mathbb R$ is called the flow. $K$ is a compact group |
| $\gamma$ | The surjection $K\to G_{\mathbb Q}$ |
| $K_F$ | The preimage of $G_F$ under $\gamma$ |
| $Z_F$ | $\mathbb R\times K_F$. This is the global Langlands group |
| $\phi_x$ | The map that moves points along the flow by time $x$ |
| $X_v$ | The set of all points of $Y$ corresponding to a place $v$ of $\mathbb Q$. It is a single orbit of $Z$ |
| $D_v$ | The stabilizer in $Z_F$ of a point corresponding to a place $v$ of $F$ |
| $\mathrm{WD}_v(V)$ | The space of the Weil–Deligne representation of an $\ell$-adic representation $V$ at a finite place $v$ |
| $I_v$ | The inertia group at $v$ |
| $h_v$, $h_p$ | The elements of $K_F$ and $K$ applied after one turn around a closed orbit to return to the starting point |
| $z_v$ | The element $(\log q_v,h_v)\in Z_F$ that goes once around the closed orbit of a finite place $v$ and returns to the starting point. The papers call it a first return |
| $\mathrm{Fr}_v$ | A lift of the arithmetic Frobenius at $v$. It is the inverse of $\Phi_v$, the geometric Frobenius |
| $V$ | A finite-dimensional representation of $Z_F$. It is the same thing as an equivariant local system on $\mathcal C_F$, a local system with an action of the flow |
| $\Lambda(V,s)$ | The completed $L$-function of $V$ |
| $\mathcal H$ | The Hilbert space of harmonic one-forms on $Y$ |
| $H^j_F(V)$ | The space of harmonic forms of degree $j$ with coefficients in $V$ |
| $m_\rho(t)$ | The multiplicity of an irreducible representation $\rho$ of $K$ and a frequency $t$ |
| $\mathbb C(1)$ | The one-dimensional representation on which $x\in\mathbb R$ acts as multiplication by $e^x$ (the Tate twist) |

Symbols such as $\mathcal C_F$ and $V$ are those of the papers. There are two exceptions. The papers write $T$ for $\mathbb C(1)$, and in the papers $\Phi_v$ denotes a lift of the arithmetic Frobenius, which is $\mathrm{Fr}_v$ in these notes.

## Terms from the papers

| Term | Meaning |
|---|---|
| tensor price | A function measuring the complexity of a tensor whose indices are placed at points of a Euclidean space |
| admissible | A condition at the prime 2 that a tensor price must satisfy |
| arithmetic bundle | The counterpart of a vector bundle on a curve. Its rank and degree are real numbers |
| marking | A labeling of spaces of sections by a compact Lie group |
| gallery | A sequence of lattice modifications |

An **equivariant local system** is the local system on $\mathcal C_F$, with its action of the flow, defined by a finite-dimensional representation of $Z_F$. The term is our own. The OpenAI series calls a finite-dimensional representation of $Z_F$ a coefficient.

The papers call a point of $Y$ a position, and $Y$ the presheaf of positions. In these notes we write "point" and "presheaf of points."
