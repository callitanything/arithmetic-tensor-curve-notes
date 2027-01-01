---
title: "Higgs bundles and extensions of representations"
---

The [Langlands correspondence](/langlands-correspondence/galois-representations/) matches irreducible geometric Galois representations with irreducible algebraic equivariant local systems on the arithmetic tensor curve $\mathcal C_F$. Extending it by direct sums gives only the semisimple Galois representations. Papers XI and XII, discussed in [Selmer groups and orders of zeros](/extensions-and-selmer-groups/selmer-groups/), count independent extensions of representations but do not determine what an individual extension corresponds to on $\mathcal C_F$.

Paper IX defines **Higgs bundles** on $\mathcal C_F$ and records the information of an extension of representations as a matrix-valued one-form, the Higgs field. Paper XIII claims that all geometric $\ell$-adic representations, including those that are not semisimple, correspond to these Higgs bundles. The correspondence describes extensions of representations by matrices of one-forms and has the following consequences.

- Extensions by coefficients of weight at most $-2$ are determined by residues at places.
- Extensions can be iterated any number of times.
- Higgs fields can sometimes distinguish two Galois representations that have the same $L$-function and the same data at every place ([example](#higgs-場から分かる情報)).

| Galois representation $M$ | Higgs bundle on $\mathcal C_F$ |
|---|---|
| The semisimplification of $M$ | The bundle $\mathcal V$ |
| The information of the extension (the off-diagonal entries of the matrices) | The Higgs field $\theta$ |
| $M$ is semisimple | $\theta=0$ |

The symbols and the sign convention for weights are those of [Notation and terms: extensions of representations, heights and geometric origin](/extensions-and-selmer-groups/notation/).

## Example: extensions determined by residues

### The complex plane

Consider the multivalued function $\log z$ on $\mathbb C$ with the origin removed. After one turn around the origin, $\log z$ becomes $\log z+2\pi i$. On the two-dimensional space spanned by $\log z$ and the constant function 1, one turn therefore acts by the matrix

$$
\begin{pmatrix}1&2\pi i\\0&1\end{pmatrix}
$$

This is a nonsplit extension of the trivial one-dimensional representation by the trivial one-dimensional representation.

The extension is determined by the one-form $\omega=dz/z$. The residue of $\omega$ is $1$ at $z=0$ and $-1$ at $z=\infty$. The two residues add up to 0 by the residue theorem for meromorphic one-forms on the Riemann sphere.

### Roots of a prime

Let $F=\mathbb Q$ and let $p$ be a prime different from $\ell$. The group $G_{\mathbb Q}$ acts on an $\ell^m$-th root $p^{1/\ell^m}$ of $p$ by multiplying it by roots of unity. Taking all $m$ together gives an extension of $\mathbb Q_\ell$ by $\mathbb Q_\ell(1)$:

$$
g\mapsto\begin{pmatrix}\chi_\ell(g)&c(g)\\0&1\end{pmatrix}
$$

Here $\chi_\ell$ is the cyclotomic character. The inertia group at $p$ moves $p^{1/\ell^m}$, so the extension does not split.

On the side of $\mathcal C_{\mathbb Q}$, compare the representations of $Z_{\mathbb Q}$ corresponding to $\mathbb Q_\ell(1)$ and $\mathbb Q_\ell$. An element $x\in\mathbb R$ acts on the first as multiplication by $e^x$ and on the second as the identity. Since the two actions differ, every extension as representations of $Z_{\mathbb Q}$ splits, and nothing remains of the upper right entry $c$.

Paper IX adds a one-form $\omega$ on $\mathcal C_{\mathbb Q}$ as data separate from the representation. It marks the closed orbit of $p$ and the fixed point of the archimedean place, and specifies $\omega$ by its residues there. The form $\omega$ corresponding to the extension given by the roots of $p$ has residue $1$ at $p$ and $-1$ at $\infty$ [[TensorCurveIX26, Example 8.4]](/references/#tensorcurveix26).

| | Complex plane | Roots of a prime |
|---|---|---|
| Where the residue is 1 | $z=0$ | The prime $p$ |
| Where the residue is $-1$ | $z=\infty$ | The archimedean place |
| Action represented by the residue | One turn around the origin | The inertia group at $p$ |

## Stationary one-forms

Let $U$ be a semisimple geometric $\ell$-adic representation whose only Frobenius weight is $w$. The counterpart of an extension of the trivial representation by $U$ is a closed one-form $\omega$ with coefficients in $R_F(U)$ that is stationary, that is, fixed by the flow. Choose a finite set $S$ of finite places, and allow residues along the closed orbits of $S$ and at the fixed points of all archimedean places. The space of such $\omega$ depends on the weight as follows [[TensorCurveIX26, Theorem 1.1]](/references/#tensorcurveix26).

| Weight $w$ | Space of $\omega$ | Example |
|---|---|---|
| $w\ge0$ | Only 0 | $U=\mathbb Q_\ell$ |
| $w=-1$ | The space $H^1_F(R_F(U))_0$ of stationary harmonic one-forms. It does not depend on $S$ | $U=V_\ell A$ |
| $w\le-2$ | A space of tuples of residues (for $w\le-3$ the definition of residue is generalized). The residues at finite places can be chosen freely | $U=\mathbb Q_\ell(1)$ |

For $U=\mathbb Q_\ell(1)$ the residues $r_v$ satisfy a condition that plays the role of the residue theorem:

$$
\sum_vd_vr_v=0
$$

Here $v$ runs over the places in $S$ and the archimedean places, and $d_v$ is the degree of the local field $F_v$ over $\mathbb Q_p$ or $\mathbb R$. This is a single condition, so the dimension of the space is the number of places in $S$ plus the number of archimedean places, minus 1. By Dirichlet's unit theorem this number is the rank of the group of $S$-units. In Kummer theory $S$-units give extensions by $\mathbb Q_\ell(1)$, and the dimension count is consistent with this.

## Definition of Higgs bundles

A Higgs bundle on a compact Riemann surface $X$ is a pair consisting of a holomorphic vector bundle $\mathcal E$ and a matrix $\theta:\mathcal E\to\mathcal E\otimes\Omega^1_X$ whose entries are holomorphic one-forms. The nonabelian Hodge correspondence of Hitchin, Donaldson, Corlette and Simpson matches representations of the fundamental group of $X$ with Higgs bundles satisfying stability and other conditions.

A Higgs bundle on $\mathcal C_F$ consists of the following two pieces of data [[TensorCurveIX26, §13.6]](/references/#tensorcurveix26).

- **The bundle** $\mathcal V$: the equivariant local system on $\mathcal C_F$ formed from a direct sum of irreducible finite-dimensional representations of the global Langlands group $Z_F$ that correspond to geometric Galois representations.
- **The Higgs field** $\theta:\mathcal V\to\mathcal V\otimes\Xi_S$: a matrix whose entries are one-forms. Its component from an irreducible summand $V_i$ of $\mathcal V$ to $V_j$ is a stationary one-form, as in the previous section, with coefficients in $\mathrm{Hom}(V_i,V_j)$. We write $\Xi_S$ for the sheaf that collects these one-forms for all irreducible coefficients.

The component of $\theta$ from the part of weight $a$ to the part of weight $b$ has coefficients of weight $b-a$. Coefficients of weight at least 0 have no nonzero $\omega$, so $\theta$ strictly lowers weights. Only finitely many weights occur, so $\theta$ is nilpotent.

For the extension defined by a rational point $P$ on an elliptic curve $E$, the bundle is the direct sum of $R_F(V_\ell E)$ and the trivial coefficient, and the Higgs field has only one nonzero component.

$$
\begin{pmatrix}g|_{V_\ell E}&c_P(g)\\0&1\end{pmatrix}
\quad\longleftrightarrow\quad
\theta=\begin{pmatrix}0&\omega_P\\0&0\end{pmatrix}
$$

Since $V_\ell E$ has weight $-1$, the form $\omega_P$ is a harmonic one-form.

The condition $\theta=0$ does not mean the same as on a Riemann surface. There, even an irreducible representation of the fundamental group has $\theta\ne0$ unless it is unitary. On $\mathcal C_F$, $\theta=0$ is equivalent to semisimplicity [[TensorCurveIX26, Theorem 13.7]](/references/#tensorcurveix26), and $\theta$ records only extensions.

### Higgs bundles in the geometric Langlands correspondence

Hitchin introduced Higgs bundles in 1987, starting from the equations of gauge theory on a Riemann surface. They have since become one of the central objects in the [geometric Langlands correspondence](/history/geometric/) and related areas.

| Work | Role of Higgs bundles |
|---|---|
| Beilinson and Drinfeld (1990s) | Quantize Hitchin's Hamiltonians, which are built from Higgs fields on $G$-bundles, to construct Hecke eigensheaves |
| Kapustin and Witten (2006) [[KapustinWitten07]](/references/#kapustinwitten07) | Explain the geometric Langlands correspondence as mirror symmetry between the moduli spaces of Higgs bundles for $G$ and $\widehat G$. When the same gauge theory is considered on a [3-manifold](/history/three-manifolds/), the Higgs field appears as the imaginary part of a flat $\widehat G_{\mathbb C}$-connection |
| Ngô (announced in 2008) [[Ngo10]](/references/#ngo10) | Proves the fundamental lemma using moduli spaces of Higgs bundles on curves over finite fields |

The Higgs bundles of Paper IX take their name and form from the nonabelian Hodge correspondence. They are used differently from those in the geometric Langlands correspondence.

| | Geometric Langlands correspondence | $\mathcal C_F$ |
|---|---|---|
| Object of study | The moduli space of Higgs bundles | Individual Higgs bundles and the category they form |
| Eigenvalues of $\theta$ | Give coordinates on the moduli space through the Hitchin map | All 0, since $\theta$ is nilpotent |
| Information carried by $\theta$ | Cotangent directions of $\mathrm{Bun}_G$ | Extensions of representations |

## Iterated extensions and flat connections

### The cup product as an obstruction

Take three coefficients $V_0$, $V_1$ and $V_2$, an extension $\omega_1$ of $V_0$ by $V_1$, and an extension $\omega_2$ of $V_1$ by $V_2$. The question is whether the two can be combined into a single three-step extension.

A matrix $\alpha$ of one-forms gives a connection $d+\alpha$, which is flat when $d\alpha+\alpha^2=0$. If the only nonzero entries of $\alpha$ are $\omega_1$ and $\omega_2$, then the cup product $\omega_2\smile\omega_1$ appears in $\alpha^2$. To cancel it, one puts in the remaining entry of $\alpha$ a one-form $\beta$ with $d\beta=-\omega_2\smile\omega_1$. On a compact Riemann surface no such $\beta$ exists if the product is nonzero in $H^2$. After one or more points are removed, $H^2=0$ and $\beta$ always exists.

On $\mathcal C_F$ too, the cup product of two harmonic one-forms need not vanish. From the elliptic curve $y^2=x^3-25x$ over $\mathbb Q(i)$, Paper IX constructs an example of two harmonic one-forms whose product is nonzero [[TensorCurveIX26, Example 11.5]](/references/#tensorcurveix26).

### Correction at the archimedean places

On $\mathcal C_F$, residues at the fixed points of the archimedean places play the role of the points removed from a Riemann surface. For a form $\eta$ of degree 2, one can place constant residues at the archimedean places to construct a one-form $h(\eta)$ with $dh(\eta)=\eta$. Let $a$ be the matrix of closed one-forms representing the Higgs field $\theta$. Then

$$
d+a-h(a^2)
$$

is a flat connection. A single correction suffices, and the residues at finite places do not change.

Because this connection has residues at finite and archimedean places, it is called a **logarithmic connection**. The functor that sends a Higgs bundle to its logarithmic connection is an equivalence of categories preserving tensor products [[TensorCurveIX26, Theorem 1.2 and Theorem 13.7]](/references/#tensorcurveix26). Every Higgs field gives a flat connection, so extensions can be iterated any number of times without obstruction.

Paper IX computes one-forms and cup products in a complex built from the harmonic forms on $\mathcal C_F$ and data on the marked orbits. It does not claim that this complex gives the sheaf cohomology of the space obtained by removing the orbits from $\mathcal C_F$.

## Correspondence with Galois representations

The main theorem of Paper XIII is the following equivalence of categories [[TensorCurveXIII26, Theorem 1.2 and Corollary 83.3]](/references/#tensorcurvexiii26). Here one chooses an embedding $\overline{\mathbb Q}_\ell\hookrightarrow\mathbb C$ and extends the coefficients of the category of geometric $\ell$-adic representations to $\mathbb C$.

```mermaid
flowchart LR
  G["Geometric ℓ-adic representations<br/>(coefficients extended to<br/>the complex numbers)"] <-->|"XIII"| C["Logarithmic connections on<br/>the arithmetic tensor curve"]
  C <-->|"IX"| H["Higgs bundles on<br/>the arithmetic tensor curve"]
```

The equivalence preserves tensor products, weights, and restriction and induction for extensions of fields. At a finite place $v$, the local monodromy of $M$ is the sum of the monodromy of $\mathcal V$ and the action determined by the residue of $\theta$ at $v$.

### Method of proof

| Step | Content |
|---|---|
| 1. Weights | If a geometric Galois representation is a nonsplit extension of two irreducible representations, the weight of the subrepresentation is always smaller than that of the quotient (Theorem 2.5). This corresponds to the fact that $\theta$ lowers weights |
| 2. One-step extensions | For coefficients of weight at most $-2$, the spaces of extensions on the Galois side and on the $\mathcal C_F$ side are matched so that the residues at finite places agree. For coefficients of weight $-1$, the two spaces have the same dimension by Papers XI and XII, and one chooses a linear isomorphism |
| 3. Iterated extensions | On the Galois side too, there is no obstruction to iterating extensions (Corollary 5.2). The correspondence for one-step extensions can therefore be extended to an equivalence of categories, though not uniquely |

Step 1 also shows that an extension between irreducible Galois representations of equal weight splits whenever the extension is itself geometric. Corollary 5.2 in step 3 amounts to Fontaine's conjecture that the category of geometric Galois representations has cohomological dimension 1.

### Freedom of choice

This equivalence is not canonical. In weight $-1$ in particular, the linear isomorphism is chosen on the basis of dimensions alone. Even if it is changed so that all harmonic one-forms are multiplied by 2, the local actions at finite places stay the same [[TensorCurveXIII26, §1.5]](/references/#tensorcurvexiii26). The equivalence alone therefore does not determine the length of the form $\omega_P$ corresponding to a rational point $P$. Paper XIV fixes this length by means of the Néron–Tate height ([Heights of rational points and harmonic forms](/heights-and-special-values/heights/)). Even when the correspondence for one-step extensions and all local actions at finite places are fixed, choices remain for extensions with three or more steps [[TensorCurveXIII26, Theorem 85.2]](/references/#tensorcurvexiii26).

## What the Higgs field detects

Data at individual places do not always distinguish extensions. Let $F=\mathbb Q$, and construct two extensions $M_1$ and $M_2$ of $\mathbb Q_\ell^2$ by $\mathbb Q_\ell(1)$, each from the roots of two numbers. The residue at a prime $p$ is the row vector listing how many times $p$ divides each of the two numbers.

| | The two numbers whose roots are taken | Residue at 3 | Residue at 5 | $\dim M^{G_{\mathbb Q}}$ | $\dim H^1_f(\mathbb Q,M)$ |
|---|---|---|---|---|---|
| $M_1$ | $15$ and $1$ | $(1,0)$ | $(1,0)$ | 1 | 1 |
| $M_2$ | $3$ and $5$ | $(1,0)$ | $(0,1)$ | 0 | 0 |

At 3 and at 5 alike, the residue is a single nonzero row vector. A change of basis made separately at each place takes $(0,1)$ to $(1,0)$, so at every place the Weil–Deligne representations defined by $M_1$ and $M_2$ are isomorphic. Their $L$-functions also agree, and the order of $L(M^!,s)$ at $s=0$ is 0 in both cases. The formula for the order ([General weights](/extensions-and-selmer-groups/selmer-groups/#一般の重みの場合)) gives only the difference of the two dimensions, so it cannot distinguish $1-1$ from $0-0$.

The Higgs field records the residues at all places as matrices acting on a single bundle $\mathcal V$. The residues at 3 and 5 can then be compared in the same basis, which shows whether the two row vectors are parallel. They are parallel for $M_1$ and not for $M_2$. Each of the two dimensions equals 2 minus the rank of the matrix whose rows are the residues at 3 and 5 [[TensorCurveXIII26, Proposition 8.1]](/references/#tensorcurvexiii26).
