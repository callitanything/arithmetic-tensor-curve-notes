---
title: "Geometric origin of irreducible Galois representations"
---

Consider the geometric $\ell$-adic representations of the absolute Galois group of a number field $F$, that is, those that are unramified outside finitely many places and de Rham at every place above $\ell$. They are expected to come from the cohomology of algebraic varieties. For irreducible Galois representations this is the [Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/#fontainemazur-予想の主張). For a Galois representation that is not irreducible, one must also ask whether the extensions connecting its constituents come from algebraic varieties.

The [correspondence between Galois representations and equivariant local systems](/langlands-correspondence/galois-representations/) and the [correspondence with Higgs bundles](/extensions-and-selmer-groups/higgs-bundles/) attach objects on the [arithmetic tensor curve](/arithmetic-tensor-curve/curve/) $\mathcal C_F$ to geometric Galois representations. Papers XVI, XVI.A–XVI.D and XVII treat the problem of obtaining Galois representations from algebraic varieties and algebraic cycles over $F$.

| Object | Problem | Paper | Scope of the claim |
|---|---|---|---|
| Irreducible Galois representation | Does it occur in the cohomology of some algebraic variety? | XVII | The case where the Hodge–Tate weights are just two consecutive integers. For other weights, the case where the Zariski closure of the image satisfies a condition |
| Extension of Galois representations | Does it come from the [relative cohomology](/geometric-origin/extensions-and-cycles/#冪根が定める拡大) of a pair consisting of an algebraic variety and a closed subvariety? | XVI.B–XVI.D | The case of a positive Tate twist, and extensions connecting Tate modules of elliptic curves over $\mathbb Q$ |
| Extension obtained from a pair of algebraic varieties | What kind of cycle represents it? | XVI.A | The least $r$ for which the [higher Chow group](/geometric-origin/extensions-and-cycles/#サイクルが定める拡大) $\mathrm{CH}^b(Z,r)$ suffices |
| Element of the Selmer group of a given variety $X$ | Does it come from an algebraic cycle on $X$? | XVI | A characterization of the elements that come from cycles. The paper does not show that every element does |

In the first three problems the variety may be chosen freely. In the last one it is given in advance. This page covers Paper XVII. The other three problems are the subject of [Extensions of Galois representations and cycles](/geometric-origin/extensions-and-cycles/).

On this page the cyclotomic character has Hodge–Tate weight 1, as in the paper. The sign is opposite to the convention of the other notes.

## Example: an elliptic curve with complex multiplication

The Tate module $V_\ell E$ of an elliptic curve $E/F$ is dual to the first cohomology of $E$, and its Hodge–Tate weights are 0 and 1.

Consider $E:y^2=x^3-x$ over $\mathbb Q(i)$, where $(x,y)\mapsto(-x,iy)$ acts on $E$. After extension of coefficients to $\overline{\mathbb Q}_\ell$, the eigenvalues $i$ and $-i$ of this action split $V_\ell E$ into two one-dimensional Galois representations. Each of them has weight 0 at one of the two embeddings $\mathbb Q(i)\hookrightarrow\overline{\mathbb Q}_\ell$ and weight 1 at the other. A one-dimensional Galois representation has only one weight at each embedding, but the weights at all the embeddings together form the set $\lbrace0,1\rbrace$.

Either of these one-dimensional Galois representations alone determines $E$ up to isogeny [[TensorCurveXVII26, §1]](/references/#tensorcurvexvii26). In this example the elliptic curve is given at the start. The main theorem of Paper XVII claims that when only a Galois representation is given, the condition on its Hodge–Tate weights implies the existence of a corresponding abelian variety.

## The claims of Paper XVII

Let $V$ be an irreducible geometric Galois representation with coefficients in $\overline{\mathbb Q}_\ell$, and suppose that the set of its Hodge–Tate weights at all embeddings is $\lbrace0,1\rbrace$. Then there is an abelian variety $A$, simple over $F$, such that $V$ is a direct summand of $V_\ell A\otimes\overline{\mathbb Q}_\ell$. The variety $A$ is unique up to isogeny over $F$ [[TensorCurveXVII26, Theorem 1.1]](/references/#tensorcurvexvii26). There is no restriction on the number field $F$ or on the dimension of the Galois representation.

| | Number field | Dimension | Method |
|---|---|---|---|
| Main results before 2026 [[Kisin09]](/references/#kisin09), [[Taylor02]](/references/#taylor02) | $\mathbb Q$, totally real fields | 2 | Correspondence with automorphic forms, and modular curves or Shimura varieties |
| Paper XVII | All number fields | No restriction | Construction of an abelian variety with the same ratios of Frobenius eigenvalues |

The results before 2026 also require further conditions, for example that the Galois representation be odd. On the other hand, they are not limited to Hodge–Tate weights $\lbrace0,1\rbrace$.

## Idea of the proof

The methods used before 2026 show that $V$ is automorphic and then obtain a variety from the cohomology of a Shimura variety. Over number fields that are neither totally real nor CM, there is no known way to realize automorphic representations of $\mathrm{GL}_n$ in the cohomology of Shimura varieties. Paper XVII does not use Shimura varieties. It finds the abelian variety in the following steps [[TensorCurveXVII26, §1.3]](/references/#tensorcurvexvii26).

1. At many primes, find an abelian variety over a finite field whose Frobenius eigenvalues have the same ratios as those of $V$. Then choose a single abelian variety $B$ over a number field that realizes these ratios at sufficiently many primes.
2. From the agreement of the ratios at sufficiently many primes, show that the action on $V$ modulo scalars comes from $V_\ell B$.
3. Adjust the action of scalars on the side of Hodge structures. If the weights are only 0 and 1, the resulting Hodge structure is the $H_1$ of an abelian variety.

The arithmetic tensor curve is used in step 1, to compare Frobenius eigenvalues at many primes simultaneously. The argument takes the Riemann hypothesis for Dedekind $\zeta$ functions as an input, citing a separate manuscript [[ERH26]](/references/#erh26) ([ideas of the proof](/background/proofs-of-rh-2026/)).

## Other Hodge–Tate weights

Some Galois representations with a wider range of weights can also be obtained from Tate modules of abelian varieties by tensor products, duals, subquotients and similar operations. For example, the symmetric power $\mathrm{Sym}^kV_\ell E$ of an elliptic curve without complex multiplication has weights $0,1,\ldots,k$, but it is built from $V_\ell E$, whose weights are $\lbrace0,1\rbrace$.

For a semisimple geometric Galois representation $V$, Paper XVII studies the simple groups $J$ obtained from the Zariski closure of the image. The part of the differences between the Hodge–Tate weights of $V$ that comes from $J$ is described by (rational) cocharacters of a maximal torus of $J$, which are determined for each embedding of $F$. An irreducible representation of $J$ is called **allowed** if, for all these cocharacters, its weights differ by at most 1. For $\mathrm{Sym}^kV_\ell E$ we have $J=\mathrm{SL}_2$, and the two-dimensional standard representation is allowed.

| Condition on each $J$ | Conclusion |
|---|---|
| The restriction of $V$ to $J$ is obtained from allowed representations by tensor products and similar operations | $V$ is obtained from Tate modules of abelian varieties by the same operations. The converse also holds [[TensorCurveXVII26, Theorem 1.2]](/references/#tensorcurvexvii26) |
| Some allowed representation is nontrivial | $V$ comes from the cohomology of a smooth projective variety, up to a Tate twist [[TensorCurveXVII26, Theorem 1.3]](/references/#tensorcurvexvii26) |

Nothing is shown when a simple group without nontrivial allowed representations occurs. The Fontaine–Mazur conjecture for general weights therefore remains open.
