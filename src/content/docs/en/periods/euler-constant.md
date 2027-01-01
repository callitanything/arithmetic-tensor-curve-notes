---
title: "Euler's constant and expansion coefficients of L-functions"
---

In many cases the leading terms of $L$-functions at integers have been expected to be expressible in terms of periods. Paper XXIX studies the coefficients that come after the leading term and determines how many new numbers they add to the field of periods. Euler's constant $\gamma$, which appears in the expansion of the $\zeta$ function at $s=1$, is the simplest example.

## The claim and earlier results

Let $M$ be the field generated over $\overline{\mathbb Q}$ by the periods of all objects of the category $\mathcal M(\mathbb Q)$ ([Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/)). Corollary 131.2 of Paper XXIX implies the following [[TensorCurveXXIX26]](/references/#tensorcurvexxix26).

$$
\gamma\ \text{and}\ \log(2\pi)\ \text{are algebraically independent over }M\ \text{}
$$

Since $M$ contains all Kontsevich–Zagier periods, $\gamma$ is not a period. In particular, $\gamma$ is transcendental. Since $\log2$ belongs to $M$, the same holds with $\log\pi$ in place of $\log(2\pi)$.

| Date, authors | Results and conjectures on $\gamma$ |
|---|---|
| Kontsevich and Zagier (2001) | Conjectured that it is not a period [[KontsevichZagier01, §1.1]](/references/#kontsevichzagier01) |
| Belkale and Brosnan | Showed that it is an exponential period (a number that can be written as an integral involving an exponential function) |
| Fresán and Jossen | Assuming a conjecture on exponential periods, deduced that it is transcendental over the field of periods |
| Paper XXIX (2026) | Claims, without assuming a conjecture, that it is transcendental over $M$ |

The results of Belkale and Brosnan and of Fresán and Jossen are as described in the introduction of Paper XXIX. Before 2026 it had not even been proved that $\gamma$ is irrational [[Lagarias13]](/references/#lagarias13).

## Definition of the expansion coefficients

Extend the coefficients of the category $\mathcal M(\mathbb Q)$ to $\overline{\mathbb Q}$, and let $U$ be an irreducible object, which has a single weight. Define $L(U,z)$ by the Euler product over finite places only, using the geometric Frobenius. Expand $L(U,z)$ at $z=0$, divide by the leading term $az^m$ and take the logarithm.

$$
\log\frac{L(U,z)}{az^m}=J_{U,1}z+J_{U,2}z^2+\cdots
$$

The coefficients studied here are the $J_{U,d}$. If $L(U,0)\ne0$, the first coefficient $J_{U,1}$ equals $L'(U,0)/L(U,0)$.

| $U$ | $L(U,z)$ | $J_{U,1}$ |
|---|---|---|
| $\mathbb Q$ | $\zeta(z)$ | $\log(2\pi)$ |
| $\mathbb Q(1)$ | $\zeta(1+z)$ | $\gamma$ |
| $H_1$ of an elliptic curve $E$ | $L(E,1+z)$ | $\gamma+\log(2\pi)-\frac12\log N$ ($N$ is the conductor of $E$) |

Removing finitely many Euler factors changes $J_{U,d}$ only by an element of $M$. For example, removing the factor at the prime 3 from $\zeta$ changes the first coefficient from $\gamma$ to $\gamma+\frac12\log3$, and $\log3$ is a period.

## Relations from the functional equation

The functional equation gives relations between the coefficients. For $L(U,z)$ it takes $U$ to $U^!=U^\vee(1)$ and $z$ to $-z$. Complete the function by multiplying it by a power of the conductor and gamma factors, again divide by the leading term and take the logarithm, and write $\widehat J_{U,d}$ for the coefficient of $z^d$. The functional equation gives

$$
\widehat J_{U^!,d}=(-1)^d\widehat J_{U,d}
$$

Computing the expansion coefficients of the factors used in the completion shows that for $d\ge2$ they add only elements of $M$, such as rational multiples of $\zeta(d)$. For $d=1$ one obtains the following relation [[TensorCurveXXIX26, Lemma 131.3]](/references/#tensorcurvexxix26).

$$
J_{U,1}=\widehat J_{U,1}+\frac{\dim U}2\left(\gamma+\log(2\pi)\right)+(\text{element of }M\ )
$$

When the equations for $U$ and $U^!$ are added, the $\widehat J$ terms cancel, and $J_{U,1}+J_{U^!,1}$ is the sum of $\dim U\cdot(\gamma+\log(2\pi))$ and an element of $M$. For $\mathbb Q$ and $\mathbb Q(1)$ it is the sum of the entries $\log(2\pi)$ and $\gamma$ in the table.

For $H_1$ of an elliptic curve, $U$ and $U^!$ are isomorphic, so the functional equation gives $\widehat J_{U,1}=-\widehat J_{U,1}$, that is, $\widehat J_{U,1}=0$. The value in the table is therefore determined by the functional equation alone. For $y^2=x^3-x$ we have $N=32$, and

$$
\frac{L'(E,1)}{L(E,1)}=\gamma+\log(2\pi)-\frac12\log32=0.68222\ldots
$$

Here $L(E,1)$ is a rational multiple of a period. According to Paper XXIX, the first derivative $L'(E,1)$ is transcendental over $M$.

## The main theorem

Corollary 131.2 states that there are no algebraic relations between the coefficients beyond those arising from the functional equation. For each $d$, take only one member of each pair $\lbrace U,U^!\rbrace$ with $U\not\simeq U^!$. Take the $U$ with $U\simeq U^!$ only when $d$ is even. All the $J_{U,d}$ chosen in this way, together with $\gamma+\log(2\pi)$, are algebraically independent over $M$.

Taking $\mathbb Q(1)$ from the pair $\lbrace\mathbb Q,\mathbb Q(1)\rbrace$ gives the independence of $\gamma$ and $\gamma+\log(2\pi)$, which is the same as the claim at the beginning. With the higher coefficients included, all the expansion coefficients of $\log(z\zeta(1+z))$ of degree 1 and higher are algebraically independent over $M$.

## Idea of the proof

The paper explains the method in the case $E:y^2=x^3-x$. Suppose that $R=L'(E,1)/L(E,1)$ is algebraic over $M$. Then, with a comparison matrix $P_\infty$ whose entries are periods of finitely many objects and with polynomials $C_j$, one can write

$$
\sum_{j=0}^nC_j(P_\infty)R^j=0,\qquad C_n(P_\infty)\ne0
$$

If the highest term $C_n(P_\infty)R^n$ could be isolated, this would contradict $C_n(P_\infty)\ne0$. But the left-hand side is a single complex number, and the vanishing of the sum does not imply that each term vanishes.

### Isolating the highest term

Each term on the left-hand side is expressed as a function of points placed on paths on $\mathcal C_F$. One can arrange that each factor $R$ uses two points, so only the highest term uses $2n$ points. Terms with different numbers of points can be separated by taking differences. For example, take a function $f(x_1)+g(x_2)+h(x_1,x_2)$ of two variables, form the difference between two values of $x_1$, and then the difference between two values of $x_2$. Then $f$ and $g$ disappear and only the term coming from $h$ remains.

### From one numerical equality to an identity

The vanishing of the left-hand side is an equality at a single point, the actual comparison matrix $P_\infty$. It does not immediately imply that the quantities obtained by moving the points and taking differences are 0. Paper XXIX expresses the equations satisfied by the functions of points as matrices with integer entries and compares their ranks modulo large primes with their ranks in characteristic 0. The rank of an integer matrix never increases on reduction modulo a prime. If the highest term were not identically 0, this fact would be contradicted [[TensorCurveXXIX26, Theorem 144.1]](/references/#tensorcurvexxix26). On the other hand, the highest term is a nonzero constant multiple of $C_n(P_\infty)$, which contradicts $C_n(P_\infty)\ne0$.

The computation with $E$ shows only the transcendence of the sum $\gamma+\log(2\pi)$. To separate $\gamma$ from $\log(2\pi)$, one uses $\mathbb Q(1)$, for which $U$ and $U^!$ are not isomorphic.

## Remaining problems

The claim concerns the coefficients after division by the leading term. The leading term itself is treated separately ([Leading terms of L-functions and determinants](/heights-and-special-values/special-values/)). The theorem also does not address what relations $\gamma$ satisfies within the field of exponential periods.
