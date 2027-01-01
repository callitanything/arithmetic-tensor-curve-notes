---
title: "Relative Langlands duality"
---

The Langlands correspondence matches automorphic forms on a group $G$ with Galois representations into the dual group $\widehat G$. Relative Langlands duality adds **spaces on which the groups act**. A space $M$ with an action of $G$ determines a **period** of automorphic forms, and a space $\widehat M$ with an action of $\widehat G$ determines an **L-function**. In 2024 Ben-Zvi, Sakellaridis and Venkatesh proposed the conjecture that $M$ and $\widehat M$ form dual pairs and that the relations between periods and $L$-functions arise from this duality [[BZSV24]](/references/#bzsv24).

Precise conjectures have been stated for the unramified case over function fields and for the geometric Langlands correspondence. The extension to number fields is an open problem.

## Starting point: periods and special values of $L$-functions

A **period** is the value obtained by integrating an automorphic form over a subgroup or a similar space. Integrating a cusp form $f$ of weight 2 along the imaginary axis gives the central value of its $L$-function.

$$
\int_0^\infty f(iy)dy=\frac{1}{2\pi}L(f,1)
$$

This is the integral of an automorphic form on $\mathrm{PGL}_2$ over the subgroup $A$ of diagonal matrices (Hecke's integral). Many relations of the same kind are known.

| Period | Corresponding $L$-function |
|---|---|
| Integral over $A\subset\mathrm{PGL}_2$ (Hecke) | Central value of the standard $L$-function |
| Integral of the product of two forms on $\mathrm{GL}_n$ and a theta series (Rankin–Selberg) | $L$-function of pairs |
| Integral over $\mathrm{SO}_{2n}\subset\mathrm{SO}_{2n}\times\mathrm{SO}_{2n+1}$ (Gan–Gross–Prasad) | The square of its absolute value is related to the central value of the tensor product $L$-function |

Which subgroup gives which $L$-function has been worked out example by example. Sakellaridis and Venkatesh built a framework that treats periods uniformly for a class of spaces $X=H\backslash G$ called spherical varieties [[SakellaridisVenkatesh17]](/references/#sakellaridisvenkatesh17). Relative Langlands duality aims to give the rule behind this matching.

### The Gan–Gross–Prasad conjecture

This is a representative example. It links the nonvanishing of the period obtained by restricting automorphic forms on a classical group to a smaller group with the nonvanishing of the central value of an $L$-function [[GGP12]](/references/#ggp12). For the unitary groups $\mathrm{U}_n\times\mathrm{U}_{n+1}$, Beuzart-Plessis, Chaudouard and Zydor proved the remaining endoscopic case in 2022 [[BPCZ22]](/references/#bpcz22).

## Statement of the duality

We use the following notation.

- $M$: A symplectic variety with an action of $G$ and a moment map $M\to\mathfrak g^\ast$ (a Hamiltonian space). In many examples it is the cotangent bundle $T^\ast X$ of a variety $X$ with an action of $G$.
- $\widehat M$: A space of the same kind with an action of $\widehat G$.

The spaces considered are those satisfying a condition called hyperspherical. The proposal of [[BZSV24]](/references/#bzsv24) can be summarized as follows.

```mermaid
flowchart LR
  M["Space M for G"] <-->|"dual"| D["Space M^ for<br/>the dual group"]
  M --> P["Period<br/>(automorphic side)"]
  D --> L["L-function<br/>(Galois side)"]
  P <-->|"equal under the<br/>Langlands correspondence"| L
```

Because this is a duality, $M$ and $\widehat M$ can exchange roles: the period of $\widehat M$ on the $\widehat G$ side gives the $L$-function determined by $M$. Two theorems that were known separately thus become one pair [[BZSV24, introduction]](/references/#bzsv24).

| Period determined by $M$ | Period determined by $\widehat M$ |
|---|---|
| Godement–Jacquet integral | Rankin–Selberg integral |
| Whittaker period | Trivial period (integral over the whole group) |
| Gan–Gross–Prasad period | Theta correspondence between orthogonal and symplectic groups |

In these pairs, as in the Langlands correspondence, either $G$ or $\widehat G$ can be placed on the automorphic side.

## The viewpoint of topological field theory

The [geometric Langlands conjecture](/history/geometric/) can be explained as a duality of four-dimensional gauge theories [[KapustinWitten07]](/references/#kapustinwitten07). Relative Langlands duality corresponds to a **duality of boundary conditions** for these theories. The space $M$ determines a boundary condition for the theory on the automorphic side, and $\widehat M$ one for the theory on the spectral side [[BZSV24, §1.2–1.3]](/references/#bzsv24).

| Field or curve | Langlands correspondence | Object determined by the boundary condition $M$ |
|---|---|---|
| A number field, or the function field of a curve over a finite field | The vector space of automorphic forms | The period functional on this space |
| A local field $F_v$ | The category of representations of $G(F_v)$ | The representation on functions on $X(F_v)$ |
| A curve over an algebraically closed field | The category of sheaves on $\mathrm{Bun}_G$ | An object of this category (the period sheaf) |

[3d Langlands](/history/three-manifolds/) is explained by the same four-dimensional theories but makes a different claim. To a 3-manifold correspond two vector spaces, one on the $G$ side and one on the $\widehat G$ side.

- **3d Langlands** claims that these two vector spaces are isomorphic.
- **Relative Langlands duality** is a claim about elements of the vector spaces. A choice of $M$ determines an element on the $G$ side, and the dual $\widehat M$ determines an element on the $\widehat G$ side. The claim is that these two elements correspond.

If the 3-manifold is replaced by a global field, the vector space on the $G$ side becomes the space of automorphic forms, and the element determined by $M$ represents the period.

## What has been proved

| Case | Status |
|---|---|
| Numerical identities (individual examples over function fields and number fields) | For many dual pairs, the relation between the period and the $L$-function had been proved earlier |
| Some of the spherical varieties called strongly tempered | Mao, Wan and Zhang published results on the duality in 2025 [[MWZ25]](/references/#mwz25) |
| $\mathrm{Sp}_{2n}\backslash\mathrm{GL}_{2n+1}$ | Lu, Wang and Xi gave numerical evidence over number fields and function fields, and geometric evidence [[LuWangXi25, abstract]](/references/#luwangxi25) |
| General conjecture in the geometric case | Mostly conjectural [[BZSV24, §1.1.5]](/references/#bzsv24) |
| General case over number fields | No conjecture of the same precision has been stated yet [[BZSV24, Remark 14.2.5]](/references/#bzsv24) |

[[BZSV24, Remark 14.2.5]](/references/#bzsv24) makes the following two points about number fields and describes the first as the primary difficulty.

- In the presence of ramification or archimedean places, one cannot single out a standard vector in an automorphic representation for which a good formula holds.
- The formula on the $L$-function side is written as a sum over the fixed points of the **hypothetical** global Langlands parameter corresponding to an automorphic representation $\pi$.

## Relation to the OpenAI series

The second point above has a connection with the OpenAI series, which claims that unitary cuspidal automorphic representations of $\mathrm{GL}_n$ correspond to irreducible unitary representations of the global Langlands group $Z_F$ [[TensorCurveVIII26, Theorem 1.1]](/references/#tensorcurveviii26). These representations play the role of global Langlands parameters, so in our view they could become one of the ingredients for stating the conjecture over number fields.
