---
title: "Heights of rational points and harmonic forms"
---

A rational point $P$ on an elliptic curve defines an extension of representations and corresponds to a harmonic one-form on $\mathcal C_F$ ([Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/)). This correspondence is not unique, however. Multiplying all harmonic forms by 2 at once does not change the local actions at finite places, so the length of a harmonic form does not yet have a meaning.

Paper XIV chooses the correspondence anew so that the squared length of the harmonic form corresponding to $P$ is twice the **Néron–Tate height** of $P$. Paper XVIII varies the $L$-function slightly to separate its central zero, and studies how the height of $P$ is distributed among the separated zeros. The rank equality in the BSD conjecture compares two numbers, the rank of the group of rational points and the order of the zero. These two papers relate individual rational points to harmonic forms and zeros.

| Paper | Question | Claim |
|---|---|---|
| XIV | What is the length of the harmonic form corresponding to $P$? | The inner product agrees with that of the Néron–Tate height |
| XVIII | When a zero of order $r$ separates into $r$ zeros, how does $P$ decompose? | $P$ decomposes into $r$ orthogonal components, and the sum of their squared lengths is twice the height |

The best-known earlier result relating heights to $L$-functions is the formula proved by Gross and Zagier in 1986. It expresses the height of special rational points, the Heegner points, in terms of the first derivative of an $L$-function ([history](/background/rational-points-and-l-functions/#2025-年以前の主な結果)).

| | Rational points | Compared with the height |
|---|---|---|
| Gross–Zagier formula | Heegner points | The first derivative of the $L$-function |
| Paper XIV | All rational points | The length of the harmonic one-form |

The symbols and the sign convention for weights are those of [Notation and terms: extensions of representations, heights and geometric origin](/extensions-and-selmer-groups/notation/).

## Example: the height of a point on an elliptic curve

Start with the rational point $P=(25/4,75/8)$ on the elliptic curve $E:y^2=x^3-25x$. Doubling it $m$ times gives $2^mP$, and the number of digits of the $x$-coordinate grows rapidly.

| Point | $x$-coordinate | $h$, the logarithm of the larger of the numerator and the denominator | $h$ divided by $4^m$ |
|---|---|---|---|
| $P$ | $25/4$ | 3.219 | 3.219 |
| $2P$ | $1681/144$ | 7.427 | 1.857 |
| $4P$ | $11183412793921/2234116132416$ | 30.045 | 1.878 |
| $8P$ | The numerator has 53 digits | 121.566 | 1.899 |

From $2P$ on, each doubling multiplies $h$ by about 4. The Néron–Tate height $\hat h(P)$ of $P$ is defined by dividing $h$ by $4^m$, taking the limit, and then dividing by 2. In this example $2\hat h(P)\approx1.899$. The division by 2 reflects the fact that the $x$-coordinate has a double pole at the origin of $E$.

The height is a quadratic form that vanishes only at points of finite order. Therefore

$$
\langle P,Q\rangle=\hat h(P+Q)-\hat h(P)-\hat h(Q)
$$

defines a positive definite inner product on the group of rational points modulo the subgroup of points of finite order. In this inner product the squared length of $P$ is $2\hat h(P)$. On a general abelian variety $A$, each choice of a symmetric ample line bundle $L$ determines a height $\hat h_L$.

## Reading the height at the archimedean places

### Moving contributions by the product formula

The Néron–Tate height is a sum of contributions from all places, whereas the integral of a harmonic form gives a single complex number. Paper XIV compares the two by moving all contributions of the finite places to the archimedean places [[TensorCurveXIV26, §1.2]](/references/#tensorcurvexiv26).

Take a point $P$ of $A$ and a point $Q$ of the dual abelian variety $A^\vee$. The product $A\times A^\vee$ carries the Poincaré line bundle, whose fiber at $(P,Q)$ is a one-dimensional vector space over $F$. Let $F=\mathbb Q$ and choose a nonzero element $s$ of the fiber. The height of $(P,Q)$ is $-1$ times the sum over all places of the logarithms of the norms of $s$. By the product formula, this value does not depend on the choice of $s$. If $Q=\lambda_L(R)$ is the image of a point $R$ of $A$ under the homomorphism $\lambda_L:A\to A^\vee$ defined by $L$, the value is $\hat h_L(P+R)-\hat h_L(P)-\hat h_L(R)$.

Multiplying $s$ by $p$ lowers the logarithm of its norm by $\log p$ at the prime $p$, raises it by $\log p$ at the archimedean place, and leaves it unchanged at all other places. If $P$ is replaced by a suitable integer multiple $aP$, this operation alone makes the logarithm of the norm 0 at every prime. The height of $(aP,Q)$ is then $-1$ times the logarithm of the norm at the archimedean place, and dividing it by $a$ gives the height of $(P,Q)$.

### The period of a three-step extension

The same can be expressed in the language of extensions of representations. The point $P$ defines an extension of the trivial representation by $V_\ell A$. The point $Q$ defines an extension of the trivial representation by $V_\ell A^\vee$, whose dual, twisted by the cyclotomic character, is an extension of $V_\ell A$ by $\mathbb Q_\ell(1)$. Choose a three-step extension that combines the two and satisfies the Selmer condition at every finite place. The condition at finite places corresponds to normalizing the norms of $s$ to be 1. Since this extension is built from an abelian variety and its points, it has Betti and de Rham structures in addition to its $\ell$-adic representation ([Periods and extensions of representations](/background/periods/#周期と表現の拡大)). At the archimedean place there are two ways to lift the element 1 of the trivial representation to the extension, one by the real structure of the Betti structure and the other by the Hodge filtration of the de Rham structure. Their difference is called the **period**, and up to sign its real part is the height of $(P,Q)$.

On the side of $\mathcal C_F$ there is the cup product of the harmonic one-forms corresponding to $P$ and $Q$. When the cup product is nonzero, a correcting residue at the archimedean places was needed to make the three-step extension into a flat connection ([Correction at the archimedean places](/extensions-and-selmer-groups/higgs-bundles/#無限素点での補正)). The space of harmonic forms of degree 2 is one-dimensional, so the cup product is given by a single complex number, called its **degree**. In the main theorem of Paper XIV, this degree is $i$ times the real part of the period above [[TensorCurveXIV26, Theorem 1.1]](/references/#tensorcurvexiv26). The [antilinear operator $J$](/arithmetic-tensor-curve/harmonic-forms/#数論的テンソル曲線上の切断としての実現) on $\mathcal H$ and the polarization defined by $L$ turn the cup product into a positive definite inner product.

## Paper XIV: normalization of harmonic forms

Consider all geometric $U$ of weight $-1$ simultaneously. We look for a map that assigns to each extension $x$ of the trivial representation by $U$ satisfying the Selmer condition a harmonic one-form $u_x$ with coefficients in $R_F(U)$. First impose the following conditions.

- The sum of extensions corresponds to the sum of harmonic forms.
- The map is compatible with maps between coefficients, such as those given by homomorphisms of abelian varieties.

These conditions do not determine $u_x$. Paper XIV compares extensions with harmonic forms by means of sections on the arithmetic tensor curve, and reduces the remaining freedom to a constant factor common to all coefficients [[TensorCurveXIV26, §1.3]](/references/#tensorcurvexiv26). Compatibility with complex conjugation and the height of a single point then determine the constant up to sign. The point used for this normalization is the point $P=(25/4,75/8)$ of the example above [[TensorCurveXIV26, Corollary 40.4]](/references/#tensorcurvexiv26). Write $u_P$ for the harmonic form corresponding to the Kummer class of a point $P$. This one normalization yields the following equality for the points of all abelian varieties over all number fields.

$$
\langle u_P,u_Q\rangle_L=\hat h_L(P+Q)-\hat h_L(P)-\hat h_L(Q)
$$

In particular, $\lVert u_P\rVert_L^2=2\hat h_L(P)$. The form $u_P$ does not depend on the choice of $L$; only the inner product varies with $L$. Using the finiteness of Tate–Shafarevich groups, which a separate OpenAI manuscript of December claims, $P\mapsto u_P$ becomes an isomorphism from $A(F)\otimes\mathbb C$ to the space of stationary harmonic forms, those fixed by the flow. For elliptic curves $E/\mathbb Q$, Deninger had conjectured an isomorphism of this kind.

## Paper XVIII: separation of zeros and components of rational points

### The question

Let $E/\mathbb Q$ be an elliptic curve without complex multiplication, of rank $r\ge1$. By the rank equality in the BSD conjecture ([as claimed in the OpenAI series](/extensions-and-selmer-groups/selmer-groups/#主定理)), $L(E/\mathbb Q,s)$ has a zero of order $r$ at $s=1$. If we regard it as $r$ zeros that coincide at one point, we can ask which part of a rational point $P$ corresponds to which zero. As long as the zeros coincide, they cannot be told apart.

### An example with eigenvalues of a matrix

Give $\mathbb R^3$ an inner product, and consider the skew-symmetric matrix

$$
D=\begin{pmatrix}0&-a&0\\a&0&0\\0&0&0\end{pmatrix}\qquad(a\gt0)
$$

which represents the velocity of a rotation about an axis. With a parameter $\varepsilon$, the roots of $\det(s-\varepsilon D)=s(s^2+\varepsilon^2a^2)$ form a triple root $s=0$ for $\varepsilon=0$ and separate into $0$ and $\pm i\varepsilon a$ for $\varepsilon\ne0$. The eigenspaces of these roots are three mutually orthogonal lines. If a vector $P$ makes an angle $\alpha$ with the axis, projecting it to the three lines divides its squared length in the following proportions.

| Root | Eigenspace | Share of $\lVert P\rVert^2$ |
|---|---|---|
| $0$ | The axis of rotation | $\cos^2\alpha$ |
| $i\varepsilon a$ | A line in the complexification of the plane of rotation | $\frac12\sin^2\alpha$ |
| $-i\varepsilon a$ | The complex conjugate of that line | $\frac12\sin^2\alpha$ |

Changing the direction of the axis leaves the roots unchanged but changes the shares. The positions of the roots alone therefore do not determine the shares.

### The claim

Paper XVIII puts the height inner product on the space of rational points $E(\mathbb Q)\otimes\mathbb C$ and chooses a skew-symmetric matrix $D$ acting on it. It varies the Euler factors at primes of good reduction slightly with a parameter $\varepsilon$, in such a way that the zero near $s=1$ separates into exactly the points $1+\varepsilon\lambda_j$. Here $\lambda_1,\ldots,\lambda_r$ are the eigenvalues of $D$, which are distinct and have real part 0. If $r$ is odd, one of them is 0. For real $\varepsilon$ the zeros move on the line $\mathop{\mathrm{Re}}s=1$ [[TensorCurveXVIII26, Theorem 1.1]](/references/#tensorcurvexviii26).

To each of the separated zeros corresponds a cohomology class that plays the role of a harmonic form. As $\varepsilon\to0$, these classes become the components $u_{P,j}$ obtained by projecting $u_P$ to the eigenspaces of $D$, and

$$
\sum_{j=1}^r\lVert u_{P,j}\rVert^2=2\hat h(P)
$$

holds. For the $D$ chosen in Paper XVIII, none of the components is 0 unless $P$ has finite order.

The matrix $D$ is not determined naturally by $E$ but is chosen in the construction. If the entries of $D$ are chosen sufficiently generally, a single projection $u_{P,j}$ determines $P$ up to points of finite order. For $r\ge3$, even the single real number $\lVert u_{P,j}\rVert^2$ determines $P$ up to sign and points of finite order [[TensorCurveXVIII26, Proposition 12.2]](/references/#tensorcurvexviii26).

The $L$-functions obtained for $\varepsilon\ne0$ are not $L$-functions of cuspidal automorphic representations [[TensorCurveXVIII26, Proposition 6.2]](/references/#tensorcurvexviii26). The separation of zeros is an auxiliary deformation for studying the structure of the rational points at $\varepsilon=0$.
