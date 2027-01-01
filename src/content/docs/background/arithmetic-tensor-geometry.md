---
title: "Arithmetic tensor geometry: from the complexity of matrix multiplication to number fields"
---

**Arithmetic tensor geometry** is a theory that combines invariants measuring the size of tensors with the divisibility of integers. OpenAI introduced it in December 2026 [[ATG26]](/references/#atg26). The invariants come from complexity theory, where they were used to study the number of multiplications needed for matrix multiplication. Both the proof of the Riemann hypothesis for Dedekind $\zeta$ functions [[ERH26]](/references/#erh26) and the construction of the arithmetic tensor curve in the OpenAI series are built on this theory.

For number theory, one needs to extend the following fact to tensors.

> A nonzero integer divisible by $m$ has absolute value at least $m$.

For integer matrices, applying this fact to minors gives bounds on the rank. In the proofs mentioned above, tensors with three or more indices appear as coefficients of objects with three or more independent variables, just as the coefficients of a polynomial in two variables form a matrix. One therefore needs a quantity for tensors with the same properties as the rank of a matrix. This page explains that quantity starting from complexity theory, and at the end combines it with the divisibility of integers.

| Section | Content |
|---|---|
| [Matrix multiplication and tensors](#行列積とテンソル) | The number of multiplications is expressed by the rank of a tensor |
| [The asymptotic spectrum](#漸近スペクトル) | Conditions on a quantity that replaces the rank |
| [Tensor networks](#テンソルネットワーク) | Edges, contraction, bond dimension |
| [Placing indices at points of a space](#添字を空間の点に置く) | Costs that depend on distance. The tensor price of the OpenAI series is of this kind |
| [An example of a complexity lower bound](#計算量下界の例-交差した-2-本の辺) | Two crossing edges cannot be made from the sides of a square |
| [Combination with the divisibility of integers](#整数の可除性との組み合わせ) | An estimate that allows two kinds of error |
| [Use in proofs over number fields](#数体の証明での使われ方) | Comparison of three proofs |

## Matrix multiplication and tensors

Computing the product $C=AB$ of 2 by 2 matrices from the definition takes 8 multiplications. In 1969 Strassen showed that the following 7 multiplications suffice [[Strassen69]](/references/#strassen69).

$$
\begin{aligned}
m_1&=(a_{11}+a_{22})(b_{11}+b_{22})&m_2&=(a_{21}+a_{22})b_{11}\\
m_3&=a_{11}(b_{12}-b_{22})&m_4&=a_{22}(b_{21}-b_{11})\\
m_5&=(a_{11}+a_{12})b_{22}&m_6&=(a_{21}-a_{11})(b_{11}+b_{12})\\
m_7&=(a_{12}-a_{22})(b_{21}+b_{22})
\end{aligned}
$$

$$
C=\begin{pmatrix}m_1+m_4-m_5+m_7&m_3+m_5\\m_2+m_4&m_1-m_2+m_3+m_6\end{pmatrix}
$$

Dividing matrices into 2 by 2 blocks and applying these formulas repeatedly, one can multiply matrices of size $n$ in about $n^{\log_27}\approx n^{2.81}$ operations.

How far the number of multiplications can be reduced is a question about tensors. A **tensor** is an array of numbers $T=(t_{xyz})$, the generalization of a matrix to three or more indices. The array with entries $u_xv_yw_z$ built from vectors $u$, $v$, $w$ is written $u\otimes v\otimes w$ and called a simple tensor.

Let $e_{ij}$ be the matrix whose $(i,j)$ entry is 1 and whose other entries are 0. Multiplication of matrices of size $n$ is represented by the following tensor. The first and second factors correspond to the entries of $A$ and $B$, and the third to the entries of the product.

$$
T_n=\sum_{i,j,k=1}^ne_{ij}\otimes e_{jk}\otimes e_{ki}
\qquad\text{(1)}
$$

The **rank** of $T$ is the smallest number of simple tensors whose sum is $T$. Consider methods that, like Strassen's, form products of a linear form in the entries of $A$ and a linear form in the entries of $B$, and obtain $C$ as linear combinations of these products. In such a method one simple tensor corresponds to one multiplication, and the number of multiplications needed equals the rank of $T_n$. Strassen's formulas say that $T_2$ has rank at most 7.

The rank of a tensor is harder to handle than the rank of a matrix.

| | Matrices | Tensors with three indices |
|---|---|---|
| Computing the rank | By Gaussian elimination | Hard in general |
| Rank of a tensor product | Equal to the product of the ranks | At most the product, but not always equal |
| Determinants that detect the rank | Minors | No quantity that can be used directly |

The **exponent** $\omega$ of matrix multiplication is the infimum of the real numbers $s$ such that matrices of size $n$ can be multiplied in a number of operations proportional to $n^s$. Since the tensor product $T_n\otimes T_m$ is $T_{nm}$, determining $\omega$ amounts to studying how the rank grows under repeated tensor products.

## The asymptotic spectrum

To study the behavior of repeated tensor products, Strassen considered in 1988 functions $F$ with the following properties [[Strassen88]](/references/#strassen88). Such an $F$ assigns a nonnegative real number to each tensor. Here $T\oplus T'$ is the tensor with the two given tensors as diagonal blocks, and 1 denotes the tensor whose indices each take a single value and whose entry is 1.

| Condition | Content |
|---|---|
| Multiplicativity | $F(T\otimes T')=F(T)F(T')$ |
| Additivity | $F(T\oplus T')=F(T)+F(T')$ |
| Monotonicity | $F$ does not increase when a linear map is applied to each index |
| Normalization | $F(0)=0$, $F(1)=1$ |

For matrices, the rank satisfies these four conditions. The set of all $F$ satisfying them is the **asymptotic spectrum**, and its elements are called spectral points. The asymptotic spectrum can be seen as the list of quantities that can take the place of the rank.

If $T$ is a sum of $r$ simple tensors, then $T$ is obtained from the direct sum of $r$ copies of 1 by applying a linear map to each index. Hence $F(T)\le r$, and every spectral point gives a lower bound for the rank. Strassen also showed that the growth of the rank under repeated tensor products is determined by the maximum of the values at all spectral points.

Combining ranks of matrices does not always give a spectral point. Dividing the indices of a tensor into two groups turns it into a matrix, whose rank is a spectral point. The geometric mean of the ranks for two different divisions is multiplicative but not additive. For example, place indices at the four vertices of a square. Take one tensor in which two horizontally adjacent points share one bit, and another in which two vertically adjacent points share one bit, and compare the ranks for the division of the square into left and right halves with those for the division into top and bottom halves. The ranks are $(2,1)$ and $(1,2)$, so both geometric means are $\sqrt2$. For the direct sum the ranks are $(3,3)$ and the geometric mean is $3$, which differs from $2\sqrt2$ [[ETG26, §1.1]](/references/#etg26). The hard part is to construct quantities that are additive.

## Tensor networks

A **tensor network** is a graph that describes how to build a large tensor from small ones.

| Graph | Tensors |
|---|---|
| Vertex | A small tensor |
| Edge at a vertex | An index of the tensor |
| Edge joining two vertices | An index shared by two tensors, summed over all its values. This operation is called **contraction** |
| Edge leading outside | An index that remains in the resulting tensor |
| Thickness of an edge | The number of values the index takes, called the **bond dimension** |

The matrix product $\sum_ja_{ij}b_{jk}$ is a network of two vertices joined by one edge, whose bond dimension is the number of values of $j$.

The tensor that only expresses that two vertices share an index with $q$ values is the identity matrix $\sum_{j=1}^qe_j\otimes e_j$. [[ETG26]](/references/#etg26) calls it a wire. The tensor $T_n$ in (1) is a triangle, three vertices joined by three edges, each of bond dimension $n$.

A tensor that can be written as a network of small bond dimension can be computed with little exchange of information. Conversely, a statement that a tensor cannot be written as a small network is a lower bound on the resources needed for a computation. Such a statement is called a **complexity lower bound**.

## Placing indices at points of a space

### Invariants with edge length as cost

In November 2026 OpenAI constructed invariants for which the vertices of a network are placed at points of a space and the cost of an edge is measured by its length [[ETG26]](/references/#etg26). Let $H(T)$ be the cost of a tensor $T$ whose indices are placed at a set $S$ of points in Euclidean space. Then the following hold [[ETG26, Theorem 1.1]](/references/#etg26).

- A tensor in which two points $u$ and $v$ share an index with $q$ values has cost $\lVert u-v\rVert\log q$. Logarithms are to base 2.
- If $S$ has at least two points, then $H(T)=W(S)\log F_S(T)$ for a positive number $W(S)$ determined by $S$ alone and a spectral point $F_S$.

Since $F_S$ is a spectral point, the cost is additive under tensor products and does not increase under linear maps at each point. The cost of a sum of $m$ tensors is at most the largest of their costs plus $W(S)\log m$. Every configuration of points gives one quantity that can take the place of the rank.

If the row and column indices of a matrix $M$ are placed at two points at distance 1, the cost is $\log\mathrm{rank}M$. The **tensor price** of the OpenAI series is an invariant of this form ([Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/#tensor-price)).

### Indices shared by three or more points

A tensor $\sum_{j=1}^q\bigotimes_{s\in S}e_j$ in which three or more points share one index has cost $W(S)\log q$. If $S$ lies in a plane, $W(S)$ is **half the perimeter of the convex hull**. For a segment the perimeter is counted as the length there and back, so this agrees with the length of the segment.

For an equilateral triangle of side 1 the costs are as follows.

| Tensor | Cost |
|---|---|
| A one-bit index shared by 2 vertices | $1$ |
| A one-bit index shared by 3 vertices | $3/2$ |
| An independent one-bit index on each of the 3 sides | $3$ |

### Lower bounds for the exponent of matrix multiplication

These invariants give lower bounds for the exponent of matrix multiplication. Place the three factors of (1) at the vertices of a triangle. Since $T_n$ consists of three edges, its cost is the perimeter $P$ times $\log n$. On the other hand, if $T_n$ is a sum of $r$ simple tensors, it is obtained from the tensor in which three points share one index recording the term, so its cost is at most $W(S)\log r$.

$$
P\log n\le W(S)\log r
$$

For a triangle in the plane $W(S)=P/2$, so $r\ge n^2$. This is the same as the elementary lower bound of 2 for the exponent.

The bound $\omega\le9/4$ had been shown earlier. OpenAI claims that $\omega\ge9/4$ holds as well, so that $\omega=9/4$ [[MatrixExp26, Theorem 1.1]](/references/#matrixexp26). The value $9/4$ arises as the ratio $6/(8/3)$ at the three tips of a tripod with arms of length 1, where the tips are at distance 2 from one another and one bit shared by all three costs $8/3$. Three points in Euclidean space always give ratio 2, so this configuration is not Euclidean. The proof is by contradiction. If $\omega\lt9/4$, the inequality above shows that no such assignment of costs exists. This is used to compress tensor networks, which contradicts another complexity lower bound [[MatrixExp26, §1.2–§1.4]](/references/#matrixexp26).

## An example of a complexity lower bound: two crossing edges

Place indices $x_1,\ldots,x_4$ in order at the vertices of a square of side 1. Each index has $N$ bits, that is, it takes $2^N$ values. The two crossing edges that join opposite vertices represent the following tensor.

$$
Y=\mathbf 1[x_1=x_3]\cdot\mathbf 1[x_2=x_4]
$$

Consider writing it as a sum of networks that use only the four sides of the square. Any tensors may be placed at the vertices. Within one network, the product of the bond dimensions of two adjacent sides is required to be at most $2^N$. In other words, each vertex can exchange at most $N$ bits in total with its two neighbors.

| Object | Cost (logarithms to base 2) |
|---|---|
| $Y$, with two edges of length $\sqrt2$ | $2\sqrt2N$ |
| One network. All four sides have length 1, and they form two pairs of adjacent sides, each contributing at most $N$ | At most $2N$ |
| A sum of $m$ networks. $W(S)$ is half the perimeter, which is 2 | At most $2N+2\log m$ |

Hence $2\sqrt2N\le2N+2\log m$, and therefore

$$
m\ge2^{(\sqrt2-1)N}
$$

The number of networks needed grows exponentially in $N$.

Dividing the indices into two groups and comparing ranks of matrices does not give this bound. Take two networks side by side, one in which only the sides 12 and 34 have bond dimension $2^N$ and one in which only the sides 23 and 41 have bond dimension $2^N$. For every division, the rank is at least that of $Y$. Comparing ranks shows only that $m\ge2$.

This computation concerns sums exactly equal to $Y$. The proofs over number fields need lower bounds for sums that are only approximately equal. Washburn pointed out that lower bounds of this kind are a common foundation of the Lean proofs by OpenAI and by Alpöge and others of results such as the Riemann hypothesis for Dedekind $\zeta$ functions [[Washburn26]](/references/#washburn26). The proof of [[constantterm26]](/references/#constantterm26) also starts from a lower bound for the same crossing tensor ([the complexity lower bound used as a starting point](/constantterm-gln/riemann-hypothesis/#出発点になる計算量下界)).

## Combination with the divisibility of integers

### The case of matrices

Consider approximating the identity matrix $I_r$ by a matrix $Z$ of small rank.

$$
I_r=Z+G+L
$$

| Term | Condition |
|---|---|
| $Z$ | The denominators of the entries divide $2^b$ |
| $G$ | The entries are integers divisible by $2^q$. Their absolute values may be large |
| $L$ | The square root of the sum of squares of the entries is at most $\epsilon$ times that of $I_r$ |

If $\epsilon$ and $b/q$ are close to 0, the rank of $Z$ is close to $r$ [[ATG26, Theorem 2.1]](/references/#atg26). The reason is as follows.

1. The matrix $Z+G=I_r-L$ is close to the identity, so it has a nonzero minor of size close to $r$.
2. Expand this minor by rows. If $Z$ has small rank, most rows must be taken from $G$, and the value is divisible by a high power of 2. Since it is not 0, its absolute value is large.
3. On the other hand, a minor of a matrix close to the identity cannot have large absolute value. Hence $Z$ cannot have small rank.

The argument compares size with respect to powers of 2 (divisibility) with size as a real number (absolute value). It uses the places 2 and $\infty$ of the rational numbers at the same time.

### The case of tensors

The central theorem of arithmetic tensor geometry establishes the same kind of estimate with the invariants of [[ETG26]](/references/#etg26) in place of the rank. Place the indices at points of a plane. Let $Y$ be a product of several independent tensors, each an index shared by two or more points, and let $w(Y)$ be its cost. Write the $n$-fold tensor power as

$$
Y^{\otimes n}=Z_n+G_n+L_n
$$

with the following conditions.

| Term | Condition |
|---|---|
| $Z_n$ | A sum of $2^{o(n)}$ tensors, each obtained from a network consisting only of edges by applying a linear map at each point. The denominators of the entries divide $2^{b_n}$ |
| $G_n$ | The entries are integers divisible by $2^{q_n}$. Their absolute values may be large |
| $L_n$ | The ratio of the square root of the sum of squares of the entries to that of $Y^{\otimes n}$ tends to 0 |

If $b_n/q_n\to0$, then some network occurring in $Z_n$ has cost at least $nw(Y)-o(n)$ [[ATG26, Corollary 1.2]](/references/#atg26). For the three vertices of an equilateral triangle of side 1 to share $n$ bits, some term must contain edges for about $3n/2$ bits, and allowing the two kinds of error does not reduce this.

When other places are used as well, one takes the trace of a tensor with entries in a number field. This is the method used in approximation arguments, where the sum of all conjugates of an algebraic integer is an integer. Suppose that a tensor is close to $Y$ at one embedding, and that at sufficiently many other embeddings it has approximations of low cost whose accuracy is high enough compared with the height of the tensor. Taking the trace then gives a decomposition that contradicts the theorem above. It follows that the height limits how well a tensor can be approximated at several places simultaneously [[ATG26, §1.3]](/references/#atg26).

The existence of the invariants is proved by a diagonal argument from complexity theory. If there were no invariant corresponding to a Euclidean space of high dimension, computations could be compressed repeatedly, and a compressed computation could simulate itself, which is a contradiction. The estimate with two kinds of error is obtained by arranging many copies in a grid, contracting them so that only the boundary remains, and comparing.

## Use in proofs over number fields

| Proof | Role of the tensor invariants | Number-theoretic methods used with them |
|---|---|---|
| The Riemann hypothesis for Dedekind $\zeta$ functions [[ERH26]](/references/#erh26) | Measure the size of tensors built to count primes with multiplicity | Fermat's little theorem, and raising to powers at an auxiliary prime $q$ |
| The OpenAI series [[TensorCurveI26]](/references/#tensorcurvei26) | Serve as the standard for comparing ranks in spaces of sections of the curve. One chooses an invariant (tensor price) that satisfies a condition at the prime 2 | $p$-adic Hodge theory. Fontaine's map $\theta$ is used to write the vanishing conditions at each prime |
| The proof of the Riemann hypotheses for ζ and for automorphic $L$-functions by [[constantterm26]](/references/#constantterm26) | Provide the lower bound from which a linear algebra with real-valued ranks is built | Finite sets with congruence conditions at each prime |

The methods are explained in [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/), [Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/) and [The proof of the Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/). For how the theory was announced, see [Developments since November 2026](/history/since-2026-11/#第-2-段階-数論的テンソル幾何12-月前半).

The 85-page notes [[ETGNotes26]](/references/#etgnotes26) give a detailed exposition from the asymptotic spectrum up to [[ETG26]](/references/#etg26).
