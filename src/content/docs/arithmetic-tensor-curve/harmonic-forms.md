---
title: "Harmonic forms and zeros of L-functions"
---

An idea going back to Hilbert and Pólya explains the zeros of an $L$-function as eigenvalues of a self-adjoint operator. Since the eigenvalues of a self-adjoint operator are real, it would follow that the zeros lie on the critical line. The OpenAI series realizes this idea with a Hilbert space of **harmonic one-forms** on the arithmetic tensor curve $\mathcal C_F$ and the generator of the flow acting on it.

The proof of the location of the zeros, however, does not use this Hilbert space. Paper I assumes the Riemann hypothesis for Dedekind $\zeta$ functions and related results, and obtains from the [degree formula for sections](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式) both that the zeros have real part $1/2$ and the multiplicities $m_\rho(t)$ that give their orders. Paper II shows that $m_\rho(t)$ equals the dimension of an eigenspace in the space of harmonic one-forms.

| [Stage](/proof-overview/strategy/#段階ごとの内容) | What is constructed or proved | Counterpart for curves | Papers |
|---|---|---|---|
| 5. Harmonic forms | elliptic family | Map from the curve to an elliptic curve | II §3 |
| | Inner product on the Hilbert space $\mathcal H$ | Quadratic form given by degrees of maps | II §3 |
| | Sections defined by elements of $\mathcal H$ | Values of maps at points of the curve | II §20–§22 |
| | Unitary action of the flow | Action of Frobenius on $H^1$ | II §3, §20 |
| 6. Zeros | Integrality of the multiplicity $m_\rho(t)$ | Multiplicity of an eigenvalue of Frobenius | I §14 |
| | Number of harmonic forms | Dimension of $H^1$ | II §4–§18 |
| | Orders of zeros and poles of $L$-functions | Cohomology with coefficients and $L$-functions | II §25, IV |
| | Intersection numbers on the product $\mathcal C_F\times\mathcal C_F$ | Intersection numbers of graphs with the diagonal on $C\times C$ | IV §18–§19 |

## Example: zeros for a curve over a finite field

Let $C$ be a smooth projective curve over $\mathbb F_q$ and $\Phi$ the action of Frobenius on $H^1$. The numerator of the $\zeta$ function of $C$ is $\det(1-q^{-s}\Phi)$, so the zeros are the $s$ with $q^s=\alpha$ for an eigenvalue $\alpha$ of $\Phi$. Each $\alpha$ gives infinitely many zeros, whose imaginary parts are spaced $2\pi/\log q$ apart.

To obtain the individual zeros as eigenvalues, consider the space of functions on $\mathbb R$ with values in $H^1$ that satisfy

$$
f(y+\log q)=\Phi f(y)
$$

and let $x\in\mathbb R$ act by the translation $f(y)\mapsto f(y+x)$. Let $w$ be an eigenvector with eigenvalue $\alpha$. If $q^s=\alpha$, then $f(y)=e^{sy}w$ belongs to this space, and the translation multiplies it by $e^{sx}$. Hence, if $\Phi$ is semisimple, the eigenvalues of the generator of the action of $\mathbb R$ are exactly the zeros, with multiplicity [[TensorCurveGuide26, §1.2]](/references/#tensorcurveguide26).

This method does not work for number fields, because the lengths $\log q_v$ of the closed orbits have no common unit. Paper II instead uses an elliptic curve to construct a Hilbert space on which $\mathbb R$ acts.

## Stage 5: the Hilbert space of harmonic forms

### Functors in place of maps to an elliptic curve

Consider a map $P:C\to M$ from a curve $C$ to an elliptic curve $M$, and let $\mathcal O_M([0])$ be the line bundle corresponding to the origin of $M$. The height and the coordinates of $P$ can be computed from the pullback $P^\ast$ of vector bundles [[TensorCurveII26, §1]](/references/#tensorcurveii26).

| Data of $P$ | Computation from $P^\ast$ | Role |
|---|---|---|
| The height of $P$ | The degree of the line bundle $P^\ast\mathcal O_M([0])$ | Gives the inner product |
| The coordinates of $P$ | Ratios of pulled-back sections | Give the values at points of the curve |

The multiplicity $m_\rho(t)$ of stage 2 only counts zeros. It does not provide corresponding eigenvectors as objects on $\mathcal C_F$. A map from $\mathcal C_F$ to $M$ would give both an inner product and values at points, but no such map is available.

Paper II therefore replaces the map $P$ by a functor with the same properties as the pullback $P^\ast$. The pullback is an exact functor from the category of vector bundles on $M$ to the category of vector bundles on $C$. For number fields it suffices to consider exact functors in which vector bundles on $C$ are replaced by [arithmetic bundles](/arithmetic-tensor-curve/construction/#切断の体系と-arithmetic-bundle). For $M$ one takes $y^2=x^3-x$. This curve has complex multiplication by $i:(x,y)\mapsto(-x,iy)$, which gives the complex structure on $\mathcal H$.

To handle sums, differences and averages of points as well, $M$ is extended to $M^n$, and a tuple of elements of $\mathbb Q(i)$ is specified as coefficients. For curves this corresponds to taking a linear combination of maps $P_1,\ldots,P_n$.

| $n$ | Coefficients | Corresponding point (for curves) |
|---|---|---|
| 1 | $1$ | $P_1$ |
| 1 | $i$ | $iP_1$ (the image under complex multiplication) |
| 2 | $(1,-1)$ | $P_1-P_2$ |
| 2 | $(\frac12,\frac12)$ | The average of $P_1$ and $P_2$ |

Because the coefficients can have denominators, the multiplication maps $M^n\to M^n$ by integers are regarded as coverings, and vector bundles on these coverings are included in the domain of the functor. An exact functor from vector bundles on $M^n$, with the domain extended in this way, to arithmetic bundles is called an **elliptic family** [[TensorCurveII26, Definition 3.3]](/references/#tensorcurveii26). The same idea was used in the proof relating ranks of elliptic curves to orders of vanishing [[BSD26]](/references/#bsd26).

### The inner product from heights

The maps $C\to M$ form a group under the addition of $M$, and the height is a positive semidefinite quadratic form on this group. The heights of sums and differences therefore determine an inner product.

For an elliptic family, too, the height $h$ is defined as the degree of the arithmetic bundle corresponding to the pullback of $\mathcal O_M([0])$ minus the degree of the one corresponding to the trivial line bundle, divided by the rank. Two elliptic families are separate functors, so one cannot directly form their difference. Placing them in separate tensor factors, however, combines them into one elliptic family with two independent variables. If their heights are $h_1$ and $h_2$ and the height of the difference is $h_{12}$, the real part of the inner product of the corresponding vectors $v_1$ and $v_2$ is defined as follows [[TensorCurveII26, Theorem 3.6]](/references/#tensorcurveii26).

$$
\mathop{\mathrm{Re}}\langle v_1,v_2\rangle=\frac12(h_1+h_2-h_{12})
$$

Dividing by the vectors of length 0 and completing gives the Hilbert space $\mathcal H$.

Unlike for maps on a curve, the height $h$ need not equal $\lVert v\rVert^2$. But if one averages $N$ copies of the same elliptic family, $v$ does not change and the height becomes

$$
\lVert v\rVert^2+\frac{h-\lVert v\rVert^2}{N}
$$

Since heights are nonnegative, letting $N\to\infty$ gives $\lVert v\rVert^2\ge0$. The same argument applies to linear combinations, so the inner product is positive semidefinite [[TensorCurveII26, Lemma 3.7]](/references/#tensorcurveii26).

### Realization as sections on the arithmetic tensor curve

A map $P:C\to M$ has a value $P(c)\in M$ at each point $c$ of $C$. Similarly, an element of $\mathcal H$ defines a section on the covering $Y$ of $\mathcal C_F$. The value of an elliptic family at a point of $Y$ depends on the choice of a copy, but when many copies are averaged, the height of the discrepancy between different choices tends to 0. In the limit, $u\in\mathcal H$ has a well-defined value at each point, which gives a section $b(u)$ on $Y$.

On a compact Riemann surface, a harmonic one-form is the sum of a holomorphic and an antiholomorphic one-form. Following this model, one considers pairs of components. The height pairing gives an antiunitary operator $J$ on $\mathcal H$ with $J^2=-1$. For the action of the complex multiplication $i$, one takes the component of $b(u)$ with eigenvalue $i$ and the component of $b(Ju)$ with eigenvalue $-i$, and calls the pair $\eta_u$ a **harmonic one-form** [[TensorCurveII26, Definition 22.2]](/references/#tensorcurveii26). The product of two harmonic one-forms is a form of degree 2, and the integral of the product of $\eta_u$ and $\eta_{Ju}$ is $\lVert u\rVert^2$. The map that takes $u$ to its harmonic one-form is an isometry [[TensorCurveII26, Theorem 22.3]](/references/#tensorcurveii26), so below we regard elements of $\mathcal H$ as harmonic one-forms.

### The action of the flow

For a curve over a finite field, the eigenvalues of the action $\Phi$ of Frobenius on $H^1$ have absolute value $\sqrt q$ by the Riemann hypothesis. If $\Phi$ is semisimple, $q^{-1/2}\Phi$ is unitary for a suitable inner product. Deninger required that the flow on the space attached to a number field also expand the metric at a constant rate. No such flow exists on a smooth compact 3-manifold ([Deninger's dynamical systems](/background/spec-z-as-a-curve/#deninger-の力学系)).

On $\mathcal C_F$ the property holds, because the inner product comes from degrees of sections and not from a metric on a manifold. Let $\phi_x$ be the map that moves points along the flow by time $x$. The pullback $\phi_x^\ast$ preserves the rank of arithmetic bundles and multiplies the degree by $e^x$. It therefore multiplies the inner product by $e^x$, and $e^{-x/2}\phi_x^\ast$ is unitary. With a self-adjoint operator $D$ we can write

$$
e^{-x/2}\phi_x^\ast=e^{ixD}
\qquad\text{(1)}
$$

The eigenvalues of the generator $\frac12+iD$ of the pullback all have real part $1/2$.

## Stage 6: zeros and harmonic forms

### Why multiplicities are integers

The multiplicity of an eigenvalue of Frobenius is the dimension of an eigenspace and hence an integer. By contrast, $m_\rho(t)$ appears as a real coefficient in the [degree formula for sections](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式) and is not defined as the dimension of a vector space.

That $m_\rho(t)$ is an integer follows from the fact that ranks of spaces of sections are nonnegative. Choose a frequency $t\ne0$ and a representation $\rho$, and concentrate the vanishing conditions there. Take $r$ independent copies and impose conditions between the copies as well. With $k=m_\rho(t)$, the rank of the space of sections then approaches

$$
k(k-1)\cdots(k-r+1)
$$

This product is nonnegative for every $r$, which forces $k$ to be a nonnegative integer. For $k=3/2$, for example, it is negative when $r=3$ [[TensorCurveI26, Theorem 14.1]](/references/#tensorcurvei26).

### The number of harmonic forms

The construction of $\mathcal H$ does not use $m_\rho(t)$. Whether $\mathcal H$ contains as many eigenvectors as the zeros require therefore needs a separate proof. Paper II shows that the component corresponding to a frequency $t$ and a representation $\rho$ occurs in $\mathcal H$ exactly $m_\rho(t)$ times [[TensorCurveII26, Theorem 1.1]](/references/#tensorcurveii26). The proof gives bounds in both directions.

- **Upper bound**: Vanishing conditions are also imposed on sections with coefficients in the elliptic curve, and degrees are compared. This also shows that $D$ has no continuous spectrum.
- **Lower bound**: One takes several independent copies, measures the changes in rank and degree, and constructs the required number of vectors.

### Zeros of $L$-functions

The $L$-function of an $\ell$-adic sheaf on a curve is expressed by the action of Frobenius on cohomology with coefficients in the sheaf. Zeros come from $H^1$, and poles from $H^0$ and $H^2$.

On $\mathcal C_F$ the coefficients are the equivariant local systems defined by finite-dimensional unitary representations $V$ of the global Langlands group $Z_F$. The $L$-factor at a place $v$ is defined by restricting $V$ to the [local Langlands group](/arithmetic-tensor-curve/local-langlands-groups/). Write $H^j_F(V^\vee)_s$ for the space of harmonic forms of degree $j$ with coefficients in $V^\vee$ on which $x\in\mathbb R$ acts as multiplication by $e^{sx}$. The orders of the zeros and poles of the completed $L$-function $\Lambda(V,s)$ are given by the following formula [[TensorCurveIV26, Theorem 1.1]](/references/#tensorcurveiv26).

$$
\mathrm{ord}_s\Lambda(V,\cdot)=\dim H^1_F(V^\vee)_s-\dim H^0_F(V^\vee)_s-\dim H^2_F(V^\vee)_s
\qquad\text{(2)}
$$

Zeros come from harmonic forms of degree 1, and by (1) they have real part $1/2$. Poles come from harmonic forms of degrees 0 and 2. When $V$ is the trivial representation, $x\in\mathbb R$ acts on forms of degree 0 (constants) as multiplication by 1 and on forms of degree 2 as multiplication by $e^x$, as it does on degrees, so the poles are at $s=0$ and $s=1$. For every unitary $V$ the poles have real part 0 or 1.

When $V$ is one-dimensional, this is the Riemann hypothesis for $L$-functions of unitary Hecke characters [[TensorCurveII26, Theorem 1.2]](/references/#tensorcurveii26). When $V$ is the trivial representation, the $L$-function is the Dedekind $\zeta$ function, whose Riemann hypothesis is among the inputs of the proof ([Inputs of the proof](/proof-overview/strategy/#証明の前提)).

### Intersection numbers on products and the explicit formula

On $C\times C$, the graph of the $q^m$-power Frobenius meets the diagonal in the $\mathbb F_{q^m}$-rational points of $C$. Their number can be computed both from closed points and from $H^1$, which gives the identity

$$
\sum_{\deg v\mid m}\deg v=1+q^m-\mathrm{tr}(\Phi^m)
$$

where the sum on the left runs over the closed points $v$ whose degree divides $m$.

The product of $\mathop{\mathrm{Spec}}\mathbb Z$ with itself is again $\mathop{\mathrm{Spec}}\mathbb Z$, so one cannot move one factor alone. For $\mathcal C_F=[K_F\backslash Y]$, by contrast, the products are

$$
\mathcal C_F^n\simeq[K_F^n\backslash Y^n]
$$

and each factor can flow for its own time [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26). On $\mathcal C_F\times\mathcal C_F$ consider the graph $\lbrace(\phi_x(c),c)\rbrace$ of the flow for time $x$. A single graph does not give a nonzero cohomology class, so one averages over time with a smooth function $f(x)$ as weight [[TensorCurveIV26, §1.3]](/references/#tensorcurveiv26).

Suppose that the support of $f$ is bounded and contained in $x>0$. The intersection number of the class of the averaged graph with the diagonal can be computed in two ways [[TensorCurveIV26, Corollary 18.5]](/references/#tensorcurveiv26). For trivial coefficients this gives the following identity.

$$
\int f(x)(1+e^x)dx-\sum_{s}\int f(x)e^{sx}dx
=\sum_{v\nmid\infty}\sum_{n\ge1}(\log q_v)f(n\log q_v)+(\text{archimedean terms})
\qquad\text{(3)}
$$

On the left, $s$ runs over all zeros of the completed Dedekind $\zeta$ function, counted with multiplicity.

| | Curve $C$ | $\mathcal C_F$ |
|---|---|---|
| Cohomology in degrees 0 and 2 | $1+q^m$ | $\int f(x)(1+e^x)dx$ |
| Cohomology in degree 1 | $\mathrm{tr}(\Phi^m)$ | Sum over the zeros $s$ |
| Intersection with the diagonal | Closed points whose degree divides $m$ | Points that return after $n$ turns around a closed orbit of length $\log q_v$, and fixed points |

Formula (3) is Weil's explicit formula. Deninger had proposed to interpret the explicit formula as a trace formula on a space whose closed orbits are the places. According to Paper IV, (3) is obtained from intersection numbers on the product of $\mathcal C_F$ with itself. A similar formula holds for the $L$-function of any unitary $V$.

Weil proved the Riemann hypothesis from the positivity of intersection numbers on $C\times C$. In the OpenAI series, the location of the zeros is determined by inequalities on the [degrees of spaces of sections](/arithmetic-tensor-curve/construction/#段階-2-切断の次数の公式), and intersection numbers on products are not used for it.

## Rational points and harmonic forms

Deninger conjectured that the space $E(\mathbb Q)\otimes\mathbb C$ of rational points of an elliptic curve $E/\mathbb Q$ is isomorphic to the eigenspace with eigenvalue 1 of the generator of the flow on the second cohomology of a conjectural theory attached to $E$. Its counterpart in the OpenAI series is the space of stationary harmonic one-forms, that is, those fixed by the flow. Every rational point $P$ of an arbitrary abelian variety $A/F$ determines a stationary harmonic one-form $u_P$. For an ample symmetric line bundle $L$,

$$
\langle u_P,u_Q\rangle_L=\hat h_L(P+Q)-\hat h_L(P)-\hat h_L(Q)
$$

so the inner product gives the Néron–Tate height [[TensorCurveXIV26, §1]](/references/#tensorcurvexiv26) ([Heights of rational points and harmonic forms](/heights-and-special-values/heights/)).

The correspondence $P\mapsto u_P$ gives an isomorphism from $A(F)\otimes\mathbb C$ to the space of stationary harmonic one-forms. The proof also uses the finiteness of Tate–Shafarevich groups from a separate OpenAI manuscript [[ShaFiniteness26]](/references/#shafiniteness26). Together with (2), this gives the rank part of the Birch–Swinnerton-Dyer conjecture ([Selmer groups and orders of zeros](/extensions-and-selmer-groups/selmer-groups/)).
