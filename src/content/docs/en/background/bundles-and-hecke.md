---
title: "Moduli of bundles and Hecke modifications"
---

The geometric Langlands correspondence replaces automorphic forms by sheaves on $\mathrm{Bun}_G$, the moduli of $G$-bundles on a curve. Hecke operators become operations that modify a bundle at one point, and the dual group emerges from the classification of these modifications.

The main references are [[BenZvi26, §2]](/references/#benzvi26) and [[Frenkel05]](/references/#frenkel05).

## From automorphic forms to sheaves

If $G$ is a split reductive group and $X$ is a curve over a finite field $\mathbb F_q$, unramified automorphic forms are functions on $\mathrm{Bun}_G(\mathbb F_q)$ (equation (1) in [Shtukas](/background/shtukas/)).

An $\ell$-adic sheaf $\mathcal F$ on $\mathrm{Bun}_G$ gives a function by taking the trace of Frobenius at each point (Grothendieck's **function–sheaf correspondence**).

$$
f_{\mathcal F}(x)=\sum_i(-1)^i\mathop{\mathrm{tr}}(\mathrm{Frob}_x\mid H^i(\mathcal F_x))
$$

Once sheaves take the place of functions, one can leave $\mathbb F_q$ and ask the same questions for curves over the complex numbers (Riemann surfaces). Over $\mathbb C$ one uses $D$-modules (systems of linear differential equations) or constructible sheaves instead of $\ell$-adic sheaves.

## Hecke modifications

For $\mathrm{GL}_n$, a **Hecke modification** of type $r$ at a point $x\in X$ is a chain of inclusions of vector bundles $\mathcal E(-x)\subset\mathcal E'\subset\mathcal E$ such that $\mathcal E/\mathcal E'$ has dimension $r$. For fixed $\mathcal E$, a modification is determined by a quotient of the fiber of $\mathcal E$ at $x$, that is, by a point of a Grassmannian.

The Hecke functor $\mathbb H_{r,x}$ uses this correspondence to pull back a sheaf from the side of $\mathcal E'$ and integrate it to the side of $\mathcal E$. For functions, this corresponds to the sum over sublattices of index $p$ in the Hecke operator $T_p$.

## The affine Grassmannian and geometric Satake

For general $G$, modifications are described, in terms of a local coordinate $t$, by points of the **affine Grassmannian**

$$
\mathrm{Gr}_G=G((t))/G[[t]]
$$

The orbits of $G[[t]]$ are indexed by the dominant coweights of $G$. Coweights of $G$ are weights of the dual group $\widehat G$, so the orbits correspond bijectively to irreducible representations of $\widehat G$.

**Geometric Satake correspondence**: The category of $G[[t]]$-equivariant perverse sheaves on $\mathrm{Gr}_G$, with convolution as tensor product, is equivalent to the tensor category of finite-dimensional representations of $\widehat G$ [[Ginzburg95]](/references/#ginzburg95), [[MirkovicVilonen07]](/references/#mirkovicvilonen07).

The significance of this theorem is that the dual group appears as a symmetry of a category of sheaves and not through a combinatorial definition.

## Hecke eigensheaves

By geometric Satake, each representation $V$ of $\widehat G$ defines a Hecke functor $\mathbb H_V$. Letting the point $x$ of modification vary gives a sheaf on $\mathrm{Bun}_G\times X$.

**Definition**: Let $\sigma$ be a $\widehat G$-local system on $X$ (the counterpart of a homomorphism $\pi_1(X)\to\widehat G$). A sheaf $\mathcal F_\sigma$ is a **Hecke eigensheaf** with eigenvalue $\sigma$ if there are compatible isomorphisms

$$
\mathbb H_V(\mathcal F_\sigma)\simeq\mathcal F_\sigma\boxtimes V_\sigma
$$

for all $V$. Here $V_\sigma$ is the local system obtained by letting $\sigma$ act on $V$.

- In number theory, the eigenvalues of the Hecke operators are a collection of numbers, which agree with traces of Frobenius.
- In geometry, the "eigenvalue" is a local system on the curve.

In its original form, the geometric Langlands correspondence is the problem of constructing a Hecke eigensheaf $\mathcal F_\sigma$ for each irreducible $\sigma$. For $G=\mathrm{GL}_1$, $\mathrm{Bun}_G$ is the Picard group, and the construction is geometric class field theory, which uses the Abel–Jacobi map.

## The geometric Langlands conjecture (equivalence of categories)

Instead of constructing eigensheaves one at a time, one can treat all $\sigma$ together. Let $\mathrm{LocSys}_{\widehat G}$ be the moduli of $\widehat G$-local systems. A proof of the unramified case over fields of characteristic 0 was announced in 2024 ([History of the geometric Langlands conjecture](/history/geometric/)). The geometric Langlands conjecture has the form

$$
D(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\widehat G})
$$

Hecke eigensheaves correspond to skyscraper sheaves at points $\sigma$ on the right-hand side. Just as the Fourier transform decomposes a function into a superposition of exponentials, the statement can be read as decomposing the sheaves on the left into families of eigensheaves. The singularities of $\mathrm{LocSys}_{\widehat G}$ are the reason why the right-hand side is not simply the category of quasi-coherent sheaves, and they explain the subscript Nilp ([History of the geometric Langlands conjecture](/history/geometric/)).
