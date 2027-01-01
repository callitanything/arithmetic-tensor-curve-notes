---
title: "Integral cohomology of locally symmetric spaces"
---

Hecke operators act on the cohomology of locally symmetric spaces for $\mathrm{GL}_n$. With complex coefficients, the Hecke eigenvalues come from automorphic representations. With integral coefficients, elements of finite order (torsion) appear, and with them Hecke eigenvalues that do not come from automorphic representations in characteristic 0. For an arbitrary number field $F$, Paper XXVI describes the complexes that compute this cohomology, together with the action of Hecke operators, in terms of Galois representations and the [local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/).

## Comparison with earlier results

The relation between Galois representations and cohomology modulo $p$ raises problems in two directions.

| Problem | Earlier results | Claim of Paper XXVI |
|---|---|---|
| Construct Galois representations from Hecke eigenvalues | Conjectured by Ash. Scholze [[Scholze15]](/references/#scholze15) constructed them over totally real and CM fields, including for torsion | Over any number field, a semisimple Galois representation is attached to Hecke eigenvalues modulo $p$ |
| Determine from a Galois representation the levels at which it occurs | For $\mathrm{GL}_2/\mathbb Q$, Serre [[Serre87]](/references/#serre87) conjectured the weight and the level, and Khare and Wintenberger [[KhareWintenberger09]](/references/#kharewintenberger09) and Kisin gave a proof | For any $F$ and $n$, determines the first degree in which an absolutely irreducible Galois representation occurs, and the eigenspace there |

Conjectures that express the whole cohomology, not only the eigenvalues, through sheaves on a stack of Galois representations were formulated by Zhu [[Zhu20]](/references/#zhu20) for shtukas and by Emerton, Gee and Hellmann [[EGH22]](/references/#egh22) for Shimura varieties. The formula of Paper XXVI is the analogue for locally symmetric spaces for $\mathrm{GL}_n$.

## Locally symmetric spaces and degrees

For a level $U\subset\mathrm{GL}_n(\mathbb A_F^\infty)$ at the finite places, put

$$
X_U=\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)/(U\cdot U_\infty\cdot\mathbb R_{>0})
$$

Here $U_\infty$ is a maximal compact subgroup at the archimedean places. Let $r_1$ be the number of real places of $F$ and $r_2$ the number of complex places, and put

$$
a_n=r_1\left\lfloor\frac{n^2}4\right\rfloor+r_2\binom n2
$$

With complex coefficients, $a_n$ is the first degree in which cuspidal automorphic representations occur.

| $F$ | $n$ | $X_U$ | $a_n$ |
|---|---|---|---|
| $\mathbb Q$ | 2 | The quotient of the complex points of a modular curve by an involution corresponding to complex conjugation (of dimension 2) | 1 |
| Imaginary quadratic field | 2 | A quotient of hyperbolic 3-space | 1 |
| $\mathbb Q$ | 3 | A space of dimension 5 | 2 |

For $F=\mathbb Q$, $n=2$ and odd $p$, the cohomology groups of $X_U$ with coefficients twisted by the two possible signs together give the cohomology of the modular curve. A modular curve is an algebraic variety over $\mathbb Q$, so the absolute Galois group of $\mathbb Q$ acts on its cohomology. For imaginary quadratic fields, and for $n\ge3$, the space $X_U$ is not an algebraic variety and no Galois action arises in this way. The comparison claimed in Paper XXVI provides another way to relate the cohomology of $X_U$ to Galois representations.

## Examples

### An action that eigenvalues do not detect

Let $F=\mathbb Q$ and $n=1$, and take level 7. Then $X_U$ is the set $(\mathbb Z/7)^\times/\lbrace\pm1\rbrace$, which has 3 points. The Hecke operator $T$ at the prime 2 permutes the 3 points cyclically. On the space of functions with values in $\mathbb F_3$, the relation $T^3=1$ gives

$$
(T-1)^3=T^3-1=0
$$

so 1 is the only eigenvalue of $T$. But $T\ne1$, and $(T-1)^2$ is not 0 either. If we keep only the eigenvalues, we cannot even tell whether $T$ is the identity [[TensorCurveXXVI26, §1.3]](/references/#tensorcurvexxvi26). Paper XXVI compares complexes, not just eigenvalues, in order to preserve this information.

### Classes that do not come from characteristic 0

Over an imaginary quadratic field, the first cohomology modulo $p$ can arise entirely from torsion in integral cohomology. The ideal $\mathfrak n=(10+i)$ of $\mathbb Z[i]$ is a prime ideal of norm 101. Let $\Gamma_0(\mathfrak n)$ be the subgroup of $\mathrm{PSL}_2(\mathbb Z[i])$ of matrices whose lower left entry lies in $\mathfrak n$. Then

$$
H_1(\Gamma_0(\mathfrak n),\mathbb Z)\simeq\mathbb Z/2\oplus\mathbb Z/2\oplus\mathbb Z/850,\qquad850=2\cdot5^2\cdot17
$$

This group is finite, so $H^1(\Gamma_0(\mathfrak n),\mathbb C)=0$. On the other hand, $H^1(\Gamma_0(\mathfrak n),\mathbb F_{17})$ is one-dimensional, and the Hecke operators act on it by scalars. These eigenvalues are not the reductions of eigenvalues in $H^1(\Gamma_0(\mathfrak n),\mathbb C)$ at the same level.

## Where a Galois representation modulo $p$ occurs

### The claim

Take a finite set $S$ of finite places of $F$ containing all places above $p$. Let $\overline r$ be an absolutely irreducible Galois representation of dimension $n$ with coefficients in a finite field $k$, unramified at the finite places outside $S$. If $p$ is odd, assume that at each real place the multiplicities of the eigenvalues $\pm1$ of complex conjugation differ by at most 1. In the cohomology of $X_U$, the coefficients can be twisted at each real place by a character of the group $\lbrace\pm1\rbrace$ of connected components of the maximal compact subgroup $\mathrm O(n)$. If $n$ is odd, choose the sign of this character to match the eigenvalue with the larger multiplicity. If $n$ is even, either sign is allowed.

By the $\overline r$-part we mean the part on which the Hecke operators at places outside $S$ have the eigenvalues given by the characteristic polynomials of the geometric Frobenius elements under $\overline r$. Paper XXVI claims the following [[TensorCurveXXVI26, Theorems 8.2 and 407.2]](/references/#tensorcurvexxvi26).

1. The $\overline r$-part is zero in degrees less than $a_n$.
2. If $p$ or $n$ is odd, the eigenspace in degree $a_n$ at a level $U=\prod_vU_v$ with $U_v=\mathrm{GL}_n(\mathcal O_v)$ outside $S$ is isomorphic to $\bigotimes_{v\in S}\Pi_v^{U_v}$. Here $\Pi_v$ is the representation of $\mathrm{GL}_n(F_v)$ modulo $p$ that corresponds to the restriction of $\overline r$ at $v$.
3. Take any number of commuting Hecke operators at places in $S$. Every system of eigenvalues of these operators that occurs in the $\overline r$-part in some degree already occurs in the eigenspace in degree $a_n$.

The construction of $\Pi_v$ depends on the place. At places above $p$ it uses the [packets](/integral-and-p-adic/local-correspondence/#整係数のパケット) of Paper XXV. At the other places of $S$ the coefficient prime differs from the residue characteristic, and Paper XXV does not apply. There Paper XXVI constructs a sheaf with the same role on the stack of representations of the Weil group of $F_v$.

By 2, the representation $\overline r$ occurs at level $U$ if and only if $\Pi_v^{U_v}\ne0$ for all $v\in S$. The global condition separates into conditions at each place. When $p=2$ and $n$ is even, several copies of the space in 2 may occur, but the condition for occurrence is the same.

Let $n=2$. For $F=\mathbb Q$ and $p\ge5$, the $\overline r$-part occurs only in degree 1, because the Hecke eigenvalues in degrees 0 and 2 correspond to reducible Galois representations ([Modular curves in degree 0](/integral-and-p-adic/shimura-varieties/#モジュラー曲線の次数-0)). Over an imaginary quadratic field the $\overline r$-part may also occur in degree 2.

## Comparison of complexes

### The formula

When $\overline r$ is reducible, or when the coefficients are $\mathcal O_s=\mathcal O/\varpi^s$ (in the notation of [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/#係数と圏)), the eigenspace alone does not determine the whole action. Let $C=\varinjlim_UR\Gamma(X_U,\mathcal O_s)$ be the complex that combines all levels at the places of $S$. Paper XXVI expresses its $\overline r$-part $C_{\overline r}$ as follows [[TensorCurveXXVI26, Theorem 407.2]](/references/#tensorcurvexxvi26).

$$
C_{\overline r}^\vee{[-a_n]}\simeq\mathrm{Exp}\Bigl(R\mathrm{Hom}_{\mathcal X_S}\Bigl(\bigotimes_{v\in S}\mathrm{Res}_v^*P_v^\vee,W\Bigr)\Bigr)
$$

| Symbol | Meaning |
|---|---|
| $C_{\overline r}^\vee{[-a_n]}$ | The dual of $C_{\overline r}$, shifted so that the dual of the cohomology in degree $a_n$ is in degree 0 |
| $\mathcal X_S$ | The stack of global Galois representations that are unramified outside $S$, have reduction with semisimplification $\overline r$ and satisfy the condition at the real places |
| $P_v$ | The [packet sheaf](/integral-and-p-adic/local-correspondence/#パケットの層と環) at $v$. At places not above $p$, the corresponding sheaf constructed in Paper XXVI |
| $\mathrm{Res}_v^*$ | Pullback along the map that restricts a global Galois representation to $v$ |
| $W$ | The contribution of the archimedean places: at a real place, a sheaf built from the determinants of the eigenspaces of complex conjugation, and at a complex place, a power of the determinant of the universal representation |
| $\mathrm{Exp}$ | The operation that turns modules over the endomorphism rings of the $P_v$ into representations of $\mathrm{GL}_n(F_v)$. It corresponds to the tensor product with $P_0$ in Paper XXV |

The cohomology at level $U$ is obtained by taking invariants under $U$ at $S$. The Hecke operators outside $S$ act by multiplication by functions on $\mathcal X_S$, namely by the coefficients of the characteristic polynomials of Frobenius in the universal Galois representation. The map from compactly supported cohomology to ordinary cohomology is expressed in the same way. The [claim about eigenspaces](#主張) is what this formula gives for the eigenspace in the first degree when $\overline r$ is absolutely irreducible.

### The example with 3 points

In the [example at level 7](#固有値では分からない作用) we have $n=1$, $p=3$, $S=\lbrace3,7\rbrace$ and $a_1=0$. Take $\overline r$ to be the trivial character. The terms of the formula are then as follows.

- $\mathcal X_S$ is the space of characters that are unramified outside 3 and 7, take the value 1 at complex conjugation, and are trivial modulo 3. The sheaves $P_v$ and $W$ are all structure sheaves.
- Imposing the condition of level 7 leaves the space $\mathrm{Spec}(\mathbb F_3[u]/(u^3))$ of characters of the group $(\mathbb Z/7)^\times/\lbrace\pm1\rbrace\simeq\mathbb Z/3$.
- The Hecke operator $T$ becomes the function $1+u$, which sends a character to its value at the Frobenius of the prime 2.

The only $\mathbb F_3$-valued point of this space is the trivial character. The eigenvalue is the value 1 of $T$ at this point. Viewing $1+u$ as an element of $\mathbb F_3[u]/(u^3)$ also shows the nilpotent part of $T$.

## Idea of the proof

Since $X_U$ is not an algebraic variety in general, it cannot be compared directly with Galois representations. Paper XXVI starts from fields where a comparison is possible and transfers it to $F$ [[TensorCurveXXVI26, §§1.4–1.5]](/references/#tensorcurvexxvi26).

1. **Compare over totally real fields**: Locally symmetric spaces for $\mathrm{GL}_n$ appear in the boundary of Shimura varieties for larger groups. Clozel proposed this method, and Harris, Lan, Taylor and Thorne [[HLTT16]](/references/#hltt16) and Scholze [[Scholze15]](/references/#scholze15) used it. Over totally real fields, the results of [Paper XXVIII](/integral-and-p-adic/shimura-varieties/) give the comparison modulo $p$.
2. **Transfer to arbitrary number fields**: Using the relations between Hecke operators obtained over totally real fields, prove the comparison high in a tower of cyclotomic extensions of $F$ and descend to $F$.
3. **Recover the coefficients and the components**: Lift the comparison modulo $p$ to $\mathcal O/\varpi^s$ and recover the components removed along the way [[TensorCurveXXVI26, Theorem 369.1]](/references/#tensorcurvexxvi26).

### Mutual citations between Papers XXVI and XXVIII

The theorems of Paper XXVIII used in step 1 are themselves proved with results of Paper XXVI. The introduction of Paper XXVI states that only its local results and a conditional recovery theorem are used there, and not the general comparison (Theorem 407.2). Nor is Theorem 407.2 among the theorems of Paper XXVI that Paper XXVIII cites by number. It has not been confirmed that the whole chain of citations is free of circularity.

## Recovering the absolute Galois group

Paper XXVI claims that the absolute Galois group $G_F$ of $F$ can be recovered from the cohomology of locally symmetric spaces [[TensorCurveXXVI26, Theorem 408.2]](/references/#tensorcurvexxvi26). The group $G_F$ acts not on the cohomology of $X_U$ itself but on a space $H_n$, obtained by taking $\mathrm{Hom}$ with a certain module at the places above $p$.

The space $H_n$ is built from the cohomology in degree $a_n$ of all levels together. An element of $G_F$ defines an endomorphism of $H_n$ for every $n\ge2$. Conversely, consider a family of endomorphisms that commute with the group action at the places away from $p$. It comes from a single element of $G_F$ if and only if the following holds for the family and for all its products with elements of the wild inertia group at one fixed place above $p$: for every finite collection of vectors, there is a single place such that the Hecke polynomials at that place, evaluated at the endomorphisms, give 0 on all of these vectors. That elements of $G_F$ satisfy this condition follows from the Chebotarev density theorem.

## Remaining problems

- The description of the eigenspace in degree $a_n$ is limited to absolutely irreducible $\overline r$. In the reducible case, what is obtained is the comparison of complexes.
- To test the condition for occurrence at level $U$ for a specific $\overline r$, one has to compute $\Pi_v^{U_v}$. When $v$ lies above $p$, the representation $\Pi_v$ is given as a fiber of the sheaf in the local correspondence, and computing it in individual cases remains a separate problem.
