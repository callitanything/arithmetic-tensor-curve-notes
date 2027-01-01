---
title: "Cohomology of Shimura varieties"
---

Shimura varieties are algebraic varieties defined over number fields, and both Galois groups and Hecke operators act on their cohomology. Modular curves and Hilbert modular varieties are examples. Langlands and Kottwitz compared the traces of Frobenius and Hecke operators with traces of automorphic representations. Paper XXVIII takes coefficients in rings where a power of $p$ is zero and studies the action of the individual operators instead of their traces.

Paper XXVI, explained in [Integral cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/), treats spaces for $\mathrm{GL}_n$ that need not be algebraic varieties. Paper XXVIII treats Shimura varieties for general reductive groups and also describes the action of the Galois group.

## Comparison with earlier results

| Topic | Earlier results | Claim of Paper XXVIII |
|---|---|---|
| Formula in terms of a stack of Galois parameters | Emerton, Gee and Hellmann [[EGH22]](/references/#egh22) formulated a proposal of Emerton and Zhu as a conjecture. Johansson, Newton and Wang-Erickson [[JNW26]](/references/#jnw26) proved it for modular curves for $\mathrm{PGL}_2$ at minimal tame level, with $p\ge5$ and under hypotheses on the residual representation | Proves a formula modulo $p$ for all pure Shimura data and all primes $p$ |
| Conditions for cohomology to be concentrated in the middle degree | Caraiani and Tamiozzo proved concentration for Hilbert modular varieties when $p$ is an odd prime and the residual representation has nonsolvable image | Proves concentration for all pure Shimura data under a condition on Galois parameters |
| The integral map from compactly supported to ordinary cohomology | The introduction of Paper XXVIII mentions no results in the general case | Determines the map up to isomorphism for all pure Shimura data and all $p$ |

The group defining a Shimura variety, with its additional data, is called a **Shimura datum**. When the Shimura variety is not compact, its compactly supported cohomology differs from its ordinary cohomology.

## Examples

### Galois action on 3 points

The simplest Shimura varieties are those for tori, which are finite sets of points. For the group $\mathbb G_m$ at level 7, the Shimura variety consists of the three embeddings of the real cubic subfield of $\mathbb Q(\zeta_7)$. These are the same 3 points as in the [example for locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/#固有値では分からない作用), but now the Galois group acts as well.

Let $T$ be the Hecke operator at 2, and let $\sigma$ be an element of the Galois group that sends $\zeta_7$ to $\zeta_7^2$. Both permute the 3 points cyclically. In the conventions of Paper XXVIII, $\sigma$ acts on the space of functions as $T^{-1}$ [[TensorCurveXXVIII26, Proposition 2.1]](/references/#tensorcurvexxviii26). With coefficients in $\mathbb F_3$, the only eigenvalue of $T$ and of $T^{-1}$ is 1, so the eigenvalues do not distinguish the two. Put $T=1+u$. The space of functions is then isomorphic to $\mathbb F_3[u]/(u^3)$, and $T^{-1}=1-u+u^2$. The action of $u$ tells the two operators apart.

### Modular curves in degree 0

For modular curves the middle degree is 1. The cohomology in degree 0 consists of constant functions, and the Hecke operator $T_q$ at a prime $q$ not dividing the level acts as multiplication by $q+1$. This value equals the trace of the arithmetic Frobenius on the reducible two-dimensional Galois representation $1\oplus\varepsilon$, where $\varepsilon$ is the cyclotomic character. Hecke eigenvalues outside the middle degree thus correspond to a reducible Galois representation.

## The formula modulo $p$

### The claim

Let $G$ be the group of the Shimura datum, $m$ the complex dimension of the Shimura variety and $E$ its reflex field. Fix a sufficiently large finite set $S$ of primes containing $p$, and take hyperspecial level outside it. Fix a sufficiently small level in the center. Put $k=\overline{\mathbb F}_p$ and write $Y_U$ for the Shimura variety of level $U$. Theorem 9.3 of Paper XXVIII claims the following isomorphism.

$$
R\Gamma_c(Y_{U,\overline E},k){[m]}(m)\simeq R\mathrm{Hom}_{\mathcal X_S}(\Psi_U,V\otimes\mathcal L)
$$

The left side is the complex computing compactly supported cohomology, with a shift $[m]$ in degree and a Tate twist $(m)$. The right side has the same form as the [formula](/integral-and-p-adic/locally-symmetric-spaces/#公式) for locally symmetric spaces for $\mathrm{GL}_n$.

| | Locally symmetric spaces (Paper XXVI) | Shimura varieties (Paper XXVIII) |
|---|---|---|
| The stack $\mathcal X_S$ | Galois representations for $\mathrm{GL}_n$ unramified outside $S$ | Galois parameters with values in the dual group of $G$, unramified outside $S$ |
| First variable | Tensor product of pullbacks of the local sheaves $P_v^\vee$ | $\Psi_U$, a similar tensor product of pullbacks that incorporates the condition of level $U$ |
| Second variable | The archimedean contribution $W$ | A vector bundle $V$ determined by the cocharacter of the Shimura datum, and a line bundle $\mathcal L$ of finite order |
| Galois action | None | The absolute Galois group of $E$ acts on $V$ |
| Left side | Dual of ordinary cohomology | Compactly supported cohomology |

The additional factor $V$ in the second variable accounts for the Galois action on the cohomology of the Shimura variety. Maps that change the level and Hecke operators at primes in $S$ act on $\Psi_U$. Hecke operators outside $S$ act by multiplication by functions on $\mathcal X_S$. The construction of $\Psi_U$ uses the [local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/) at $p$, and the spectral action of Fargues and Scholze ([Idea of the proof](/integral-and-p-adic/local-correspondence/#証明の考え方)) at the other primes of $S$.

In the example with 3 points above, $V$ has rank 1 and is determined by the cocharacter of the Shimura datum. As in the [computation for locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/#3-個の点の例), the space of functions is the space of global sections of the structure sheaf of $\mathrm{Spec}(\mathbb F_3[u]/(u^3))$, and $T$ acts as the function $1+u$. In addition, $\sigma$ acts through $V$ as $1-u+u^2$.

### Concentration in the middle degree

Given a system of Hecke eigenvalues outside a fixed set of primes, consider all Galois parameters modulo $p$ whose Frobenius conjugacy classes match it. Assume that none of them has image normalizing a proper parabolic subgroup of the dual group. For $\mathrm{GL}_2$ this means that the corresponding Galois representation is irreducible. Under this assumption Paper XXVIII claims the following [[TensorCurveXXVIII26, Corollaries 192.2 and 192.3]](/references/#tensorcurvexxviii26).

- In both kinds of cohomology, the system of eigenvalues occurs only in the middle degree $m$.
- It does not occur in the torsion of integral cohomology.
- If it occurs in cohomology with constant coefficients, it lifts to a system of eigenvalues in characteristic 0 at the same level.

By contraposition, if a system of eigenvalues occurs outside the middle degree or in torsion, then some matching parameter has image normalizing a proper parabolic subgroup of the dual group. For $\mathrm{GL}_2$ this is a reducible Galois representation.

## The integral map

### What is lost modulo $p$

Multiplication by $p$ and multiplication by $p^2$, as maps from $\mathbb Z_p$ to $\mathbb Z_p$, both become 0 modulo $p$. Their cokernels $\mathbb Z/p$ and $\mathbb Z/p^2$ are different. The formula modulo $p$ thus does not determine integral cohomology, and Paper XXVIII studies the latter by a different method.

Paper XXVIII claims to determine the map from the compactly supported complex to the ordinary complex with coefficients in $\mathbb Z/p^h$, simultaneously for all $h$ [[TensorCurveXXVIII26, Corollary 197.2]](/references/#tensorcurvexxviii26). Here "determine" means that the input below suffices to recover, up to isomorphism, the map together with the actions of the finite adelic group and the Galois group, the changes of level and the reduction of coefficients.

| Simple factor of the adjoint group | Input |
|---|---|
| Not of type $A_1$ | The space of functions on a definite form, with the action of Hecke operators, the center and changes of level. Base points that fix the labeling of the connected components |
| Type $A_1$ | The formula in terms of a stack of Galois parameters, obtained from Shimura varieties for classical groups of higher rank |

### Recovery from a definite form

An inner form of $G$ that is compact modulo its center over the real numbers is called a **definite form**. The locally symmetric space of a definite form is a finite set of points, and its cohomology is just a space of functions. The following two steps explain why functions on a finite set determine the cohomology of a Shimura variety of positive dimension [[TensorCurveXXVIII26, §1.3]](/references/#tensorcurvexxviii26).

- **The middle degree**: The local correspondence turns the functions and the cohomology for the two groups into sheaves on the stack $\mathcal X_S$. The part that carries the level away from $p$ and the global information is then common to both groups. Extracting this common part from the definite form determines the cohomology of the Shimura variety in the middle degree [[TensorCurveXXVIII26, Lemma 194.1]](/references/#tensorcurvexxviii26).
- **The other degrees**: The compactly supported complex and the ordinary complex are characterized by universal properties of maps from the middle degree. The middle degree therefore determines both complexes and the map between them [[TensorCurveXXVIII26, Theorems 28.5 and 112.3]](/references/#tensorcurvexxviii26).

If there is a factor of type $A_1$, the estimates needed for the second step are not strong enough. Shimura varieties of type $A_1$ include modular curves and Hilbert modular varieties. In this case the comparison is derived from the boundary of Shimura varieties for classical groups of higher rank [[TensorCurveXXVIII26, Theorem 190.2]](/references/#tensorcurvexxviii26). This part uses results of Paper XXVI ([Mutual citations between the two papers](/integral-and-p-adic/locally-symmetric-spaces/#論文-xxvi-と-xxviii-の相互引用)).

The formula modulo $p$ also requires counting the [multiplicities](/reductive-groups/functoriality-and-multiplicity/) of automorphic representations on a definite form, in order to determine the rank of the line bundle $\mathcal L$. For type $E_7$, a separate argument shows that the weight in the multiplicity formula is 1 in the range needed [[TensorCurveXXVIII26, Theorem 109.1]](/references/#tensorcurvexxviii26).

## Actions that do not lift to the local correspondence

Consider the complex that combines all levels at $p$, and all of its endomorphisms that are compatible with the action of $G(\mathbb Q_p)$. Paper XXVIII also studies whether these can be transferred to the sheaf side in a way that preserves composition. For the Hilbert modular surface of $\mathbb Q(\sqrt5)$, if one uses sheaves supported only at the points corresponding to Galois representations modulo $p$, the answer depends on the prime [[TensorCurveXXVIII26, Theorem 209.1 and Corollary 210.1]](/references/#tensorcurvexxviii26).

| Prime $p$ | Transfer of endomorphisms of all degrees |
|---|---|
| 11 (splits in $\mathbb Q(\sqrt5)$) | Possible |
| 3 (inert in $\mathbb Q(\sqrt5)$) | Possible in degree 0 alone, but not in all degrees |

## Remaining problems

- The formula modulo $p$ is a statement for each fixed set of primes. Compatibility between the formulas when the set is enlarged is not claimed [[TensorCurveXXVIII26, §1.2]](/references/#tensorcurvexxviii26).
- Outside type $A_1$, Paper XXVIII also proves, separately from the recovery from a definite form, a formula that expresses the integral map in terms of a stack of Galois parameters. This formula is subject to conditions, for example on the choice of level at primes other than $p$.
