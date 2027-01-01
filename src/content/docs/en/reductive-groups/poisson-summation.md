---
title: "Transfer of automorphic forms and counts of integral points"
---

The preceding three pages treat functoriality as a correspondence between automorphic representations. Paper XIX realizes this correspondence by integral operators that send automorphic forms, as functions, to other automorphic forms. The source is a product of groups $\mathrm{GL}_m$ and their inner forms, and the target is a product of groups $\mathrm{GL}_n$. In this range the existence of the target automorphic representation is already known from the [functoriality](/langlands-correspondence/cusp-forms/#関手性) of Paper VIII and related papers. The operators are built from a Poisson summation formula on an algebraic variety containing the group (a monoid), which also counts contributions from boundary points.

Paper XX is not about functoriality. It treats all cuspidal automorphic representations over $\mathbb Q$, and claims that once an upper bound on the rank is fixed, the zeros of all cuspidal automorphic $L$-functions in that range can be recovered from the number of integral solutions of a single equation. One of its applications reads off the terms of the summation formula of Paper XIX from counts of integral points, so we describe both papers here.

| Paper | Input | Output |
|---|---|---|
| XIX | A cusp form $\varphi$ and a test function | The transferred automorphic form |
| XX | The number of positive integral points on one quartic hypersurface | The zeros of all cuspidal automorphic $L$-functions of rank at most $N$ |

Both papers take as inputs the correspondence given by the [arithmetic tensor curve](/arithmetic-tensor-curve/curve/), the Ramanujan conjecture, and the statement that the zeros of the $L$-functions lie on the critical line.

## Paper XIX: transfer by integral operators

### Correspondence of representations and transfer of forms

Let $\pi$ be a cuspidal automorphic representation of $\mathrm{GL}_4(\mathbb A_F)$, and let $\alpha_1,\ldots,\alpha_4$ be the eigenvalues of its Satake parameter at an unramified place. Functoriality for the exterior square $\wedge^2$ gives an automorphic representation $\Pi$ of $\mathrm{GL}_6(\mathbb A_F)$ with the 6 eigenvalues $\alpha_i\alpha_j$ ($i\lt j$). Kim proved the existence of $\Pi$ in 2003 by a method different from that of Paper XIX.

The 6 products specify which representation $\Pi$ is, but they give no way to construct a function belonging to $\Pi$ from a function $\varphi$ belonging to $\pi$. For each choice of a test function $f$, Paper XIX constructs a kernel function $K_f$ and obtains an automorphic form on $\mathrm{GL}_6$ by integrating $\varphi$ against $K_f$.

### Earlier work

| Year | Content |
|---|---|
| 1950 | Tate's thesis. Derived the functional equations of $L$-functions of Hecke characters from the Poisson summation formula on the adeles |
| 1972 | Godement and Jacquet [[GodementJacquet72]](/references/#godementjacquet72). Derived the functional equation of the standard $L$-function of $\mathrm{GL}_n$ from the Poisson summation formula on the space of square matrices |
| 2000 | Braverman and Kazhdan. For general representations of the dual group, conjectured the existence of a monoid in place of the space of matrices, a Fourier transform and a summation formula |
| 2013 | L. Lafforgue. Proposed a way to construct kernel functions for functorial transfer from the summation formula |

### Contributions of boundary points

Tate's method obtains sums over the multiplicative group $F^\times$ from the Poisson summation formula on the line $F$. For a Schwartz function $f$ on the adele ring $\mathbb A_F$ and its Fourier transform $\widehat f$,

$$
f(0)+\sum_{x\in F^\times}f(x)=\widehat f(0)+\sum_{x\in F^\times}\widehat f(x)
$$

The line is the multiplicative group with the single point 0 added, so $f(0)$ is the contribution of the boundary point. For $\mathrm{GL}_n$, the role of the line is played by the space obtained by adding the matrices of determinant 0 to the group. In the proposal of Braverman and Kazhdan, each representation $V$ of the dual group has an associated monoid containing the group as an open subset.

For general $V$ the contribution of a boundary point need not be the value of a function at that point. Paper XIX gives the example of the multiplicative group over $\mathbb Q$ with $V$ the sum of two copies of the standard character [[TensorCurveXIX26, §2]](/references/#tensorcurvexix26). Let $d(n)$ be the number of positive divisors of $n$ and $K_0$ the modified Bessel function. The sum over the points of the group then takes the form

$$
S(c)=4\sum_{n\ge1}d(n)K_0(2\pi cn)\qquad(c\gt0)
$$

and the summation formula becomes Koshliakov's formula

$$
S(c)+\gamma-\log(4\pi)+\log c=\frac1c\Bigl(S(1/c)+\gamma-\log(4\pi)-\log c\Bigr)
$$

The contribution of the point 0 is $\gamma-\log(4\pi)+\log c$. The test function has limit 0 at 0, so the contribution is determined not by this limit but by the whole behavior of the function near 0.

### The summation formula

Let $G$ be a product of groups $\mathrm{GL}_m$ and their inner forms. Let $Z_F$ be the global Langlands group, and let $V$ be a finite-dimensional representation of $\widehat G\times Z_F$ for which the image of $Z_F$ is bounded. Assume that $G$ has a rational character $\delta$ whose pairing with every weight of $V$ is positive. For the standard representation, $\delta$ is the determinant. Write $\overline G_V$ for the monoid containing $G$. The summation formula of Paper XIX has the following form [[TensorCurveXIX26, Theorem 1.1]](/references/#tensorcurvexix26).

$$
\sum_{x\in\overline G_V(F)}e_x(f)=\sum_{y\in\overline G_{V^\vee}(F)}e_y(\mathcal Ff)
$$

- If $x$ is a point of $G(F)$, then $e_x(f)=f(x)$. At a boundary point, $e_x(f)$ is determined by the values of $f$ in arbitrarily small neighborhoods of $x$.
- $\mathcal F$ is the Fourier transform, defined as multiplication by the $\gamma$-factors determined by $V$. $V^\vee$ is the dual representation of $V$.

The space of test functions is defined by the condition that, for each $\pi$, the poles of the transform are among those of the $L$-function defined by $V$. In this sense the claim of Paper XIX is a spectral formulation of the conjecture of Braverman and Kazhdan.

### The transfer operators

The summation formula requires a character $\delta$ whose pairing with every weight of $V$ is positive. Representations of the dual group used in functoriality, such as the direct sum of a representation and its dual, may have no such character. Paper XIX creates one by adding an auxiliary group. In the exterior square example it adds $\mathrm{GL}_5$ to $G=\mathrm{GL}_4$ and uses the summation formula for

$$
V=\wedge^2\mathrm{Std}_4\otimes\mathrm{Std}_5
$$

Every weight of $V$ has pairing 1 with the determinant of $\mathrm{GL}_5$. In general, if the target is $\mathrm{GL}_n$, one adds $\mathrm{GL}_{n-1}$.

```mermaid
flowchart TD
  A["Summation formula on GL_4 × GL_5<br/>(including boundary points)"] -->|"integrate over a unipotent<br/>subgroup of GL_5 and<br/>extend to GL_6"| B["Kernel function K_f(a,b,z)<br/>a, b in GL_4, z in GL_6"]
  B -->|"multiply by φ and integrate<br/>over the GL_4 variable b"| C["Automorphic form on GL_6"]
```

The equality of the two sides of the summation formula is used to show that the resulting function is invariant under $\mathrm{GL}_6(F)$. If the contributions of the boundary points are omitted, the two sides no longer agree and this invariance can fail.

According to Paper XIX, if one nonzero $\varphi$ is fixed and only the test function varies, one obtains all smooth automorphic forms belonging to $\Pi$ [[TensorCurveXIX26, Theorem 1.2]](/references/#tensorcurvexix26). Transfer operators are constructed not only for the exterior square but for arbitrary representations of the dual group of $G$.

## Paper XX: counts of integral points and zeros of $L$-functions

### Example: rational points of the projective line

Represent a rational point of the projective line $\mathbb P^1$ by a pair $(a,b)$ of relatively prime integers, up to sign, and define its height to be $\max(\lvert a\rvert,\lvert b\rvert)$. The number of points of height exactly $m$ is $4\phi(m)$, where $\phi$ is Euler's function. There are 4 points of height 1, namely $(1,0)$, $(0,1)$, $(1,1)$ and $(1,-1)$. Hence

$$
\sum_{x\in\mathbb P^1(\mathbb Q)}H(x)^{-s}=4\sum_{m\ge1}\phi(m)m^{-s}=\frac{4\zeta(s-1)}{\zeta(s)}
$$

The left-hand side is called the **height zeta function**. For $0\lt\mathop{\mathrm{Re}}s\lt1$ the numerator does not vanish, so the poles in this range coincide, with multiplicity, with the nontrivial zeros of $\zeta(s)$. A sequence of nonnegative integers, the numbers of points, thus carries the information of all nontrivial zeros of $\zeta(s)$.

### The claim

Paper XX claims a similar result for all cuspidal automorphic representations of $\mathrm{GL}_1,\ldots,\mathrm{GL}_N$. List in a certain order $\pi_1,\pi_2,\ldots$ the unitary cuspidal automorphic representations over $\mathbb A_{\mathbb Q}$ of rank at most $N$ on which the positive real scalars act trivially. If the zeros of infinitely many representations are to appear as poles of one function, zeros of different representations become mixed. The positions of the poles are therefore shifted from the zeros in two ways.

- The real part is shifted by $\frac1{4j}$, which separates the $\pi_j$ onto different lines.
- The imaginary part is shifted by $\pm1$, so that $\pi_j$ and its dual representation, which appear on the same line, can be distinguished. A function built from counts has real coefficients, so the zeros of $\pi_j$ and of its dual always appear in pairs.

For each $N$ there are a smooth quartic hypersurface $S$ over $\mathbb Z$ and integers $D\gt0$ and $b\ge2$. Count the positive integral points of $S$ with the largest coordinate $H(z)$ as the height, and put

$$
Z_S(D+s)=\sum_{z\in S(\mathbb Z)_{\gt0}}H(z)^{-D-s}
$$

The integer $D$ shifts the variable to account for the growth of the number of points as a power of the height. The function $Z_S(D+s)$ continues meromorphically to $\mathop{\mathrm{Re}}s\gt1/2$, and its only poles are the following [[TensorCurveXX26, Theorem 1.1]](/references/#tensorcurvexx26).

- A simple pole at $s=b+1$
- For each zero $1/2+iy$ of the completed $L$-function of each $\pi_j$, the two points $s=\frac12+\frac1{4j}\pm i(y+1)$

The poles on one line determine $\pi_j$ and the multiplicities of its zeros [[TensorCurveXX26, Theorem 4.2]](/references/#tensorcurvexx26). The equation and the way of counting depend only on $N$, not on the level, the conductor or the archimedean component of $\pi_j$. The example of the projective line carries the information of $\zeta(s)$ alone, whereas here the count for a single equation carries the information of infinitely many $L$-functions. A unitary representation on which the scalars act nontrivially is a twist of some $\pi_j$ by a power of the norm, so its zeros are only shifted in the direction of the imaginary axis.

### Recovering the representation from the poles on a line

The zeros $y$ and $-y-2$ give the same two poles, so the zeros cannot be determined by looking at the poles one at a time. Paper XX first determines $\pi_j$. By Landau's formula, averaging $p^{it}$ over the positive imaginary parts $t$ of the poles on the line gives the real number $A_p=p^iT_p+p^{-i}\overline{T_p}$, where $T_p$ is the sum of the Satake parameters of $\pi_j$ at the prime $p$. The value $A_p$ at one prime does not determine $T_p$, but the values at all primes together determine $\pi_j$. Because the imaginary parts of the poles are shifted by $\pm1$, $\pi_j$ can also be distinguished from its dual. Once $\pi_j$ is known, so are its completed $L$-function and its zeros.

### Constructing the equation

The poles of $1/L(s,\pi_j)$ are the zeros of $L(s,\pi_j)$. Take the product of suitably shifted copies of $1/L$ for $\pi_j$ and its dual, and add the coefficients of these products over $j$ with positive weights to form a sequence $c_m$. If one constructs an equation for which the number of points of height $m$ is about $m^D(m^b+c_m)$, the poles of $Z_S(D+s)$ are determined by $\sum_mm^{b-s}$ and $\sum_mc_mm^{-s}$.

Such an equation is constructed by the following two methods [[TensorCurveXX26, Lemma 2.2, Theorem 2.3, Theorem 3.2, §3.3]](/references/#tensorcurvexx26).

- Since $c_m$ can be negative, approximate it by the difference of the sizes of two finite sets, and replace the set to be subtracted by its complement in a large box. The counts then become positive.
- Express the conditions defining the sets by polynomial equations in the integer $m$ and auxiliary variables. All cuspidal automorphic representations can be enumerated in order by a computer, and a set of integers that a computer can enumerate can be described by solutions of an equation with integer coefficients (the theorem of Davis, Putnam, Robinson and Matiyasevich).

The equation has a form in which one coordinate is a polynomial in the others, so as an abstract variety $S$ is isomorphic to affine space. The information about zeros is contained not in the shape of $S$ but in the choice of coordinates and in counting only positive integral points.

## Scope of the results

- The transfer operators of Paper XIX do not cover general reductive groups. There is no claim that the general functoriality of the preceding three pages is realized by integral operators on automorphic forms.
- The choice of test functions in Paper XIX is not unique, and no canonical choice is given.
- Paper XX assumes that the zeros lie on the critical line and does not prove it from counts of points. The computation of the positions of the poles uses results of Papers I, VII and VIII.
