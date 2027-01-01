---
title: "Notation"
---

This page lists the symbols common to all the notes and those whose meaning depends on the context. The Lean identifiers of [[constantterm26]](/references/#constantterm26) are in the [notation page of the appendix](/constantterm-gln/notation/).

## Symbols common to all the notes

### Fields and Galois groups

| Symbol | Meaning |
|---|---|
| $F$ | A global field: a number field or the function field of a curve over a finite field |
| $F'/F$ | A finite extension of $F$ |
| $E$ | An elliptic curve |
| $\overline F$ | An algebraic closure of $F$ |
| $G_F$ | The absolute Galois group $\mathrm{Gal}(\overline F/F)$ of $F$ |
| $v$ | A place of $F$ |
| $\mathcal O_v$ | The ring of integers at a finite place $v$ |
| $q_v$ | The order of the residue field at a finite place $v$ |
| $\mathbb A_F$ | The ring of adeles of $F$ |
| $\mathbb O$ | The ring of integral adeles of a function field |
| $\mathbb F_q$ | The finite field of order $q$ |
| $W_K$ | The Weil group of a local field $K$ |

### Groups and dual groups

| Symbol | Meaning |
|---|---|
| $G$, $H$ | Connected reductive groups |
| $\widehat G$ | The Langlands dual group of $G$ |
| ${}^LG$ | The $L$-group $\widehat G\rtimes G_F$ of $G$ |
| $u$ | An $L$-homomorphism |
| $\mathcal L_F$ | The global Langlands group (a hypothetical group) |

### Automorphic and Galois representations

| Symbol | Meaning |
|---|---|
| $\pi$ | An automorphic representation of $\mathrm{GL}_n(\mathbb A_F)$ or $G(\mathbb A_F)$. Its local component at $v$ is $\pi_v$ |
| $\Pi$ | An isobaric sum, or an automorphic representation obtained by functoriality |
| $\boxplus$ | The operation of taking isobaric sums |
| $A_v(\pi)$ | The Satake parameters at an unramified place $v$, as a multiset or a conjugacy class |
| $\alpha_{v,i}$ | The elements of $A_v(\pi)$ |
| $\rho$ | A Galois representation, usually $\ell$-adic |
| $\overline\rho$ | The residual (mod $\ell$) representation of $\rho$ |
| $\Phi_v$ | The geometric Frobenius at $v$ |
| $\iota$ | A fixed isomorphism of fields $\overline{\mathbb Q}_\ell\simeq\mathbb C$ |
| $\chi_\ell$ | The $\ell$-adic cyclotomic character. In the pages on integral and $p$-adic theory it is written $\varepsilon$ |
| $(r,N)$ | A Weil–Deligne representation, with nilpotent operator $N$ |
| $\rho_{E,p}$, $\rho_{f,p}$ | The $p$-adic representations attached to an elliptic curve $E$ and to an eigenform $f$ |

### Bundles and sheaves on curves

| Symbol | Meaning |
|---|---|
| $X$ | A smooth projective curve over a finite field or the complex numbers |
| $\mathrm{Bun}_G$, $\mathrm{Bun}_n$ | The moduli of $G$-bundles and of vector bundles of rank $n$ on $X$ |
| $\mathrm{LocSys}_{\widehat G}$ | The moduli of $\widehat G$-local systems |
| $\mathrm{Loc}_G(M)$ | The moduli stack of $G$-local systems on a 3-manifold $M$ |
| $\varphi_G$ | The DT sheaf on $\mathrm{Loc}_G(M)$ |
| $\mathrm{Sk}_{G,q}(M)$ | The skein module of $M$ for the group $G$ |
| $\mathrm{Gr}_G$ | The affine Grassmannian $G((t))/G[[t]]$ |
| $\mathrm{Sht}_m$ | The moduli of shtukas with $m$ legs |
| $\mathcal E$ | A vector bundle |
| $\mathcal F$, $\mathcal F_\sigma$ | A sheaf on $\mathrm{Bun}_G$, and the Hecke eigensheaf with eigenvalue $\sigma$ |
| $\mathbb H_V$ | The Hecke functor corresponding to a representation $V$ of $\widehat G$ |

### The arithmetic tensor curve

Symbols used only for the OpenAI series are in [Notation and terms: the arithmetic tensor curve](/arithmetic-tensor-curve/notation/).

| Symbol | Meaning |
|---|---|
| $\mathcal C_F$ | The arithmetic tensor curve of a number field $F$. The quotient stack $[K_F\backslash Y]$ |
| $K_F$ | A compact group with a surjection onto $G_F$ |
| $Z_F$ | $\mathbb R\times K_F$. It plays the role of the global Langlands group $\mathcal L_F$ |

## Symbols whose meaning depends on the context

| Symbol | Meaning | Where used |
|---|---|---|
| $F$ | A global field | Throughout |
| | In the form $F_S$, the Frobenius acting on the $S$ side | [Shtukas](/background/shtukas/) |
| | A functional measuring placed tensors | [Developments since November 2026](/history/since-2026-11/) |
| $G$ | A reductive group | Throughout |
| | In the form $G_F$, an absolute Galois group | Throughout |
| $K$ | A local field | [History of the local Langlands conjecture](/history/local-fields/) |
| | In the forms $K$ and $K_F$, the compact groups of the arithmetic tensor curve | [The arithmetic tensor curve](/arithmetic-tensor-curve/notation/) |
| $D$ | The kernel of $Z_F\to W_F$ | [The global Langlands group](/langlands-correspondence/global-langlands-group/) |
| | In the form $D_v$, the stabilizer of a point corresponding to a place $v$ | [The arithmetic tensor curve](/arithmetic-tensor-curve/notation/) |
| | The de Rham space ($B$ is the Betti space) | [Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/) |
| $Y$ | The presheaf of points | [The arithmetic tensor curve](/arithmetic-tensor-curve/notation/) |
| $\gamma$, $l(\gamma)$ | A closed orbit of the flow and its length | [Viewing Spec Z as a curve](/background/spec-z-as-a-curve/) |
| | $\gamma$ alone is Euler's constant | [Euler's constant](/periods/euler-constant/) |
| $h$ | The weight in the multiplicity formula | [Groups of types F4 and E](/reductive-groups/exceptional-groups/) |
| $\xi$ | The element of a Lie algebra that measures the deviation from temperedness | [Temperedness for general reductive groups](/reductive-groups/temperedness/) |
| $\psi$, $S_\psi$ | An Arthur parameter and the finite group built from its centralizer | [Functoriality and multiplicities](/reductive-groups/functoriality-and-multiplicity/) |
| $\phi$ | An elliptic cuspidal eigenform | [Functoriality and multiplicities](/reductive-groups/functoriality-and-multiplicity/) |
| | Euler's totient function | [Counts of integral points](/reductive-groups/poisson-summation/) |
| $\lambda_d$, $J_{U,d}$ | Expansion coefficients of the logarithm of an $L$-function divided by its leading term: $p$-adic for $\lambda_d$, complex for $J_{U,d}$ | [Euler's constant](/periods/euler-constant/), [Expansion coefficients of p-adic L-functions](/periods/p-adic-coefficients/) |
| $M$ | The field generated by the periods of $\mathcal C_F$ | [Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/) |
| | A Levi subgroup | [Groups of types F4 and E](/reductive-groups/exceptional-groups/) |
| $J$ | The group of rational points of a reductive group over a $p$-adic field | [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/) |
| $\tau$ | A generator of an inertia group | [The analogy between knots and primes](/background/knots-and-primes/) |
| | The trace on a von Neumann algebra | [Viewing Spec Z as a curve](/background/spec-z-as-a-curve/) |
| $c$ | The level in the quantum geometric Langlands conjecture | [History of the geometric Langlands conjecture](/history/geometric/) |
| $S$ | A scheme over a finite field (the base of a family of shtukas) | [Shtukas](/background/shtukas/) |
| | A finite set of places at which ramification is allowed | [Motives](/background/motives-and-fontaine-mazur/) |
| | A quartic hypersurface whose integral points are counted | [Counts of integral points](/reductive-groups/poisson-summation/) |
| $X$ | A curve | [Shtukas](/background/shtukas/), [Moduli of bundles and Hecke modifications](/background/bundles-and-hecke/) |
| | A smooth projective variety over a number field | [Motives](/background/motives-and-fontaine-mazur/) |
| | In the form $X_U$, a locally symmetric space for $\mathrm{GL}_n$. Shimura varieties are written $Y_U$ | [Locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/), [Shimura varieties](/integral-and-p-adic/shimura-varieties/) |
| | The variable of a characteristic polynomial | Equation (1) in [Theorems claimed in constantterm/gln](/constantterm-gln/claims/) |
| $\mathcal X_K$, $\mathcal X_S$ | The stack of Galois representations of a $p$-adic field $K$, and the stack of global Galois representations unramified outside $S$ | [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/) |
| $T$ | In the form $T_p$, a Hecke operator. Alone, a Hecke algebra | [Automorphic and Galois representations](/background/automorphic-and-galois/), [The Taylor–Wiles method](/background/taylor-wiles/) |
| $N$ | The nilpotent operator of a Weil–Deligne representation | [History of the local Langlands conjecture](/history/local-fields/) |
| | The depth of the congruence for Taylor–Wiles primes ($q\equiv1\pmod{p^N}$) | [The Taylor–Wiles method](/background/taylor-wiles/) |
| | The number of conjugacy classes of parameters, or an upper bound for the rank | [Groups of types F4 and E](/reductive-groups/exceptional-groups/), [Counts of integral points](/reductive-groups/poisson-summation/) |
| $q$ | The order of a finite field | Pages on function fields and shtukas |
| | The quantum parameter of skein modules | [Langlands duality for 3-manifolds](/history/three-manifolds/) |
| | The variable of a $q$-expansion, or a Taylor–Wiles prime | [Automorphic and Galois representations](/background/automorphic-and-galois/), [The Taylor–Wiles method](/background/taylor-wiles/) |
| $W$ | In the form $W_K$, a Weil group. In the form $W(k)$, a ring of Witt vectors | [History of the local Langlands conjecture](/history/local-fields/), [The Taylor–Wiles method](/background/taylor-wiles/) |
| $k$ | The weight of a modular form | [Kinds of weight](/background/automorphic-and-galois/#重みの種類) |
| | An algebraically closed field or a residue field | [Shtukas](/background/shtukas/), [Motives](/background/motives-and-fontaine-mazur/) |
| $\sigma$ | A $\widehat G$-local system or a Galois parameter | Pages on function fields and the geometric Langlands conjecture |
| $r$ | The $r$ of a Weil–Deligne representation, the number of legs, the type of a modification, the largest multiplicity of an edge in a Dynkin diagram, and others | Defined on each page |

### Symbols for the coefficient prime

The coefficient prime of an $\ell$-adic representation is usually written $\ell$. In [The Taylor–Wiles method](/background/taylor-wiles/) we follow the custom of the literature and write $p$ for it, and $\ell$ for the prime whose Frobenius is considered.

| | Coefficient prime | Prime whose Frobenius is considered |
|---|---|---|
| Usual | $\ell$ | $p$ or $v$ |
| Taylor–Wiles method | $p$ | $\ell$ |
