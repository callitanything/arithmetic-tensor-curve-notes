---
title: "Functoriality and multiplicities of automorphic representations"
---

The [functoriality conjecture](/background/automorphic-and-galois/#langlands-双対群と関手性) predicts that automorphic representations of $G$ can be transferred to automorphic representations of $H$ along an $L$-homomorphism $f:{}^LG\to{}^LH$. For $\mathrm{GL}_n$, each local parameter corresponds to one local representation, so the parameters alone determine the local components of the transfer. For a general reductive group, several local representations can correspond to one local parameter. The following three problems are therefore treated separately.

| Problem | Content | Paper |
|---|---|---|
| Functoriality | Does $H$ have an automorphic representation with the prescribed local parameters at all places? | XXII |
| Multiplicity | If one local representation is prescribed at every place, how many times does their tensor product occur in the discrete spectrum? | XXII |
| Cuspidality | Can the transfer be taken to be cuspidal? What is its multiplicity? | XXIII |

The main results before 2026 are as follows.

| Result | Scope |
|---|---|
| Labesse and Langlands (1979) | Multiplicities for $\mathrm{SL}_2$ |
| Arthur and Clozel (1989) [[ArthurClozel89]](/references/#arthurclozel89) | Base change for $\mathrm{GL}_n$ along cyclic extensions of prime degree |
| Kim (2003) | Transfer from $\mathrm{GL}_4$ to $\mathrm{GL}_6$ by the exterior square $\wedge^2$ |
| Arthur (2013) [[Arthur13]](/references/#arthur13) | Multiplicities in the discrete spectrum of quasi-split special orthogonal and symplectic groups. For even orthogonal groups, up to outer automorphism |
| Mok (2015) | Multiplicities in the discrete spectrum of quasi-split unitary groups |

Paper XXII claims functoriality from an arbitrary connected reductive group $G$ to quasi-split groups $H$ whose dual group has simple factors of types A–D or $G_2$. For multiplicities, it claims a formula for all connected reductive groups.

## Example: $L$-packets of $\mathrm{SL}_2$

A set of irreducible representations with the same local parameter is called an $L$-packet. The restriction of an irreducible representation of $\mathrm{GL}_2(F_v)$ to $\mathrm{SL}_2(F_v)$ may decompose into a direct sum of several irreducible representations. These constituents then form one $L$-packet.

Let $F^{\prime}/F$ be a quadratic extension and $\theta$ a Hecke character of $F^{\prime}$, and consider the cuspidal automorphic representation of $\mathrm{GL}_2(\mathbb A_F)$ obtained from $\theta$ by automorphic induction. Write $\theta^{\prime}$ for the composite of $\theta$ with the nontrivial automorphism of $F^{\prime}/F$, and suppose that $\theta/\theta^{\prime}$ has order greater than 2. The centralizer of the corresponding parameter in $\mathrm{PGL}_2(\mathbb C)$, the dual group of $\mathrm{SL}_2$, has order 2. Its action attaches a sign $\varepsilon_v(\pi_v)=\pm1$ to each element $\pi_v$ of the $L$-packet at each place, and the sign is $+1$ at almost all places. By the result of Labesse and Langlands, the multiplicity of $\pi=\bigotimes_v\pi_v$ is

$$
m(\pi)=\frac12\Bigl(1+\prod_v\varepsilon_v(\pi_v)\Bigr)
$$

It is 1 if the product of the signs is 1, and 0 if the product is $-1$. Replacing $\pi_v$ at one place by an element of the $L$-packet with the opposite sign leaves the local parameters unchanged at all places, but switches the multiplicity between 1 and 0. Functoriality prescribes only the local parameters, so a multiplicity formula is needed to decide which elements of the $L$-packets occur.

## Transfer preserving entire local parameters

If functoriality is defined only by agreement of Satake parameters at almost all places, it says nothing about the local representations at the remaining places. Paper XXII requires that at every place the homomorphisms defining the local parameters themselves be conjugate. This is called **strict transfer**.

The trivial representation and the Steinberg representation of $\mathrm{PGL}_2(F_v)$ show how this differs from comparing only Frobenius eigenvalues. A local parameter at a finite place is a homomorphism from the [local Langlands group](/arithmetic-tensor-curve/local-langlands-groups/) $W_{F_v}\times\mathrm{SU}(2)$. Below we replace $\mathrm{SU}(2)$ by its complexification $\mathrm{SL}_2(\mathbb C)$. This factor describes monodromy. Put $b(w)=\mathrm{diag}(\lvert w\rvert^{1/2},\lvert w\rvert^{-1/2})$.

| Representation | Image of $(w,x)\in W_{F_v}\times\mathrm{SL}_2(\mathbb C)$ | Image after substituting $x=b(w)$ | Temperedness |
|---|---|---|---|
| Trivial representation | $b(w)$ | $b(w)$ | Not tempered |
| Steinberg representation | $x$ | $b(w)$ | Tempered |

Comparing Frobenius eigenvalues amounts to comparing the images after substituting $x=b(w)$, which does not distinguish the two representations.

### The claim

Let $F^{\prime}/F$ be a finite extension of number fields, $G$ a connected reductive group over $F$, and $H$ a quasi-split group over $F^{\prime}$ whose dual group has simple factors of types A–D or $G_2$. Let $f$ be an $L$-homomorphism between the $L$-groups over $F^{\prime}$, assumed to preserve semisimplicity and to be unramified at almost all places. Then for every irreducible automorphic representation $\pi$ of $G(\mathbb A_F)$ there is an irreducible automorphic representation $\sigma$ of $H(\mathbb A_{F^{\prime}})$ with the following property. At every place $v^{\prime}$ of $F^{\prime}$, with $v$ the place below it, the local parameter of $\sigma_{v^{\prime}}$ is conjugate to the composite of $f$ with the restriction to $F^{\prime}_{v^{\prime}}$ of the local parameter of $\pi_v$ [[TensorCurveXXII26, Theorem 1.1]](/references/#tensorcurvexxii26).

- The case $F^{\prime}=F$ is functoriality in the usual sense. Base change is the case where $H$ is the quasi-split inner form of $G$ regarded as a group over $F^{\prime}$ and $f$ is the identity map of $L$-groups. If $G$ is quasi-split over $F^{\prime}$, then $H$ is $G$ itself regarded over $F^{\prime}$.
- The extension $F^{\prime}/F$ need not be Galois, and $G$ need not be quasi-split.
- An automorphic representation here means an irreducible subquotient of the space of automorphic forms. The theorem does not claim that $\sigma$ belongs to the discrete spectrum or that it is a particular element of an $L$-packet.

### Proof of functoriality

For $\mathrm{GL}_n$, cuspidal automorphic representations correspond one-to-one to irreducible representations of the global Langlands group $Z_F$ of the [arithmetic tensor curve](/arithmetic-tensor-curve/curve/). It is then enough to compose a representation of $Z_F$ with $f$ and take the corresponding automorphic representation ([functoriality](/langlands-correspondence/cusp-forms/#関手性)). For general groups too, the transfer goes through homomorphisms from $Z_F$ to $L$-groups.

1. **From automorphic representations to homomorphisms**: Construct a homomorphism $a:Z_F\to{}^LG$ from $\pi$. Since $\pi$ need not be tempered, at some places the local parameter defined by $a$ may have smaller monodromy than that of $\pi_v$.
2. **Composition**: Restrict $a$ to $Z_{F^{\prime}}$ and compose with $f$. The relation in step 1 is preserved under composition.
3. **From homomorphisms to automorphic representations**: From the composite, obtain an automorphic representation of $H$ with the prescribed local parameters at all places.

In steps 1 and 3, the local parameters have to be matched as homomorphisms at all places simultaneously. Passing to linear representations and comparing those is not enough ([example](#例-局所的には区別できない-2-つの準同型)).

The restriction of the simple factors of the dual group to types A–D and $G_2$ comes from step 3. This step uses the multiplicity formula of the next section to verify that an automorphic representation with the prescribed local parameters has positive multiplicity. For types $F_4$, $E_6$, $E_7$ and $E_8$, the values of the weights in the formula are not known in general ([groups of types F4 and E](/reductive-groups/exceptional-groups/)).

## The multiplicity formula

### Arthur parameters

To include representations that are not tempered, one adds $\mathrm{SL}_2(\mathbb C)$ to $Z_F$. An **Arthur parameter** is a pair $\psi=(r,j)$ of a bounded homomorphism $r$ from $Z_F$ to ${}^LG$ and a homomorphism $j:\mathrm{SL}_2(\mathbb C)\to\widehat G$ that commutes with $r$. Here $r$ is bounded if its $\widehat G$-components lie in a relatively compact set. This $\mathrm{SL}_2(\mathbb C)$ is common to all places. It is a different factor from the $\mathrm{SL}_2(\mathbb C)$ that describes the monodromy at each finite place.

The parameter $\psi$ is called **elliptic** if the Lie algebra of the derived group of $\widehat G$ has no nonzero element fixed by both $r$ and $j$. The Satake parameter defined by $\psi$ at a finite place $v$ is the image of Frobenius under $r$ multiplied by $j(\mathrm{diag}(q_v^{1/2},q_v^{-1/2}))$. The multiplicity formula is a sum over elliptic $\psi$ for which this agrees with the Satake parameter of $\pi$ at almost all places.

### The formula

Paper XXII expresses the multiplicity of an irreducible representation $\pi=\bigotimes_v\pi_v$ of $G(\mathbb A_F)$ in the discrete spectrum as follows [[TensorCurveXXII26, Theorem 1.2]](/references/#tensorcurvexxii26).

$$
m_{\mathrm{disc}}(\pi)=\sum_{[\psi]}\frac1{\lvert S_\psi\rvert}\sum_{s\in S_\psi}\epsilon_\psi(s)w(\psi,s)\mathrm{tr}(s\mid M_\psi(\pi))
$$

| Symbol | Meaning |
|---|---|
| $[\psi]$ | A class of Arthur parameters satisfying the condition above. Parameters are identified under conjugation by $\widehat G$ and under central twists that become trivial at all places, and there are only finitely many classes |
| $S_\psi$ | A finite group built from the centralizer of $\psi$. The paper writes $S^+(p)$ |
| $M_\psi(\pi)$ | The tensor product over all places of the representations of $S_\psi$ attached to $\pi_v$. It is 0 if the attached representation is 0 at even one place |
| $\epsilon_\psi$ | A character of $S_\psi$ with values $\pm1$, defined by Arthur from the signs in functional equations of $L$-functions |
| $w(\psi,s)$ | A nonnegative real weight. The elements of the Lie algebra of the derived group of $\widehat G$ fixed by both the image of $j$ and $s$ form a Lie subalgebra. The weight is determined by the action that $r$ defines on its simple factors of types $F_4$, $E_6$, $E_7$ and $E_8$ ([definition of the weight](/reductive-groups/exceptional-groups/#重みの定義)) |

If the dual group has only simple factors of types A–D and $G_2$, all the weights are 1. The contribution of $[\psi]$ is then the dimension of the part of $M_\psi(\pi)$ on which $S_\psi$ acts as multiplication by $\epsilon_\psi$ [[TensorCurveXXII26, Corollary 1.3]](/references/#tensorcurvexxii26). In the example of $\mathrm{SL}_2$, $\epsilon_\psi$ is trivial and the elements of $S_\psi$ act by 1 or by $\prod_v\varepsilon_v(\pi_v)$. Their average is the formula for $m(\pi)$ given above.

### Example: signs of Saito–Kurokawa type

Let $\phi$ be an elliptic cuspidal eigenform of level 1 and weight $2k-2$, and let $\rho_\phi$ be the corresponding two-dimensional representation of $Z_{\mathbb Q}$. As an Arthur parameter into $\mathrm{Sp}_4(\mathbb C)$, the dual group of $\mathrm{PGSp}_4$, take

$$
\psi=\rho_\phi\oplus\mathrm{Std}
$$

where $\mathrm{Std}$ is the standard representation of Arthur's $\mathrm{SL}_2(\mathbb C)$. The Satake parameters are those of the [automorphic representations of Saito–Kurokawa type](/reductive-groups/temperedness/#saitokurokawa-型の保型表現). The group $S_\psi$ consists of the elements acting by $\pm1$ on the two direct summands. The element acting by $-1$ on the whole space acts trivially, so what remains is the condition for the element $s$ that acts by $-1$ on $\mathrm{Std}$ only.

- $\epsilon_\psi(s)$ is the sign $(-1)^{k-1}$ in the functional equation of the $L$-function of $\phi$.
- For representations of level 1, $s$ acts trivially at the finite places. At the archimedean place there is one representation on which $s$ acts by $+1$ and one on which it acts by $-1$. Holomorphic Siegel forms of weight $k$ correspond to the latter.

Holomorphic Siegel forms therefore occur when $(-1)^{k-1}=-1$, that is, when $k$ is even. This agrees with the classical fact that Saito–Kurokawa lifts of level 1 exist for even weights $k$.

### Example: two homomorphisms that cannot be distinguished locally

For $\mathrm{SO}_8$ there are two homomorphisms whose local parameters agree at all places but which are not conjugate globally [[TensorCurveXXII26, Example 3.6]](/references/#tensorcurvexxii26). The finite group $B=\mathbb F_3^2\rtimes Q_8$, generated by the translations and the quaternion group $Q_8$, acts on the 9 points of $\mathbb F_3^2$. Let $A$ be the eight-dimensional orthogonal representation obtained by removing the trivial representation from the nine-dimensional permutation representation, and let $A^{\prime}$ be its conjugate by an orthogonal matrix of determinant $-1$. Then $A$ and $A^{\prime}$ are not conjugate in $\mathrm{SO}_8$, but their restrictions to every cyclic subgroup of $B$ are conjugate.

Construct an extension with Galois group $B$ whose decomposition groups are cyclic at all places, and compose with $Z_F\to B$. The local parameters of the two resulting parameters agree at every place. With a suitable choice of representations from the $L$-packets at each place, each of the two parameters contributes 1, and one obtains an automorphic representation that occurs twice in the discrete spectrum.

### Proof of the multiplicity formula

The proof uses the **trace formula**. This is an identity that expresses the trace of the operator defined by a test function on $G(\mathbb A_F)$ on the space of automorphic forms in two ways, as a sum over automorphic representations and as a sum over conjugacy classes of $G(F)$. Comparing it with the parameters of $Z_F$ gives identities relating multiplicities to parameters. Paper XXII determines the signs left open in these identities by using the fact that multiplicities are not negative [[TensorCurveXXII26, §1.3]](/references/#tensorcurvexxii26).

## Cuspidality: Paper XXIII

### An example where cuspidality is lost

Take the cuspidal automorphic representation of $\mathrm{GL}_2(\mathbb A_{\mathbb Q})$ corresponding to the elliptic curve $E:y^2=x^3-x$, and base change it to $\mathbb Q(i)$. Since $E$ has complex multiplication over $\mathbb Q(i)$, the corresponding two-dimensional irreducible representation of $Z_{\mathbb Q}$ becomes a direct sum of two one-dimensional representations when restricted to $Z_{\mathbb Q(i)}$ ([an elliptic curve with complex multiplication](/geometric-origin/irreducible-representations/#例-虚数乗法をもつ楕円曲線)). The base change is therefore not cuspidal.

When a cuspidal automorphic representation of $\mathrm{GL}_n$ is base changed to a cyclic extension of prime degree $\ell$, cuspidality is lost exactly when the irreducible representation of $Z_F$ becomes reducible on restriction. In that case $n$ is divisible by $\ell$.

### Conditions under which cuspidality is always preserved

For base change of $\mathrm{GL}_n$ to cyclic extensions of prime degree, Arthur and Clozel determined which cuspidal automorphic representations lose cuspidality [[ArthurClozel89]](/references/#arthurclozel89). For general groups, the transfer given by Paper XXII need not be cuspidal. Paper XXIII classifies the $L$-homomorphisms that preserve cuspidality for all cuspidal automorphic representations, using only conditions on the field extensions and on the shape of the groups. Let $f:{}^LG\to{}^LH$ be an $L$-homomorphism between connected reductive groups over $F$, and suppose that the simple factors of $H$ are of types A–D. Unlike in Paper XXII, $H$ need not be quasi-split. Consider the following property.

> For every finite extension $F^{\prime}$ of $F$ and every cuspidal automorphic representation of $G(\mathbb A_{F^{\prime}})$, there is a cuspidal automorphic representation of $H(\mathbb A_{F^{\prime}})$ that corresponds to it in the sense of strict transfer.

Base change is the case where $H$ is the Weil restriction $\mathrm{Res}_{K/F}G_K$ of $G$ regarded over $K$, and $f$ is the diagonal embedding of $\widehat G$. There are five conditions that together are necessary and sufficient [[TensorCurveXXIII26, Theorem 1.1]](/references/#tensorcurvexxiii26). The two central ones are the following.

- **Surjectivity**: $f(\widehat G)$ maps onto each simple factor of the quotient of $\widehat H$ by its center.
- **Degree of extensions**: Let $k\subseteq k^{\prime}$ be the fields over which corresponding simple factors of $G$ and $H$ are defined. Then the degree of the Galois closure of $k^{\prime}/k$ is relatively prime to an integer determined by the type of the factor. For type $A_{n-1}$ with trivial action of the Galois group on the Dynkin diagram, this integer is $n$.

The remaining three are that the image of the Weil group under $f$ is bounded, that corresponding factors have parabolic subgroups of the same types at all places, and, for some cases of type $D_n$, a parity condition on the number of places where the inner forms differ.

For example, for base change of $\mathrm{GL}_n$ from $\mathbb Q$ to $K=\mathbb Q(\sqrt[3]2)$, the Galois closure has degree 6, so the condition is $\gcd(n,6)=1$. Although the extension has degree 3, $n=2$ does not satisfy the condition. The property above includes the case $F^{\prime}=K$, and since $K\otimes_{\mathbb Q}K\simeq K\times K(\sqrt{-3})$, base change along the quadratic extension $K(\sqrt{-3})/K$ appears.

### Comparison of multiplicities

Suppose that the simple factors of $G$ are of types A–D. Let $K/F$ be a finite extension, and suppose that the degree of its Galois closure is not divisible by any of the primes determined by the type of the group (2 and, for type $A_{n-1}$, the prime factors of $n$, among others). Paper XXIII defines a nonnegative integer $d(\pi,\Pi)$ for each pair of a representation $\pi$ over $F$ and a representation $\Pi$ over $K$, and shows the following inequality [[TensorCurveXXIII26, Theorem 1.2]](/references/#tensorcurvexxiii26).

$$
m(\Pi)\ge\sum_\pi d(\pi,\Pi)m(\pi)
$$

The sum runs over the $\pi$ on which the identity component of the center of $G$ acts by one and the same prescribed character. The integer $d(\pi,\Pi)$ can be positive only if the local parameter of $\Pi$ is the restriction of that of $\pi$ at every place. For every $\pi$ there is a $\Pi$ with $d(\pi,\Pi)$ positive. Hence if $\pi$ occurs, so does such a $\Pi$. Here $m$ can be either the multiplicity in the space of cusp forms or the multiplicity in the discrete spectrum.

## What is not shown

- Functoriality to groups whose dual group has factors of type $F_4$, $E_6$, $E_7$ or $E_8$ is not shown in general. Theorem 1.1 does not claim that the transfer belongs to the discrete spectrum.
- The multiplicity formula is claimed for groups of these types as well, but it is not known whether the weight $w(\psi,s)$ is always 1.

These two problems are the subject of [Functoriality and weights for groups of types F4 and E](/reductive-groups/exceptional-groups/).
