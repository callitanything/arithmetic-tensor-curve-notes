---
title: "Automorphic and Galois representations"
---

The Langlands conjectures match automorphic representations, which are analytic, with Galois representations, which are algebraic, by comparing their eigenvalues at each prime. This page defines the terms needed to state the correspondence.

The main references are [[BuzzardGee10]](/references/#buzzardgee10), [[Calegari21]](/references/#calegari21) and [[Frenkel05]](/references/#frenkel05).

## Starting point: elliptic curves and modular forms

Let $E$ be an elliptic curve over $\mathbb Q$. For each prime $p$ of good reduction put

$$
a_p(E)=p+1-\#E(\mathbb F_p)
$$

The modularity theorem states that there is a Hecke eigenform $f=\sum a_n q^n$ of weight 2 with $a_p(f)=a_p(E)$ for almost all $p$.

- $a_p(E)$ is the trace of Frobenius acting on the Tate module of $E$ (the Galois side).
- $a_p(f)$ is the eigenvalue of the Hecke operator $T_p$ (the automorphic side).

The Langlands correspondence generalizes this equality to arbitrary rank $n$.

## Automorphic representations and Satake parameters

Let $F$ be a global field, that is, a number field or the function field of a curve over a finite field, and let $\mathbb A_F$ be its ring of adeles.

An **automorphic representation** is an irreducible representation $\pi$ of $\mathrm{GL}_n(\mathbb A_F)$ that occurs as a subquotient of the space of automorphic forms on the quotient $\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)$. It is **cuspidal** if it consists of functions whose constant terms along all proper parabolic subgroups vanish.

An automorphic representation $\pi$ decomposes as a tensor product $\pi=\bigotimes'_v\pi_v$ of local components. At almost all finite places $v$, the component $\pi_v$ has a nonzero vector fixed by $\mathrm{GL}_n(\mathcal O_v)$, and is then called **unramified**.

**Satake parameters**: An unramified $\pi_v$ is determined by a multiset $A_v(\pi)=\lbrace\alpha_{v,1},\dots,\alpha_{v,n}\rbrace$ of $n$ nonzero complex numbers, which can be viewed as a semisimple conjugacy class in $\mathrm{GL}_n(\mathbb C)$. When $n=2$ and $f$ is an eigenform of weight $k$, we have $\alpha_{p,1}+\alpha_{p,2}=a_p(f)/p^{(k-1)/2}$ up to normalization.

**Isobaric sums**: From cuspidal automorphic representations $\pi_1,\dots,\pi_r$ one forms $\pi_1\boxplus\cdots\boxplus\pi_r$, an automorphic representation whose Satake parameters are the union, with multiplicity, of those of the summands. It corresponds to the direct sum on the Galois side.

## ℓ-adic Galois representations

An $\ell$-adic representation is a continuous homomorphism $\rho:G_F\to\mathrm{GL}_n(\overline{\mathbb Q}_\ell)$. If it is unramified at a place $v$, the characteristic polynomial of the image of the conjugacy class of the Frobenius $\Phi_v$ is well defined.

Over a number field, the representations that occur in the étale cohomology of algebraic varieties satisfy the following two conditions. A representation satisfying both is called **geometric**.

1. It is unramified outside a finite set of places.
2. It is de Rham at the places above $\ell$ (a condition from $p$-adic Hodge theory).

Conversely, the **Fontaine–Mazur conjecture** states that every irreducible geometric Galois representation arises, up to a Tate twist, from the cohomology of an algebraic variety ([Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/)).

## Kinds of weight

The word "weight" is used in three senses.

| Name | Definition | Example: a cuspidal eigenform $f$ of weight $k\ge2$ and the attached 2-dimensional $\rho_f$ |
|---|---|---|
| Hodge–Tate weights | The weights that $p$-adic Hodge theory assigns to an $\ell$-adic representation at a place above $\ell$. A tuple of integers, as many as the dimension | $0$ and $k-1$ |
| Frobenius weight | The number $w$ such that the eigenvalues of Frobenius at unramified places have absolute value $q_v^{w/2}$. A representation with one $w$ common to all eigenvalues is called **pure** | $k-1$ |
| Weight of a modular form | The $k$ in the transformation formula $f(\gamma z)=(cz+d)^kf(z)$ | $k$ |

The sign of Hodge–Tate weights varies in the literature. We follow the convention in which the inverse of the cyclotomic character has weight $1$ [[Saha26, §5.1]](/references/#saha26). An algebraic automorphic representation is **regular** when, for each embedding, the Hodge–Tate weights of the attached representation are pairwise distinct.

## The Langlands correspondence (reciprocity)

**Reciprocity**: Fix an isomorphism $\overline{\mathbb Q}_\ell\simeq\mathbb C$. $L$-algebraic automorphic representations $\pi$ (normalized, if necessary, by a twist by a half-integral power of $\lvert\det\rvert$) correspond to geometric $\rho$, under the condition that $A_v(\pi)$ agrees with the eigenvalues of $\rho(\Phi_v)$ for almost all $v$.

The automorphic side needs an algebraicity condition because, over number fields, there are automorphic forms whose Hecke eigenvalues are believed not to be algebraic numbers, namely general Maass forms with Laplace eigenvalue $1/4+t^2$, $t\ne0$. No $\ell$-adic representation is expected to be attached to them.

A correspondence that includes all automorphic representations requires a group larger than $G_F$. This hypothetical group $\mathcal L_F$ is called the **global Langlands group** [[Arthur02]](/references/#arthur02). Its $n$-dimensional irreducible unitary representations are expected to correspond to the unitary cuspidal automorphic representations of $\mathrm{GL}_n$.

## The Langlands dual group and functoriality

For a general connected reductive group $G$, the eigenvalues are replaced by conjugacy classes in the **dual group** $\widehat G$, the reductive group over $\mathbb C$ obtained by exchanging the roots and coroots of $G$.

| $G$ | $\widehat G$ |
|---|---|
| $\mathrm{GL}_n$ | $\mathrm{GL}_n(\mathbb C)$ |
| $\mathrm{SL}_n$ | $\mathrm{PGL}_n(\mathbb C)$ |
| $\mathrm{Sp}_{2n}$ | $\mathrm{SO}_{2n+1}(\mathbb C)$ |
| $\mathrm{SO}_{2n+1}$ | $\mathrm{Sp}_{2n}(\mathbb C)$ |

The $L$-group ${}^LG=\widehat G\rtimes G_F$ adds the action of the Galois group, which carries the extra information needed when $G$ is not split.

An **L-homomorphism** is a continuous homomorphism $u:{}^LG\to{}^LH$ between $L$-groups that is compatible with the projections to $G_F$ and whose restriction to $\widehat G$ is a homomorphism of algebraic groups $\widehat G\to\widehat H$.

**Functoriality conjecture**: Let $H$ be quasi-split. Given an $L$-homomorphism $u:{}^LG\to{}^LH$, every automorphic representation $\pi$ of $G$ has a corresponding automorphic representation $\Pi$ of $H$, with $A_v(\Pi)=u(A_v(\pi))$ at the unramified places. Examples are as follows.

- **Symmetric powers**: $\mathrm{Sym}^m:\mathrm{GL}_2(\mathbb C)\to\mathrm{GL}_{m+1}(\mathbb C)$. If functoriality holds for all $m$, the Ramanujan conjecture and the Sato–Tate conjecture follow.
- **Base change**: The operation corresponding to restricting $\rho$ to $G_{F'}$ for a finite extension $F'/F$.
- **Automorphic induction**: The operation corresponding to inducing a representation of $G_{F'}$ to $G_F$.

Reciprocity and functoriality are related because, on the Galois side, composing a representation with $u$ is a trivial operation. Given reciprocity, much of functoriality for algebraic $\pi$ follows from it.

## Automorphic $L$-functions

At the unramified places, the standard $L$-function of a cuspidal automorphic representation $\pi$ is the product of the following factors. Here $q_v$ is the order of the residue field.

$$
L_v(s,\pi)=\prod_{i=1}^n\frac{1}{1-\alpha_{v,i}q_v^{-s}}
$$

- If $n=1$ and $\pi$ is trivial, this gives the $\zeta$ function of $F$ (the Dedekind $\zeta$ function when $F$ is a number field).
- For unitary $\pi$, the **Ramanujan conjecture** asserts that $\lvert\alpha_{v,i}\rvert=1$, and the **Grand Riemann hypothesis** asserts that the zeros of the completed $L$-function lie on $\mathop{\mathrm{Re}}s=1/2$ ([Kinds of Riemann hypothesis](/background/riemann-hypotheses/)).
- Analytic continuation to the whole plane and the functional equation have been proved for standard $L$-functions (Godement and Jacquet, 1972) [[GodementJacquet72]](/references/#godementjacquet72). Among cuspidal automorphic representations, only the $\zeta$ function of $F$ in the case $n=1$ and its translates have poles. For the $L$-functions of Galois representations, the basic way to prove analytic continuation is through automorphy.

In the other direction, a theorem that deduces automorphy from good analytic properties of the $L$-functions of sufficiently many twists is called a **converse theorem**.
