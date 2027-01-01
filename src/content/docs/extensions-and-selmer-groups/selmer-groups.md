---
title: "Selmer groups and orders of zeros"
---

The order of the zero of an $L$-function at a special point is expected to equal the rank of an arithmetic group.

| Object | Order of the zero | Rank of the group | Status |
|---|---|---|---|
| Number field $F$ | $\zeta_F(s)$ at $s=0$ | The unit group $\mathcal O_F^\times$ | Follows from Dirichlet's unit theorem and the class number formula |
| Abelian variety $A$ over $F$ | $L(A/F,s)$ at $s=1$ | The group of rational points $A(F)$ | Part of the Birch–Swinnerton-Dyer conjecture (below, the BSD conjecture) |

In 1990 Bloch and Kato stated a conjecture for general $\ell$-adic representations $U$ that includes both cases. The role of the rank is played by the dimension of the **Selmer group** $H^1_f(F,U)$. The OpenAI series claims to prove this conjecture in Papers XI and XII in the case that includes the BSD conjecture, where the weight by the geometric Frobenius is $-1$, and to extend it in Paper XIII to all geometric $U$.

The scope compares with that of earlier results as follows ([history](/background/rational-points-and-l-functions/)).

| | Objects | Order of the zero |
|---|---|---|
| Before 2026 | Elliptic curves over $\mathbb Q$ and some abelian varieties over totally real fields | At most 1 |
| Claims of separate OpenAI manuscripts of December 2026 [[BSD26]](/references/#bsd26), [[StrongBSD26]](/references/#strongbsd26) | All abelian varieties over number fields | No restriction |
| Claims of Papers XI–XIII | All geometric $\ell$-adic representations over number fields | No restriction |

This page deals mainly with Papers XI and XII, and ends with the formula of Paper XIII for the order. The symbols and the sign convention for weights are those of [Notation and terms: extensions of representations, heights and geometric origin](/extensions-and-selmer-groups/notation/). For $\mathcal C_F$ see [Properties of the arithmetic tensor curve](/arithmetic-tensor-curve/curve/), and for harmonic one-forms see [Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/).

## Example: the extension of representations defined by a rational point

### From a rational point to a matrix

Let $E$ be an elliptic curve over $F$ and let $P\in E(F)$. Starting from $P_0=P$, choose points $P_m$ over $\overline F$ successively so that $\ell P_{m+1}=P_m$. An element $g\in G_F$ fixes $P$, so $gP_m$ multiplied by $\ell^m$ is again $P$, and the difference $gP_m-P_m$ is an $\ell^m$-torsion point of $E$. Together, the differences for all $m$ give an element $c_P(g)$ of the Tate module $V_\ell E$, and

$$
g\mapsto\begin{pmatrix}g|_{V_\ell E}&c_P(g)\\0&1\end{pmatrix}
$$

is a three-dimensional Galois representation. Call it $M$. There is an exact sequence $0\to V_\ell E\to M\to\mathbb Q_\ell\to0$. Such an $M$ is called an **extension** of the trivial representation $\mathbb Q_\ell$ by $V_\ell E$, and its equivalence class is called the **Kummer class** of $P$. The extension splits, meaning that $M$ is isomorphic to the direct sum $V_\ell E\oplus\mathbb Q_\ell$, if and only if $P$ has finite order. The information about $P$ is contained in the upper right entry $c_P$.

### Definition of the Selmer group

The Selmer group $H^1_f(F,U)$ consists of the equivalence classes of extensions of the trivial representation by $U$ that satisfy a local condition at every finite place. At places not above $\ell$, the extension must split after restriction to the inertia group. At places above $\ell$, it must split after extension of the coefficients to the crystalline period ring.

In weight $-1$, this condition holds if and only if the Galois representation given by the extension is again geometric [[TensorCurveXI26, Theorem 1.1]](/references/#tensorcurvexi26). For $U=V_\ell A$, the dimension of the Selmer group is the sum of a contribution from the rational points and one from the Tate–Shafarevich group.

$$
\dim H^1_f(F,V_\ell A)=\mathrm{rank}A(F)+\dim V_\ell\mathrm{III}(A/F)
$$

The second term is 0 if the Tate–Shafarevich group $\mathrm{III}(A/F)$ is finite.

## Main theorem

Let $U$ be a geometric $\ell$-adic representation of weight $-1$, and put $R=R_F(U)$. For semisimple $U$ the following three numbers are equal [[TensorCurveXII26, Theorem 1.1]](/references/#tensorcurvexii26).

$$
\dim H^1_F(R)_0=\mathrm{ord}_{s=0}L(U,s)=\dim H^1_f(F,U)
$$

| Equality or inequality | Content | Paper |
|---|---|---|
| The left equality | The order of the zero equals the dimension of the space of stationary harmonic one-forms, those fixed by the flow ([equation (2) in Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点)). Write $R$ as the product of a unitary representation and the character by which $x\in\mathbb R$ acts as multiplication by $e^{x/2}$. Then $s=0$ moves to the point of real part $1/2$ for the $L$-function of the unitary representation. At this point the $\Gamma$-factors at the archimedean places have neither zeros nor poles, so the order can be computed from $L(U,s)$, the product over finite places only | IV |
| $\ge$ in the right equality | The dimension of the Selmer group is at most the order of the zero. This holds even if $U$ is not semisimple | XI |
| $\le$ in the right equality | The order of the zero is at most the dimension of the Selmer group | XII |

For $U=V_\ell A$ we have $L(U,s)=L(A/F,s+1)$. Combined with the finiteness of the Tate–Shafarevich group, which a separate OpenAI manuscript of December claims, the theorem gives the rank equality in the BSD conjecture.

The inequality of Paper XI alone implies that $A(F)$ is finite if $L(A/F,1)\ne0$. For elliptic curves $E/\mathbb Q$, Kolyvagin reached the same conclusion in the late 1980s using Heegner points, at that time only for modular $E$. The method of Heegner points determines the rank when the order of the zero is at most 1. Papers XI and XII place no restriction on the order.

## Function fields, and the difficulty over number fields

Let $C$ be a curve over a finite field $\mathbb F_q$, and suppose that $F$ is the function field of $C$. Frobenius acts on the cohomology $H^1$ of the sheaf on $C$ defined by $V_\ell A$. The Kummer class of a rational point gives an element fixed by Frobenius, and the order of the zero is the multiplicity of the eigenvalue 1 on the same $H^1$. If $A$ has no constant part, the inequality between the rank and the order of the zero can therefore be proved within a single space: the rank is at most the order.

Over a number field, the two spaces to be compared are constructed by different methods.

| | Stationary harmonic forms $H^1_F(R)_0$ | Selmer group $H^1_f(F,U)$ |
|---|---|---|
| Coefficients | Complex numbers | $\ell$-adic numbers |
| Construction | [Heights of functors from vector bundles on an elliptic curve](/arithmetic-tensor-curve/harmonic-forms/#高さから作る内積) | Extensions of Galois representations |

The correspondence between $U$ and $R_F(U)$ was constructed by comparing traces of Frobenius. The matrices of an extension are block upper triangular, so their traces do not depend on the upper right entry and equal those of the split extension. Comparing traces therefore cannot detect Kummer classes. Instead of traces, Papers XI and XII use the following objects.

| Paper | What is compared |
|---|---|
| XI | Positions of the fixed points of Frobenius |
| XII | Systems of linear equations for sections. The rank of the solution space can be computed both at $\ell$ and at the archimedean places |

## Paper XI: an upper bound by the order of the zero

### Positions of fixed points

The matrix of an extension represents the map $x\mapsto U(g)x+c(g)$, which includes a translation. As a one-dimensional example, consider the two maps

$$
\begin{pmatrix}2&0\\0&1\end{pmatrix}:\ x\mapsto2x,\qquad
\begin{pmatrix}2&1\\0&1\end{pmatrix}:\ x\mapsto2x+1
$$

Both matrices have trace 3, but the first map has fixed point 0 and the second has fixed point $-1$. Since the fixed points differ, the two matrices cannot be diagonalized simultaneously.

For general $U$, let $\phi$ be the Frobenius at a place that is not above $\ell$ and at which the extension is unramified. Since the weight is $-1$, the operator $1-U(\phi)$ is invertible, and there is a unique fixed point

$$
v(\phi)=(1-U(\phi))^{-1}c(\phi)
$$

The extension splits when all elements have a common fixed point. In a nonsplit extension, then, the fixed points at the various places do not all coincide, and their differences carry information about the extension.

### Comparing fixed points at two points

A Frobenius $\phi$ is determined by choosing a place of $\overline F$ above the given place of $F$. Changing the choice by $g\in G_F$ replaces $\phi$ by $g\phi g^{-1}$ and the fixed point by

$$
v(g\phi g^{-1})=U(g)v(\phi)+c(g)
$$

The term $c(g)$ on the right is the translation coming from the extension. If the extension does not split, no choice of origin makes all the $c(g)$ vanish.

Paper XI uses $\mathcal C_F\times\mathcal C_F$ to treat the fixed points at two points simultaneously. For the element $g$ determined by the relative position of the two points, the translation $c(g)$ is absorbed exactly into the difference of the two fixed points, and only $U(g)$ remains in the formula for the comparison [[TensorCurveXI26, §1.4]](/references/#tensorcurvexi26). In this way, part of the problem about extensions becomes a computation with harmonic forms that are determined by $U$ alone.

If there are $k$ independent extension classes, then $k\cdot\dim U$ independent components can be recovered from the differences of fixed points. On the other hand, the formula in which the translation has canceled shows that their number is at most $m\cdot\dim U$. Here $m$ is the dimension of the space of stationary harmonic forms, that is, the order of the zero. Hence $k\le m$ [[TensorCurveXI26, §1.5]](/references/#tensorcurvexi26).

## Paper XII: from zeros to extension classes

If the order of the zero is $m$, there are $m$ independent stationary harmonic forms. From these, Paper XII shows that there are at least $m$ independent extension classes.

**Difficulty**: Extensions of $\ell$-adic representations cannot be constructed directly from harmonic forms, which have complex coefficients.

**Method of proof**: The proof reduces to the case where $F=\mathbb Q$ and $U$ is absolutely irreducible. Taking sections on $\mathcal C_{\mathbb Q}$ as unknowns, it writes the conditions on their expansion coefficients near places as a system of linear equations with integer coefficients. The same equations are solved both at the prime $\ell$ and at the archimedean place [[TensorCurveXII26, §1.3–1.4]](/references/#tensorcurvexii26).

- **The prime $\ell$**: A solution determines an extension by $U$. Apart from the solutions that come from the split extension, there are at most $\dim U\cdot\dim H^1_f(\mathbb Q,U)$ independent solutions.
- **The archimedean place**: Apart from those due to the split extension, the $m$ harmonic forms give at least $m\cdot\dim U$ independent solutions.

Paper XII shows that the coefficient matrix of the equations has the same rank at $\ell$ and at the archimedean place. The numbers of independent solutions are therefore also equal, and $m\le\dim H^1_f(\mathbb Q,U)$.

Paper XII compares only dimensions and does not determine which extension class corresponds to a given harmonic form. Paper XIV assigns a harmonic form $u_P$ to each rational point $P$ ([Rational points and harmonic forms](/arithmetic-tensor-curve/harmonic-forms/#有理点と調和形式)).

## General weights

For a general geometric $U$, possibly of mixed weight, Paper XIII claims the following equality [[TensorCurveXIII26, Theorem 1.1]](/references/#tensorcurvexiii26).

$$
\mathrm{ord}_{s=0}L(U^!,s)=\dim H^1_f(F,U)-\dim U^{G_F}
$$

Here $U^!=U^\vee(1)$. In weight $-1$, the functional equation shows that $L(U^!,s)$ and $L(U,s)$ have the same order at $s=0$, and $U^{G_F}=0$, so the formula agrees with the right equality of the [main theorem](#主定理). The example of $\zeta_F$ at the beginning of this page is also a special case.

| $U$ | $L(U^!,s)$ | Order at $s=0$ | $\dim H^1_f(F,U)$ | $\dim U^{G_F}$ |
|---|---|---|---|---|
| $\mathbb Q_\ell(1)$ | $\zeta_F(s)$ | Rank of the unit group | Rank of the unit group | 0 |
| $\mathbb Q_\ell$ | $\zeta_F(s+1)$ | $-1$ (a simple pole) | 0 | 1 |
| $V_\ell A$ | $L(A^\vee/F,s+1)$ | Order of $L(A/F,s)$ at $s=1$ | Dimension of the Selmer group | 0 |

Paper XIII matches not only dimensions but also the extensions themselves with objects on $\mathcal C_F$ ([Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/)).
