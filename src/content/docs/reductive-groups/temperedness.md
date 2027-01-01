---
title: "Temperedness for general reductive groups"
---

For unitary cuspidal automorphic representations of $\mathrm{GL}_n$, Paper VII claims temperedness at every place, which is the Ramanujan conjecture ([Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/#ramanujan-予想と-grand-riemann-予想)). The same statement fails for a general connected reductive group $G$. In 1979 Howe and Piatetski-Shapiro gave examples of cuspidal automorphic representations that are not tempered.

Paper XXI gives criteria, based on information at a single place, for an automorphic representation of $G(\mathbb A_F)$ to be tempered. It makes two claims.

- **Criterion at spherical places**: Consider irreducible unitary automorphic representations weakly contained in the $L^2$ space of automorphic forms. At a spherical place (a finite place where $\pi_v$ is determined by a single Satake parameter), temperedness depends on whether the order $q_v$ of the residue field occurs among the eigenvalues of the Satake parameter in the adjoint representation. If the representation is tempered at one spherical place, it is tempered at all spherical places.
- **Temperedness at all places**: Consider automorphic representations in the discrete spectrum and those obtained from them by unitary parabolic induction. If such a representation has a Whittaker model at one place where $G$ is quasi-split, it is tempered at every place, including the ramified and archimedean places.

| Claim | Earlier results | Scope of Paper XXI |
|---|---|---|
| Tempered at one spherical place implies tempered at all spherical places | Predicted by Clozel for the discrete spectrum, with the conclusion at all places. For holomorphic Siegel cusp forms of degree 2 (scalar weight, level 1) it follows from a theorem of Weissauer and other results | Irreducible unitary automorphic representations weakly contained in the $L^2$ space of automorphic forms |
| Tempered at infinitely many places implies tempered at all places | Conjectured by Shahidi in 2011 for cuspidal automorphic representations of quasi-split groups | The discrete spectrum and unitary parabolic induction from it |
| A Whittaker model at one quasi-split place implies tempered at all places | For finite places of symplectic groups and split odd orthogonal groups there is a result assuming the Ramanujan conjecture for $\mathrm{GL}_n$ (Hazeltine, Liu and Lo) | Same as above |

There is no restriction on the group $G$ or the number field $F$. The earlier results are as described in the introduction of Paper XXI. Over function fields, L. Lafforgue proved the case of $\mathrm{GL}_n$ [[LafforgueL02]](/references/#lafforguel02).

## Temperedness and Satake parameters

Let $\pi$ be an irreducible unitary automorphic representation of $G(\mathbb A_F)$, and let $\pi_v$ be its component at a place $v$. We say that $\pi_v$ is **tempered** if it is weakly contained in $L^2(G(F_v))$, that is, if the matrix coefficients of $\pi_v$ can be approximated by those of $L^2(G(F_v))$.

A finite place $v$ is called a **spherical place** of $\pi$ if $\pi_v$ has a nonzero vector fixed by a hyperspecial maximal compact subgroup. Almost all finite places are spherical places of $\pi$. At a spherical place, $\pi_v$ is determined by its Satake parameter $s_v$. If $G$ is split, $s_v$ is a semisimple conjugacy class in the dual group $\widehat G$, and $\pi_v$ is tempered if and only if all eigenvalues of $s_v$ in representations of $\widehat G$ have absolute value 1. If $G$ is not split, $s_v$ also includes the automorphism of $\widehat G$ given by Frobenius.

The group $\widehat G$ acts on its Lie algebra $\mathrm{Lie}\widehat G$ by conjugation. This action is the **adjoint representation**. The criterion of Paper XXI uses the eigenvalues of $s_v$ in the adjoint representation.

## Examples: representations with eigenvalue $q_v$

### Constant functions on $\mathrm{PGL}_2$

The dual group of $G=\mathrm{PGL}_2$ is $\mathrm{SL}_2(\mathbb C)$. The trivial representation, spanned by the constant functions, belongs to the discrete spectrum. At every finite place its Satake parameter is

$$
s_v=\begin{pmatrix}q_v^{1/2}&0\\0&q_v^{-1/2}\end{pmatrix}
$$

and it is not tempered. The eigenvalues in the adjoint representation are the ratios $q_v,1,q_v^{-1}$ of the two eigenvalues, and $q_v$ occurs among them.

At a single place, a unitary representation that is not tempered need not have the eigenvalue $q_v$. The **complementary series** of $\mathrm{PGL}_2(F_v)$ consists of unitary representations with Satake parameter $\mathrm{diag}(q_v^r,q_v^{-r})$ ($0\lt r\lt1/2$), whose eigenvalues in the adjoint representation are $q_v^{2r},1,q_v^{-2r}$. If the criterion of Paper XXI is correct, the complementary series does not occur as a component at a spherical place of an automorphic representation weakly contained in the $L^2$ space.

### Automorphic representations of Saito–Kurokawa type

The dual group of $G=\mathrm{PGSp}_4$ is $\mathrm{Sp}_4(\mathbb C)$. Let $\phi$ be a normalized elliptic cuspidal eigenform of level 1 and weight $2k-2$ ($k$ even). From $\phi$ one obtains a Siegel cusp form of degree 2 and weight $k$, the Saito–Kurokawa lift. Let $\alpha,\alpha^{-1}$ be the normalized Satake parameters of $\phi$ at a prime $p$. By Deligne's theorem, $\lvert\alpha\rvert=1$. In the four-dimensional representation of $\mathrm{Sp}_4(\mathbb C)$, the Satake parameter of the lift has eigenvalues

$$
\alpha,\ \alpha^{-1},\ p^{1/2},\ p^{-1/2}
$$

The lift is a cusp form, but it is not tempered. The adjoint representation is the symmetric square $\mathrm{Sym}^2$ of the four-dimensional representation, and its 10 eigenvalues are as follows.

| Type of product of eigenvalues | Eigenvalues in the adjoint representation |
|---|---|
| Products of two of $\alpha^{\pm1}$ | $\alpha^2,\ 1,\ \alpha^{-2}$ |
| Products of two of $p^{\pm1/2}$ | $p,\ 1,\ p^{-1}$ |
| Products of $\alpha^{\pm1}$ and $p^{\pm1/2}$ | $\alpha p^{1/2},\ \alpha p^{-1/2},\ \alpha^{-1}p^{1/2},\ \alpha^{-1}p^{-1/2}$ |

Here too $q_v=p$ is an eigenvalue. The eigenvalues of absolute value $p^{1/2}$ carry the phases $\alpha^{\pm1}$, but the eigenvalue of absolute value $p$ is exactly $p$.

### Explanation by Arthur parameters

Arthur proposed to account for automorphic representations that are not tempered by parameters with an additional $\mathrm{SL}_2(\mathbb C)$ [[Arthur89]](/references/#arthur89). In the two examples, the element $\mathrm{diag}(q_v^{1/2},q_v^{-1/2})$ in the image of the additional $\mathrm{SL}_2(\mathbb C)$ gives the eigenvalues $q_v^{\pm1/2}$. If one assumes Arthur's conjectures, $q_v$ is always an eigenvalue in the adjoint representation when an automorphic representation in the discrete spectrum is not tempered. Paper XXI shows that the eigenvalue $q_v$ occurs without assuming the existence of Arthur's $\mathrm{SL}_2(\mathbb C)$.

## The main theorems of Paper XXI

### The criterion at one spherical place

Let $\pi$ be an irreducible unitary automorphic representation weakly contained in the $L^2$ space of automorphic forms. Here the part of the center consisting of positive real numbers is required to act on the $L^2$ space by a given unitary character. Cuspidal automorphic representations and representations in the discrete spectrum satisfy this condition. The following three conditions are equivalent [[TensorCurveXXI26, Theorem 1.1]](/references/#tensorcurvexxi26).

1. At some spherical place $v$, $q_v$ is not an eigenvalue of the action of $s_v$ on $\mathrm{Lie}\widehat G$.
2. At some spherical place, $\pi_v$ is tempered.
3. At every spherical place, $\pi_v$ is tempered.

### Temperedness at all places

The theorem above says nothing about ramified finite places or archimedean places. For representations in the discrete spectrum and those obtained from them by unitary parabolic induction, $\pi_v$ is tempered at every place if one of the following holds [[TensorCurveXXI26, Theorem 1.3]](/references/#tensorcurvexxi26).

- At some place $w$ where $G$ is quasi-split, $\pi_w$ has a Whittaker model. That is, it has a nonzero linear functional (continuous, if the place is archimedean) on which a unipotent subgroup acts by a nondegenerate character. In this case $\pi$ is said to be **generic** at $w$.
- $\pi_v$ is tempered at infinitely many places.

A cuspidal automorphic representation of $\mathrm{GL}_n$ is generic at every place, so it satisfies the first condition. Since Saito–Kurokawa lifts are not tempered, the theorem implies that they are not generic at any place of $\mathrm{PGSp}_4$.

If $\pi_v$ is generic at a spherical place $v$, then

$$
\det(1-q_v^{-1}\mathrm{Ad}(s_v)\mid\mathrm{Lie}\widehat G)\ne0
$$

[[TensorCurveXXI26, Corollary 44.3]](/references/#tensorcurvexxi26). This means that $q_v$ is not an eigenvalue in the adjoint representation. A representation that is generic at a spherical place therefore satisfies the condition of the first theorem.

## Idea of the proof at spherical places

### One parameter links all places

Paper XXI first describes the Satake parameters of $\pi$ at all its spherical places by a single continuous homomorphism

$$
\Psi_\pi:Z_F\longrightarrow\widehat G\rtimes\Gamma
$$

[[TensorCurveXXI26, Theorem 26.1]](/references/#tensorcurvexxi26). Here $Z_F=\mathbb R\times K_F$ is the global Langlands group, the symmetry group of the [arithmetic tensor curve](/arithmetic-tensor-curve/curve/), and $\Gamma$ is the image of the Galois action on $\widehat G$, a finite group. The homomorphism plays the same role as the [representation of $Z_F$ corresponding to a cuspidal automorphic representation](/langlands-correspondence/cusp-forms/) of $\mathrm{GL}_n$. Paper XXI constructs it by moving sections of $\mathcal C_F$ independently and measuring the values at several elements of $Z_F$ simultaneously. Let $z_v=(\log q_v,h_v)\in\mathbb R\times K_F$ be the element that goes once around the closed orbit of a finite place $v$ and returns to the starting point. Then $s_v$ is the conjugacy class of $\Psi_\pi(z_v^{-1})$.

Since $\pi$ need not be tempered, the image of $\Psi_\pi$ need not be bounded. Absolute values change only through the component $\mathbb R$, and its action is described by an element $\xi\in\mathrm{Lie}\widehat G$ with real eigenvalues.

$$
\Psi_\pi(t,k)=e^{-t\xi}c(t,k)
$$

Here $c$ is a homomorphism whose image has compact closure, and it commutes with $\xi$. With $c_v=c(z_v^{-1})$, $s_v$ is the conjugacy class of $q_v^{\xi}c_v$. For the constant functions on $\mathrm{PGL}_2$, $\xi=\mathrm{diag}(1/2,-1/2)$ and $c_v=1$.

The element $\xi$ does not depend on the place. Decompose the adjoint representation by the eigenvalues $a$ of $\xi$. On the part belonging to $a$, the eigenvalues of $s_v$ have absolute value $q_v^a$. Temperedness is therefore equivalent to $\xi=0$, and once it is known at one spherical place it is known at all of them. This gives the equivalence of conditions 2 and 3.

### Why the eigenvalue $q_v$ occurs

To prove the equivalence with condition 1, one must show that if $\xi\ne0$, then $q_v$ is an eigenvalue at every spherical place. Paper XXI takes a vector fixed by a hyperspecial maximal compact subgroup at a spherical place, projects it to a character of another compact subgroup, and evaluates the squared length of the projection in two ways. One is a local computation by Satake's theory, which gives an expression in the eigenvalues of $s_v$. The other is a global upper bound valid on the whole $L^2$ space of automorphic forms.

Suppose that $\xi\ne0$. Except when $q_v$ occurs exactly as an eigenvalue, the locally computed value exceeds the global upper bound at spherical places with $F_v=\mathbb Q_p$ as $p$ grows [[TensorCurveXXI26, Theorem 29.3, Theorem 46.1]](/references/#tensorcurvexxi26). The $c_v$ are values of a single homomorphism $c$. If the eigenvalue deviates from $q_v$ at some spherical place, there are therefore arbitrarily large primes with a similar deviation. A deviation at a single spherical place thus leads to a contradiction.

## Ramified and archimedean places

Outside the spherical places, Satake parameters alone do not determine the relation between $\Psi_\pi$ and the local representation $\pi_v$. The trivial representation and the Steinberg representation of $\mathrm{PGL}_2(F_v)$ are constituents of the same reducible principal series representation, and for both the Frobenius eigenvalues are $q_v^{1/2}$ and $q_v^{-1/2}$. But only the Steinberg representation is tempered ([comparison of the parameters of the two representations](/reductive-groups/functoriality-and-multiplicity/#局所パラメータを丸ごと保つ移送)).

The proof of Theorem 1.3 therefore needs a separate step that passes from information at almost all places to information at the remaining ones. Paper XXI shows the following two statements by induction on the number of roots of $\widehat G$ [[TensorCurveXXI26, §1.5]](/references/#tensorcurvexxi26).

1. If a representation is tempered at almost all places, it is tempered at all places.
2. If a representation is generic at one place, it is tempered at almost all places.

If a representation is tempered at infinitely many places, the criterion at spherical places shows that it is tempered at almost all places, which reduces this case to statement 1.

The proof extends the field to construct an automorphic representation that has the required properties at several places at once, and then estimates the growth of sums of characters of automorphic representations in two ways. If some component is not tempered, the two estimates are incompatible.

## What is not shown

- Theorem 1.1 assumes weak containment in the $L^2$ space of automorphic forms. Some of the automorphic representations considered in functoriality do not occur in the $L^2$ space, and the theorem does not apply to them.
- The uniqueness of $\Psi_\pi$ is stated only in the weak sense that the conjugation may be chosen separately for each element of $Z_F$. Homomorphisms that are conjugate element by element need not be conjugate as homomorphisms ([elementwise conjugacy and conjugacy of homomorphisms](/reductive-groups/exceptional-groups/#元ごとの共役と準同型の共役)).
- Arthur parameters corresponding to automorphic representations that are not tempered are treated in Paper XXII ([the multiplicity formula](/reductive-groups/functoriality-and-multiplicity/#重複度の公式)).
