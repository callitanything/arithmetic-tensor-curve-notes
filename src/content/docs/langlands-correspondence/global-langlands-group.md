---
title: "Uniqueness and structure of the global Langlands group"
---

By [Cusp forms and the Langlands correspondence](/langlands-correspondence/cusp-forms/), $n$-dimensional irreducible unitary representations of $Z_F$ correspond bijectively to unitary cuspidal automorphic representations of $\mathrm{GL}_n(\mathbb A_F)$. Langlands, Kottwitz and Arthur had conjectured that a global Langlands group with this kind of property exists, and had proposed properties that it should satisfy. This page describes the structure of $Z_F$ as a group and its uniqueness. Paper X.A shows that $Z_F$ has the structure proposed by Arthur, and Paper X shows that $Z_F$ does not depend on the choices made in the construction.

| Property | Proposed by | Claim of the OpenAI series |
|---|---|---|
| Its finite-dimensional representations classify the isobaric automorphic representations of $\mathrm{GL}_n$ | Langlands (1979) | Papers VII and VIII claim the classification of unitary cuspidal automorphic representations |
| It has a surjection onto the Weil group $W_F$ with compact kernel, and it receives homomorphisms from the local Langlands groups | Kottwitz (1984) [[Kottwitz84]](/references/#kottwitz84) | Claimed in Papers III and X |
| The kernel is a product of simply connected compact simple groups | Arthur (2002) [[Arthur02]](/references/#arthur02) | Claimed in Paper X.A |

Arthur also proposed labeling the factors of the kernel by families of automorphic representations, including those of other reductive groups. It has not been shown that the factors of the kernel for $Z_F$ match this labeling.

## Relations between $Z_F$, the Weil group and the Galois group

The global Langlands group $Z_F$, the Weil group and the absolute Galois group are related by the following surjections. The larger the group, the wider the range of automorphic representations that correspond to its representations.

```mermaid
flowchart LR
  Z["Z_F<br/>all unitary cuspidal<br/>automorphic representations"] --> W["Weil group W_F<br/>Hecke characters, their<br/>automorphic inductions, etc."]
  W --> G["Absolute Galois group G_F<br/>Artin representations"]
```

Here $Z_F=\mathbb R\times K_F$, where $K_F$ is a compact group. Write $D$ for the kernel of $Z_F\to W_F$. It is compact and connected, and it does not change when the field $F$ is replaced by a finite extension [[TensorCurveX26, Lemma 2.1]](/references/#tensorcurvex26). The maximal abelian quotient of $Z_F$ is $F^\times\backslash\mathbb A_F^\times$, the same as that of $W_F$. Every one-dimensional representation of $Z_F$ therefore factors through $W_F$, and $D$ acts trivially on it.

### Example: the two-dimensional representation of an elliptic curve

Let $E$ be an elliptic curve over $\mathbb Q$, and let $P_E$ be the corresponding two-dimensional unitary representation of $Z_{\mathbb Q}$.

| $E$ | Image of $P_E$ | $P_E(D)$ | Relation to representations of $W_{\mathbb Q}$ |
|---|---|---|---|
| With complex multiplication | The normalizer of a maximal torus | Trivial | A representation of $W_{\mathbb Q}$, induced from a Hecke character of an imaginary quadratic field |
| Without complex multiplication | All of $\mathrm{SU}(2)$ | $\mathrm{SU}(2)$ | Not a representation of $W_{\mathbb Q}$ |

An elliptic curve without complex multiplication thus determines one factor of $D$ of type $\mathrm{SU}(2)$.

## Structure of the kernel

According to [[TensorCurveXA26, Theorem 1.1]](/references/#tensorcurvexa26) and [[TensorCurveX26, Corollary "The Weil kernel on every curve"]](/references/#tensorcurvex26), $D$ is a product of simply connected compact simple Lie groups:

$$
D\simeq\prod_\lambda D_\lambda
$$

### What simple connectedness means

The groups $\mathrm{SU}(2)$ and $\mathrm{SO}(3)$ have the same Lie algebra but different global structures. The two-dimensional representation of $\mathrm{SU}(2)$ is not a representation of $\mathrm{SO}(3)=\mathrm{SU}(2)/\lbrace\pm1\rbrace$. With two or more factors, one can also divide by a subgroup that involves the centers of both factors, as in

$$
\bigl(\mathrm{SU}(2)\times\mathrm{SU}(2)\bigr)/\langle(-1,-1)\rangle
$$

The tensor product of the two two-dimensional representations is a representation of this group, but neither two-dimensional representation is one by itself. The theorem of Paper X.A claims that $D$ is not a quotient of this kind but is itself the product of simply connected simple groups. In particular, all fundamental representations of each factor are representations of $D$.

### Idea of the proof

The proof is by contradiction. If $D$ were not a product of simply connected groups, some finite covering of $K_{\mathbb Q}$ would have a representation $S$ with no corresponding cuspidal automorphic representation. For products of $S$ with representations of $K_{\mathbb Q}$, the sums of traces over primes are estimated in two ways, by positivity of intersection numbers on $\mathcal C_F$ and by computing moments over families of automorphic forms. The two estimates contradict each other [[TensorCurveXA26, §1.3]](/references/#tensorcurvexa26).

## Uniqueness

### Statement

The construction of $\mathcal C_F$ involves the choice of a tensor price and a marking ([Construction of the arithmetic tensor curve](/arithmetic-tensor-curve/construction/)). Let $Z_1$ and $Z_2$ be the groups for $F=\mathbb Q$ obtained from two choices. The group for a general $F$ is the preimage of $G_F$ in the group for $\mathbb Q$. There is an isomorphism of topological groups $f:Z_1\to Z_2$ with the following properties [[TensorCurveX26, Theorem 1.1]](/references/#tensorcurvex26).

- $f$ preserves the projection to $W_{\mathbb Q}$ and the component $\mathbb R$ that represents the flow.
- For every number field $F$, irreducible unitary representations that correspond under $f$ correspond to the same cuspidal automorphic representation.

An isomorphism with these two properties is unique up to conjugation by an element of $D$. In other words, the correspondence with automorphic representations and the projection to the Weil group determine the group obtained from an arithmetic tensor curve, up to conjugation by elements of $D$.

### Why matching representations is not enough

The irreducible representations of $Z_1$ and of $Z_2$ both correspond to cuspidal automorphic representations. They therefore correspond bijectively to each other, with the same decompositions of tensor products. In general this does not imply that the groups are isomorphic. The dihedral group and the quaternion group of order 8 are not isomorphic, yet each has four one-dimensional irreducible representations and one two-dimensional irreducible representation, with the same decompositions of tensor products.

A connected compact Lie group can be recovered from the rules for direct sums and tensor products of its representations, for example by the theorem of Kazhdan, Larsen and Varshavsky [[KLV14]](/references/#klv14), but $K_F$ is not connected.

### Method of proof

The proof has two steps [[TensorCurveX26, §3]](/references/#tensorcurvex26).

1. Restricting representations to large finite extensions $F'/F$ reveals all the rules for representations of the identity component $K^\circ$. This recovers $K^\circ$ and the subgroup $D$ inside it.
2. The structure of the group as an extension of $W_F$ by $D$ is determined by comparing pairs of representations whose restrictions to $D$ agree. Two such representations differ by a character of $W_F$, which is determined by the corresponding automorphic representations.

## Sections over the Weil group and Frobenius

The map $Z_F\to W_F$ has a section $\eta:W_F\to Z_F$, that is, a right inverse, which is a continuous group homomorphism [[TensorCurveX26, Theorem 1.2]](/references/#tensorcurvex26). As a group, $Z_F$ is therefore a semidirect product of $D$ and $W_F$. However, no section preserves a pinning, which consists of a maximal torus, simple roots and root vectors for each factor of $D$. Arthur described the global Langlands group as a nonsplit extension of the Weil group, but did not address whether a section preserves a pinning.

On the other hand, the conjugacy class of the element $z_v\in Z_F$ corresponding to the Frobenius at a finite place $v$ is not determined by its image in $W_F$ alone. Take the image of $z_v$ in $W_F$ and map it back to $Z_F$ by $\eta$. For every section $\eta$, the places at which the resulting element is conjugate to $z_v$ have density 0.

An elliptic curve $E$ without complex multiplication illustrates the reason. At a prime $p$ of good reduction, the trace of $P_E(z_p)$ is $a_p$ normalized by the factor $p^{-1/2}$. As $p$ varies, the conjugacy classes of the $K_{\mathbb Q}$-components of $z_p$ are equidistributed with respect to Haar measure. Even among elements with the same image in $W_{\mathbb Q}$, the trace of $P_E$ has the same continuous distribution as the trace on $\mathrm{SU}(2)$, the Sato–Tate distribution. The trace obtained from $\eta$ takes a single value for each image in $W_{\mathbb Q}$, so the primes at which it equals the normalized $a_p$ have density 0.

Expressing $Z_F$ as a semidirect product of $D$ and $W_F$ therefore does not determine the conjugacy class of $z_v$. That class is determined by the embedding of the local Langlands group.

## Uniqueness of the embeddings at places

Write $\mathcal L_v$ for the local Langlands group at a place $v$. It is $W_{F_v}\times\mathrm{SU}(2)$ at a finite place and $W_{F_v}$ at an archimedean place. Each of the two choices determines an embedding of $\mathcal L_v$ as the stabilizer of a point ([Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/)). Identify the groups by $f:Z_1\to Z_2$ and take embeddings with the same projection to $W_F$. The question is whether conjugation by a single element of $D$ takes one embedding to the other. Composing them with any finite-dimensional representation gives isomorphic local parameters. But the matrix that gives the isomorphism may vary with the representation, so an element of the group that conjugates one embedding to the other need not exist.

| Place | Conjugacy of the embeddings [[TensorCurveX26, Theorem 1.3]](/references/#tensorcurvex26) |
|---|---|
| Archimedean | Conjugate by a single element on all of $\mathcal L_v$ |
| Finite | For any fixed element $w$ of $W_{F_v}$, conjugate by a single element on the product of the subgroup generated by $w$ and $\mathrm{SU}(2)$ |
| Finite, considering only finitely many orbits of factors of $D$ | Conjugate on all of $\mathcal L_v$ after replacing $F$ by some finite extension |

Whether the two embeddings are conjugate on all of $\mathcal L_v$ at a general finite place is open. The question is whether, once the values on Frobenius and on $\mathrm{SU}(2)$ have been made to agree, the values on the inertia group can be made to agree at the same time. For each factor the obstruction is limited to finitely many candidates, and for each orbit a finite computation decides whether it vanishes.

## Effect on extensions of representations

Extensions of representations are described by logarithmic connections on $\mathcal C_F$ ([Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/)). Between the categories of logarithmic connections obtained from two choices there is an equivalence that preserves tensor products, and there is an equivalence that preserves the Weil–Deligne representations at all finite places. If the conjugacy discussed in the previous section holds at all primes, one obtains an equivalence that preserves both.
