---
title: "Galois representations and equivariant local systems"
---

This page explains the construction of the correspondence between geometric $\ell$-adic representations of $G_F$ and algebraic equivariant local systems on the arithmetic tensor curve $\mathcal C_F$. An equivariant local system is determined by a finite-dimensional complex representation of the global Langlands group $Z_F$ ([The space and the group action](/arithmetic-tensor-curve/curve/#空間と群の作用)). Paper V establishes local properties of $\ell$-adic representations, namely the weight–monodromy conjecture and the semisimplicity of Frobenius, and Paper VI uses them to construct the correspondence.

Combined with the correspondence for cuspidal automorphic representations ([Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/)), this gives a bijection between irreducible geometric $\ell$-adic representations and $L$-algebraic cuspidal automorphic representations [[TensorCurveVIII26, Theorem 18.1]](/references/#tensorcurveviii26).

The group $Z_F=\mathbb R\times K_F$ is the symmetry group of $\mathcal C_F$, and the action of $\mathbb R$ is called the flow. The compact group $K_F$ maps onto $G_F$. A finite place $v$ becomes a closed orbit of the flow of length $\log q_v$. We write $h_v$ for the element of $K_F$ that brings a point of this orbit back to its starting position after it has moved along the flow for time $\log q_v$. The other symbols are those of [Notation and terms: the arithmetic tensor curve](/arithmetic-tensor-curve/notation/).

## Statement of the correspondence

Fix an isomorphism of fields $\iota:\overline{\mathbb Q}_\ell\simeq\mathbb C$. There is a bijection $V\mapsto R_F(V)$ between the isomorphism classes of the following two kinds of representations [[TensorCurveVI26, Theorem 1.1]](/references/#tensorcurvevi26).

- Semisimple geometric $\ell$-adic representations of $G_F$. Here **geometric** means unramified outside finitely many places and de Rham at every place above $\ell$ ([Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/)).
- Algebraic finite-dimensional complex representations of $Z_F$. Here **algebraic** means that at every archimedean place the restriction to the copy of $\mathbb C^\times$ in the stabilizer is a direct sum of characters $z^a\bar z^b$ with $a,b\in\mathbb Z$.

### Sign conventions

Papers V and VI use the arithmetic Frobenius and take the weight of the cyclotomic character $\chi_\ell$ to be positive. On this page $a$ and $w$ denote the values in this convention. Let $X$ be a smooth proper variety over $F$.

| Symbol | Definition | $\chi_\ell$ | Tate module of an elliptic curve | $H^i_{\text{ét}}(X_{\overline F},\overline{\mathbb Q}_\ell)$ |
|---|---|---|---|---|
| $a$ | The Hodge–Tate weight with its sign reversed | 1 | 0, 1 | From $-i$ to 0 |
| $w$ | The integer such that, at almost all places $v$ not above $\ell$, the eigenvalues of the arithmetic Frobenius have absolute value $q_v^{w/2}$ | 2 | 1 | $-i$ |

For irreducible $V$, the integer $w$ is twice the average of $a$ over all embeddings $F\hookrightarrow\overline{\mathbb Q}_\ell$. The representation of $Z_F$ corresponding to $\chi_\ell$ is the one-dimensional representation on which $x\in\mathbb R$ acts as multiplication by $e^x$ and $K_F$ acts trivially.

### Information carried by the representations

Data of $V$ and of $R_F(V)$ correspond as follows.

| $\ell$-adic representation of $G_F$ | Complex representation of $Z_F$ |
|---|---|
| Dimension, direct sum, tensor product, dual | The same |
| Restriction and induction for an extension of fields | Restriction and induction between $Z_F$ and $Z_{F'}$ |
| Weil–Deligne representation at a finite place $v$ | Restriction to the stabilizer $W_{F_v}\times\mathrm{SU}(2)$ |
| Hodge–Tate weight with its sign reversed, $a$ | The exponent $a$ in the character $z^a\bar z^{w-a}$ at an archimedean place |
| Trace of complex conjugation $c$ at a real place | Trace of the element $j$ (with $j^2=-1$) of the Weil group of the real place. If $w=2r$, then $\mathrm{tr}R_F(V)(j)=(-1)^r\iota(\mathrm{tr}V(c))$. If $w$ is odd, both traces are 0 |
| Frobenius weight | The $w$ in the action $e^{wx/2}$ of the flow |

The Weil–Deligne representations agree at all finite places, including those above $\ell$.

## Comparing the two kinds of coefficients

The matrix entries of $V$ are $\ell$-adic numbers, while those of $R_F(V)$ are complex numbers. Since $\iota$ is not continuous, applying it to the matrix entries of $V$ does not in general give a continuous representation of $Z_F$. The two sides can be compared only where the values are algebraic numbers, as with traces of Frobenius. The correspondence is therefore characterized by Frobenius conjugacy classes, place by place. When $w$ is the only Frobenius weight of $V$, write $R_F(V)=e^{wx/2}P_F(V)$, where $P_F(V)$ is a unitary representation of $K_F$. At almost all places $v$ that are not above $\ell$ and at which $V$ is unramified, we require

$$
P_F(V)(h_v)\ \sim\ q_v^{-w/2}\cdot\iota V(\mathrm{Fr}_v)
\qquad\text{(1)}
$$

where $\sim$ means conjugate as complex matrices.

At most one correspondence satisfies this condition. By the Chebotarev density theorem, a semisimple representation of $G_F$ is determined by its traces at almost all places. The same holds for representations of $K_F$, because the conjugacy classes of $h_v$ at places of residue degree 1 are equidistributed with respect to the Haar measure of $K_F$ [[TensorCurveVI26, Proposition 2.2]](/references/#tensorcurvevi26).

## Paper V: eigenvalues and semisimplicity of Frobenius

For the right-hand side of (1) to be conjugate to the unitary matrix $P_F(V)(h_v)$, all eigenvalues of $V(\mathrm{Fr}_v)$ must have absolute value $q_v^{w/2}$, and $V(\mathrm{Fr}_v)$ must be diagonalizable. In the following table $V$ is geometric, and $\mathrm{WD}_v(V)$ denotes the space of its Weil–Deligne representation at $v$.

| Theorem | Statement | Source |
|---|---|---|
| Weight–monodromy | If $V$ is irreducible, then at every finite place $v$ the eigenvalues of the arithmetic Frobenius on the $j$-th graded piece of the monodromy filtration of $\mathrm{WD}_v(V)$ are algebraic numbers with absolute value $q_v^{(w-j)/2}$ under every complex embedding | [[TensorCurveV26, Theorem 1.1]](/references/#tensorcurvev26) |
| Semisimplicity of Frobenius | If $V$ is semisimple, then at every finite place the action of the Weil group on $\mathrm{WD}_v(V)$ is semisimple | [[TensorCurveV26, Theorem 1.2]](/references/#tensorcurvev26) |
| Integrality | If every $a$ lies in $[a_0,b_0]$, then for each eigenvalue $\lambda$ of the arithmetic Frobenius on $\mathrm{WD}_v(V)$, both $q_v^{-a_0}\lambda$ and $q_v^{b_0}/\lambda$ are algebraic integers | [[TensorCurveV26, Theorem 1.3]](/references/#tensorcurvev26) |

The first theorem also implies the weight–monodromy conjecture for smooth proper varieties over $p$-adic fields [[TensorCurveV26, Corollary 52.4]](/references/#tensorcurvev26). The proof reduces to a $p$-adically nearby fiber, defined over a number field, in a family of varieties.

### Determining the Frobenius weight

When $V$ occurs in the cohomology of an algebraic variety, Deligne's theorem determines the absolute values of the Frobenius eigenvalues. Paper V does not assume this, so it has to prove that these absolute values are powers of $q_v$ and that the exponent does not depend on the place. For irreducible $V$, the proof compares an upper bound for the absolute values of the eigenvalues with their product [[TensorCurveV26, §25]](/references/#tensorcurvev26). Take $F=\mathbb Q$ and exclude finitely many primes.

1. There is an exponent $\beta$, independent of the prime, that bounds the eigenvalues: under every complex embedding, the eigenvalues of $V(\mathrm{Fr}_p)$ have absolute value at most $p^\beta$.
2. The exponent $\beta$ equals the average of $a$.
3. The product of the eigenvalues is $\det V(\mathrm{Fr}_p)$. Since $\det V$ is one-dimensional, class field theory shows that the absolute value of this product is $p$ raised to the sum of the values of $a$. By step 2 this equals $p^{\beta\dim V}$.

If $\dim V$ numbers are all at most $p^\beta$ and their product is $p^{\beta\dim V}$, then each of them equals $p^\beta$. Hence $w=2\beta$.

Steps 1 and 2 use the arithmetic tensor curve to compare traces of Frobenius at different primes, by the same method as the construction in the next section.

## From Galois representations to equivariant local systems

If $V$ has finite image, its matrix entries can be taken to be algebraic numbers, and it suffices to transfer it to a complex representation by $\iota$ and compose with $K_F\to G_F$. This does not work when the image is infinite, as for the Tate module of an elliptic curve. The trace at each place can be transferred to a complex number, but one has to show that a single representation has all these numbers as its traces.

Choose a lattice in $V$ stable under the Galois group. Modulo $\ell^m$, the matrices form a finite group. In the covering of the arithmetic tensor curve corresponding to this finite group, each point is labeled by an element of the Galois group, so the matrix entries become functions on the covering. Consider two points that differ by the Frobenius at a prime $p$, and let their labels be $g$ and $h=\mathrm{Fr}_pg$. The entries at the two points then give the trace:

$$
\sum_{i,j}V(h)_{ij}V(g^{-1})_{ji}=\mathrm{tr}V(hg^{-1})=\mathrm{tr}V(\mathrm{Fr}_p)
\pmod{\ell^m}
$$

The left-hand side involves only the values at the two points, so a single expression independent of $p$ handles the traces at all primes. When $F=\mathbb Q$ and $V$ is irreducible, $P_{\mathbb Q}(V)$ is constructed in the following order.

| Step | Content | Source |
|---|---|---|
| 1. The trace as a complex number | Let combinations of the entries at the two points act on a section, and read off the complex value of the trace from the size of the change in the section | [[TensorCurveVI26, §1.5]](/references/#tensorcurvevi26) |
| 2. A unitary matrix | Attach labels to sections so that one turn around the orbit of a prime $p$ multiplies them by a unitary matrix in the conjugacy class of (1) | [[TensorCurveVI26, Theorem 39.1]](/references/#tensorcurvevi26) |
| 3. A representation | Transfer the labels of step 2 to labels on the arithmetic tensor curve fixed at the beginning, and obtain a representation of $K_{\mathbb Q}$ | [[TensorCurveVI26, Theorem 40.1]](/references/#tensorcurvevi26) |

Step 1 uses the hypothesis that $V$ is geometric. Because $V$ is de Rham at $\ell$, the height of the section stays bounded as the precision $m$ increases [[TensorCurveVI26, Theorem 8.1]](/references/#tensorcurvevi26).

For a general number field $F$, one induces $V$ to $G_{\mathbb Q}$, applies the result above and extracts the component corresponding to $V$ [[TensorCurveVI26, Theorem 41.1]](/references/#tensorcurvevi26). At the finite places that were excluded, the Weil–Deligne representation is recovered from the results of Paper V [[TensorCurveVI26, Theorem 65.1]](/references/#tensorcurvevi26).

## From equivariant local systems to Galois representations

Conversely, an $\ell$-adic representation is constructed from an algebraic complex representation $S$. The main case is $F=\mathbb Q$ and $w=0$, where the proof proceeds in the following order.

1. **Algebraicity of traces**: Combine $S$ with its dual $S^\vee$ to form a self-dual representation $\tau$ containing $S$. For all but finitely many primes $p$, the traces of the powers of $\tau(h_p)$ lie in a single number field, and the eigenvalues of $\tau(h_p)$ have height $O((\log p)^{1+\epsilon})$ for every $\epsilon\gt0$ [[TensorCurveVI26, Theorem 70.1]](/references/#tensorcurvevi26). The hypothesis that $S$ is algebraic is used here.
2. **Functions on finite groups**: Modulo powers of a prime ideal $\lambda\mid\ell$, the traces take finitely many values and can be regarded as a function on the symmetry group of some finite covering of the arithmetic tensor curve. Every such finite covering corresponds to an extension of number fields [[TensorCurveVI26, Theorem 82.1]](/references/#tensorcurvevi26), so this function is a function on $G_{\mathbb Q}$.
3. **Decomposition into traces of representations**: Let $f$ be the limit as the exponent $k$ of the power $\lambda^k$ grows. Then $f=\sum_ic_i\mathrm{tr}V_i$, where the $V_i$ are pairwise non-isomorphic irreducible $\ell$-adic representations and the $c_i$ are nonzero rational numbers [[TensorCurveVI26, Theorem 93.1]](/references/#tensorcurvevi26).
4. **The de Rham condition**: The height bound of step 1 implies that every $V_i$ is geometric [[TensorCurveVI26, Theorem 107.1]](/references/#tensorcurvevi26).
5. **Positivity of the coefficients**: Since the $V_i$ are geometric, the construction of the previous section transfers them to representations of $Z_{\mathbb Q}$. Comparison with the decomposition of $\tau$ into irreducible representations shows that $c_i$ is a multiplicity in $\tau$, hence a positive integer. The representation $S$ is one of those corresponding to the $V_i$ [[TensorCurveVI26, Theorem 111.2]](/references/#tensorcurvevi26).

At step 3 some $c_i$ could still be negative, and $f$ need not be the trace of a representation. That it is one becomes clear only at step 5.

Other Frobenius weights are reduced to $w=0$ by tensoring with a one- or two-dimensional representation. General $F$ is reduced to $\mathbb Q$ by induction of representations.

In earlier methods, such as those of Harris–Lan–Taylor–Thorne [[HLTT16]](/references/#hltt16) and Scholze [[Scholze15]](/references/#scholze15), the Galois representations attached to automorphic representations were constructed mainly from the cohomology of Shimura varieties. This required conditions such as $F$ being totally real or CM and the Hodge–Tate weights being distinct ([Relations between motives, Galois representations and automorphic representations](/background/motives-and-fontaine-mazur/#モチーフgalois-表現保型表現の関係)). The construction of Paper VI does not use the cohomology of varieties and needs no such conditions.

## Consequences of the correspondence

| Result | Content | Source |
|---|---|---|
| $L$-functions | If $V$ is semisimple and geometric and $w$ is its only Frobenius weight, its completed $L$-function has a meromorphic continuation and satisfies a functional equation. All zeros lie on $\mathop{\mathrm{Re}}s=(1+w)/2$, and their orders equal the [dimensions of spaces of harmonic forms](/arithmetic-tensor-curve/harmonic-forms/#l-関数の零点) | [[TensorCurveVI26, Theorem 1.2]](/references/#tensorcurvevi26) |
| Hasse–Weil conjecture | The same holds for the completed $L$-function of a smooth proper variety $X/F$ in degree $i$. The result above is applied to the dual of $H^i$, for which $w=i$, so all zeros lie on $\mathop{\mathrm{Re}}s=(1+i)/2$ | [[TensorCurveVI26, Corollary 113.3]](/references/#tensorcurvevi26) |
| Change of $\ell$ | From one semisimple geometric $\ell$-adic representation $V$ one obtains, for every prime $\ell'$, an $\ell'$-adic representation with the same Weil–Deligne representations at all finite places. The coefficient fields can be taken to be completions of a single number field | [[TensorCurveVI26, Theorem 1.3]](/references/#tensorcurvevi26) |
| Criterion for the de Rham condition | Let $V$ be semisimple and unramified outside finitely many places. Then $V$ is de Rham above $\ell$ if and only if, at the places not above $\ell$ where $V$ is unramified, the traces of Frobenius lie in a single number field and have height $O(\log q_v)$ | [[TensorCurveVI26, the subsection following §1.3]](/references/#tensorcurvevi26) |
| Symmetry of Hodge–Tate weights | The Hodge–Tate weights at an embedding $\sigma$ depend only on the restriction of $\sigma$ to the largest totally real or CM field contained in $F$ | [[TensorCurveVI26, Theorem 112.1]](/references/#tensorcurvevi26) |

To change $\ell$, one passes from $V$ to the representation $R_F(V)$ of $Z_F$ and then takes the corresponding $\ell'$-adic representation.

## What the correspondence does not give

- **Existence of varieties**: The Fontaine–Mazur conjecture, which says that a geometric $V$ occurs in the cohomology of a variety, does not follow from this correspondence. Paper XVII treats some cases ([The Fontaine–Mazur conjecture in the OpenAI series](/background/motives-and-fontaine-mazur/#openai-連作での-fontainemazur-予想)).
- **Maps between representations**: The correspondence is a bijection between isomorphism classes. Paper VI does not give a natural correspondence of maps compatible with tensor products, that is, a correspondence of categories [[TensorCurveVI26, §1.4]](/references/#tensorcurvevi26). Paper XIII gives an equivalence of categories after extending the coefficients to $\mathbb C$ ([Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/)).
- **Extensions of Galois representations**: The correspondence covers only semisimple Galois representations. Galois representations that are not semisimple are treated from Paper IX on.
