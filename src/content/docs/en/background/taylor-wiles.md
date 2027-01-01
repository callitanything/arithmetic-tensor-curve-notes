---
title: "The Taylor–Wiles method"
---

The Taylor–Wiles method is a technique for proving the direction of the Langlands correspondence (reciprocity) that goes from Galois representations to automorphic representations. It starts from a Galois representation that is automorphic mod $p$ and shows that its $p$-adic lifts are automorphic as well. Fermat's Last Theorem (Wiles, 1995, in part jointly with Taylor) is a consequence of applying the technique to elliptic curves.

Motives and geometric Galois representations are explained in [Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/).

## Place in the Langlands correspondence

Galois representations connect an elliptic curve $E/\mathbb Q$ with automorphic forms.

```mermaid
flowchart LR
    E["Elliptic curve E"]
    R["2-dimensional p-adic<br/>Galois representation ρ"]
    A["Eigenform f<br/>of weight 2"]
    E -->|"① Tate module"| R
    A -->|"② Eichler, Shimura, Deligne"| R
    R -.->|"③ Wiles, Taylor–Wiles"| A
```

- **① (a construction)**: The action of $G_{\mathbb Q}$ on the Tate module $\varprojlim E[p^n]$ gives $\rho_{E,p}:G_{\mathbb Q}\to\mathrm{GL}_2(\mathbb Z_p)$.
- **② (a construction)**: An eigenform $f$ gives a Galois representation $\rho_{f,p}$.
- **③ (requires proof)**: One must show that $\rho_{E,p}$ is isomorphic to $\rho_{f,p}$ for some $f$. Wiles and Taylor–Wiles proved this for semistable $E$.

Combining ① and ③ gives an automorphic form $f$ corresponding to $E$.

In the language of reciprocity, this shows that geometric $\rho$ are automorphic when $n=2$, $F=\mathbb Q$ and the Hodge–Tate weights are 0 and 1. More precisely, the weights 0 and 1 are those of $H^1$, and its dual $\rho_{E,p}$ has weights 0 and $-1$ ([sign conventions](/background/automorphic-and-galois/#重みの種類)). Passing to the dual does not affect automorphy. The modularity theorem was known independently as the Taniyama–Shimura conjecture, but it is also a special case of the Langlands correspondence.

It suffices to show that $\rho_{E,p}$ is automorphic for a single prime $p$. The Frobenius traces $a_\ell(E)$ of $\rho_{E,p}$ do not depend on $p$, so one $p$ is enough to show that they agree with the coefficients of $f$. This is why the proof is free to choose $p=3$ or $p=5$.

## Relation to Fermat's Last Theorem

1. A nontrivial solution of $a^p+b^p=c^p$ gives rise to an elliptic curve $y^2=x(x-a^p)(x+b^p)$, the Frey curve. Suitably normalized, it is semistable.
2. The mod $p$ representation of this curve has very little ramification. Serre conjectured the level of the modular forms from which such mod $p$ representations arise [[Serre87]](/references/#serre87), and Ribet showed that if the original curve is modular, the level can be lowered to 2 [[Ribet90]](/references/#ribet90).
3. There are no cusp forms of level 2 and weight 2.
4. Hence the modularity of all semistable elliptic curves leads to a contradiction. That modularity was proved in [[Wiles95]](/references/#wiles95) and [[TaylorWiles95]](/references/#taylorwiles95).

## Structure of the modularity proof

The proof first shows that the mod $p$ representation is automorphic, and then lifts this to the automorphy of the $p$-adic representation.

### Automorphy of the mod 3 representation

Consider the action $\overline\rho_{E,3}:G_{\mathbb Q}\to\mathrm{GL}_2(\mathbb F_3)$ on $E[3]$.

- The group $\mathrm{GL}_2(\mathbb F_3)$ is solvable.
- The natural projection $\mathrm{GL}_2(\mathbb Z[\sqrt{-2}])\to\mathrm{GL}_2(\mathbb F_3)$ has a splitting, so $\overline\rho_{E,3}$ can be regarded as a complex Artin representation.
- The automorphy of odd 2-dimensional Artin representations with solvable image is the theorem of Langlands and Tunnell [[Tunnell81]](/references/#tunnell81).

This yields a form of weight 1. Taking a form of weight 2 congruent to it modulo 3 shows that $\overline\rho_{E,3}$ is automorphic. Results on the Langlands conjectures are thus not only the goal of the proof but also **one of its inputs**. The input comes from base change and the trace formula.

### Automorphy lifting and R = T

Let $\overline\rho$ be an irreducible residual representation that is automorphic. Two rings are compared.

| Ring | What it classifies |
|---|---|
| $R$ (deformation ring) | Lifts of $\overline\rho$ satisfying local conditions of the same kind as $\rho_{E,p}$ |
| $T$ (Hecke algebra) | Those representations classified by $R$ that come from modular forms |

Since modular forms give Galois representations, there is a surjection $R\to T$. If it is an isomorphism, **every** lift satisfying the conditions comes from a modular form. The representation $\rho_{E,p}$ is also a point of $R$, so $E$ is modular.

The ring $R$ is studied through its cotangent space. The dual of the cotangent space is a Selmer group inside the Galois cohomology group $H^1(\mathbb Q,\mathrm{ad}^0\overline\rho)$, a nonabelian analogue of a class group.

### Taylor–Wiles primes and patching

Instead of proving $R\simeq T$ directly, one allows ramification at additional primes so as to reach a situation with a simpler structure. Let $d$ be the dimension of the Selmer group. In the minimal level case the argument runs as follows [[Calegari21, §1.2]](/references/#calegari21).

1. For each $N$, choose a set $Q_N$ of $d$ primes satisfying $q\equiv1\pmod{p^N}$ (**Taylor–Wiles primes**) such that allowing ramification at them does not enlarge the cotangent space.
2. The group ring $W(k)[(\mathbb Z/p^N)^d]$ acts on the rings $R_{Q_N}\to T_{Q_N}$ in which ramification at $Q_N$ is allowed. The cohomology of modular curves shows that the automorphic side is free over this group ring.
3. Take the limit $N\to\infty$ (**patching**). Power series rings in $d$ variables appear on both sides.

$$
W(k)[[x_1,\dots,x_d]]\twoheadrightarrow T_\infty,\qquad
T_\infty\ \text{over}\ W(k)[[t_1,\dots,t_d]]\ \text{is finite and free}
$$

4. The rings on the two sides have the same dimension, so the surjection is an isomorphism. Setting $t_i=0$ gives $R\simeq T$.

The heart of the argument is that the number of $x_i$ (the degrees of freedom of the deformation) equals the number of $t_i$ (the number of auxiliary primes).

### The 3–5 switch (automorphy of the mod 5 representation)

When the conditions for lifting fail, for instance because $\overline\rho_{E,3}$ is not irreducible, one uses $p=5$. But $\mathrm{GL}_2(\mathbb F_5)$ is not solvable, and the automorphy of $\overline\rho_{E,5}$ cannot be shown directly. The proof therefore passes through another elliptic curve.

1. Find an elliptic curve $E'$ with $E'[5]\simeq E[5]$ for which $\overline\rho_{E',3}$ satisfies the conditions. The moduli space of such curves is a twist of the modular curve $X(5)$. It has genus 0 and a rational point, so there are infinitely many $E'$.
2. By the argument for $p=3$, $E'$ is modular.
3. Hence $\overline\rho_{E,5}\simeq\overline\rho_{E',5}$ is automorphic.
4. The lifting argument for $p=5$ shows that $E$ is modular.

This is the step at which an elliptic curve is made from a Galois representation. What is twisted is the moduli space of elliptic curves (the modular curve), not the Galois representation. The mod 5 representation is given first, and one looks for an elliptic curve that realizes it.

The cases where $\overline\rho_{E,3}$ and $\overline\rho_{E,5}$ are both reducible correspond to only finitely many rational points, and none of these is a semistable curve.

## Influence on research on the Langlands conjectures

Before Wiles there was no general method for proving the direction from Galois to automorphic, apart from cases such as two-dimensional Artin representations with solvable image and the CM case. The Taylor–Wiles method split the problem into two parts.

- **Residual automorphy**: Is the mod $p$ representation automorphic? In the odd 2-dimensional case over $\mathbb Q$ this is Serre's conjecture, which was later proved (Khare and Wintenberger, 2009) [[KhareWintenberger09]](/references/#kharewintenberger09).
- **Lifting**: The comparison of a deformation ring with controlled local conditions and a Hecke algebra.

Later developments extend this framework.

| Development | Content | References |
|---|---|---|
| All elliptic curves | Studied the local deformation rings of representations wildly ramified at $3$, which appear when the conductor is divisible by 27 | [[BCDT01]](/references/#bcdt01) |
| Potential automorphy | Extended the 3–5 switch to general pairs of primes after a finite extension. Even if the moduli space has no rational point, it has points over an extension field | [[Taylor02]](/references/#taylor02), [[HSBT10]](/references/#hsbt10) |
| Rank $n$ | Extended the method to conjugate self-dual $n$-dimensional representations | [[CHT08]](/references/#cht08) |
| Automorphic forms occurring in several degrees of cohomology | Patches complexes in cases where the equality above between the numbers of $x_i$ and $t_i$ fails | [[CalegariGeraghty18]](/references/#calegarigeraghty18), [[ACC23]](/references/#acc23) |

The method applies when the automorphic forms occur in some cohomology. Calegari noted in 2021 that automorphy had not been shown for a single example of an even 2-dimensional Artin representation with projective image $A_5$, which corresponds to a Maass form of eigenvalue $1/4$ [[Calegari21, final section]](/references/#calegari21).

## Relation to the OpenAI series

The OpenAI series claims the Langlands correspondence for $\mathrm{GL}_n$, including the even case above. Its use of the Taylor–Wiles method depends on the subject.

| Subject | Taylor–Wiles method |
|---|---|
| The correspondence between automorphic representations with complex coefficients and Galois representations with coefficients of characteristic 0 | Not used. The series claims to prove the correspondence between Galois representations and representations of the global Langlands group $Z_F$ in both directions, without passing through automorphic representations [[TensorCurveGuide26, §2.4]](/references/#tensorcurveguide26). The strong Artin conjecture also follows, from the correspondence between representations of $Z_F$ and cuspidal automorphic representations [[TensorCurveVIII26, Corollary 16.4]](/references/#tensorcurveviii26) |
| Cohomology with integral coefficients and mod $p$ Galois representations | Used. A patching argument appears in the step that determines multiplicities in the cohomology of Shimura varieties [[TensorCurveGuide26, §6.3]](/references/#tensorcurveguide26) |

In the first proof, the automorphy of a geometric $\rho$ is shown through the representation of $Z_F$ corresponding to $\rho$. Residual automorphy is not needed ([Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/)).

## Deformations of representations of knot groups

There is a similar theory for deformations of representations of knot groups ([The analogy between knots and primes](/background/knots-and-primes/#1-次元の表現から-2-次元の表現へ)).
