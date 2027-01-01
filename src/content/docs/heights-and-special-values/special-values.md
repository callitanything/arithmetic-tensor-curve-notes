---
title: "Leading terms of L-functions and determinants"
---

The **leading term** of an $L$-function at a point is the first nonzero coefficient of its Laurent expansion there. The BSD conjecture and the Bloch–Kato conjecture say that the leading term is determined by periods, heights of rational points or logarithms of units, orders of finite groups, and similar quantities ([Rational points on elliptic curves and special values of L-functions](/background/rational-points-and-l-functions/)).

Paper XV expresses the leading term of an abelian variety as a determinant of the generator of the flow on $\mathcal C_F$ and as a ratio of the volumes of two groups. Papers XV.A and XV.B treat Artin representations, algebraic Hecke characters and related objects. They obtain the leading terms, including signs and arguments, from a single element of a one-dimensional vector space over the coefficient field.

| Paper | Objects | Earlier results | Claim |
|---|---|---|---|
| XV | Abelian varieties | A separate manuscript [[StrongBSD26]](/references/#strongbsd26) claims a proof of the formula for the leading term | The leading term is expressed as a determinant of the generator of the flow and as a ratio of the volumes of two groups |
| XV.A | Artin representations, at all integers | At $s=0$, Stark and Tate proved the case where the values of the character are rational. For abelian extensions of $\mathbb Q$, Burns, Greither and Flach proved the result at all integers, including integrality. At critical integers, where the $\Gamma$-factors on both sides of the functional equation have no poles, Deligne proved that the ratio to the period is rational | The leading terms are evaluations of a single vector over the coefficient field |
| XV.B | Algebraic Hecke characters and, more generally, Galois representations whose image becomes abelian after restriction to a finite extension, at all integers | At critical points where the value is nonzero, Kufner proved over arbitrary number fields that the ratio of the value of an algebraic Hecke character to the period is algebraic | A claim of the same form as in Paper XV.A, whatever the order of the zero |

The earlier results are quoted from the introductions of Papers XV.A and XV.B.

## Example: the product of the nonzero eigenvalues of a matrix

Let $M$ be a diagonalizable square matrix of finite size. The polynomial $\det(z-M)$ has a zero at $z=0$ whose order $r$ equals the dimension of the eigenspace for the eigenvalue 0. Dividing by the corresponding power of $z$ gives

$$
\lim_{z\to0}z^{-r}\det(z-M)=\prod_{\lambda\ne0}(-\lambda)
$$

The leading term is determined by the nonzero eigenvalues alone.

The zeros of an $L$-function appear as eigenvalues of the generator of the flow on a space of harmonic forms ([Harmonic forms and zeros of L-functions](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点)). There are infinitely many eigenvalues, so the product is replaced by a **zeta-regularized determinant**. From the eigenvalues $\lambda_1,\lambda_2,\ldots$ one forms the function $\zeta(w)=\sum_n\lambda_n^{-w}$, continues it analytically, and takes $\exp(-\zeta^{\prime}(0))$ as the value of the product. For example, the product of all positive integers becomes $\sqrt{2\pi}$.

## Paper XV: the leading term for abelian varieties

Let $A$ be an abelian variety of dimension $g$ over a number field $F$, let $n=[F:\mathbb Q]$, and let $r$ be the rank of $A(F)$. Let $\Theta_A$ be the generator of the flow on the space of harmonic one-forms with coefficients in the first homology of $A$, shifted so that the center $s=1$ of $L(A/F,s)$ corresponds to the eigenvalue 0.

### Expression as a determinant

By the finiteness of $\mathrm{III}$, which a separate OpenAI manuscript of December claims, the eigenspace for 0 is spanned by the harmonic forms $u_P$ corresponding to rational points ([Heights of rational points and harmonic forms](/heights-and-special-values/heights/#論文-xiv-調和形式の正規化)) and has dimension $r$. The zeta-regularized determinant $\det_\zeta$ on its orthogonal complement equals the leading term up to a power of $2\pi$ [[TensorCurveXV26, Proposition 2.2]](/references/#tensorcurvexv26).

$$
{\det}_\zeta\left(\left.\frac{-\Theta_A}{2\pi}\right|_{(\ker\Theta_A)^\perp}\right)
=(2\pi)^{r-ng}\frac{L^{(r)}(A/F,1)}{r!}
\qquad\text{(1)}
$$

### Expression by volumes

The formula for the leading term in the BSD conjecture involves the period, the determinant of the height pairing, the order of the Tate–Shafarevich group $\mathrm{III}$, the numbers of points of finite order, and factors at the places of bad reduction (the Tamagawa numbers). Paper XV combines these into the volumes of two compact groups.

| Group | Definition | Contributions to the volume |
|---|---|---|
| $G_1$ | The group of all characters of $A^\vee(F)$, the group of rational points of the dual abelian variety | The determinant of the height pairing and the number of points of finite order in $A^\vee(F)$ |
| $G_2$ | The group of all isomorphism classes of tuples consisting of an $A$-torsor that has points at all places, a point at each place, and further data. It has $\mathrm{III}$ as a quotient | The period, the Tamagawa numbers, the order of $\mathrm{III}$ and the number of points of finite order in $A(F)$ |

The main theorem of Paper XV claims that both sides of (1) equal $\mathrm{vol}(G_2)/\mathrm{vol}(G_1)$ [[TensorCurveXV26, Theorem 1.1]](/references/#tensorcurvexv26). The computation of the volumes and (1) are proved separately, and the formula for the leading term in [[StrongBSD26]](/references/#strongbsd26) is used to connect them. Paper XV is therefore not a new proof of the BSD conjecture.

An advantage of the expression by volumes is that $G_2$ can be defined without assuming that $A(F)$ is finitely generated or that $\mathrm{III}$ is finite. Compactness of $G_2$ is equivalent to these two finiteness statements together [[TensorCurveXV26, §1, Proposition 3.1]](/references/#tensorcurvexv26).

### Signs and integrality

Volumes are positive, so they do not show the signs of heights. Paper XV treats the period and the determinant of the height pairing with their signs. It claims that the leading term divided by the product of these two is a rational number, and that integrality holds at each prime [[TensorCurveXV26, Theorem 1.2]](/references/#tensorcurvexv26). This claim too takes the formula in [[StrongBSD26]](/references/#strongbsd26) as an input.

## Paper XV.A: leading terms of Artin L-functions

### Example: units and signs

Let $\chi$ be the Dirichlet character corresponding to the quadratic field $\mathbb Q(\sqrt2)$. Then $L(\chi,s)$ has a simple zero at $s=0$, and

$$
L^{\prime}(\chi,0)=\log(1+\sqrt2)=0.8813\ldots
$$

The right-hand side is the logarithm of the unit $1+\sqrt2$. Extending the coefficients of the unit group to the rational numbers gives a one-dimensional $\mathbb Q$-vector space, and the logarithm becomes a map from this space to $\mathbb R$. The leading term is the image of one element of the space, $1+\sqrt2$.

### The claim

Let $V$ be an Artin representation of $G_F$ with coefficients in a number field $k$, and let $j$ be an integer. Combining the determinants (top exterior powers) of the space of the Artin representation, of unit groups or algebraic $K$-groups, and of spaces of periods gives a one-dimensional vector space $\mathscr D(V,j)$ over $k$. In the example above, where $V=\chi$ and $j=0$, choosing a basis of the representation space of $\chi$ identifies $\mathscr D(\chi,0)$ with the one-dimensional space obtained by extending the coefficients of the unit group to the rational numbers. For each complex embedding of $k$, periods and regulators (the maps that play the role of the logarithm in the example) assign values to the elements of $\mathscr D(V,j)$.

For an embedding $a:k\hookrightarrow\mathbb C$, write $V_a$ for the complex representation obtained from $V$, and $L^{\ast}(V_a,j)$ for the leading term of $L(V_a,s)$ at $s=j$. Paper XV.A claims that there is a unique element $z(V,j)$ of $\mathscr D(V,j)$ whose value equals $L^{\ast}(V_a,j)$ for **all** embeddings $a$ [[TensorCurveXVA26, Theorem 1.1]](/references/#tensorcurvexva26). In other words, once a basis $b$ of $\mathscr D(V,j)$ is chosen, the ratio of $L^{\ast}(V_a,j)$ to the value of $b$ is the image $a(x)$ of a single element $x\in k^\times$ that does not depend on $a$. The case $j=0$ includes the Stark conjecture as formulated by Tate, on the rationality of the ratio of the leading term to the regulator. The case $j\lt0$ includes a conjecture of Gross.

The element $z(V,j)$ also satisfies integrality conditions. For each prime $p$, when $z(V,j)$ is mapped to a one-dimensional space built from Galois cohomology, it becomes a generator of the integral part.

### Signs of bases and group rings

The signs of integral bases cannot be changed independently for each character. The Galois group $G$ of $\mathbb Q(\sqrt2,\sqrt3)$ has order 4 and four characters. Multiplying the values at the four characters by $-1,1,1,1$ preserves integrality at each character. But in the element of the group ring that has these four values, the coefficient of the identity is

$$
\frac{-1+1+1+1}4=\frac12
$$

so the element does not lie in the group ring $\mathbb Z_2[G]$ with 2-adic integer coefficients. One therefore has to check consistency between characters for the signs of the leading terms as well as for their absolute values.

For each prime $p$, Paper XV.A constructs a system of integral bases compatible in the group rings of all finite Galois extensions of $\mathbb Q$, and claims that every $z(V,j)$ is obtained from this one system [[TensorCurveXVA26, Theorem 1.2]](/references/#tensorcurvexva26).

## Paper XV.B: algebraic Hecke characters

The elliptic curve $A:y^2=x^3+(1-i)x$ over $\mathbb Q(i)$ has complex multiplication by $\mathbb Z[i]$. Its $L$-function $L(A/\mathbb Q(i),s)$ is a product of the $L$-functions of two Hecke characters, each with a simple zero at the center. Their derivatives at the center are complex conjugates $c$ and $\bar c$, with arguments $\pi/16$ and $-\pi/16$ [[TensorCurveXVB26, Proposition 6.1]](/references/#tensorcurvexvb26).

The leading term for $A$ is $c\bar c=\lvert c\rvert^2$, so the formula of the BSD conjecture determines only $\lvert c\rvert$. Paper XV.B expresses $c$ in terms of a period, the height of the point $P=(i,1)$ and a single element $\alpha$ of $\mathbb Q(i)$, as follows.

$$
c=-\frac{r_0}u\cdot2\hat h(P)\cdot\alpha,\qquad u=2^{1/8}e^{-\pi i/16}
$$

Here $r_0$ is a positive real number determined by the period of $y^2=x^3+x$. Since $\alpha$ is a negative rational number, the argument of $c$ is that of $1/u$, namely $\pi/16$.

In general, Paper XV.B treats Galois representations whose image becomes abelian after restriction to a finite extension and whose Frobenius weights are all equal. It claims that, at every integer, the leading terms for all complex embeddings of the coefficient field are values of a single vector [[TensorCurveXVB26, Theorem 1.1]](/references/#tensorcurvexvb26). It uses quantities that play the role of heights of rational points at the center, and regulators away from the center.

## What remains for general Galois representations

Paper XV.B covers only Galois representations whose image becomes abelian after restriction to a finite extension, which include Artin representations. For elliptic curves without complex multiplication, Paper XV treats only the center $s=1$ and no other integers. The leading terms of general geometric Galois representations, such as higher symmetric powers of modular forms without complex multiplication, are outside the scope of the three papers.
