---
title: "Functoriality and weights for groups of types F4 and E"
---

The [functoriality claimed in Paper XXII](/reductive-groups/functoriality-and-multiplicity/#局所パラメータを丸ごと保つ移送) is limited to target groups whose dual group has only simple factors of types A–D or $G_2$. For the remaining types, $F_4$ and $E_6$, $E_7$, $E_8$ (below, type E), neither functoriality nor the values of the weights in the [multiplicity formula](/reductive-groups/functoriality-and-multiplicity/#重複度の公式) are known in general. The two problems are connected: deducing from the multiplicity formula that an automorphic representation with prescribed local parameters exists requires information about the weights.

Paper XXIV reduces the remaining functoriality to two assertions about split $E_8$. Paper XXVI.A computes the weights for parameters satisfying a condition at the archimedean places, and shows functoriality to groups of type $F_4$ under conditions.

| Problem | Paper | Claim | Open problem |
|---|---|---|---|
| Strict transfer to all quasi-split groups | XXIV | Equivalent to two assertions about split $E_8$ | Whether the two assertions are true |
| Weights for type $F_4$ | XXVI.A | Equal to 1 for parameters that factor through the Weil group and satisfy the condition at the archimedean places | Other parameters |
| Weights for type E | XXVI.A | Equal to 1 under the same conditions, if one accepts a hypothesis on integral cohomology | Whether the hypothesis is true, and other parameters |
| Strict transfer to split $F_4$ | XXVI.A | Holds under the condition at the archimedean places. Only some cases require a further hypothesis | Whether the hypothesis is true, and the case where the condition fails |

Strict transfer is transfer that preserves the entire local parameter, as a homomorphism, at every place.

## Why types $F_4$ and E are difficult

### Elementwise conjugacy and conjugacy of homomorphisms

If two semisimple representations into $\mathrm{GL}_n(\mathbb C)$ have conjugate images at each element of the group, they are isomorphic as representations, because their traces agree. For other groups, homomorphisms can be conjugate element by element without being conjugate as homomorphisms. For $\mathrm{SO}_8$ there is an [example built from permutations of 9 points](/reductive-groups/functoriality-and-multiplicity/#例-局所的には区別できない-2-つの準同型). In the 1990s Larsen gave examples of homomorphisms from finite groups to compact groups of types $F_4$, $E_6$, $E_7$ and $E_8$.

The images of Frobenius at the places directly give only the conjugacy class of each element. Strict transfer requires that a single element conjugate the entire local parameter, so one has to deduce conjugacy of homomorphisms from elementwise conjugacy.

### Values of the weights

The other difficulty lies in proving that the target automorphic representation exists. For types A–D and $G_2$ the weights in the multiplicity formula are 1, and one can verify that a representation with the prescribed local parameters has positive multiplicity. For types $F_4$ and E, the possibility that a weight is 0 has not been excluded, so the multiplicity might be 0.

## Reduction to split $E_8$: Paper XXIV

### The claim

Strict transfer to all quasi-split groups over all number fields is equivalent to the conjunction of the following two assertions [[TensorCurveXXIV26, Theorem 1.1]](/references/#tensorcurvexxiv26). In both, $k$ ranges over all number fields, and the automorphic representations to be transferred can be restricted to globally generic cuspidal automorphic representations of quasi-split groups that are tempered at every place. Globally generic means that the representation contains a cusp form with a nonzero Whittaker coefficient.

| | Assertion | Cases that can be excluded |
|---|---|---|
| (A) Embeddings | Strict transfer holds along embeddings into the $L$-group of split $E_8$ given by bounded $L$-homomorphisms | Surjections, and maps whose image lies in the $L$-group of a proper Levi subgroup |
| (B) Base change | Automorphic representations of split $E_8$ have a strict base change to finite extensions $k^{\prime}/k$ | The case where $k^{\prime}/k$ is Galois, and the case where there is a proper intermediate field |

Paper XXIV proves neither (A) nor (B).

Galois extensions can be excluded in base change for the following reason. Breaking up the extension into single steps by a chain of intermediate fields leaves only Galois extensions that are cyclic of prime degree, which Paper XXIV can treat separately. What remains are extensions such as $\mathbb Q(\sqrt[3]2)/\mathbb Q$, which have no proper intermediate field and are not Galois.

Transfer to groups of type $E_7$ is reduced to $E_8$ by means of a Levi subgroup $M$ of $E_8(\mathbb C)$ with derived group of type $E_7$. One twists the parameter suitably, applies (A), and extracts from the resulting automorphic representation of $E_8$ an automorphic representation of the group with dual group $M$ [[TensorCurveXXIV26, §6–§9]](/references/#tensorcurvexxiv26). Type $E_6$ is similar. $F_4$ is treated as the subgroup of $E_6$ fixed by an automorphism of order 2.

## Weights in the multiplicity formula

### Definition of the weight

The factor $w(\psi,s)$ in the multiplicity formula is determined by $\psi=(r,j)$ and $s\in S_\psi$ as follows [[TensorCurveXXII26, §1.2]](/references/#tensorcurvexxii26). Consider all elements of the Lie algebra of the derived group of $\widehat G$ that are fixed by both the image of $j$ and $s$. Take the simple factors of this Lie algebra that are of types $F_4$ and E. If $r$ permutes them, choose one from each orbit. The subgroup of the global Langlands group $Z_F$ that preserves a chosen simple factor $\mathfrak g$ acts on it through $r$. Each such action defines a number $h$, and $w(\psi,s)$ is the product of all the $h$. Below we call $h$ the **weight**.

The weight $h$ depends only on the action on the simple factor $\mathfrak g$. Lift the action to a homomorphism into a complex reductive group with Lie algebra $\mathfrak g$ (the simple group itself for $F_4$ and $E_8$, and a group with an enlarged center for $E_6$ and $E_7$), and let $y$ be the collection of its local parameters at all places. Define $h=B/R$ in terms of the following quantities.

| Symbol | Meaning |
|---|---|
| $N$ | The number of conjugacy classes of bounded elliptic homomorphisms with local parameters $y$ |
| $R$ | The sum over these conjugacy classes of the reciprocals of the orders of the centralizers. The centralizers are taken modulo the connected part of the subgroup of the center fixed by the action of the Weil group |
| $B$ | The coefficient attached to $y$ in the stabilized trace formula, divided by a constant depending on the group (the Tamagawa number). It is a nonnegative real number |

Counting parameters determines $R$, whereas $B$ comes from the trace formula. The equation $h=1$ says that the two quantities agree.

### Weights and multiplicities

From the $L$-packet at each place choose the representation with a Whittaker model, form the tensor product, and let $n$ be its multiplicity in the discrete spectrum. The group $S_\psi$ acts trivially on this representation, and since $j=1$, $\epsilon_\psi$ is trivial as well. The multiplicity formula therefore averages $w(\psi,s)$ over $s\in S_\psi$ and adds the averages over conjugacy classes.

For split $F_4$, the weight at $s=1$ is $h$. For $s\ne1$ the fixed Lie algebra is smaller and has no factors of types $F_4$ and E, so the weight is 1. A conjugacy class whose centralizer has order $c$ contributes $\frac1c(h+(c-1))$, and hence

$$
n=N-R+Rh
$$

[[TensorCurveXXII26, Corollary 222.1]](/references/#tensorcurvexxii26). Since the weight $h$ is nonnegative, if even one conjugacy class has a nontrivial centralizer, then $R\lt N$ and $n\gt0$. In this case an automorphic representation with the prescribed local parameters exists even if the value of $h$ is unknown. Existence is in doubt only when all the centralizers are trivial and $h=0$ [[TensorCurveXXII26, Proposition 298.1]](/references/#tensorcurvexxii26). For functoriality $n\gt0$ is enough, but determining the value of the multiplicity requires $h=1$.

## Computation of the weights: Paper XXVI.A

Paper XXVI.A imposes a condition called **regular root-integral** at the archimedean places. It requires that at each embedding $F\hookrightarrow\mathbb C$ the exponent defined by the parameter pair with every root to give a nonzero integer. Since the pairings with the roots are nonzero, the centralizer of the image of the subgroup $\mathbb C^\times$ of the Weil group at an archimedean place is a maximal torus.

### Type $F_4$

If a bounded elliptic parameter of $Z_F$ factors through the Weil group $W_F$ and is regular root-integral, then $h=1$. This result requires no hypothesis [[TensorCurveXXVIA26, Theorem 1.1]](/references/#tensorcurvexxvia26). By the condition at the archimedean places, the image of the parameter lies in the normalizer of a maximal torus, and the 26-dimensional irreducible representation of $F_4$ contains a two-dimensional plane on which the action factors through a finite group. Paper XXII shows that $h=1$ whenever there is such a plane [[TensorCurveXXII26, Theorem 279.5]](/references/#tensorcurvexxii26).

### Type E

For type E, the paper computes the multiplicity $n$ for $E_8$ and deduces $h=1$ from $n=N$. The computation uses the integral cohomology of locally symmetric spaces of split $E_8$ and requires identities between Hecke operators at the coefficient prime $p$. Paper XXVI.A does not prove some of these identities and states them as a hypothesis [[TensorCurveXXVIA26, Hypothesis 6.1]](/references/#tensorcurvexxvia26). If the hypothesis is granted, $h=1$ for bounded elliptic parameters that factor through the Weil group and are regular root-integral [[TensorCurveXXVIA26, Theorem 6.2]](/references/#tensorcurvexxvia26).

For totally real $F$ and split $E_8$ there is also a result that requires no hypothesis. If the image of a bounded regular root-integral parameter is Zariski dense in $E_8(\mathbb C)$, the multiplicity $n$ above is 1 [[TensorCurveXXVIA26, Proposition 33.4]](/references/#tensorcurvexxvia26).

### Transfer to split $F_4$

Let $\pi$ be an irreducible automorphic representation of an arbitrary connected reductive group $G$, let $H$ be split $F_4$, and let $f:{}^LG\to{}^LH$ be an $L$-homomorphism. Paper XXVI.A claims that $\pi$ has a strict transfer if the parameters of the transfer at the archimedean places are regular root-integral [[TensorCurveXXVIA26, Theorem 65.2]](/references/#tensorcurvexxvia26). Unlike the theorem on weights, this does not assume that the parameter factors through the Weil group.

Since $n\gt0$ suffices for transfer, most cases can be handled without knowing that $h=1$. The exceptions are the cases where the image of the projected $L$-homomorphism is not Zariski dense and the Zariski closure of the image of the corresponding parameter is one of three groups: a principal $\mathrm{PGL}_2$ (one having the sum of the root vectors of all simple roots as a nilpotent element), $\mathrm{PGL}_2\times G_2$, or the group obtained from the latter by replacing $G_2$ with its principal $\mathrm{PGL}_2$. Only these cases require a separate hypothesis, Hypothesis 65.1, which is an equality between integers defined by cohomology modulo the prime 2.

## Remaining problems

- Assertions (A) and (B) concern only split $E_8$, and the representations to be transferred are restricted to generic tempered ones, but no method of proof is given.
- It is not known whether the weight $h$ is always 1. Paper XXVI.A has no general result when the parameter is not regular root-integral at the archimedean places, or when the kernel of $Z_F\to W_F$ acts nontrivially.
- The hypothesis on weights for type E concerns the action of Hecke operators on torsion cohomology classes.
