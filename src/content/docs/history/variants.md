---
title: "Variants of the Langlands correspondence"
---

The name "Langlands correspondence" covers many variants. All of them match objects on an automorphic side with objects on a Galois side that map to the dual group $\widehat G$. They differ in **the field, the coefficients, and the kind of objects compared**.

We take as the standard of comparison the correspondence between automorphic representations, with complex coefficients, of a reductive group $G$ over a number field $F$ and $\ell$-adic representations $G_F\to{}^LG(\overline{\mathbb Q}_\ell)$ ([History of the Langlands conjectures for number fields](/history/number-fields/)). The OpenAI series and [[constantterm26]](/references/#constantterm26) claim this correspondence mainly for $G=\mathrm{GL}_n$.

## Changing the field

| Variant | Change from the standard | Status |
|---|---|---|
| [Function fields](/history/function-fields/) | Replace the number field by the function field of a curve over a finite field | For $\mathrm{GL}_n$, proved by L. Lafforgue [[LafforgueL02]](/references/#lafforguel02). For general $G$, V. Lafforgue constructed the direction from automorphic to Galois [[LafforgueV18]](/references/#lafforguev18) |
| [Local fields](/history/local-fields/) | Replace the global field by a local field, and consider representations of $G(K)$ | For $\mathrm{GL}_n$ over $p$-adic fields, proved by Harris and Taylor and by Henniart [[HarrisTaylor01]](/references/#harristaylor01), [[Henniart00]](/references/#henniart00) |
| Two-dimensional fields | Consider function fields of surfaces, or two-dimensional local fields | The form of the statement is still being sought. Parshin described the case of one-dimensional representations and made a conjecture linking the correspondences in dimensions two and one [[Parshin12, abstract]](/references/#parshin12) |

## Replacing functions by sheaves

| Variant | Change from the standard | Status |
|---|---|---|
| [Geometric Langlands](/history/geometric/) | Replace automorphic forms by sheaves on $\mathrm{Bun}_G$, and claim an equivalence of categories | For the unramified case of curves over fields of characteristic 0, a proof was released in 2024 [[GLC24a]](/references/#glc24a) |
| Ramified geometric Langlands, local geometric Langlands | Allow singularities in the local systems. The local version considers categories with an action of the loop group $G((t))$ | Frenkel and Gaitsgory proposed a form of the conjecture [[FrenkelGaitsgory06, abstract]](/references/#frenkelgaitsgory06). Open in general |
| [Quantum geometric Langlands](/history/geometric/#量子幾何学的-langlands-予想) | Deform both sides by a level $c$, which makes $G$ and $\widehat G$ symmetric | Conjecture. For irrational $c$, OpenAI claimed a proof in October 2026 |
| [Categorical local Langlands](/history/local-fields/#圏論的局所-langlands-予想の現状) | Over a local field, strengthen the correspondence between sets of representations to an equivalence of categories | Conjecture in general [[FarguesScholze21]](/references/#farguesscholze21). In 2026 manuscripts were released claiming a proof for $\mathrm{GL}_n$ and a counterexample with integral coefficients |
| Geometrization for real reductive groups | Carry the method of Fargues and Scholze over to the real numbers | Scholze set up a framework in a 2024 draft. The precise form of the conjecture has not been written down yet [[Scholze24, introduction]](/references/#scholze24) |
| Analytic Langlands | For curves over local fields, consider the $L^2$ space on $\mathrm{Bun}_G$ instead of sheaves, and the eigenvalues of Hecke operators on it | Conjecture of Etingof, Frenkel and Kazhdan [[EFK21]](/references/#efk21), [[EFK23]](/references/#efk23) |

Analytic Langlands turns sheaves back into functions. For curves over the complex numbers, the set of all eigenvalues is conjectured to correspond to the set of all $\widehat G$-opers with real monodromy [[EFK23, abstract]](/references/#efk23).

## Changing the coefficients

| Variant | Change from the standard | Status |
|---|---|---|
| [p-adic Langlands](/history/local-fields/) | Take a $p$-adic field for the coefficients of representations of a $p$-adic field as well ($\ell=p$) | For $\mathrm{GL}_2(\mathbb Q_p)$, completed by Colmez and others [[CDP14]](/references/#cdp14). For other groups not even the form of the correspondence is known |
| Mod $p$ coefficients, torsion coefficients | Consider the cohomology of locally symmetric spaces including its torsion | For $\mathrm{GL}_n$ over totally real and CM fields, Scholze constructed Galois representations [[Scholze15]](/references/#scholze15) |
| Derived versions | Extend Hecke algebras and deformation rings of Galois representations to graded or derived rings | The derived Hecke algebra of Venkatesh [[Venkatesh19]](/references/#venkatesh19) and the derived deformation ring of Galatius and Venkatesh [[GalatiusVenkatesh18]](/references/#galatiusvenkatesh18). [[FengHarris24]](/references/#fengharris24) is a survey |
| Motivic coefficients | Replace $\ell$-adic sheaves by motivic sheaves, to obtain a form independent of the choice of $\ell$ | Richarz and Scholbach proved a motivic version of the geometric Satake equivalence [[RicharzScholbach21]](/references/#richarzscholbach21) |

The correspondence with torsion coefficients also treats cohomology classes that do not come from automorphic forms in characteristic 0. It is used to extend [the Taylor–Wiles method](/background/taylor-wiles/) to cases without Shimura varieties.

## Enlarging the objects compared

| Variant | Change from the standard | Status |
|---|---|---|
| Arthur's conjectures | Include automorphic representations that are not tempered. Add $\mathrm{SL}_2(\mathbb C)$ to the parameters | The conjectures are in [[Arthur89]](/references/#arthur89). The classification for quasi-split symplectic and orthogonal groups is in [[Arthur13]](/references/#arthur13) |
| Covering groups (metaplectic groups) | Replace $G$ by a finite covering that is not an algebraic group. This includes automorphic forms of half-integral weight | Weissman defined the $L$-group [[Weissman18]](/references/#weissman18). A geometric version is in [[GaitsgoryLysenko18]](/references/#gaitsgorylysenko18) |
| [Relative Langlands](/history/relative-langlands/) | Add a space with an action of $G$, and compare periods with $L$-functions | Conjecture [[BZSV24]](/references/#bzsv24). Many individual examples have been proved |
| [3-manifolds (3d Langlands)](/history/three-manifolds/) | Replace the field by a 3-manifold, and claim an isomorphism of vector spaces | Conjecture [[Jordan23]](/references/#jordan23) |

## Variants that overlap with the OpenAI series

The central claim is the correspondence for $\mathrm{GL}_n$ over number fields, but the later papers also treat the following variants.

| Variant | Claim of the OpenAI series | Papers |
|---|---|---|
| Local fields | The stabilizer of a point corresponding to a place is a local Langlands group ([History of the local Langlands conjecture](/history/local-fields/#openai-連作での局所-langlands-対応)) | [[TensorCurveIII26]](/references/#tensorcurveiii26) |
| General reductive groups | There are lifts from connected reductive groups to quasi-split groups with dual group of type $A$ through $D$ or $G_2$ that preserve the local parameters at all places. The case of all quasi-split groups is equivalent to two unproved statements about split $E_8$ | [[TensorCurveXXII26]](/references/#tensorcurvexxii26), [[TensorCurveXXIV26]](/references/#tensorcurvexxiv26) |
| $p$-adic Langlands | For groups over $p$-adic fields, a fully faithful transform takes smooth $p$-power torsion representations to the Galois side within derived categories | [[TensorCurveXXV26]](/references/#tensorcurvexxv26) |
| Torsion and integral coefficients | The integral cohomology of arithmetic quotients of $\mathrm{GL}_n$ over number fields, with its Hecke action, is described by Galois parameters | [[TensorCurveXXVI26]](/references/#tensorcurvexxvi26) |

Variants that overlap with [[constantterm26]](/references/#constantterm26) are listed in the [appendix](/constantterm-gln/claims/#langlands-対応の変種との重なり).
