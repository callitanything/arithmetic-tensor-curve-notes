---
title: "A user guide to the arithmetic tensor curve"
---

This page is for readers who want to apply the arithmetic tensor curve $\mathcal C_F$ in number theory. It collects the dictionary with arithmetic objects, sample applications, open problems and points that need care. It does not discuss the construction or the proofs.

Here $\mathcal C_F$ serves mainly as a tool for relating automorphic representations to Galois representations. The idea of treating $\mathcal C_F$ as a base space for a number field, and of developing algebraic geometry and sheaf theory over it, is the subject of [Outlook: number theory over the arithmetic tensor curve](/introduction/outlook/).

The results listed here are those that the papers of the OpenAI series claim to prove. As of January 1, 2027, there is no report of peer review or of verification by experts. Anything deduced from them should be stated as conditional on the OpenAI series.

## Basic use

The curve $\mathcal C_F$ comes with the **global Langlands group** $Z_F=\mathbb R\times K_F$. A global Langlands group is a group whose representations correspond to automorphic representations, and its existence had long been conjectured. Here $K_F$ is a compact group that maps onto the absolute Galois group $G_F$. A finite-dimensional representation of $Z_F$ defines an equivariant local system on $\mathcal C_F$, that is, a local system with an action of the flow.

Once automorphic or Galois representations have been replaced by representations of $Z_F$, operations such as tensor product and induction take place within the representation theory of groups. The result is then translated back into automorphic or Galois representations. The zeros and poles of $L$-functions are obtained from harmonic forms on $\mathcal C_F$.

```mermaid
flowchart TD
  A["Cuspidal automorphic representations,<br/>Galois representations,<br/>cohomology of varieties"] -->|"Langlands correspondence, etc."| V["Representations of the<br/>global Langlands group Z_F"]
  V -->|"tensor product, restriction,<br/>induction, decomposition"| W["Other representations of the<br/>global Langlands group Z_F"]
  W -->|"Langlands correspondence, etc."| B["Automorphic representations,<br/>Galois representations"]
  W -->|"harmonic forms"| L["Zeros and poles<br/>of L-functions"]
```

The construction of $\mathcal C_F$ depends on auxiliary data called a tensor price. Whether a conclusion depends on the tensor price is determined by which structure on $\mathcal C_F$ the application uses.

| Structure | Main applications | Dependence on the tensor price | See |
|---|---|---|---|
| The global Langlands group $Z_F$ and its representations | Langlands correspondence, functoriality, equidistribution of Frobenius | None. The group is unique up to isomorphism, together with the surjection $Z_F\to W_F$ onto the Weil group | [Cusp forms](/langlands-correspondence/cusp-forms/), [Galois representations](/langlands-correspondence/galois-representations/), [The global Langlands group](/langlands-correspondence/global-langlands-group/) |
| Harmonic forms and the flow | Zeros and poles of $L$-functions, heights of rational points | Orders of zeros and the height pairing do not depend on it | [Harmonic forms](/arithmetic-tensor-curve/harmonic-forms/), [Selmer groups](/extensions-and-selmer-groups/selmer-groups/), [Heights of rational points](/heights-and-special-values/heights/) |
| Higgs bundles and logarithmic connections | Galois representations that are not semisimple, extensions of representations | Different tensor prices give equivalent categories. Whether an equivalence can preserve all the structures at once is open | [Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/) |
| Sections, with their ranks and degrees | Proofs of the theorems about the three structures above | Yes | [Construction](/arithmetic-tensor-curve/construction/) |

Many applications need only representations of $Z_F$ and harmonic forms, not the points or sections of $\mathcal C_F$. In that case it is enough to accept the following dictionary.

## Dictionary

The theorems are listed in [Theorems claimed in the papers](/claims/papers/#定理の一覧).

### Objects corresponding to representations of the global Langlands group

| Arithmetic object | Representation of the global Langlands group $Z_F$ | Source |
|---|---|---|
| Artin representation | Pullback along $Z_F\to K_F\to G_F$ | Follows from the construction |
| Unitary Hecke character $\chi$ | Pullback of $\chi^{-1}$ along the surjection $Z_F\to F^\times\backslash\mathbb A_F^\times$ (the case $n=1$ of the next row) | [[TensorCurveI26, Theorem 23.1]](/references/#tensorcurvei26), [[TensorCurveGuide26, §2.2]](/references/#tensorcurveguide26) |
| Unitary cuspidal automorphic representation $\pi$ of $\mathrm{GL}_n(\mathbb A_F)$ | $n$-dimensional irreducible unitary representation $V_\pi$ (bijective correspondence) | [[TensorCurveVIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveviii26) |
| Semisimple geometric $\ell$-adic Galois representation | Algebraic representation (bijective correspondence) | [[TensorCurveVI26, Theorem 1.1]](/references/#tensorcurvevi26) |
| Degree $i$ cohomology of a smooth proper variety | Algebraic representation corresponding to the semisimplification of the dual | [[TensorCurveVI26, Theorem 1.1 and Corollary 113.3]](/references/#tensorcurvevi26) |

A representation of $Z_F$ is called algebraic if its restriction to the copy of $\mathbb C^\times$ in the stabilizer of each archimedean place is a direct sum of characters of the form $z^a\bar z^b$ with $a,b\in\mathbb Z$.

Properties of a cuspidal automorphic representation $\pi$ are reflected in $V_\pi$ as follows [[TensorCurveVIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveviii26). Here $z_v\in Z_F$ denotes an element that goes once around the closed orbit of a finite place $v$ and returns to the starting point.

| Cuspidal automorphic representation $\pi$ | Representation $V_\pi$ of the global Langlands group $Z_F$ |
|---|---|
| Satake parameters at an unramified place $v$ | Eigenvalues of $V_\pi(z_v)$ |
| Unramified at a finite place $v$ | The inertia group and the $\mathrm{SU}(2)$ in the stabilizer of $v$ act trivially |
| The positive scalars embedded diagonally at the archimedean places act trivially | $\mathbb R\subset Z_F$ acts trivially |
| Central character | $\det V_\pi$ |
| Completed $L$-function $\Lambda_\pi(s)$ | $\Lambda(V_\pi,s)$ |

### Objects corresponding to harmonic forms and Higgs bundles

The following objects require harmonic forms or Higgs bundles on $\mathcal C_F$ in addition to representations of $Z_F$.

| Arithmetic object | Object on $\mathcal C_F$ | Source |
|---|---|---|
| Geometric Galois representation, not necessarily semisimple | Higgs bundle, logarithmic connection | [[TensorCurveXIII26, Theorem 1.2]](/references/#tensorcurvexiii26) |
| Selmer group of a semisimple geometric Galois representation of Frobenius weight $-1$ | The space of stationary harmonic one-forms (those fixed by the flow) with coefficients in the corresponding algebraic representation. The dimensions are equal | [[TensorCurveIX26, Theorem 1.1]](/references/#tensorcurveix26), [[TensorCurveXII26, Theorem 1.1]](/references/#tensorcurvexii26) |
| Rational point of an abelian variety $A$ | Stationary harmonic one-form with coefficients in the first homology of $A$ | [[TensorCurveXIV26, Theorem 1.1]](/references/#tensorcurvexiv26) |

### Invariants of representations of the global Langlands group

Let $V$ be a finite-dimensional unitary representation of $Z_F$.

| Invariant | How to compute it | Source |
|---|---|---|
| Local parameter, $L$-factor and conductor at a place $v$ | Restrict $V$ to the stabilizer of $v$, which is the local Langlands group | [[TensorCurveIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveiii26), [[TensorCurveVIII26, Theorem 1.1]](/references/#tensorcurveviii26) |
| Order of the zero of the completed $L$-function $\Lambda(V,s)$ at $s=s_0$ | Take the dimension of the space of harmonic one-forms with coefficients in $V^\vee$ on which the flow by time $x$ acts as multiplication by $e^{s_0x}$ | [[TensorCurveIV26, Theorem 1.1]](/references/#tensorcurveiv26) |
| Order of the pole of $\Lambda(V,s)$ at $s=1$, when $\mathbb R$ acts trivially | Take the dimension of the invariant subspace $V^{K_F}$ | [[TensorCurveIV26, Theorem 1.1]](/references/#tensorcurveiv26) |
| Average of $\mathrm{tr}V(z_v)$, when $\mathbb R$ acts trivially | Integrate the character of $V$ over $K_F$ with respect to Haar measure. The average is taken over finite places ordered by increasing $q_v$ | [[TensorCurveX26, Lemma 4.2]](/references/#tensorcurvex26) |

All zeros of $\Lambda(V,s)$ have real part $1/2$ [[TensorCurveIV26, Theorem 1.1]](/references/#tensorcurveiv26). Tensor products, symmetric powers, restriction to a finite extension and induction of $V$ agree with the corresponding operations on automorphic representations [[TensorCurveVIII26, Theorem 1.3]](/references/#tensorcurveviii26).

## Sample applications

Here are two short deductions from the theorems in the dictionary.

### Density of the primes where sums of Satake parameters differ

Let $\pi$ and $\pi'$ be non-isomorphic unitary cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_{\mathbb Q})$, and assume that the positive scalars at the archimedean place act trivially on both. For an unramified prime $p$, write $a_p$ and $a'_p$ for the sums of their Satake parameters. Then the set of primes with $a_p\ne a'_p$ has natural density at least $1/(2n^2)$.

1. Put $V=V_\pi$ and $V'=V_{\pi'}$. By assumption $\mathbb R$ acts trivially, so $V$ and $V'$ are non-isomorphic irreducible representations of $K_{\mathbb Q}$. Moreover $a_p=\mathrm{tr}V(z_p)$ and $a'_p=\mathrm{tr}V'(z_p)$.
2. Averages of traces equal Haar integrals, so by orthogonality of characters the average of $\lvert a_p-a'_p\rvert^2$ is $1+1=2$.
3. Since $V$ and $V'$ are unitary, $\lvert a_p-a'_p\rvert\le2n$. Hence the primes with $a_p\ne a'_p$ have density at least $2/(2n)^2=1/(2n^2)$.

For $n=2$ the lower bound $1/8$ is the one Ramakrishnan obtained for $\mathrm{GL}_2$ in 1994. The inequality in step 3 is the bound given by the Ramanujan conjecture. Here it comes from the unitarity of $V$ and $V'$.

### Sato–Tate distribution for Maass forms of level 1

Let $\pi$ be the automorphic representation of $\mathrm{GL}_2(\mathbb A_{\mathbb Q})$ attached to a Hecke–Maass cusp form of level 1, and let $a_p$ be the sum of its Satake parameters at a prime $p$. No Galois representation attached to $\pi$ is known, but by studying the image of $K_{\mathbb Q}$ in place of a Galois group one can show that the $a_p$ follow the Sato–Tate distribution.

1. The representation $V=V_\pi$ is irreducible, unitary and two-dimensional. The central character of $\pi$ is trivial, so $\det V$ and the action of $\mathbb R$ are trivial. The image $G$ of $V$ is therefore a closed subgroup of $\mathrm{SU}(2)$.
2. A closed subgroup of $\mathrm{SU}(2)$ that acts irreducibly on $\mathbb C^2$ is either $\mathrm{SU}(2)$ itself, the normalizer of a maximal torus, or a finite group.
3. Let $G^\circ$ be the identity component of $G$. We obtain a surjection $K_{\mathbb Q}\to G/G^\circ$ onto a finite group. Every finite quotient of $K_{\mathbb Q}$ is a quotient of $G_{\mathbb Q}$ [[TensorCurveVI26, Theorem 82.1]](/references/#tensorcurvevi26), so this surjection defines a finite Galois extension of $\mathbb Q$. Since $\pi$ is unramified at every prime $p$, the inertia group in the stabilizer of $p$ acts trivially on $V$. The image of this group in $G_{\mathbb Q}$ is the inertia group at $p$, so the extension is unramified at every prime. By Minkowski's theorem, the only such extension is $\mathbb Q$.
4. Hence $G$ is connected, and step 2 gives $G=\mathrm{SU}(2)$. When the primes are taken in increasing order, the conjugacy classes of $V(z_p)$ are equidistributed with respect to the Haar measure on $\mathrm{SU}(2)$. The distribution of their traces $a_p$ is the Sato–Tate distribution.

## What has been claimed and what is open

### Automorphic representations, Galois representations and $L$-functions

| Topic | Results of the OpenAI series | Open problems |
|---|---|---|
| Langlands correspondence for $\mathrm{GL}_n$ | Holds for every number field and every $n$, compatibly with local parameters at all places | — |
| Functoriality for general reductive groups | Transfer from any connected reductive group to quasi-split groups whose dual group has simple factors of types A–D or $G_2$. Transfer to split $F_4$ holds under a condition | The remaining cases of transfer to groups of type $F_4$, and transfer to groups of type $E$ |
| Zeros of $L$-functions | The real part is $1/2$ | Distribution of the imaginary parts, simplicity of the zeros of the $\zeta$ function and others |
| Geometric origin of Galois representations | Cases such as Hodge–Tate weights 0 and 1 | The Fontaine–Mazur conjecture in general |
| Dimensions of Selmer groups | In Frobenius weight $-1$ the dimension equals the order of the zero of the $L$-function at the center. In general weight, the dimension of the Selmer group minus that of the invariants equals the order at $s=0$ of the $L$-function of the Tate dual [[TensorCurveXIII26, Theorem 1.1]](/references/#tensorcurvexiii26) | Generation of the Selmer group by algebraic cycles on a given variety |
| [Periods](/periods/periods-of-the-curve/) obtained from $\mathcal C_F$ | For objects coming from algebraic varieties, they do not depend on the tensor price | Whether they depend on the tensor price for general objects |

We have found no claim in the OpenAI series about the distribution of the imaginary parts of zeros or about their simplicity. In the theory of harmonic forms the order of a zero equals the dimension of an eigenspace, but nothing in the theory bounds this dimension by 1. General $L$-functions do have multiple zeros: for an elliptic curve of rank at least 2, the $L$-function vanishes at the center to order at least 2.

### Properties of the arithmetic tensor curve

| Question | Status |
|---|---|
| Is $\mathcal C_F$ independent of the tensor price, including the flow, sections and degrees? | Open [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26) |
| Are the embeddings of the local Langlands groups at finite places independent of the tensor price up to conjugacy? | Partly settled [[TensorCurveX26, Theorem 1.3]](/references/#tensorcurvex26) |
| Is $\mathcal C_F$ an algebraic stack? | Not claimed [[TensorCurveI26, §21]](/references/#tensorcurvei26) |
| Do harmonic forms arise as sheaf cohomology? | They arise as the hypercohomology of coefficients built from harmonic forms [[TensorCurveIV26, Theorem 16.4 and Lemma 18.2]](/references/#tensorcurveiv26). It is not claimed that they arise from coefficients defined without harmonic forms, such as a constant sheaf ([Outlook](/introduction/outlook/#層コホモロジー)) |
| How is a neighborhood of the closed orbit of a prime $p$ related to the Fargues–Fontaine curve? | Open [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26) |
| What is the kernel of $Z_F\to W_F$? | A product of simply connected compact simple groups [[TensorCurveXA26, Theorem 1.1]](/references/#tensorcurvexa26). The labeling of the factors by families of automorphic representations proposed by Arthur has not been shown |

## Points that need care

### Normalizations

| Item | Convention |
|---|---|
| Frobenius | The element $z_v$ corresponds to the arithmetic Frobenius, while the local Langlands correspondence is normalized by the geometric Frobenius. The local parameter of $\pi_v$ is therefore the restriction of the dual $P_\pi=V_\pi^\vee$, not of $V_\pi$. Paper VIII calls $P_\pi$ the parameter of $\pi$ |
| Sign of Frobenius weights | The sign in Paper VI is opposite to that in Papers IX and XII–XIV. For an abelian variety, $V_\ell A$ has weight $1$ in Paper VI and $-1$ in Paper IX and the others. "Weight $-1$" in statements about Selmer groups uses the sign of Paper IX |
| Unitarity | Cuspidal automorphic representations correspond to unitary representations. A Galois representation of weight $w$, in the sign convention of Paper VI, corresponds to a representation on which $x\in\mathbb R$ acts as multiplication by $e^{wx/2}$, which is not unitary when $w\ne0$ |
| Coefficient field | The correspondence with Galois representations depends on the choice of an isomorphism $\overline{\mathbb Q}_\ell\simeq\mathbb C$ |

### Extensions of representations

Since $\mathbb R$ lies in the center of $Z_F=\mathbb R\times K_F$, any extension between two representations on which $\mathbb R$ acts by different characters splits. For example, a rational point of infinite order on an elliptic curve defines a nontrivial extension of Galois representations, but the corresponding extension of representations of $Z_F$ splits and the information about the point is lost. Such extensions are handled with harmonic forms and Higgs bundles.

### Circular arguments

The following results are used in the construction of $\mathcal C_F$ or in the proofs of the theorems in the dictionary. Deriving them from $\mathcal C_F$ does not give an independent proof.

| Input | Where it is used | Source |
|---|---|---|
| Riemann hypothesis for Dedekind $\zeta$ functions | Construction of the system of sections, degree formula | [[ERH26]](/references/#erh26) |
| Holomorphy of Artin $L$-functions | Degree formula | OpenAI manuscript of December 25, 2026 |
| Results on $L$-functions of elliptic curves | Construction of the system of sections, construction of the representations attached to elliptic curves | [[EllipticRH26]](/references/#ellipticrh26) |
| Finiteness of Tate–Shafarevich groups | Correspondence between rational points and harmonic one-forms | [[ShaFiniteness26, Theorem 1.1]](/references/#shafiniteness26) |
| Birch–Swinnerton-Dyer conjecture for abelian varieties | Formula for leading terms of $L$-functions | [[StrongBSD26]](/references/#strongbsd26) |

### Explicit computation

The construction of $\mathcal C_F$ relies on limits and existence theorems and gives no method for computing points or sections explicitly. To find the conjugacy class of $z_v$ or the location of a zero, one still has to compute the corresponding automorphic representation or $L$-function by existing methods.
