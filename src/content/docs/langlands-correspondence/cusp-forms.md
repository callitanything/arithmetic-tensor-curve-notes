---
title: "Cusp forms and the Langlands correspondence"
---

This page explains how the OpenAI series constructs the correspondence between unitary cuspidal automorphic representations $\pi$ of $\mathrm{GL}_n(\mathbb A_F)$ and irreducible unitary equivariant local systems of rank $n$. An equivariant local system is a local system on the arithmetic tensor curve $\mathcal C_F$ with an action of the flow, and it is determined by a finite-dimensional representation of the global Langlands group $Z_F$ ([The space and the group action](/arithmetic-tensor-curve/curve/#空間と群の作用)). Below we work with representations of $Z_F$ instead of equivariant local systems. The symbols are those of [Notation and terms: the arithmetic tensor curve](/arithmetic-tensor-curve/notation/).

| [Stage](/proof-overview/strategy/#段階ごとの内容) | What is constructed or proved | Paper |
|---|---|---|
| 7. From cuspidal automorphic representations to equivariant local systems | A function $m$ satisfying the Hecke equations | VII §13–§46, VII.A, VII.B |
| | The representation $V_\pi$ | VII §3–§8 |
| | The Ramanujan conjecture and the Grand Riemann hypothesis | VII §9–§11 |
| 8. From equivariant local systems to cuspidal automorphic representations | Agreement with the local Langlands correspondence at all places | VIII §2–§5 |
| | Existence of the corresponding cuspidal automorphic representation | VIII §6–§13 |

## Form of the correspondence

Write $V_\pi$ for the representation of $Z_F$ corresponding to $\pi$, and $z_v\in Z_F$ for an element that goes once around the closed orbit of a finite place $v$ and returns to the starting point ([Classification of elements of stabilizers](/arithmetic-tensor-curve/local-langlands-groups/#固定群の元の分類)). If $\pi$ is unramified at $v$, the eigenvalues of $V_\pi(z_v)$ are those of the Satake parameter $A_v(\pi)$.

For $n=1$ the correspondence has the same form as class field theory: $V_\pi$ is the pullback of the Hecke character $\pi^{-1}$ along the surjection $Z_F\to F^\times\backslash\mathbb A_F^\times$. From now on we assume $n\ge2$.

The element $z_v$ corresponds to the arithmetic Frobenius, whereas the local Langlands correspondence is normalized by the geometric Frobenius. The local parameter of $\pi_v$ is therefore compared with the restriction of the dual $P_\pi=V_\pi^\vee$.

## Stage 7: from cuspidal automorphic representations to equivariant local systems

### Functions satisfying the Hecke equations

Over function fields, Drinfeld and L. Lafforgue constructed Galois representations from the cohomology of moduli spaces of shtukas. V. Lafforgue used the cohomology to define functions of several elements of the Galois group, and recovered the Galois parameter from these functions. For number fields no global moduli space of shtukas is known. Like V. Lafforgue, Paper VII constructs a function before the representation: it first builds $m:Z_F^n\to\mathbb C$ and then recovers $V_\pi$ from it.

The conditions on $m$ come from the requirement that the trace of $V_\pi(z_v)$ be $\mathrm{tr}A_v(\pi)$ at each unramified place $v$. As an example, suppose that a two-dimensional representation $\rho$ is already given. Let $d(g_1,g_2)$ be the determinant of the matrix whose first row is the first row of $\rho(g_1)$ and whose second row is the second row of $\rho(g_2)$. Then

$$
d(g_1z,g_2)+d(g_1,g_2z)=\mathrm{tr}\rho(z)\cdot d(g_1,g_2)
$$

holds. In the same way, the function $m$ determined by $V_\pi$ should satisfy the equation

$$
\sum_{i=1}^nm(g_1,\ldots,g_iz_v,\ldots,g_n)=\mathrm{tr}A_v(\pi)\cdot m(g_1,\ldots,g_n)
\qquad\text{(1)}
$$

Since $\mathrm{tr}A_v(\pi)$ is the eigenvalue of a normalized Hecke operator on $\pi$, we call (1) the **Hecke equation**. Paper VII constructs a nonzero continuous function $m$ that satisfies (1) at almost all places $v$ of residue degree 1. At one particular unramified place, this $m$ also satisfies analogous equations for all coefficients of the characteristic polynomial [[TensorCurveVII26, Theorem 2.1]](/references/#tensorcurvevii26).

### Construction of the function from lattice modifications

A shtuka is an isomorphism between a vector bundle modified at several points, called legs, and its pullback by Frobenius. In V. Lafforgue's method, partial Frobenius maps move the legs one at a time, and this yields functions of several variables ([Shtukas](/background/shtukas/#langlands-対応での役割)).

For each prime $p$, Paper VII uses sequences of modifications of lattices of rank $n$. A sequence that modifies a lattice one step at a time and returns to the original lattice within one period is called a **gallery**. In rank 2 it looks as follows [[TensorCurveVIIA26, §1]](/references/#tensorcurveviia26).

```mermaid
flowchart LR
  A["Lattice Λ"] -->|"step 1: shrink"| B["Intermediate lattice N"]
  B -->|"step 2: shrink"| C["pΛ"]
  C -->|"multiply by 1/p"| D["Λ"]
```

In rank $n$ there are $n$ shrinking steps. Assign a point of $\mathcal C_F$ to each step. These $n$ points become the variables of the function $m$, which is constructed in the following order [[TensorCurveVII26, §1]](/references/#tensorcurvevii26).

1. **Cycle**: In the space of all sequences of modifications, regard the sequences that end at $p\Lambda$ as a cycle. Isomorphism classes of lattices with a framing correspond to points of the quotient $\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)$, so the values of a cusp form $f$ in $\pi$ can serve as coefficients of the cycle.
2. **Section**: The intersection number of the cycle with coefficients $f$ and the cycle with coefficients $\bar f$ is close to the square of the Petersson norm of $f$, and hence nonzero. It follows that one can choose a section that does not vanish on the cycle ([Systems of sections](/arithmetic-tensor-curve/construction/#切断の体系と-arithmetic-bundle)). The same section is used for every prime $p$.
3. **Function**: Move the points assigned to the $n$ steps independently by elements $g_1,\ldots,g_n$ of $Z_F$, and measure the value of the chosen section. Averaging these values to make them continuous gives $m(g_1,\ldots,g_n)$.

When a single point moves through one period, the action of one step of the lattice modification is applied to the corresponding variable only. Summing over the $n$ points produces the trace, as in the determinant example for $n=2$, and (1) follows. Equation (1) must hold at almost all places for one and the same function $m$. One therefore has to show that the values obtained from a single section agree when measured at different primes, and most of the proof is devoted to this.

### Recovering the representation from the function

The function $m$ is not a trace function but a function of $n$ variables. Decompose it, in each variable, into components belonging to irreducible representations of $Z_F$, and take a nonzero component. In it, the number of variables in which a given $d$-dimensional irreducible representation occurs is a multiple of $d$. For example, if $\rho$ is a two-dimensional irreducible representation, then $\rho$ occurs in both variables of the function $d(g_1,g_2)$ above. Taking one copy of the $d$-dimensional representation for every $d$ variables and forming the direct sum gives an $n$-dimensional representation $V_\pi$ [[TensorCurveVII26, Theorem 3.1]](/references/#tensorcurvevii26).

The unitarity of $V_\pi$ is proved using the nonnegativity of the coefficients of the $L$-function of the pair $\pi$ and $\pi^\vee$, together with the determinant at one place. Irreducibility follows because this $L$-function has a simple pole at $s=1$.

### The Ramanujan conjecture and the Grand Riemann hypothesis

Over function fields, the Ramanujan conjecture was proved by applying Deligne's theorem to the cohomology of shtukas. This method is not available over number fields when $\pi$ is not algebraic, as for general Maass forms, because no Galois representation corresponds to $\pi$. The representation $V_\pi$ exists even when $\pi$ is not algebraic, and it is unitary. The two conjectures are obtained from it as follows [[TensorCurveVII26, Theorem 1.1 and Theorem 1.2]](/references/#tensorcurvevii26).

- **Ramanujan conjecture**: At an unramified place, the eigenvalues of $A_v(\pi)$ are eigenvalues of the unitary operator $V_\pi(z_v)$, so they have absolute value 1. At ramified places, the proof uses $L$-functions twisted by cuspidal automorphic representations of small rank.
- **Grand Riemann hypothesis**: The completed $L$-function of $\pi$ equals $\Lambda(V_\pi,s)$. Papers I and IV show that the zeros of the $L$-function of a unitary representation of $Z_F$ have real part $1/2$ ([Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点)).

## Stage 8: from equivariant local systems to cuspidal automorphic representations

### Agreement with the local Langlands correspondence at all places

At ramified places, Stage 7 shows only that the $L$-factors and conductors agree. This does not determine the local parameter, because parameters with the same $L$-factor and conductor can have different actions of $\mathrm{SU}(2)$. Paper VIII compares the $L$-factors and $\epsilon$-factors of pairs formed by $\pi$ and other cuspidal automorphic representations, and identifies the local parameter by Henniart's method. As a result, at every place the restriction of $P_\pi$ to the local Langlands group is the local parameter of $\pi_v$ [[TensorCurveVIII26, Theorem 1.1]](/references/#tensorcurveviii26).

### Existence of the corresponding cuspidal automorphic representation

Over function fields, the $L$-functions of a Galois representation, including those of its pairs with cuspidal automorphic representations of lower rank, satisfy functional equations, and a **converse theorem** then yields an automorphic representation. This argument uses Laumon's theorem that the $\epsilon$-factor in the functional equation is the product of the local $\epsilon$-factors. For representations of $Z_F$ over a number field, only the absolute value of the $\epsilon$-factor is known at this stage, so the converse theorem cannot be applied as it stands.

Paper VIII modifies the methods of Jacquet and Langlands and of Cogdell and Piatetski-Shapiro, and argues as follows [[TensorCurveVIII26, §6–§13]](/references/#tensorcurveviii26). Let $P$ be an $n$-dimensional irreducible unitary representation of $Z_F$.

1. Form Whittaker functions from the local parameters of $P$ at all places, and sum their translates by rational points to obtain two functions on $\mathrm{GL}_n(\mathbb A_F)$. They correspond to the two sides of the functional equation.
2. Suppose that none of the $L$-functions of pairs formed by $P$ and a cuspidal automorphic representation of rank at most $n$ has a pole. Then the functional equations imply that the two functions have equal $L^2$ norms. (The arguments of the $\epsilon$-factors do not affect this comparison of norms.) But the two norms have different sizes as the norm of the determinant tends to 0, a contradiction. Hence the $L$-function of some pair has a pole.
3. The $L$-function of the pair with a cuspidal automorphic representation $\pi$ has a pole only if there is a nonzero homomorphism between $P$ and $P_\pi$ ([equation (2) in Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点)). Both are irreducible, so $P\simeq P_\pi$.

## Functoriality

The Langlands correspondence reduces functoriality for $\mathrm{GL}_n$ to tensor products, restrictions and similar operations on representations of $Z_F$ [[TensorCurveVIII26, Theorem 1.3]](/references/#tensorcurveviii26).

| Operation on representations of $Z_F$ | Operation on automorphic representations |
|---|---|
| Tensor products, symmetric powers, exterior powers and so on | The corresponding lifts |
| Restriction from $Z_F$ to $Z_{F'}$ | Base change |
| Induction from $Z_{F'}$ to $Z_F$ | Automorphic induction |

An irreducible complex Artin representation, regarded as a representation of $Z_F$ through $Z_F\to G_F$, has a corresponding cuspidal automorphic representation. This is the statement of the strong Artin conjecture [[TensorCurveVIII26, Corollary 16.4]](/references/#tensorcurveviii26).

## Differences from shtukas

| | Shtukas over function fields | Paper VII |
|---|---|---|
| Basic object | An isomorphism between a modification of a vector bundle on the curve and its pullback by Frobenius | For each prime, a sequence of lattice modifications whose two ends are related by Frobenius |
| Variables moved independently | Several legs, each a point of the curve $X$ | $n$ points, moved by elements of $Z_F^n$ |
| Construction of the correspondence | Uses the cohomology of moduli spaces | Builds the function $m$ from intersection numbers of sections |
| Relation between places | A global moduli space contains all places | Local objects, one for each prime, are linked by a common section |

Galleries satisfy a condition of the same form as local shtukas at finite places. The manuscripts cite shtukas as a precedent but do not call a gallery a shtuka.
