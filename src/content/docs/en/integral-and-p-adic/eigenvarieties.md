---
title: "Completed cohomology and eigenvarieties"
---

When the weight of a modular form varies $p$-adically, its Hecke eigenvalues may vary continuously with it and form a family. The space that parametrizes all such families is called an **eigenvariety**. For the eigenvarieties of $\mathrm{GL}_n$, Paper XXVII fixes an absolutely irreducible $p$-adic Galois representation $r$ and studies how many points correspond to $r$ and what dimension the space has near each of them.

The starting point is **completed cohomology**, an object that exists before any weight is chosen. Paper XXVII determines its $r$-part by means of the [local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/). The comparison formula it uses is that of Paper XXVI, explained in [Integral cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/#複体の比較).

## Comparison with earlier results

| Topic | Earlier results | Claim of Paper XXVII |
|---|---|---|
| Eigenspaces in completed cohomology | For $\mathrm{GL}_2/\mathbb Q$, Emerton conjectured that they are products of local representations and proved this under hypotheses on the residual representation | For any number field and $n\ge2$, determines the eigenspace in the first degree |
| Condition for eigenvalues to occur | The eigenvariety for $\mathrm{GL}_2/\mathbb Q$ (the eigencurve) was first constructed by Coleman and Mazur [[ColemanMazur98]](/references/#colemanmazur98). Hansen [[Hansen17]](/references/#hansen17) conjectured the condition for general $n$ | For absolutely irreducible $r$, gives a necessary and sufficient condition |
| Dimension of eigenvarieties | Newton proved a lower bound. Hansen [[Hansen17, Conjecture 1.1.4]](/references/#hansen17) stated a dimension formula as a special case of a conjecture of Urban, and proved it for components through classical points satisfying certain conditions when the range of cohomological degrees has length at most 1 | Proves the dimension formula at points whose $r$ is absolutely irreducible, odd and geometric |

## Example: Ramanujan's Δ

Ramanujan's cusp form $\Delta$ has weight 12 and level 1. Its Hecke polynomial at the prime 2 is

$$
X^2+24X+2^{11}
$$

The two roots $A$, $B$ have 2-adic valuations 3 and 8, because their sum $-24$ has valuation 3 and their product has valuation 11.

At level $\Gamma_0(2)$ the forms $\Delta(z)$ and $\Delta(2z)$ have the same eigenvalues at all primes other than 2. The eigenvectors of the operator $U_2$ at the prime 2 are the following two.

| Eigenform | Eigenvalue of $U_2$ | Slope (valuation of the eigenvalue) |
|---|---|---|
| $\Delta(z)-B\Delta(2z)$ | $A$ | 3 |
| $\Delta(z)-A\Delta(2z)$ | $B$ | 8 |

The single form $\Delta$ gives two points on the eigenvariety. As the weight varies, the two points can belong to different families.

The choice between them is visible in the restriction at the prime 2 of the 2-adic Galois representation $r_\Delta$ attached to $\Delta$. This restriction is crystalline, and $p$-adic Hodge theory associates with it a two-dimensional vector space $D_{\mathrm{cris}}(r_\Delta)$. Frobenius acts on this space with two eigenlines, for the eigenvalues $A$ and $B$. Neither eigenline comes from a subrepresentation of $r_\Delta$. But when the Galois representation is converted into a $(\varphi,\Gamma)$-module over the Robba ring ([Locally analytic representations](/integral-and-p-adic/local-correspondence/#局所解析的表現)), each of the two lines gives a two-step filtration by submodules. A filtration whose successive quotients are $(\varphi,\Gamma)$-modules of rank 1 is called a **triangulation** [[TensorCurveXXVII26, §1.1]](/references/#tensorcurvexxvii26).

| Automorphic side | Galois side |
|---|---|
| The choice of the eigenvalue $A$ or $B$ of $U_2$ | The choice of a triangulation |
| The weight and the eigenvalue of $U_2$ | The ordered list of characters of $\mathbb Q_2^\times$ given by the successive quotients |

## Completed cohomology

### Definition

Fix the level away from $p$ (the tame level) and let the level at $p$ shrink. Take the direct limit over the level at $p$ of the cohomology with coefficients in $\mathcal O/\varpi^s$, then the inverse limit over $s$, and finally invert $p$. The result is called completed cohomology. Since the level at $p$ is not fixed, it is a $p$-adic Banach space with a continuous action of $\prod_{v\mid p}\mathrm{GL}_n(F_v)$. The construction does not choose a weight of automorphic forms.

### Eigenspaces

Let $r$ be an absolutely irreducible $p$-adic Galois representation of dimension $n$, unramified outside finitely many places. We call $r$ **odd** if at each real place the multiplicities of the eigenvalues $\pm1$ of complex conjugation differ by at most 1. Let $r_1$ and $r_2$ be the numbers of real and complex places of $F$, and put

$$
a_n=r_1\left\lfloor\frac{n^2}4\right\rfloor+r_2\binom n2
$$

This is the first degree in which cuspidal automorphic representations occur in the [cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/#局所対称空間と次数).

If $r$ is odd and the signs of the coefficients at the archimedean places match $r$, the eigenspace of $r$ in degree $a_n$ is

$$
L(r)\otimes\widehat{\bigotimes_{v\mid p}}\Pi_v(r_v)
$$

[[TensorCurveXXVII26, Theorem 2.2]](/references/#tensorcurvexxvii26). Here $\Pi_v(r_v)$ is the Banach representation attached by the local correspondence to the restriction $r_v$ of $r$ at $v$, that is, the [packet](/integral-and-p-adic/local-correspondence/#整係数のパケット) with $p$ inverted. The finite-dimensional space $L(r)$ is determined by the tame level and the restrictions of $r$ at places away from $p$. If $L(r)=0$, if $r$ is not odd, or if the signs do not match, then $r$ does not occur in any degree.

When the tame level is matched to the conductor of $r$, the space $L(r)$ is one-dimensional [[TensorCurveXXVII26, Proposition 2.4]](/references/#tensorcurvexxvii26). This corresponds to the fact that a newform for $\mathrm{GL}_2/\mathbb Q$ is unique up to scalars at the level given by its conductor.

If $r$ is geometric, that is, de Rham at all places above $p$, the eigenspace occurs only in degree $a_n$. The reason is that the deformation space of $r$ is then smooth [[TensorCurveXXVII26, Proposition 5.2]](/references/#tensorcurvexxvii26).

## Condition for eigenvalues to occur

At each place $v$ above $p$, specify the eigenvalues of the Hecke operators of diagonal matrices together with the weight. This amounts to giving an ordered list of characters of $F_v^\times$. For example, the two eigenforms obtained from $\Delta$ give two lists in which $A$ and $B$ appear in opposite orders.

The part of cohomology on which the operators of diagonal matrices have nonzero eigenvalues is called finite-slope cohomology. The representation $r$ and a list of characters occur together in finite-slope cohomology if and only if the following three conditions hold [[TensorCurveXXVII26, Theorem 15.2]](/references/#tensorcurvexxvii26).

1. $r$ is odd and the signs at the archimedean places match.
2. $L(r)\ne0$.
3. At each place above $p$, the list of characters is obtained from the list given by a triangulation of $r_v$ by applying the following operation finitely many times, possibly zero. Choose an embedding of $F_v$. If the weight of a later character in the list exceeds the weight of an earlier one by a positive integer, exchange the weights of the two characters.

Both lists for $\Delta$ come directly from triangulations.

When the conditions hold, put

$$
l_0=r_1\left\lceil\frac n2\right\rceil+r_2n-1
$$

Then $r$ and the list of characters occur in every degree from $a_n$ to $a_n+l_0$. In contrast to completed cohomology, several degrees appear here, because specifying the list of characters adds further conditions.

## Dimension of eigenvarieties

### The formula

The weight space parametrizes the characters of the diagonal matrices with unit entries at the places above $p$, and its dimension is $[F:\mathbb Q]n$. Although the weight can move freely, a family containing $r$ need not extend in all of these directions. Paper XXVII claims that if $r$ is absolutely irreducible, odd and geometric, then every branch of the eigenvariety through a point of $r$ has dimension

$$
[F:\mathbb Q]n-l_0=1+r_1\left\lfloor\frac n2\right\rfloor+r_2n
$$

[[TensorCurveXXVII26, Theorem 16.1]](/references/#tensorcurvexxvii26). This is the dimension of the weight space minus the length $l_0$ of the range of degrees in which $r$ occurs.

| $F$ | $n$ | Degrees of occurrence | Dimension of the weight space | Dimension of the eigenvariety |
|---|---|---|---|---|
| $\mathbb Q$ | 2 | 1 | 2 | 2 |
| Imaginary quadratic field | 2 | 1, 2 | 4 | 3 |
| $\mathbb Q$ | 3 | 2, 3 | 3 | 2 |

The dimension 2 for $\mathrm{GL}_2/\mathbb Q$ counts two weights that vary independently. Removing twists by the determinant gives the dimension 1 of the usual eigencurve. Over an imaginary quadratic field, families extend only over a three-dimensional part of the four-dimensional weight space.

Hansen's conjecture is stated on a smaller weight space, with a condition on the action of units in the center. Paper XXVII corrects for this difference and proves Hansen's dimension formula at points corresponding to cuspidal automorphic representations [[TensorCurveXXVII26, Theorem 21.4]](/references/#tensorcurvexxvii26).

### Idea of the proof

Consider pairs consisting of a global deformation of $r$ and a list of characters that satisfy the analogues of conditions 2 and 3 in [Condition for eigenvalues to occur](#固有値が現れる条件). Near a point of $r$, the eigenvariety coincides with the space of such pairs [[TensorCurveXXVII26, Theorem 15.3]](/references/#tensorcurvexxvii26). The question of dimension therefore becomes one about deformations of Galois representations. The lower bound comes from the number of equations defining the deformation space. The upper bound uses a theorem of Paper XXIX: the coefficients of the map that restricts global deformations to deformations at $p$ are algebraically independent over a certain field of [periods](/periods/periods-of-the-curve/). If $r$ is odd, the two bounds agree.

### Dimension and degrees

The drop in dimension from the weight space and the length of the range of degrees are both $l_0$. The degrees in which $r$ occurs depend on the object as follows [[TensorCurveXXVII26, Corollary 20.3]](/references/#tensorcurvexxvii26).

| Object | Degrees in which $r$ occurs (absolutely irreducible, odd, geometric case) |
|---|---|
| Completed cohomology | $a_n$ |
| The family with varying weight, near a point of $r$ | $a_n+l_0$ |
| Finite-slope cohomology at a fixed weight | $a_n,a_n+1,\ldots,a_n+l_0$ |

## Serre weights

For a Galois representation $\overline r$ modulo $p$, Paper XXVII asks for which coefficients it occurs in cohomology. For $\mathrm{GL}_2/\mathbb Q$, Serre [[Serre87]](/references/#serre87) conjectured the weights of the modular forms in which a Galois representation modulo $p$ occurs. For general $n$, the weight of a modular form is replaced by an irreducible representation $\sigma_v$ modulo $p$ of the finite group $\mathrm{GL}_n(k_v)$, where $k_v$ is the residue field of a place $v$ above $p$.

Given finitely many semisimple $\overline r$ whose signs satisfy the matching condition, choose a common, sufficiently deep tame level. Regard the coefficients $\bigotimes_{v\mid p}\sigma_v$ as representations of the groups $\mathrm{GL}_n(\mathcal O_v)$. Then $\overline r$ occurs in some degree of the cohomology with these coefficients if and only if the following holds at every place $v$ above $p$: the dual of $\sigma_v$ is contained, as a representation of $\mathrm{GL}_n(\mathcal O_v)$, in the representation $\Pi_v$ of $\mathrm{GL}_n(F_v)$ corresponding to the restriction of $\overline r$ [[TensorCurveXXVII26, Proposition 7.1 and Theorem 8.6]](/references/#tensorcurvexxvii26).

## Remaining problems

- The dimension formula is proved at points where $r$ is geometric. The lower bound holds at points where $r$ is absolutely irreducible, but the upper bound uses the theorem of Paper XXIX and is limited to geometric points.
- Geometric points need not be dense in the eigenvariety. Properties proved at geometric points therefore cannot always be extended to other points by density [[TensorCurveXXVII26, Proposition 21.5]](/references/#tensorcurvexxvii26).
- The claims about dimension and degrees are limited to absolutely irreducible $r$.
