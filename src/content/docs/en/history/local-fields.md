---
title: "History of the local Langlands conjecture"
---

The local Langlands correspondence classifies the irreducible representations of a reductive group over a local field $K$ by homomorphisms from the Weil group of $K$ to the $L$-group. For $\mathrm{GL}_n$ it was proved first over the real and complex numbers (Langlands, 1973), then in positive characteristic (Laumon, Rapoport and Stuhler, 1993), and then over $p$-adic fields (Henniart, 2000; Harris and Taylor, 2001). For general groups, work of Fargues and Scholze in 2021 gave a construction of semisimple parameters and a geometric formulation.

## Statement of the local Langlands correspondence

Let $K$ be either $\mathbb F_q((t))$ or a finite extension of $\mathbb Q_p$, and let $W_K$ be its Weil group. The group $W_K$ consists of the elements of the absolute Galois group that act on the residue field by an integral power of Frobenius.

A **Weil–Deligne representation** $(r,N)$ is a pair consisting of a finite-dimensional representation $r$ of $W_K$ and a nilpotent operator $N$ with $r(w)Nr(w)^{-1}=\lvert w\rvert N$. The operator $N$ records the unipotent part of the action of inertia on an $\ell$-adic representation.

The local Langlands correspondence for $\mathrm{GL}_n$ is a bijection between the following two sets.

1. Isomorphism classes of irreducible smooth complex representations of $\mathrm{GL}_n(K)$.
2. Isomorphism classes of $n$-dimensional Frobenius-semisimple Weil–Deligne representations.

For $n=1$ it is local class field theory. Requiring the $L$-factors and $\varepsilon$-factors of pairs of representations to agree determines the correspondence uniquely. The existence of $\varepsilon$-factors on the Galois side is due to Langlands and Deligne [[Deligne73]](/references/#deligne73).

## The real and complex numbers

In a manuscript of 1973, published in 1989, Langlands classified the irreducible admissible representations of a real reductive group $G(\mathbb R)$ [[Langlands89]](/references/#langlands89). The parameters are homomorphisms from the Weil group $W_{\mathbb R}=\mathbb C^\times\sqcup j\mathbb C^\times$ of $\mathbb R$ to the $L$-group.

Several representations can correspond to one parameter. They form a finite set, called an $L$-packet. For $\mathrm{GL}_n$ each packet consists of a single representation.

## General linear groups over nonarchimedean local fields

- Bernstein and Zelevinsky reduced the classification of irreducible representations of $\mathrm{GL}_n(K)$ to supercuspidal representations [[Zelevinsky80]](/references/#zelevinsky80). What remains is the correspondence between supercuspidal representations and irreducible representations of $W_K$.
- Kutzko proved the case $n=2$ [[Kutzko80]](/references/#kutzko80).
- Laumon, Rapoport and Stuhler proved the case of positive characteristic [[LRS93]](/references/#lrs93).
- Harris and Taylor [[HarrisTaylor01]](/references/#harristaylor01) and Henniart [[Henniart00]](/references/#henniart00) proved the case of $p$-adic fields.
- Scholze gave another proof for $p$-adic fields [[Scholze13]](/references/#scholze13).

The proofs of Laumon–Rapoport–Stuhler and Harris–Taylor are global. They realize a local representation as a component of a global automorphic representation and extract the Galois representation from the cohomology of Shimura varieties, or of moduli of $D$-elliptic sheaves in positive characteristic. The use of the global Langlands correspondence to prove the local one recurs in later work.

## General reductive groups over nonarchimedean local fields

- **Representations with Iwahori-fixed vectors**: Kazhdan and Lusztig classified them for split groups with connected center, through the representation theory of Hecke algebras [[KazhdanLusztig87]](/references/#kazhdanlusztig87).
- **Classical groups**: Arthur constructed the $L$-packets of tempered representations of quasi-split orthogonal and symplectic groups from the trace formula [[Arthur13]](/references/#arthur13). The proof assumes the twisted weighted fundamental lemma, which had not been proved as of 2024 [[AGIKMS24, abstract]](/references/#agikms24).
- **Positive characteristic**: Genestier and V. Lafforgue constructed semisimple parameters for arbitrary reductive groups from restricted shtukas [[GenestierLafforgue17]](/references/#genestierlafforgue17).

## The $p$-adic local Langlands correspondence

In the correspondences above, the coefficients of the representations are $\mathbb C$, or $\overline{\mathbb Q}_\ell$ with $\ell\ne p$. When $\ell=p$ there are far more Galois representations of $\mathbb Q_p$, and the corresponding representations of $\mathrm{GL}_n(\mathbb Q_p)$ act on $p$-adic Banach spaces.

This $p$-adic local Langlands correspondence was proposed by Breuil and completed for $\mathrm{GL}_2(\mathbb Q_p)$ by Colmez and others [[CDP14]](/references/#cdp14). For other groups and fields, not even the form of a bijective correspondence is known. There is a program to formulate it as a functor between categories [[EGH22]](/references/#egh22), using the moduli stacks of $(\varphi,\Gamma)$-modules of Emerton and Gee [[EmertonGee19]](/references/#emertongee19).

## Geometrization of the local Langlands correspondence (Fargues and Scholze)

Fargues and Fontaine constructed a "curve" attached to a $p$-adic field [[FarguesFontaine18]](/references/#farguesfontaine18). Vector bundles on it classify the linear-algebraic objects of $p$-adic Hodge theory. Fargues proposed to understand the local Langlands correspondence as a geometric Langlands correspondence on this curve.

Fargues and Scholze [[FarguesScholze21]](/references/#farguesscholze21) carried out this idea in the following form. Let $\mathrm{Bun}_G$ be the moduli of $G$-bundles on the Fargues–Fontaine curve.

- The automorphism group of the trivial bundle is $G(K)$, so the category of smooth representations of $G(K)$ is part of the category of $\ell$-adic sheaves on $\mathrm{Bun}_G$.
- Using the geometric Satake correspondence and excursion operators, they attached a semisimple $L$-parameter to every irreducible smooth representation of any $G$.
- They conjectured an equivalence of categories of the following form.

$$
D(\mathrm{Bun}_G,\overline{\mathbb Q}_\ell)\simeq\mathrm{IndCoh}(\mathrm{LocSys}_{\widehat G})
$$

This is an abbreviated form that omits finer conditions on the functor [[Scholze26, Conjecture 4.2]](/references/#scholze26). Here the methods of the global theory over function fields (shtukas) and of the geometric Langlands correspondence were carried over to $p$-adic fields. For the real numbers, Scholze set up a framework in a 2024 draft that geometrizes the local Langlands correspondence using the twistor $\mathbb P^1$. The draft does not yet give the precise form of the conjecture. Its main result is a theorem that realizes $L$-parameters in the cohomology of analogues of local Shimura varieties [[Scholze24, introduction]](/references/#scholze24).

### Status of the categorical local Langlands conjecture

The conjectured equivalence is called the categorical local Langlands conjecture (CLLC). It has versions with coefficients $\overline{\mathbb Q}_\ell$ and with integral coefficients, and as of December 2026 their status differs.

| Coefficients | Group | Status |
|---|---|---|
| $\overline{\mathbb Q}_\ell$ | $\mathrm{GL}_n$ | Hansen and Mann reduced the conjecture to one hypothesis, the compatibility of $c_\psi$ with Eisenstein series [[HansenMann26, abstract]](/references/#hansenmann26). Zhang, Cho and Li released a 361-page manuscript that claims a proof for finite extensions of $\mathbb Q_p$ [[ZhangChoLi26, Theorem 0.1]](/references/#zhangcholi26) |
| Integral ($\ell=2$) | $\mathrm{PGL}_2$ | Li, Cho and Zhang released a 12-page manuscript that claims a counterexample to the conjecture in its original form [[LiChoZhang26, Theorem 1.1]](/references/#lichozhang26) |

Here $c_\psi$ is the right adjoint of the spectral action on the Whittaker sheaf, $\mathcal E\mapsto\mathcal E\star\mathcal W_\psi$. It is the functor that should give the conjectured equivalence.

**The counterexample with integral coefficients**: The integral conjecture [[FarguesScholze21, Conjecture I.10.2]](/references/#farguesscholze21) takes as its right-hand side the category $D^{b,\mathrm{qc}}_{\mathrm{coh},\mathrm{Nilp}}$ of bounded coherent complexes with nilpotent singular support. The counterexample has $K=\mathbb F_5((u))$, $G=\mathrm{PGL}_2$ and coefficients $\mathbb Z_2[\zeta_5]$, and compares self-Ext groups on the two sides.

- On the left-hand side, every compact object $A$ satisfies $\mathrm{Ext}^i(A,A)=0$ for all sufficiently large $i$.
- On the right-hand side there is an object $P$ with $\mathrm{Ext}^{3m}(P,P)\ne0$ for all $m\ge0$. It is supported at the trivial residual parameter.
- An equivalence of categories preserves Ext, so the two are incompatible.

The cause lies in the behavior of the dual group $\mathrm{SL}_2$ in characteristic 2. The scalar matrix $I$ becomes a trace-zero invariant element of the Lie algebra $\mathfrak{sl}_2$ in characteristic 2, and the rational cohomology of $\mathrm{SL}_2$ with coefficients in symmetric powers of the Frobenius twist $V^{(1)}$ of the standard representation is nonzero in arbitrarily high degrees [[LiChoZhang26, Proposition 3.3]](/references/#lichozhang26).

Fargues and Scholze had themselves written, immediately after stating the conjecture, that the condition "nilpotent singular support" might need modification at bad primes [[FarguesScholze21, §I.10]](/references/#farguesscholze21). The counterexample refutes only the original form with integral coefficients and does not affect the conjecture with coefficients $\overline{\mathbb Q}_\ell$ [[LiChoZhang26, §1]](/references/#lichozhang26).

**Status of verification (as of December 31, 2026)**: The two manuscripts are by the same three authors, and both state that they made substantial use of AI. Neither has been peer reviewed, and we have found no report of third-party verification. The counterexample comes with Lean code, but the code checks only part of the algebraic computation, and the boundedness and nonvanishing of Ext are placed among its assumptions.

## The local Langlands correspondence in the OpenAI series

The OpenAI series uses the local Langlands correspondence for $\mathrm{GL}_n$ itself as a known theorem. What it newly claims is that the groups on the Galois side of the local correspondence appear inside the arithmetic tensor curve $\mathcal C_F$. The stabilizer of a point of $\mathcal C_F$ corresponding to a place $v$ of $F$ is isomorphic to $W_{F_v}\times\mathrm{SU}(2)$ if $v$ is finite and to $W_{F_v}$ if $v$ is archimedean [[TensorCurveIII26, Theorem 1.1]](/references/#tensorcurveiii26).

Restricting a representation of the global Langlands group $Z_F$ to this subgroup gives the local parameter at $v$ of the corresponding cuspidal automorphic representation [[TensorCurveVIII26, Theorems 1.1 and 1.2]](/references/#tensorcurveviii26). The compatibility of the global and local correspondences is thus expressed by an embedding of groups ([Local Langlands groups](/arithmetic-tensor-curve/local-langlands-groups/)).

The formalization of the local correspondence in [[constantterm26]](/references/#constantterm26) is covered in the [appendix](/constantterm-gln/claims/#langlands-対応の変種との重なり).
