---
title: "Recovering points from sections"
---

To construct the arithmetic tensor curve, the OpenAI series first builds spaces of sections and vanishing conditions on them, and then recovers the points from the relations between the conditions. This page uses polynomials and integer matrices to show how points can be recovered from conditions. In the examples, polynomials play the role of sections, and dimensions of spaces of polynomials play the role of ranks.

| Example | Conclusion |
|---|---|
| [Polynomials over a field](#体上の多項式-点の区別) | Inclusions between vanishing conditions tell whether two points are equal |
| [Polynomials with integer coefficients](#整数係数の多項式-素数での点の一致) | The primes at which two points coincide show up in the degree, not in the rank |
| [Points of a curve over a finite field](#有限体上の曲線の点-閉軌道の長さ) | Comparing conditions moved by Frobenius gives the degree of a closed point |

## Polynomials over a field: distinguishing points

Let $V_N$ be the space of polynomials of degree less than $N$ over a field $k$. Its dimension is $N$. For a point $a\in k$ and an integer $0\le m\le N$, let

$$
K_{a,m}=\lbrace f\in V_N:(x-a)^m\ \text{divides}\ f\ \rbrace
$$

be the space of polynomials that vanish to order at least $m$ at $a$. Each increase of the order by 1 lowers the dimension by 1, so $\dim K_{a,m}=N-m$.

When conditions are imposed at two points at once, the dimension depends on whether the points are equal (assume that $m$ and $m'$ are nonnegative and $m+m'\le N$).

| | Dimension of $K_{a,m}\cap K_{a',m'}$ |
|---|---|
| $a\ne a'$ | $N-m-m'$ |
| $a=a'$ | $N-\max(m,m')$ |

If the points are equal, a polynomial satisfying the condition of higher order also satisfies the one of lower order. For $1\le m'\le m\lt N$ we have

$$
a=a'\iff K_{a,m}\subset K_{a',m'}
$$

because if $a\ne a'$, then $(x-a)^m$ vanishes to order $m$ at $a$ but does not vanish at $a'$.

The condition on the right does not mention the coordinates of the points. The vector space $V_N$ and the families of subspaces alone decide whether two families represent the same point. The same method decides whether points of the arithmetic tensor curve are equal.

### Why ranks are real numbers

Let $0\le b\le1$ and require vanishing to order at least $bN$ at a point $a$. The dimension of the space of polynomials satisfying this condition, divided by $N$, converges to $1-b$ as $N\to\infty$. Since $b$ can be any real number in this range, ranks in the limit are real numbers as well. The ranks of the bundles used to construct the arithmetic tensor curve are real for the same reason.

## Polynomials with integer coefficients: coincidence of points at primes

Now take integer coefficients and consider the two points $0$ and $p$, where $p$ is a prime. They are different rational numbers but coincide modulo $p$.

The values at the two points of a polynomial $f=c_0+c_1x$ of degree less than 2 are

$$
\begin{pmatrix}f(0)\\f(p)\end{pmatrix}
=\begin{pmatrix}1&0\\1&p\end{pmatrix}
\begin{pmatrix}c_0\\c_1\end{pmatrix}
$$

| Coefficients | Rank of this matrix | Meaning |
|---|---|---|
| $\mathbb Q$ | 2 | The values at the two points can be prescribed independently |
| $\mathbb F_\ell$ ($\ell\ne p$ a prime) | 2 | Same as above |
| $\mathbb F_p$ | 1 | $f(0)$ and $f(p)$ are always equal. The two points coincide |

The rank over $\mathbb Q$ does not tell at which primes the two points coincide. The difference shows up in the lattice formed by all pairs of values $(f(0),f(p))$, which has index $p$ in $\mathbb Z^2$. Define the **degree** of a lattice as minus the logarithm of its covolume. Then $\mathbb Z^2$ has degree 0, and this lattice has degree $-\log p$.

If $0$ and $p$ are replaced by distinct integers $a$ and $a'$, the determinant is $a'-a$ and the degree is

$$
-\log\lvert a'-a\rvert=-\sum_pv_p(a'-a)\log p
$$

where $v_p$ is the number of times $p$ divides an integer. The degree records both the primes at which the two points coincide and the depth of the coincidence.

Thus the rank shows whether two points coincide over $\mathbb Q$, and the degree shows their coincidence modulo primes. On the arithmetic tensor curve too, it is from degrees that one sees that the closed orbit of a prime $p$ has length $\log p$.

## Points of a curve over a finite field: lengths of closed orbits

Let $C$ be a curve over $\mathbb F_q$ and $\varphi$ the $q$-power Frobenius. Compare the condition of vanishing at an $\overline{\mathbb F}_q$-valued point $P$ with the condition of vanishing at $\varphi^n(P)$. The criterion above determines the least $n\ge1$ for which the two conditions represent the same point. This is the degree $f$ of the closed point containing $P$. The conditions compared here are on functions with coefficients in $\overline{\mathbb F}_q$.

Among the points of the projective line, the roots of $x^2+1$ behave as follows.

| Field | Roots of $x^2+1$ | Action of Frobenius | Orbits |
|---|---|---|---|
| $\mathbb F_3$ | $i$, $-i$ (elements of $\mathbb F_9$) | Exchanges the two roots, since $i^3=-i$ | One orbit of length 2 |
| $\mathbb F_5$ | 2, 3 | Fixes each of them | Two orbits of length 1 |

If one application of Frobenius counts as "advancing by time $\log q$," a closed point of degree $f$ becomes an orbit of length $f\log q$, the logarithm of the order $q^f$ of the residue field. The same decomposition occurs in the [example of a quadratic field](/arithmetic-tensor-curve/curve/#例-2-次体での素数の分解), where the places of $\mathbb Q(i)$ above 3 and 5 give one closed orbit of length $\log9$ and two of length $\log5$.

## What is needed for number fields

To use the same method for number fields, one needs a family of points common to all primes and an inequality that limits the total amount of overlap at primes.

### A family of points common to all primes

For polynomials over a finite field, the choice of coefficients affects how points related by Frobenius appear. If the coefficients of $f$ lie in $\mathbb F_q$, then

$$
f(\varphi(P))=f(P)^q
$$

so vanishing at $P$ and vanishing at $\varphi(P)$ are the same condition. Once the coefficients are extended to $\overline{\mathbb F}_q$, the two conditions differ whenever $P\ne\varphi(P)$.

Over a number field, reducing a section with rational coefficients modulo a prime $p$ gives coefficients in $\mathbb F_p$. One therefore expects that the conditions at two points related by the Frobenius at $p$ overlap modulo $p$, even if they differ over $\mathbb Q$. As in the example of the points $0$ and $p$, the overlap shows up in the degree.

Since each prime has its own Frobenius, some device is needed to treat all primes in one space. The OpenAI series considers a single family of points indexed by a real number $x$, arranged so that the Frobenius at $p$ takes $x$ to $x+\log p$. The number $x$ is called time. Conditions at points $\log2$ apart then overlap modulo $2$, and conditions at points $\log3$ apart overlap modulo $3$.

No algebraic curve with such a family of points is known. The series therefore constructs a family of conditions that overlap in this way, together with the spaces of sections.

### An inequality that limits the total overlap at primes

Overlaps occur at all primes, so no information about points can be extracted from the degree unless their total is bounded. For integer matrices, the following inequality gives a bound.

Let $M$ be an integer matrix of rank $r$ over $\mathbb Q$ and rank $r_p$ modulo $p$, whose entries have absolute value at most $B$. Then

$$
\sum_p(r-r_p)\log p\le r\log(\sqrt rB)
\qquad\text{(1)}
$$

To see this, take a nonzero minor of order $r$. It is divisible by $p^{r-r_p}$, so the left side is at most the logarithm of its absolute value, which is bounded by Hadamard's inequality.

For the matrix $\mathrm{diag}(1,p)$, the rank drops only at the prime $p$, and the left side is $\log p$.

By (1), the size of the entries limits the total drop in rank at primes. For a matrix $(c)$ with a single entry it reads $\sum_{p\mid c}\log p\le\log\lvert c\rvert$, a sum over the prime factors of $c$, and follows from the product formula.

## From matrices to tensors

To carry over to number fields the operation of restricting functions on the product $C\times C$ to the diagonal and to graphs of Frobenius, the proofs of the OpenAI series use sections in several independent variables. Their coefficients form a matrix when there are two variables and a tensor when there are three or more.

| Number of variables | Polynomial | Coefficients |
|---|---|---|
| 2 | $\sum_{i,j}c_{ij}x^iy^j$ | Matrix |
| 3 | $\sum_{i,j,k}c_{ijk}x^iy^jz^k$ | Tensor with three indices |

The rank of tensors is not multiplicative under tensor products. Moreover, the method of detecting a drop in rank from the divisibility of minors does not apply directly to tensors. The series therefore replaces the rank by an invariant called the **tensor price**.

The examples on this page correspond to the following parts of [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/).

| Example on this page | Construction for number fields |
|---|---|
| Inequality (1) | The inequality for the tensor price |
| The space of polynomials $V_N$ and vanishing conditions | The system of sections |
| The degree, which measures coincidence of points | The degree formula for sections |
| The criterion for points by inclusion of conditions | The presheaf of points $Y$ |
