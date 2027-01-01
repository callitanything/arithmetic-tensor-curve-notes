---
title: "Construction of the arithmetic tensor curve"
---

Over a finite field the curve comes first, and one then considers vector bundles and sections on it. The OpenAI series proceeds in the opposite order: it first constructs spaces of sections and then recovers points from the vanishing conditions on them. [Recovering points from sections](/arithmetic-tensor-curve/points-from-sections/) explains this idea with polynomials and integer matrices. This page describes the construction for number fields, following Paper I.

The construction has three stages. The spaces of sections are built over $\mathbb Q$, and from them one obtains a space $Y$ common to all number fields and a compact group $K$ acting on $Y$. The arithmetic tensor curve $\mathcal C_F$ of a number field $F$ is the quotient of $Y$ by the subgroup $K_F\subset K$ corresponding to $F$.

| [Stage](/proof-overview/strategy/#段階ごとの内容) | Object constructed | Counterpart for curves | Paper I |
|---|---|---|---|
| 1. System of sections | tensor price | Relation between the numbers of zeros and poles | §2–§3 |
| | arithmetic bundle | Vector bundle | §4–§7 |
| | marking | Elements of a Galois group attached to points | §8 |
| 2. Degree formula | Multiplicity $m_\rho(t)$ | Multiplicity of an eigenvalue of Frobenius | §9–§15 |
| 3. Arithmetic tensor curve | The group $K$ | Galois group | §16–§17 |
| | Orbits | Closed points | §18–§20 |
| | The space $Y$ and the quotient $\mathcal C_F$ | The curve | §21 |

## Stage 1: the system of sections

### The tensor price

A rational function on a projective curve has as many zeros as poles. If many zeros are imposed on sections whose poles have bounded order, only the zero section remains. The counterpart for integer matrices is that the size of the entries limits the drop in rank modulo primes ([the inequality for integer matrices](/arithmetic-tensor-curve/points-from-sections/#素数での重なりの総量を制限する不等式)).

To carry the methods of Weil and Stepanov over to number fields, one has to handle sections in several independent variables. Their coefficients are tensors with three or more indices, and tensors have no standard invariant with the properties of the rank of a matrix. The **tensor price** is an invariant that replaces the logarithm of the rank ([Arithmetic tensor geometry](/background/arithmetic-tensor-geometry/#添字を空間の点に置く)). Placing each index of a tensor at a point of a Euclidean space determines a real number called the cost. If the row index and the column index of a matrix $M$ are placed at two points a distance $d$ apart, the cost is $d\log\mathrm{rank}M$.

For tensors, what is limited is the accuracy of approximation by tensors of low cost. Let $T$ be a tensor over $\mathbb Q$. Suppose that at each of finitely many places $v$ one can approximate $T^{\otimes k}$, with relative error at most $e^{-ka_v}$, by a tensor whose cost is lower by an amount proportional to $k$. If such approximations exist for arbitrarily large $k$, then the height $h(T)$ of $T$ satisfies the following inequality [[TensorCurveI26, Theorem 2.2]](/references/#tensorcurvei26).

$$
\sum_va_v\le h(T)
$$

The inequality holds only for tensor prices that are called **admissible**. Admissibility is a condition at the prime 2 alone, and the inequality over all places follows from it [[TensorCurveI26, Definition 2.1]](/references/#tensorcurvei26).

### The system of sections and arithmetic bundles

The next step is to construct spaces of sections $T(w)$ that replace the space of polynomials of degree less than $N$. Here $w$ is a positive real number, the rank of $T(w)$. The degree of $T(w)$ is 0. The correspondence with polynomials is as follows.

| Polynomials | System of sections |
|---|---|
| The limit of the spaces $V_N$, normalized by $N$ | The space of sections $T(w)$ |
| A point $a$ | A real number $x$, called **time** |
| The condition of vanishing to order $bN$ at $a$ | The condition of vanishing to order $b$ on an interval $I$ of time |
| The rank drops by $b$ | The rank drops by the product of $b$ and the length of $I$ |
| The conditions at the points $0$ and $p$ overlap modulo $p$ | The conditions on two intervals shifted by $\log p$ overlap modulo $p$. The rank does not change, only the degree does |

Because time varies continuously, vanishing conditions are imposed on intervals and not at single points. The last property in the table is what later makes the prime $p$ a closed orbit of length $\log p$.

The space $T(w)$ is constructed as a limit, starting from finite sets of vectors of residues modulo an integer $N$. The vanishing conditions at a prime $p$ use Fontaine's map $\theta$ from $p$-adic Hodge theory. The conditions are written by a different formula for each prime, but a single subspace can be chosen that satisfies the conditions at all primes simultaneously. The drop in rank is then just the product of $b$ and the length of $I$, regardless of the number of primes [[EllipticRH26, Theorem 4.41]](/references/#ellipticrh26). Starting from this result, Paper I constructs a system that also accommodates conditions for finite Galois extensions and elliptic curves [[TensorCurveI26, Theorem 4.1]](/references/#tensorcurvei26).

Objects with a rank and a degree, such as $T(w)$ and its subspaces, are called **arithmetic bundles**. They are the counterparts of vector bundles on curves and of lattices over rings of integers.

| Invariant | Vector bundle on a curve | Lattice $L$ | arithmetic bundle |
|---|---|---|---|
| Rank | Dimension of the fiber at the generic point | Dimension of $L\otimes\mathbb Q$ | A real number |
| Degree | Degree | Minus the logarithm of the covolume | A real number. Reflects overlaps at primes |

### Markings

In a finite Galois covering of curves, one can label the fiber over a point by elements of the Galois group $G$, and the action of Frobenius changes the labels. The corresponding structure on a system of sections is called a **marking**. Given a marking, a vanishing condition can be specified by a pair consisting of a time $x$ and an element $g$ of a compact Lie group $G$. The element $g$ is called the label. When time advances by $\log p$, the label at the prime $p$ changes from $g$ to $gh_p$.

The markings given at the outset are the following [[TensorCurveI26, Theorem 8.8]](/references/#tensorcurvei26).

| Marking | Group $G$ | Change of label $h_p$ at a prime $p$ | Primes $p$ covered |
|---|---|---|---|
| The trivial marking | 1 | 1 | All primes |
| A finite Galois extension $E/\mathbb Q$ | $\mathrm{Gal}(E/\mathbb Q)$ | The arithmetic Frobenius | Primes at which $E$ is unramified |
| An elliptic curve over $\mathbb Q$ | $\mathrm{SU}(2)$. In the case of complex multiplication, the normalizer of the diagonal circle | An element of trace $a_p/\sqrt p$ | All but finitely many primes of good reduction |

## Stage 2: the degree formula for sections

For a curve over a finite field, the intersection numbers of the diagonal with the graphs of Frobenius count rational points, and the Lefschetz trace formula expresses them in terms of eigenvalues of Frobenius. For number fields no cohomology is available yet, so the quantities corresponding to eigenvalues are extracted from the degrees of spaces of sections.

For each time $x$ and label $g$, prescribe an order of vanishing $P(x,g)\ge0$. Assume that $P$ is bounded and is 0 outside a bounded range of times. Let $K_w(P)$ be the space of sections in $T(w)$ that satisfy this condition, and write $h_w(P)$ for minus its degree. In the range $w\gt\mu$, where sections satisfying the condition remain, the following formula holds [[TensorCurveI26, Theorem 1.2]](/references/#tensorcurvei26).

$$
h_w(P)=(w-\mu)\nu+\frac12\sum_\rho\sum_{t\in\mathbb R}m_\rho(t)\lVert A_\rho(t)\rVert^2
\qquad\text{(2)}
$$

| Symbol | Meaning |
|---|---|
| $w-\mu$ | The rank of $K_w(P)$. Here $\mu$ is the integral of $P$, and $G$ carries the Haar measure of total mass 1 |
| $\nu$ | The integral of $e^xP$ |
| $\rho$ | An irreducible unitary representation of $G$ |
| $A_\rho(t)$ | The Fourier transform of $e^{x/2}P$ at the frequency $t$ and the representation $\rho$. The norm $\lVert\cdot\rVert$ is the Hilbert–Schmidt norm |
| $m_\rho(t)$ | A nonnegative integer that does not depend on $P$ |

The number $m_\rho(t)$ equals the order of the zero at $s=1/2+it$ of the Euler product determined by $\rho$ and the $h_p$ (for trivial $\rho$ there is also a pole at $s=1$). For trivial $\rho$, for example, it is the multiplicity of a nontrivial zero of the $\zeta$ function. The reason why $m_\rho(t)$ is an integer is given in [Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/#重複度が整数になる理由).

The sum on the right side of (2) expresses the degree in terms of zeros. On the other hand, when two conditions are imposed some distance apart, the degree reflects their overlap at primes. Comparing the two gives an identity between a sum over primes and a sum over zeros, the counterpart of Weil's explicit formula [[TensorCurveI26, Theorem 13.4]](/references/#tensorcurvei26).

That $t$ is restricted to real numbers in (2) means that the zeros have real part $1/2$. The reason is that a certain sum over primes, determined by the degree of $K_w(P)$, is bounded for nontrivial $\rho$. A zero with real part greater than $1/2$ would make this sum grow exponentially [[TensorCurveI26, Lemma 12.3 and Theorem 15.1]](/references/#tensorcurvei26). For the trivial representation and representations of finite Galois groups, the Riemann hypothesis for Dedekind $\zeta$ functions and related results are assumed ([Inputs of the proof](/proof-overview/strategy/#証明の前提)).

## Stage 3: the arithmetic tensor curve

### The group $K$

The finite Galois coverings of a curve, taken together, give an inverse limit of Galois groups. In the same way, all markings are combined into a single compact group $K$.

The difficulty is that different markings may use different conventions for advancing time. Given a marking with $G=\mathrm U(1)$, for example, one could multiply the label at time $x$ by $e^{icx}$ and obtain another marking in which $h_p$ is replaced by $p^{ic}h_p$, and nothing would determine which of the two to take as the standard. Such relabelings come from continuous homomorphisms from $\mathbb R$ to the center of $G$, so they do not occur if the center of $G$ is finite. Using the results of stage 2, Paper I shows that the groups $G$ occurring in markings have finite center [[TensorCurveI26, Theorem 17.4]](/references/#tensorcurvei26). In particular, there is no marking with $G=\mathrm U(1)$.

Consequently any two markings have a common refinement, and the compact group $K$ is obtained as the inverse limit over all markings [[TensorCurveI26, Theorem 17.5]](/references/#tensorcurvei26). Put $Z=\mathbb R\times K$. The markings of finite Galois extensions define a surjection $\gamma:K\to G_{\mathbb Q}$, and the kernel of $\gamma$ is the identity component $K^\circ$ of $K$ [[TensorCurveVI26, Theorem 82.1]](/references/#tensorcurvevi26). Artin representations correspond to representations of $K$ that factor through $G_{\mathbb Q}$. Elliptic curves and Maass forms correspond to representations on which $K^\circ$ acts nontrivially.

### Orbits

A point of a space can be viewed as a function that assigns to a vector bundle or a module the dimension of its fiber at that point. The point $p$ of $\mathop{\mathrm{Spec}}\mathbb Z$ assigns $\dim_{\mathbb F_p}(M/pM)$ to a finitely generated module $M$.

| Module $M$ | Value at the point $p$ | Value at a point $\ell\ne p$ |
|---|---|---|
| $\mathbb Z$ | 1 | 1 |
| $\mathbb Z/p$ | 1 | 0 |
| $\mathbb Z/p^2$ | 1 | 0 |

For a free module the value is the rank at every point, and it is modules with torsion that distinguish the points. The value can also be found without using the residue field. The length of $M/p^kM$ is $k$ for $M=\mathbb Z$ and $\min(k,2)$ for $M=\mathbb Z/p^2$. Both are proportional to $k$ for small $k$, and the constant of proportionality is the value in the table.

Paper I defines points by this method. At a place $v$, reduce an arithmetic bundle or a quotient $M$ of one to a real depth $s$, and let $\chi(M)$ be the rate of growth of the length near $s=0$. The function $M\mapsto\chi(M)$ is a point corresponding to the place $v$ [[TensorCurveI26, §18–§19]](/references/#tensorcurvei26). Time and $K$ act on such functions by shifting $M$. The set $X_v$ of all points obtained from a place $v$ is a single orbit of $Z$ [[TensorCurveI26, Proposition 19.10]](/references/#tensorcurvei26).

| $v$ | $\mathbb R$-components of the elements fixing a point | Quotient of $X_v$ by $K$ |
|---|---|---|
| A prime $p$ | Integer multiples of $\log p$ | A circle of length $\log p$ |
| $\infty$ | All real numbers | A single point |

Stabilizers of points are explained in [Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/).

### The space $Y$ and its quotients

The last step is to build a single space $Y$ containing the orbits $X_v$ obtained from the individual places. It is defined as a presheaf and also contains points that do not correspond to any place. As with polynomials, inclusions between vanishing conditions decide whether two points are equal ([distinguishing points](/arithmetic-tensor-curve/points-from-sections/#体上の多項式-点の区別)). Two points $y$ and $y'$ are regarded as equal when every section satisfying a strong condition near $y'$ automatically satisfies a weak condition near $y$ [[TensorCurveI26, Proposition 21.15]](/references/#tensorcurvei26).

For a number field $F$, let $K_F$ be the preimage of $G_F$ under $\gamma:K\to G_{\mathbb Q}$. The arithmetic tensor curve of $F$ is the quotient $\mathcal C_F=[K_F\backslash Y]$. Having a single space makes it possible to consider the products $\mathcal C_F^n$ and local systems on $\mathcal C_F$.
