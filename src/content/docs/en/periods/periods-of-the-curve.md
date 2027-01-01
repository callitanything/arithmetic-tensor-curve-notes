---
title: "Periods of the arithmetic tensor curve"
---

The periods of an algebraic variety are the entries of the matrix comparing Betti cohomology with algebraic de Rham cohomology ([Periods and transcendental numbers](/background/periods/)). Using the arithmetic tensor curve $\mathcal C_F$, Paper XXIX constructs these two structures and a comparison matrix for geometric Galois representations, even when no algebraic variety is given. This page covers the algebraic relations satisfied by the entries of the matrix and their dependence on the choices made in the construction of $\mathcal C_F$.

| Question | Earlier results and conjectures | Claim of Paper XXIX |
|---|---|---|
| Can Betti and de Rham structures be defined without algebraic varieties? | Fontaine conjectured that realizations of motives give a similar category | Constructs a category that includes all geometric Galois representations |
| How many algebraic relations are there between periods? | Grothendieck's period conjecture | The transcendence degree equals the dimension of the symmetry group of the category |
| Do the periods depend on the choices made in constructing $\mathcal C_F$? | A question specific to $\mathcal C_F$ | They do not for objects coming from algebraic varieties. Open in general |

The earlier results are as described in the introduction of Paper XXIX.

## A category of objects with periods

A geometric Galois representation is an $\ell$-adic representation that is unramified outside finitely many places and de Rham at the places above $\ell$. Paper XXIX constructs a category $\mathcal M(F)$ for each number field $F$ [[TensorCurveXXIX26, Theorem 9.2]](/references/#tensorcurvexxix26). For $F=\mathbb Q$, an object of this category carries the following data.

| Data | Content |
|---|---|
| Betti space $B$ | A finite-dimensional vector space over $\mathbb Q$ with a weight filtration. For every prime $p$, the Galois group acts on $B\otimes\mathbb Q_p$ |
| de Rham space $D$ | A finite-dimensional vector space over $\mathbb Q$ with a weight filtration and a Hodge filtration |
| Comparison matrices $P_v$ | Matrices identifying $B$ with $D$ over $\mathbb C$ at the archimedean place and over Fontaine's field $B_{\mathrm{dR},p}$ at a prime $p$ |

In these notes we call the entries of $P_\infty$, with respect to bases of $B$ and $D$ over $\mathbb Q$, the "periods of $\mathcal C_F$." We write $M$ for the field generated over $\overline{\mathbb Q}$ by the periods of all objects of $\mathcal M(\mathbb Q)$.

The category contains the relative cohomology $H^i(X,Y)$ of pairs $(X,Y)$ of algebraic varieties and its Tate twists, with the usual comparison matrices. One object of the category determines Galois representations at all primes and complex periods simultaneously.

The spaces $B$ and $D$ of an object have rational coefficients. Extending the coefficients to $\mathbb Q_\ell$, and adding the subobjects and quotients that newly arise there, one obtains from $\mathcal M(F)$ the whole category of geometric $\ell$-adic Galois representations. For example, if an object splits into two factors only after extension to $\mathbb Q_\ell$, one of the factors is not obtained directly from an object with rational coefficients. But every geometric $\ell$-adic Galois representation embeds into a Galois representation obtained from an object with rational coefficients.

The curve $\mathcal C_F$ is needed to combine the structures at the individual primes into one structure with rational coefficients. For example, a cocycle representing an extension of representations has a choice of lift at each prime $\ell$, and these can be changed independently. By computing with [sections](/arithmetic-tensor-curve/construction/) on $\mathcal C_F$, Paper XXIX obtains the cocycles at all primes and the complex periods simultaneously from a single lift with rational coefficients. We do not describe the details of this construction here.

## Relation to Kontsevich–Zagier periods

A Kontsevich–Zagier period is the value of the integral of a rational function with rational coefficients over a domain defined by polynomial inequalities with rational coefficients. It is a period of a pair of algebraic varieties, so it belongs to $M$.

| Point of comparison | Kontsevich–Zagier periods | Periods of $\mathcal C_F$ |
|---|---|---|
| Definition | Integrals of rational functions | Entries of the comparison matrices of objects of the category $\mathcal M(\mathbb Q)$ |
| Origin of the objects | Cohomology of pairs of algebraic varieties | Geometric Galois representations, which need not come from algebraic varieties |
| Choices in the construction of $\mathcal C_F$ | Irrelevant | Possible dependence |

If all objects of the category come from pairs of algebraic varieties and Tate twists, the two kinds of periods generate the same field over $\overline{\mathbb Q}$. All objects come from these if and only if the following two conditions both hold [[TensorCurveXXIX26, Corollary 160.1]](/references/#tensorcurvexxix26).

- **Irreducible Galois representations**: Every irreducible geometric Galois representation occurs in a Tate twist of the cohomology of an algebraic variety. This is the Fontaine–Mazur conjecture.
- **Extensions of Galois representations**: Every geometric Galois representation whose irreducible constituents all come from algebraic varieties comes, together with the extensions connecting the constituents, from pairs of algebraic varieties and Tate twists.

Even if the Fontaine–Mazur conjecture is proved, the second condition remains. Papers XVI.B–XVI.D and XVII treat only some cases of the two conditions ([Geometric origin of irreducible Galois representations](/geometric-origin/irreducible-representations/), [Extensions of Galois representations and cycles](/geometric-origin/extensions-and-cycles/)).

## Algebraic relations between periods

### Two examples

Relations between periods arise from the symmetries of the objects. Consider the category obtained from finitely many objects by direct sums, tensor products, duals and subquotients. Choose an invertible linear transformation of the Betti space of each object, compatibly with all morphisms and tensor products. All such families form an algebraic group $G$ (they are required to act as the identity on the trivial object). The transcendence degree of the field generated over $\overline{\mathbb Q}$ by the entries of the comparison matrices is at most the dimension of $G$. The reason is that the symmetries $G$ impose algebraic relations on the entries, and the comparison matrix is a point of the algebraic variety of dimension $\dim G$ defined by these relations.

**Logarithm of 3**: For the projective line with 0 and $\infty$ removed and the two points 1 and 3 marked, the comparison matrix of the pair is

$$
\begin{pmatrix}2\pi i&\log3\\0&1\end{pmatrix}
$$

([periods and extensions of representations](/background/periods/#周期と表現の拡大)). Here $G$ is the group of matrices of the form $\begin{pmatrix}a&b\\0&1\end{pmatrix}$, which has dimension 2.

**Elliptic curves**: The comparison matrix of $H^1$ of an elliptic curve $E$ over $\mathbb Q$ is a 2-by-2 matrix consisting of two periods and two quasi-periods (integrals of a differential of the second kind). If $E$ has no complex multiplication even over $\overline{\mathbb Q}$, then $G$ is $\mathrm{GL}_2$, of dimension 4. If it has complex multiplication, $G$ has dimension 2.

### The claim

Paper XXIX shows the opposite inequality and claims that the bound above is always an equality [[TensorCurveXXIX26, Proposition 50.3]](/references/#tensorcurvexxix26). The entries of the comparison matrix would then have no algebraic relations beyond those arising from $G$.

$$
\text{transcendence degree of the field generated over }\overline{\mathbb Q}\text{ by the periods}=\dim G
$$

For the examples this gives the following.

| Object | $\dim G$ | Resulting claim | Results before 2026 |
|---|---|---|---|
| Logarithm of 3 | 2 | $\pi$ and $\log3$ are algebraically independent | Lindemann's theorem implies that each is transcendental |
| Elliptic curve without complex multiplication | 4 | The four periods and quasi-periods are algebraically independent | Chudnovsky proved that at least two of the four are algebraically independent |

For the case without complex multiplication, it was claimed before Paper XXIX that the independence of the four numbers also follows from another OpenAI manuscript [[PeriodMonodromy26]](/references/#periodmonodromy26) together with Serre's open image theorem.

For periods of algebraic varieties, Grothendieck's period conjecture uses the dimension of the motivic Galois group in place of $G$. The motivic Galois group consists of the transformations compatible with the morphisms that come from geometry, such as algebraic cycles. The group $G$ consists of the transformations compatible with all morphisms of the category $\mathcal M(\mathbb Q)$, so $G$ would be smaller if some morphisms did not come from geometry. When the two groups agree, as in the two examples above, one obtains the statement of the period conjecture. Paper XXIX does not show that they agree in general.

## Dependence on the choices in the construction

### The choices

To construct $\mathcal C_F$, one chooses a function that extends the rank of matrices to tensors with three or more factors ([Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/)). This function is called a tensor price. Its values on matrices are the same for every choice.

According to Paper X, the global Langlands groups $Z_F$ obtained from different choices are isomorphic ([Uniqueness and structure of the global Langlands group](/langlands-correspondence/global-langlands-group/)). But an isomorphism of groups does not determine the relative position of the two $\mathbb Q$-structures $B$ and $D$, that is, the values of the periods.

### Common objects

Objects obtained from two choices are said to agree if one can choose an isomorphism $f_B$ of Betti spaces and an isomorphism $f_D$ of de Rham spaces, both over $\mathbb Q$, that preserve the Galois actions and the filtrations and satisfy

$$
f_DP_{0,v}=P_{1,v}f_B
$$

at every place $v$. It is essential that the same $f_B$ and $f_D$ with rational coefficients are used at all places. If one required only that the algebraic relations between the periods be the same, a comparison matrix with another transcendental number in place of $\log3$ would also be regarded as agreeing.

An object that appears for all the choices under consideration is called a common object. All objects coming from pairs of algebraic varieties and Tate twists are common [[TensorCurveXXIX26, Proposition 149.1]](/references/#tensorcurvexxix26).

### The claim

It is not known whether all objects are common. Theorem 1.1 claims that, for a suitable increasing sequence of subcategories, almost all of the independent periods contributed by extensions can be taken from common objects. It says nothing about the proportion of objects that are common.

Fix one choice as a reference, and cover its category $\mathcal M(\mathbb Q)$ by an increasing sequence of subcategories, indexed by $d=1,2,\ldots$ and defined by upper bounds on the kinds of irreducible constituents, the lengths of extensions and so on. If the subcategories are chosen suitably, then among the independent periods contributed by extensions, a fraction at least $1-O(d^{-3})$ can be taken from the periods of objects coming from pairs of algebraic varieties and Tate twists [[TensorCurveXXIX26, Theorem 1.1]](/references/#tensorcurvexxix26).

This is a claim about the proportion of periods, so it does not imply that all objects are common. With a different way of counting, Paper XXIX also shows that all objects are common if and only if the rate of growth of the number of periods is unchanged on restriction to common objects [[TensorCurveXXIX26, Theorem 160.2]](/references/#tensorcurvexxix26).

## Remaining problems

| Problem | Status |
|---|---|
| Are all irreducible objects common? | Open |
| Are all extensions with common irreducible constituents common? | Open |
| Does $G$ agree with the motivic Galois group? | Open |
| Does $M$ agree with the field generated by the Kontsevich–Zagier periods? | Open. It follows from the Fontaine–Mazur conjecture and the condition on extensions |
