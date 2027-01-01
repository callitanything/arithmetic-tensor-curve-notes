---
title: "Rational points on elliptic curves and special values of L-functions"
---

The Birch–Swinnerton-Dyer conjecture (below, the BSD conjecture) states that the number of independent rational points on an elliptic curve equals the order of the zero of its $L$-function at the center. The $L$-function is built from the numbers of points modulo each prime. From the time the conjecture was formulated in the 1960s until 2026, no general method was available for rank 2 or more.

The Bloch–Kato conjecture extends the BSD conjecture to general Galois representations. Papers XI–XVIII of the OpenAI series contain claims related to these conjectures.

| Date | Event |
|---|---|
| 1922–1929 | Mordell and Weil prove that the group of rational points is finitely generated |
| Early 1960s | Birch and Swinnerton-Dyer formulate the BSD conjecture from computer experiments |
| Around 1965 | Néron and Tate define the height of a rational point as a quadratic form |
| 1977–1990 | Coates and Wiles, Gross and Zagier, and Kolyvagin prove the case of order of vanishing at most 1 for modular elliptic curves |
| 1970–1990 | Stark, Beilinson, and Bloch and Kato extend the conjectures to other $L$-functions and to other integer values of $s$ |
| December 2026 | OpenAI claims a proof with no restriction on the order |

## The congruent number problem

The congruent number problem is an old example of a problem about rational points. A positive integer is called a **congruent number** if it is the area of a right triangle whose three sides are all rational. The number 5 is congruent.

$$
\left(\frac32\right)^2+\left(\frac{20}3\right)^2=\left(\frac{41}6\right)^2,\qquad
\frac12\cdot\frac32\cdot\frac{20}3=5
$$

Fibonacci found this triangle in the 13th century. Fermat proved by infinite descent that 1 is not a congruent number [[Wiles06, §1]](/references/#wiles06).

An integer $n$ is a congruent number if and only if the elliptic curve $y^2=x^3-n^2x$ has infinitely many rational points. For the triangle above, the square of half the hypotenuse, $(41/12)^2=1681/144$, is the $x$-coordinate of a rational point on $y^2=x^3-25x$. This point is twice the point $P=(25/4,75/8)$ ([the height of this point](/heights-and-special-values/heights/#例-楕円曲線の点の高さ)).

In 1983 Tunnell gave a condition that every congruent number $n$ satisfies and that can be checked by a finite computation [[Tunnell83]](/references/#tunnell83). When $n$ is odd and squarefree, the condition is that the number of integer solutions of

$$
2x^2+y^2+8z^2=n
$$

is twice the number of integer solutions of the equation in which $8z^2$ is replaced by $32z^2$. The converse, that a number satisfying this condition is congruent, was known only under the BSD conjecture [[Wiles06, §1]](/references/#wiles06).

## The group of rational points and heights

Let $E$ be an elliptic curve over a number field $F$. The third point of intersection of $E$ with the line through two points defines an addition of rational points, and $E(F)$ becomes an abelian group. In 1922 Mordell proved that this group is finitely generated for $F=\mathbb Q$ [[Mordell22]](/references/#mordell22). In 1929 Weil extended the result to Jacobians of general curves over number fields [[Weil29]](/references/#weil29). Hence we can write

$$
E(F)\simeq\mathbb Z^r\oplus(\text{finite group})
$$

The integer $r$ is called the **rank**. The proof of the theorem does not give a procedure that is certain to compute $r$.

The proof of finite generation uses the **height** of a rational point. The height measures the size of the numerators and denominators of the coordinates, and only finitely many rational points have height below a given bound. Combined with the finiteness of $E(F)/mE(F)$ for an integer $m$ at least 2, this shows that finitely many points of small height generate all the points.

In the 1960s Néron and Tate adjusted the height so that it becomes an exact quadratic form for the addition of points [[Neron65]](/references/#neron65). With this Néron–Tate height, the quotient of $E(F)$ by its torsion subgroup becomes a lattice in Euclidean space of dimension $r$. The determinant of the matrix of inner products of a basis of the lattice is called the **regulator**.

Heights have also been used to show that there are only **finitely many** rational points. In 1983 Faltings defined the height of an abelian variety itself and proved the Mordell conjecture, that a curve of genus at least 2 has only finitely many rational points [[Faltings83]](/references/#faltings83). An elliptic curve may have finitely or infinitely many rational points, and the BSD conjecture concerns which of the two occurs.

## The BSD conjecture

### Computer experiments

Let $N_p$ be the number of points modulo a prime $p$, including the point at infinity. A curve with many rational points can be expected to have many points modulo $p$ as well. Birch and Swinnerton-Dyer computed $N_p$ on the EDSAC computer at the University of Cambridge and conjectured that the rank determines how fast the product grows [[BSD65]](/references/#bsd65).

$$
\prod_{p\le X}\frac{N_p}p\sim C(\log X)^r
$$

At a prime $p$ of good reduction, the Euler factor of $L(E,s)$ takes the value $p/N_p$ at $s=1$. When the rank is at least 1, the divergence of the product as $X\to\infty$ corresponds formally to $L(E,1)=0$. The BSD conjecture expresses this in terms of the $L$-function.

### The two parts of the conjecture

- **The rank part**: The order of the zero of $L(E/F,s)$ at $s=1$ equals the rank $r$. The prize problem of the Clay Mathematics Institute is this part for $F=\mathbb Q$ [[Wiles06]](/references/#wiles06).
- **The leading term part**: The coefficient of $(s-1)^r$ can be written in terms of the regulator, the order of the Tate–Shafarevich group $\mathrm{III}$, the periods of $E$ at the archimedean places (the real period when $F=\mathbb Q$), the discriminant of $F$, local factors at the places of bad reduction, and similar quantities. The conjecture includes the finiteness of $\mathrm{III}$.

The formula for the leading term contains counterparts of the terms in the class number formula of a number field $F$.

| | Class number formula of a number field $F$ | BSD conjecture |
|---|---|---|
| $L$-function and point | $\zeta_F(s)$ at $s=0$ | $L(E/F,s)$ at $s=1$ |
| Order of the zero | Rank of the unit group | Rank of the group of rational points |
| Determinant of heights | Regulator of the units | Regulator of the rational points |
| Order of a finite group | Class number | Order of $\mathrm{III}$ |
| Denominator | Number of roots of unity | Square of the number of rational points of finite order |

The real period and the local factors have no counterpart in the class number formula at $s=0$. When $F=\mathbb Q$, the real period is the integral of a differential form on the elliptic curve over its real points ([Periods and transcendental numbers](/background/periods/)).

When the conjecture was formulated, it was not even known that $L(E,s)$ extends to $s=1$, except in cases such as complex multiplication. For elliptic curves over $\mathbb Q$, this is guaranteed by the modularity theorem, begun by Wiles and completed in 2001 [[Wiles95]](/references/#wiles95), [[BCDT01]](/references/#bcdt01). Part of the Langlands correspondence is thus needed even to state the BSD conjecture.

## Main results before 2026

| Year | Author | Result |
|---|---|---|
| 1977 | Coates, Wiles | If $E/\mathbb Q$ has complex multiplication and $L(E,1)\ne0$, then $E(\mathbb Q)$ is finite [[CoatesWiles77]](/references/#coateswiles77) |
| 1986 | Gross, Zagier | The derivative at $s=1$ of the $L$-function considered over an imaginary quadratic field is a constant multiple of the height of a Heegner point [[GrossZagier86]](/references/#grosszagier86) |
| 1989–1990 | Kolyvagin | Combined with the Gross–Zagier formula: if the $L$-function of a modular $E/\mathbb Q$ has a zero of order at most 1, the equality of ranks holds and $\mathrm{III}$ is finite [[Kolyvagin89]](/references/#kolyvagin89), [[Wiles06]](/references/#wiles06). An analytic hypothesis made in the case of order 0 was verified soon afterward in separate work. Since the modularity theorem of 2001, the result applies to all elliptic curves over $\mathbb Q$ |
| 2001 | Shou-Wu Zhang | Extends the results of Gross–Zagier and Kolyvagin to modular abelian varieties over totally real fields that satisfy certain conditions [[ZhangSW01]](/references/#zhangsw01) |
| 2004 | Kazuya Kato | Relates values of $L$-functions to Selmer groups by a different method, an Euler system built from elements of $K_2$ [[Kato04]](/references/#kato04) |
| 2014 | Bhargava, Skinner, Wei Zhang | When elliptic curves over $\mathbb Q$ are ordered by the size of the coefficients of their equations, the equality of ranks holds for at least 66% of them [[BSZ14]](/references/#bsz14) |
| 2020 | Skinner | Conversely, if the rank is 1 and $\mathrm{III}$ is finite, then under certain conditions the order of the zero is 1 [[Skinner20]](/references/#skinner20) |

### The difficulty when the order is 2 or more

The Gross–Zagier formula expresses the first derivative of the $L$-function through the height of one specific rational point, the **Heegner point**, which is constructed from special points on a modular curve. If the order of the zero is at least 2, the first derivative is 0. The formula then shows that the Heegner point has height 0, so the point has finite order. No method was known for constructing two or more independent points.

Over function fields, Artin and Tate showed in the 1960s that the rank is at most the order of the zero. Equality is equivalent to the finiteness of $\mathrm{III}$ [[Wiles06]](/references/#wiles06). Over number fields even this inequality was not known in general. For elliptic curves over $\mathbb Q$, the results in the table show that if the rank is at least 2, the order of the zero is also at least 2. For rank 3 or more, there was no method for showing that the order is at least the rank.

## Generalizations to other L-functions

The BSD conjecture came to be seen as one of a series of conjectures that express the behavior of $L$-functions at integers $s$ in terms of arithmetic quantities.

| Conjecture | Objects | Content |
|---|---|---|
| Stark conjecture (1970s) [[Stark80]](/references/#stark80) | Artin $L$-functions at $s=0$ | Expresses the leading term as a determinant of logarithms of units times an algebraic number |
| Beilinson conjecture (1980s) [[Beilinson85]](/references/#beilinson85) | $L$-functions of algebraic varieties at integers $s$ | Expresses the leading term as a higher regulator times a rational number |
| Bloch–Kato conjecture (1990) [[BlochKato90]](/references/#blochkato90) | $L$-functions of motives at integers $s$ | Expresses the order of the zero through dimensions of Selmer groups, and also determines the rational factor left open by the Beilinson conjecture |
| Equivariant Tamagawa number conjecture [[BurnsFlach01]](/references/#burnsflach01) | Motives with an action of a Galois group or another group | Refines the Bloch–Kato conjecture according to the group action |

For a geometric $\ell$-adic representation $V$, the part of the Bloch–Kato conjecture on orders of zeros states that

$$
\mathrm{ord}_{s=0}L(V,s)=\dim H^1_f(F,V^\vee(1))-\dim H^0(F,V^\vee(1))
$$

[[Bellaiche09, Conjecture 4.1]](/references/#bellaiche09). For $V=\mathbb Q_\ell$ this is Dirichlet's unit theorem. For $V=V_\ell E$ we have $V^\vee(1)\simeq V$, so the right side is $\dim H^1_f(F,V_\ell E)$. If we grant the finiteness of $\mathrm{III}$, this gives the rank part of the BSD conjecture.

The left side is the order of a function built from local information. The right side is, in the main, the dimension of a space of extensions of global representations. To show that the right side is at least the left side, one has to construct extensions, and to show that it is at most the left side, one has to bound them. Separate methods have been used for the two: congruences between automorphic forms for the first and Euler systems for the second [[Bellaiche09, §4.1]](/references/#bellaiche09).

## Claims made in 2026

In December 2026 OpenAI released the following manuscripts in succession. None has been peer reviewed.

| Release date | Objects | Claim |
|---|---|---|
| December 19 | Elliptic curves over $\mathbb Q$ | The rank part of the BSD conjecture [[BSD26]](/references/#bsd26) |
| December 25 | Abelian varieties over number fields | The rank part and the leading term part of the BSD conjecture [[StrongBSD26]](/references/#strongbsd26) |
| December 31 | Geometric $\ell$-adic representations over number fields | The part of the Bloch–Kato conjecture on orders of zeros ([Papers XI–XIII](/extensions-and-selmer-groups/selmer-groups/)) |
| December 31 | Abelian varieties over number fields | Rational points are represented by harmonic one-forms whose inner products agree with those of the Néron–Tate height ([Paper XIV](/heights-and-special-values/heights/)) |

The first two entries are manuscripts separate from the OpenAI series. Within the series, Papers XI–XIII extend the scope from abelian varieties to geometric $\ell$-adic representations, and Paper XIV constructs a harmonic one-form on $\mathcal C_F$ for each rational point.

The main theorems of these manuscripts do not provide rational points whose coordinates can be computed, as Heegner points do.
