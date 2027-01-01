---
title: "Langlands duality for 3-manifolds and Donaldson–Thomas theory"
---

The geometric Langlands correspondence assigns categories to a curve, which is a surface of real dimension 2, and claims that they are equivalent. When the same duality is considered on a closed 3-manifold $M$, **vector spaces** take the place of categories, and the conjecture becomes an isomorphism between the vector spaces for $G$ and $\widehat G$. This conjecture, called 3d Langlands, has one form in terms of skein modules and another in terms of Donaldson–Thomas (DT) theory. Neither has been proved in general.

In arithmetic topology, number fields are analogues of 3-manifolds ([The analogy between knots and primes](/background/knots-and-primes/)). In dimension, the Langlands correspondence for number fields therefore matches this conjecture and not the equivalence of categories for surfaces.

## Dimensions and the objects attached to them

Kapustin and Witten explained the geometric Langlands correspondence as a duality of four-dimensional gauge theories [[KapustinWitten07]](/references/#kapustinwitten07). A four-dimensional topological field theory assigns vector spaces to 3-manifolds and categories to 2-manifolds. Ben-Zvi, Sakellaridis and Venkatesh placed arithmetic objects in the same table [[BZSV24, Table 1.3.1]](/references/#bzsv24).

| Dimension | Topology | Arithmetic analogue | Attached algebraic object |
|---|---|---|---|
| 3 | Closed 3-manifold | Number field, function field of a curve over a finite field | Vector space (the space of automorphic forms) |
| 2 | Closed surface | Function field of a curve over $\overline{\mathbb F}_q$ | Category (the category of automorphic sheaves) |
| 2 | Closed surface | Local field $F_v$ | Category (the category of representations of $G(F_v)$) |

A curve over $\mathbb F_q$ is regarded as a mapping torus, glued from a curve over $\overline{\mathbb F}_q$ by Frobenius [[BZSV24, Appendix D.5]](/references/#bzsv24). The passage from a category to the space of automorphic forms by the trace of Frobenius ([History of the geometric Langlands conjecture](/history/geometric/#関数体-圏同値から保型形式へ)) corresponds to the operation that obtains the vector space of the mapping torus from the category of the surface.

[The analogy between knots and primes](/background/knots-and-primes/) extends to the operators in this table. A Hecke operator at a place corresponds to inserting a line defect along a knot in $M\times[0,1]$ [[BZSV24, Remark 1.3.1]](/references/#bzsv24).

## The conjecture in terms of skein modules

The **skein module** $\mathrm{Sk}_{G,q}(M)$ of a closed 3-manifold $M$ is the space spanned by ribbon graphs in $M$ labeled by representations of the quantum group $U_q\mathfrak g$, modulo local relations. For $G=\mathrm{SL}_2$ it is the Kauffman bracket skein module. At $q=1$ it becomes the ring of functions on the character variety of homomorphisms $\pi_1(M)\to G$.

Jordan stated the following as a joint conjecture with Ben-Zvi, Gunningham and Safronov [[Jordan23, Conjecture 1.1]](/references/#jordan23). If $G$ is semisimple and $q$ is generic, then

$$
\mathrm{Sk}_{G,q}(M)\simeq\mathrm{Sk}_{\widehat G,\widehat q}(M)
$$

The relation between $q$ and $\widehat q$ has the same form as the relation between levels in the [quantum geometric Langlands conjecture](/history/geometric/#量子幾何学的-langlands-予想). For generic $q$ the spaces are finite-dimensional (conjectured by Witten and proved by Gunningham, Jordan and Safronov [[Jordan23, Remark 1.2]](/references/#jordan23)), so the conjecture also asserts the equality of two integers, their dimensions.

- **Evidence in type A**: The dimensions of both sides are reported to have been computed and found equal for $\mathrm{SL}_2$ and $\mathrm{PGL}_2$ on products $\Sigma\times S^1$ of a surface and a circle, for $\mathrm{SL}_N$ and $\mathrm{PGL}_N$ ($N$ prime) on the 3-torus $T^3$, and in other cases [[Jordan23, §5]](/references/#jordan23). Some of the proofs rely on papers that were unpublished at the time.
- **Possible failure**: From gauge-theoretic computations, Pei predicted that outside type A the dimensions often disagree, even for $T^3$. Pei lists three interpretations of the disagreement and prefers the one in which the conjecture in its original form fails, for example, for the pair of types B and C, and duality is restored when the spaces are enlarged by adding 't Hooft operators, but declines to take an official stance [[Pei26, §1, §3]](/references/#pei26). The argument is physical and is not a mathematical proof.

## The conjecture in terms of Donaldson–Thomas theory

**DT invariants** were originally invariants that count sheaves on Calabi–Yau threefolds. The moduli of sheaves can be written locally as the critical locus of a function $f$. Cohomological DT theory glues the vanishing cycles of $f$ into a perverse sheaf, the **DT sheaf**, and studies its cohomology instead of a number.

3-manifolds have the same structure. By Poincaré duality, the moduli stack $\mathrm{Loc}_G(M)$ of $G$-local systems has a $(-1)$-shifted symplectic structure, and a DT sheaf $\varphi_G$ is defined. For Calabi–Yau threefolds, Serre duality plays the same role [[Kaubrys24, §1]](/references/#kaubrys24).

Safronov conjectured the following [[Kaubrys24, Conjecture 1]](/references/#kaubrys24), [[BDINKP25, §1.2.19]](/references/#bdinkp25).

$$
H^*(\mathrm{Loc}_G(M),\varphi_G)\simeq H^*(\mathrm{Loc}_{\widehat G}(M),\varphi_{\widehat G})
$$

| Result | Content |
|---|---|
| Kaubrys | Proved the conjecture for $M=T^3$ and the groups $\mathrm{SL}_n$ and $\mathrm{PGL}_n$ ($n$ prime) [[Kaubrys24, Theorem 1.5]](/references/#kaubrys24) |
| Kinjo, Park, Safronov | Constructed parabolic induction from Levi subgroups to $G$. It is a three-dimensional analogue of the Eisenstein series functor of the geometric Langlands correspondence [[KinjoParkSafronov24, §1]](/references/#kinjoparksafronov24) |
| Bu, Davison, Ibáñez Núñez, Kinjo, Pădurariu | Decomposed the cohomology into the finite-dimensional **BPS cohomology** and contributions from Levi subgroups. Restated 3d Langlands duality as an isomorphism of BPS cohomology [[BDINKP25, Conjecture 10.3.33]](/references/#bdinkp25) |
| Hennecart, Kinjo | Extended this decomposition to character stacks of oriented closed 3-manifolds in general, and reduced the original conjecture to a comparison of BPS cohomology [[HennecartKinjo25, abstract]](/references/#hennecartkinjo25) |

## Relation between the two conjectures

Gunningham and Safronov conjectured that skein modules for generic $q$ are obtained from the cohomology in degree 0 of the DT sheaf on the representation variety $R_G(M)=\mathrm{Hom}(\pi_1(M),G)$ [[GunninghamSafronov23, Conjecture C]](/references/#gunninghamsafronov23). For some integer $d$,

$$
\mathrm{Sk}^{\mathrm{gen}}_G(M)\simeq H^0(R_G(M),\varphi_{R_G(M)})\otimes_{\mathbb C}\mathbb C(q^{1/d})
$$

For $G=\mathrm{SL}_2$ the cohomology on the right-hand side is the framed version of the $\mathrm{SL}(2,\mathbb C)$ Floer cohomology of Abouzaid and Manolescu [[AbouzaidManolescu20]](/references/#abouzaidmanolescu20).

Skein modules see only the part in degree 0. It has been suggested that the conjecture in terms of DT theory may be equivalent to a duality for a derived version of skein modules [[BDINKP25, Remark 10.3.37]](/references/#bdinkp25). The works cited here do not tell us whether the disagreement predicted by Pei contradicts the conjecture on the DT side.

## Relation to the Langlands correspondence for number fields

**The form of statement to expect**: The analogy points toward an isomorphism of vector spaces, and not toward a direct transfer of the equivalence of categories for surfaces to number fields. This is consistent with the fact that [an equivalence of categories is hard to state over number fields](/history/geometric/#数体-圏同値を述べるための対象がない). Jordan, too, gives as a motivation for the conjecture that the space of automorphic forms and the space of functions on an arithmetic character variety are both vector spaces attached to a number field [[Jordan23, §1]](/references/#jordan23).

**Where the analogy is weak**

- **Knots as primes**: A number field has Hecke operators at each place, and their eigenvalues separate automorphic representations. The two conjectures above make no statement about eigenvalues of operators attached to individual knots.
- **The quantum parameter**: The arithmetic meaning of $q$ is not known. Jordan poses as an open question whether a quantum version of arithmetic Langlands duality can be given a meaning [[Jordan23, Question 1.3]](/references/#jordan23).
