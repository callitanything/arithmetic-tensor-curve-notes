---
title: "Proofs of the Riemann hypothesis for ζ announced in 2026"
---

The papers of the OpenAI series "The arithmetic tensor curve" cite the Riemann hypothesis for Dedekind $\zeta$ functions from [[ERH26]](/references/#erh26) and use it as an input ([inputs of the proof](/proof-overview/strategy/#証明の前提)). This page summarizes the ideas behind the proof in [[ERH26]](/references/#erh26) and how it differs from other proofs announced around the same time.

The proofs announced in November and December 2026 use at least four methods. All of them are modeled on the proofs for curves over finite fields ([The proofs of Weil and of Stepanov and Bombieri](/background/weil-and-stepanov/)), and all of them **estimate a sum over primes with an error of square-root size**. They differ in what replaces, over $\mathbb Z$, the "high multiplicity" or the "product of curves" used for curves.

The order of the announcements and the status of their verification are described in [Developments since November 2026](/history/since-2026-11/), and the different conjectures in [Kinds of Riemann hypothesis](/background/riemann-hypotheses/). The Lean code of the OpenAI series proves the Riemann hypothesis for ζ by a method different from that of [[ERH26]](/references/#erh26) ([how the proofs in the papers and in the Lean code differ](/claims/lean-openai/#論文と-lean-コードの証明方法の違い)).

## Starting point: what has to be shown

### A one-sided bound for a sum over primes

Let $\Lambda$ be the von Mangoldt function, which is $\log p$ at a prime power $p^k$ and 0 at other integers. For a suitably chosen smooth weight $w\ge0$, the Riemann hypothesis for ζ follows from the bound

$$
\sum_n\Lambda(n)w(n/X)\le X\int_0^\infty w(y)dy+O(X^{1/2+\varepsilon})
$$

**Only an upper bound** is needed. The difference of the two sides is nonnegative, so by Landau's lemma the first singularity of its Mellin transform lies on the real axis. Since $\zeta$ does not vanish at real numbers between 0 and 1, there are no zeros to the right of the critical line. The functional equation does the rest.

### The difficulty over the integers

Stepanov's method constructs a function that vanishes to high order at every rational point and compares the number of its zeros with the order of its poles. Over the integers, a nonzero integer $n$ takes the place of the function. If $n$ is divisible by $p^{k_p}$ for each prime $p$, then

$$
\sum_pk_p\log p\le\log\lvert n\rvert
$$

The left side plays the role of the number of zeros, and the right side that of the order of the poles.

For example, the Vandermonde determinant formed from $0,1,\ldots,M$ is divisible by every prime up to $M$. Comparing how often each prime divides it with its size gives the upper bound in Mertens' theorem [[ERH26, §1]](/references/#erh26).

$$
\sum_{p\le M}\frac{\log p}{p}\le\log M+O(1)
$$

This is too weak for the Riemann hypothesis for ζ. For curves, the gain in precision came from high multiplicity. The integers have no $p$-th power map as in characteristic $p$, so the multiplicity cannot be raised in the same way.

## The method of arithmetic tensor geometry (December 12, OpenAI)

[[ERH26]](/references/#erh26) states explicitly that **its model is the proof of Stepanov and Bombieri**. We describe the case of $\mathbb Q$ [[ERH26, §1]](/references/#erh26).

The proof is by contradiction and proceeds as follows.

1. If there is a zero off the critical line, a sum over primes slightly exceeds its main term.
2. Count the primes with high multiplicity, which amplifies the excess.
3. For a tensor that records values of integers, estimate the increase of a rank-like quantity in two ways and derive a contradiction.

### The inequality to aim for

Fix an auxiliary prime $q$. By the prime number theorem, the sum of $(\log p)/p$ over the primes in the interval $(X,qX]$ tends to $\log q$ as $X\to\infty$.

Suppose there is a zero off the critical line. In the explicit formula, the term of that zero oscillates with $X$. By selecting only the places where the term is positive, one obtains a union of intervals of numbers of size about $X$ whose total logarithmic length is at most $\log q$ and over which the sum is at least $\log q+\varepsilon$, with $\varepsilon\gt0$. Since $\varepsilon$ varies with $X$ and may tend to 0 as $X\to\infty$, this alone does not contradict the prime number theorem.

Detecting $\varepsilon$ requires an estimate precise enough for the main term $\log q$ to cancel. For curves, the main terms canceled because rational points were counted with multiplicity $r$. Over the integers one likewise counts primes with multiplicity $m$ and aims for an estimate corresponding to the inequality in the right-hand column.

| | Curve of genus $g$ over the finite field $\mathbb F_Q$ (Bombieri) | Integers (goal) |
|---|---|---|
| What is counted | Rational points, $Q+\Delta$ of them | Primes, with the sum of $(\log p)/p$ equal to $\log q+\varepsilon$ |
| Multiplicity | $r=\sqrt Q$ | $m$ |
| Inequality | $r(Q+\Delta)\le rQ+(2g+1)Q$ | $m(\log q+\varepsilon)\le m\log q+A\log q$ |
| Resulting bound | $\Delta\le(2g+1)\sqrt Q$ | $\varepsilon\le(A\log q)/m$ |

Here $A$ is the number of extra base $q$ digits used. If there is a zero off the critical line, one can take $m$ slightly smaller than the square root of the size $X$ of the primes and choose the intervals so that $m\varepsilon$ is at least a positive power of $m$. Let $A$ be the integer part of $\sqrt{\log m}$. Then $m\varepsilon$ is far larger than $A\log q$, and the inequality would give a contradiction [[ERH26, §2.3]](/references/#erh26). The actual proof does not establish this inequality itself. It uses the fact that $m\varepsilon$ is larger than $A\log q$ to bound from above the increase in rank described below, and derives a contradiction from that.

### How multiplicity is created

Bombieri uses Frobenius twice: it fixes the values at rational points, and raising to the $r$-th power preserves addition. Over the integers, **two different primes** play these two roles.

1. **The prime $p$ to be counted**: Fermat's little theorem $a^p\equiv a\pmod p$ corresponds to the fact that values at rational points are fixed.
2. **The fixed prime $q$**: If $m$ is a power of $q$, then $b^m\equiv b\pmod q$. Raising a base $q$ digit $b$ to the $m$-th power does not change its value modulo $q$, and this is used to produce $m$-th powers.

### The contradiction from the increase in rank

Bombieri's proof shows separately that the auxiliary function is not 0. A function with more zeros than poles is 0, so constructing a nonzero function bounds the number of zeros.

Over the integers, the same role is played by the increase of a rank-like quantity when exact values are added to a tensor that records values of integers. Let $e$ be the increase per recorded value. The rank-like quantity is given by a functional that measures tensors whose indices are placed at points of the plane. It is a quantity of the same kind as the tensor price of the OpenAI series ([Arithmetic tensor geometry](/background/arithmetic-tensor-geometry/)).

| Estimate | Reason |
|---|---|
| The limit superior of $e$ as $X\to\infty$ is at most 0 | If the sum over primes has an excess, the total amount of divisibility exceeds the size of the values, and adding the exact values gives no new information |
| $e\ge c_0A-o(A)$ for a constant $c_0\gt0$ | One constructs an explicit tensor in which the $A$ extra digits remain independent. Sums over primes are not used |

Since $A\to\infty$, the two estimates are incompatible. Hence there are no zeros off the critical line [[ERH26, §2.5]](/references/#erh26). The strategy is the same over a general number field.

## The three other methods

### Theta lifts (November, Alpöge and Claude)

This proof treats Dirichlet $L$-functions. Since there is no operation corresponding to differentiation of integers, it regards **one theta lift between unitary groups as one unit of multiplicity**, and chains together about $\sqrt X$ lifts for a sum over primes of length $X$. Estimating the covolume of a lattice of automorphic forms from above and below gives a one-sided bound for the sum over primes [[Banks26, §1.3]](/references/#banks26).

Alpöge describes the argument as "a descendant of Stepanov's" [[Alpoge26]](/references/#alpoge26). It was prompted by an OpenAI manuscript of October 1, which uses congruences coming from Frobenius to show that an auxiliary determinant is divisible by high powers of primes, and deduces that there are no Landau–Siegel zeros [[LandauSiegel26]](/references/#landausiegel26). Alpöge read this as "Stepanov without multiplicity" and looked for a way to add multiplicity.

OpenAI also wrote manuscripts on September 30 and October 5 claiming that all Dirichlet $L$-functions, including ζ, have no zeros in $\mathop{\mathrm{Re}}s\gt7/8$ and in $\mathop{\mathrm{Re}}s\gt11/12$, respectively (the quasi-Riemann hypothesis). They average over families of characters, which is different from Stepanov's method [[QuasiRH26]](/references/#quasirh26), [[QuasiRH26b]](/references/#quasirh26b).

### Estimating a height in two ways (December, Alpöge and others)

This proof treats the Dedekind $\zeta$ function of an arbitrary number field. According to the commentary added by Sernau, **its model is Weil's proof** [[Sernau26b]](/references/#sernau26b), [[Rubinstein26b, §IV]](/references/#rubinstein26b).

A test function $f$ plays the role of a divisor $D$ on the product $C\times C$. What is shown is an analogue of $D\cdot D\le2d_1d_2$, where $d_1$ and $d_2$ are the two degrees of $D$. With the indices for elements of the Galois group omitted, it has the following form.

$$
\sum_m\Lambda(m)\int f(m\mu)f(\mu)d\mu\le\int f(\mu)d\mu\int f(\mu)\frac{d\mu}{\mu}+\text{(error)}
$$

The positivity available for curves (the Hodge index theorem) cannot be used. Instead, the height of a single object is bounded from above by the size of elements of the ring of integers and from below by the multiplicity at each prime.

### Synthetic intersection theory (December 19 and 25, OpenAI)

This method imitates Weil's proof more directly. Rather than constructing the product $\mathop{\mathrm{Spec}}\mathbb Z\times_{\mathbb F_1}\mathop{\mathrm{Spec}}\mathbb Z$, it builds, inside a category of lattices, only the data needed for computations on the product ([Synthetic intersection theory and synthetic arithmetic cohomology](/background/spec-z-as-a-curve/#綜合的交叉理論と綜合的数論コホモロジー)).

It shows that a quantity called the energy, which corresponds to the positivity in the Hodge index theorem, is nonnegative. Besides an upper bound, this yields cancellation in sums with varying signs, so the method applies to $L$-functions of elliptic curves over $\mathbb Q$ [[EllipticRH26]](/references/#ellipticrh26). The manuscript of December 25 extended it to regular algebraic, polarizable cuspidal automorphic representations over totally real and CM fields [[StrongBSD26]](/references/#strongbsd26).

What this method proves directly is the case of $L$-functions such as those of elliptic curves. The manuscript of December 25 includes the Riemann hypothesis for Artin $L$-functions among its inputs.

## Comparison of the four methods

| | Arithmetic tensor geometry | Theta lifts | Two estimates of a height | Synthetic intersection theory |
|---|---|---|---|---|
| Model | Stepanov–Bombieri | Stepanov–Bombieri | Weil | Weil |
| Substitute for a nonzero function | Integer-valued tensor | Lattice of automorphic forms | "Digit points" on which multiplication by $p$ acts like Frobenius | Space of sections in a category of lattices |
| Source of precision | $m$-th powers of base $q$ digits | About $\sqrt X$ lifts | Test function with two peaks | Nonnegativity of the energy |
| Resulting bound for primes | Upper only | Upper only | Upper only | Two-sided |
| Passage to zeros | Explicit formula and contradiction | Landau's lemma | Landau's lemma | Holomorphy of a Laplace transform |

Every method uses a product formula that compares divisibility with size.

[[constantterm26]](/references/#constantterm26) contains two proofs of the Riemann hypothesis for ζ. One estimates a height in two ways. The other is a different method that regards primes as closed orbits ([The proof of the Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/)).
