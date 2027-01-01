---
title: "Extensions of Galois representations and cycles"
---

Even when irreducible Galois representations come from algebraic varieties, the extensions connecting them need not. There are two problems about extensions: to obtain the extension of Galois representations itself from algebraic varieties, and to obtain the elements of a Selmer group from algebraic cycles on a given variety ([comparison of the four problems](/geometric-origin/irreducible-representations/)). Papers XVI.A–XVI.D treat the first, and Paper XVI the second.

| Paper | Earlier results | Claim |
|---|---|---|
| XVI.B | Extensions connecting only the $\mathbb Q_\ell(n)$ (mixed Tate motives) were treated by Deligne and Goncharov, among others | General coefficients with a positive Tate twist |
| XVI.C | The square of an elliptic curve without complex multiplication, when the conductor is squarefree and $\ell\ge5$ (Mildenhall, Flach, Langer, Saito) | Any two elliptic curves over $\mathbb Q$, and every $\ell$ |
| XVI.D | Corwin formulated the problem that extends the Fontaine–Mazur conjecture for irreducible Galois representations so as to include extensions | All geometric Galois representations connecting Tate modules of elliptic curves |
| XVI.A | Scholl gave a method for constructing extensions from elements of higher Chow groups | The least kind of element needed to construct a given extension |
| XVI | Bloch and Kato, and Jannsen, conjectured that elements of Selmer groups come from cycles | A condition on supports equivalent to the conjecture |

The earlier results are as described in the introductions of the papers.

On this page "weight" means the weight defined by the geometric Frobenius. The weight of $\mathbb Q_\ell(1)$ is $-2$, and that of the Tate module of an abelian variety is $-1$ ([sign of Frobenius weights](/extensions-and-selmer-groups/notation/#frobenius-重みの符号)).

## Examples: roots of numbers and rational points

### Extensions defined by roots of a number

Each cohomology group of a smooth projective variety has a single weight. To obtain extensions connecting constituents of different weights, one takes a variety $X$ with a closed subvariety $Y$ (below, a **pair**) and uses the **relative cohomology** $H^i(X,Y)$ and its dual, the relative homology $H_i(X,Y)$.

The $\ell$-power roots of the prime 3 define an extension of $\mathbb Q_\ell$ by $\mathbb Q_\ell(1)$ ([the case of roots of a prime](/extensions-and-selmer-groups/higgs-bundles/#素数の冪根の場合)). Let $X$ be the projective line with 0 and $\infty$ removed, and let $Y$ consist of the two points $1$ and $3$. The extension is then obtained from $H_1(X,Y)$: a loop around 0 gives $\mathbb Q_\ell(1)$, and a path from 1 to 3 gives $\mathbb Q_\ell$. On the complex side, the integral $\log3$ of $dx/x$ along this path is the period of the same extension ([periods and extensions of representations](/background/periods/#周期と表現の拡大)).

### Extensions with rational and with $\ell$-adic coefficients

Besides $\ell$-adic cohomology, a pair also has relative Betti cohomology with rational coefficients. An extension is called **rational** if it is obtained from the relative cohomology of pairs by direct sums, tensor products, duals, Tate twists and subquotients, all carried out with rational coefficients. The classes of rational extensions form a vector space over $\mathbb Q$.

Let $F=\mathbb Q$, and write $\kappa(x)$ for the extension class defined by the roots of a rational number $x$. The class $\kappa(3)$ is rational. If $a$ and $b$ are $\ell$-adic numbers, then $a\kappa(2)+b\kappa(3)$ is also a geometric extension class. But unless the ratio $a/b$ is rational, it is not a scalar multiple of a rational extension class. To include such extensions, we also allow the same operations after extending the coefficients to $\mathbb Q_\ell$ or a finite extension of it. We say that the Galois representations and extensions obtained in this way **come from pairs**.

### Extensions defined by cycles

A rational point $P$ of an elliptic curve $E$ gives the cycle $[P]-[0]$ on $E$. In general, an algebraic cycle whose cohomology class is 0 defines an extension of the trivial representation through the **Abel–Jacobi map**. The image of $[P]-[0]$ is the Kummer class of $P$.

Bloch's **higher Chow groups** $\mathrm{CH}^b(Z,r)$ extend the group $\mathrm{CH}^b(Z)=\mathrm{CH}^b(Z,0)$ of algebraic cycles of codimension $b$ to $r=1,2,\ldots$. Here are two examples for $r=1$.

- $\mathrm{CH}^1(\mathrm{Spec}F,1)=F^\times$
- For a surface $Z$, elements of $\mathrm{CH}^2(Z,1)$ are represented by collections of pairs, each consisting of a curve in $Z$ and a rational function on it, such that the divisors of the functions add up to 0.

An element of $\mathrm{CH}^b(Z,r)$ whose cohomology class is 0 defines an extension of the trivial representation by $H^{2b-r-1}(Z)(b)$. If $Z$ is smooth and projective, the weight of this coefficient is

$$
(2b-r-1)-2b=-(r+1)
$$

The case $r=0$ corresponds to the weight $-1$ of rational points, and $r=1$ to the weight $-2$ of the extensions defined by roots of a number.

## Extensions from pairs: Papers XVI.B–XVI.D

### The case of a positive Tate twist

Let $U$ be a subquotient of a finite direct sum of relative homologies. Paper XVI.B claims that every geometric extension of the trivial representation by $U(1)$ comes from pairs. More precisely, extending the coefficients of the space of rational extension classes to $\mathbb Q_\ell$ gives all geometric extension classes [[TensorCurveXVIB26, Theorem 16.1]](/references/#tensorcurvexvib26). The extensions defined by roots of a number are the case $U=\mathbb Q_\ell$.

The theorem does not cover the following two cases.

| Coefficients | Reason for the exclusion | Result |
|---|---|---|
| The Tate module $V_\ell A$ of an abelian variety | Its weight is $-1$, while the weights of $U(1)$ are at most $-2$ | The Kummer class of a rational point comes from the pair $(A,\lbrace0,P\rbrace)$. If the Tate–Shafarevich group is finite, Kummer classes span the Selmer group, so every element of the Selmer group comes from pairs |
| The product $V_\ell E\otimes V_\ell E^{\prime}$ of Tate modules of elliptic curves | The weight is $-2$, but when the product is written in the form $U(1)$, $U$ is not a subquotient of relative homology | Paper XVI.C treats the case $F=\mathbb Q$ |

### Products of elliptic curves

For two elliptic curves $E$ and $E^{\prime}$ over $\mathbb Q$, Paper XVI.C claims that every geometric extension of the trivial representation by $V_\ell E\otimes V_\ell E^{\prime}$ is obtained from elements of $\mathrm{CH}^2(E\times E^{\prime},1)$ by linear combinations with $\ell$-adic coefficients [[TensorCurveXVIC26, Theorem 1.1, Theorem 1.2]](/references/#tensorcurvexvic26).

By the Weil pairing, $V_\ell E\otimes V_\ell E^{\prime}$ is isomorphic to $\mathrm{Hom}(V_\ell E,V_\ell E^{\prime}(1))$. The claim is therefore also one about extensions of $V_\ell E$ by $V_\ell E^{\prime}(1)$.

### Extensions connecting Tate modules of elliptic curves

Paper XVI.D claims that every geometric Galois representation whose irreducible constituents are Tate modules of elliptic curves over $\mathbb Q$ and their Tate twists comes from pairs. The number of constituents is not restricted, and different constituents may involve different elliptic curves [[TensorCurveXVID26, Theorem 1.1]](/references/#tensorcurvexvid26).

## The kind of cycle needed: Paper XVI.A

Paper XVI.A determines the least $r$ needed to construct a rational extension from an element of a higher Chow group. Consider an extension of the trivial representation by $U$, all of whose weights are negative. Among the subobjects $U^{\prime}$ of $U$ such that the extension splits when pushed out to an extension by $U/U^{\prime}$, take the smallest. If the lowest weight of $U^{\prime}$ is $-d$, the least $r$ is $d-1$ [[TensorCurveXVIA26, Theorem 1.1]](/references/#tensorcurvexvia26).

| Extension | Weight $-d$ | Least $r$ | Element of the higher Chow group |
|---|---|---|---|
| Kummer class of a rational point $P$ | $-1$ | 0 | $[P]-[0]$ |
| Roots of a rational number | $-2$ | 1 | Element of $F^\times$ |
| Extension by $V_\ell E\otimes V_\ell E^{\prime}$ | $-2$ | 1 | Pairs of a curve on $E\times E^{\prime}$ and a rational function |

An element of $\mathrm{CH}^b(Z,r)$ directly defines an extension by the cohomology of $Z$. To obtain an extension by $U$, one applies a map from the cohomology of $Z$ to $U$. In Paper XVI.A the variety $Z$ may be chosen freely, and the map only has to be compatible with the Betti, de Rham and $\ell$-adic structures. The paper does not show that the map itself is given by an algebraic cycle.

## Cycles on a given variety: Paper XVI

### The conjecture

Let $X$ be a smooth projective variety over a number field $F$. The Abel–Jacobi map sends algebraic cycles of codimension $m$ on $X$ whose cohomology class is 0 to elements of the [Selmer group](/extensions-and-selmer-groups/selmer-groups/#selmer-群の定義) of $U=H^{2m-1}_{\text{ét}}(X_{\overline F},\mathbb Q_\ell)(m)$. The weight of $U$ is $-1$. Let $W$ be the subspace spanned by the image. Bloch and Kato, and Jannsen, conjectured that

$$
W=H^1_f(F,U)
$$

When $X$ is an elliptic curve and $m=1$, this follows from the finiteness of the Tate–Shafarevich group. In general, [Papers XI–XIII](/extensions-and-selmer-groups/selmer-groups/#一般の重みの場合) claim that the dimension of the right-hand side equals the order of vanishing of an $L$-function. But no general method is known for constructing that many independent cycles on $X$.

### Characterization by supports

Paper XVI represents elements of the Selmer group by étale cohomology classes on $X$ and asks how small a subset of $X$ can carry these classes. We describe the general theorem [[TensorCurveXVI26, Theorem 1.1]](/references/#tensorcurvexvi26) in the case where $X$ has dimension 3 and $m=2$.

Let $T$ be the image of integral cohomology in $U$, and let $S$ be the Selmer group with coefficients in $U/T$. The projection $U\to U/T$ defines a map $H^1_f(F,U)\to S$. Elements of $S$ are represented by classes in $H^4_{\text{ét}}(X,(\mathbb Q_\ell/\mathbb Z_\ell)(2))$ that vanish over $\overline F$. A class is said to be **supported** on a closed subset $Z\subset X$ if its restriction to the complement of $Z$ is 0. Define two subgroups of $S$ as follows.

- $S_1$: the elements represented by classes supported on a union of surfaces
- $S_0$: the elements represented by classes supported on a union of curves

If $\ell$ is sufficiently large, then $S_1=S$, and $S_0$ equals the image of $W$. Classes supported on surfaces include contributions from the second cohomology of the surfaces, in addition to classes of algebraic cycles. The equality $S_1=S$ claims that with these contributions every element can be represented. Classes supported on curves are determined by the fundamental classes of the curves alone, and so they come from algebraic cycles.

The quotient of $S$ by the image of $H^1_f(F,U)$ is a finite group. Hence $S_1/S_0$ is finite if and only if the images of $W$ and $H^1_f(F,U)$ coincide, that is, if and only if the conjecture $W=H^1_f(F,U)$ holds. This equivalence is valid for small $\ell$ as well.

## Remaining problems

| Object | Open problem |
|---|---|
| Irreducible Galois representations | The Fontaine–Mazur conjecture for general Hodge–Tate weights |
| Extensions of Galois representations | Geometric Galois representations whose irreducible constituents come from algebraic varieties, outside the cases treated in Papers XVI.B–XVI.D |
| Cycles on a given variety | The conjecture $W=H^1_f(F,U)$ |

If the first two were settled completely, every geometric Galois representation would come from pairs. The periods of $\mathcal C_F$ in Paper XXIX and the Kontsevich–Zagier periods would then generate the same field ([the two kinds of periods](/periods/periods-of-the-curve/#kontsevichzagier-の周期との関係)).
