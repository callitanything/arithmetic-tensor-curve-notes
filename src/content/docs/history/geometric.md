---
title: "History of the geometric Langlands conjecture"
---

The geometric Langlands correspondence replaces the automorphic forms in the Langlands correspondence for function fields by sheaves, and considers curves over arbitrary fields. In 2024 a group of nine people led by Gaitsgory and Raskin announced a proof of the equivalence of categories in the unramified case over fields of characteristic 0.

For $\mathrm{Bun}_G$, Hecke modifications and Hecke eigensheaves see [Moduli of bundles and Hecke modifications](/background/bundles-and-hecke/). [[BenZvi26]](/references/#benzvi26) is a survey.

## Construction of Hecke eigensheaves (1983–2004)

In 1983 Drinfeld started from an irreducible two-dimensional $\ell$-adic local system $\sigma$ on a curve over a finite field and constructed a sheaf on the moduli of rank 2 bundles [[Drinfeld83]](/references/#drinfeld83). Its trace of Frobenius is the automorphic form corresponding to $\sigma$. This was the beginning of the method of constructing a sheaf instead of a function and deducing automorphy from properties of the sheaf.

In rank 1 there is Deligne's geometric class field theory. Laumon used the $\ell$-adic Fourier transform to propose a candidate for the construction in general rank. Frenkel, Gaitsgory and Vilonen reduced the conditions for the construction to work to a vanishing statement [[FGV02]](/references/#fgv02), which Gaitsgory proved [[Gaitsgory04]](/references/#gaitsgory04). This gave Hecke eigensheaves for irreducible local systems for $\mathrm{GL}_n$.

## Extension to curves over the complex numbers (Beilinson and Drinfeld)

In the 1990s Beilinson and Drinfeld carried out the construction for an arbitrary semisimple group $G$, using curves over the complex numbers and $D$-modules (in the unpublished manuscript "Quantization of Hitchin's integrable system and Hecke eigensheaves").

- Quantizing Hitchin's Hamiltonians gives a family of commuting global differential operators on $\mathrm{Bun}_G$.
- Their simultaneous eigenvalue problems are indexed by special $\widehat G$-connections called **opers**.
- The $D$-module determined by each oper is a Hecke eigensheaf.

The key input is a theorem of Feigin and Frenkel describing the center of an affine Lie algebra at the critical level. This work linked the geometric Langlands correspondence with representation theory and conformal field theory [[Frenkel05]](/references/#frenkel05).

The origin of the dual group also became clear in this period. The geometric Satake correspondence [[Ginzburg95]](/references/#ginzburg95), [[MirkovicVilonen07]](/references/#mirkovicvilonen07) recovers the category of representations of $\widehat G$ as a category of sheaves on the affine Grassmannian.

## Formulation as an equivalence of categories

Going beyond the construction of individual eigensheaves, Beilinson and Drinfeld hoped for an equivalence of categories.

$$
D\text{-}\mathrm{mod}(\mathrm{Bun}_G)\overset{?}{\simeq}\mathrm{QCoh}(\mathrm{LocSys}_{\widehat G})
$$

For commutative groups this is the equivalence of Fourier–Mukai type due to Laumon and Rothstein.

For noncommutative groups it does not hold in this form. To account for the contribution of singular points such as the trivial local system, Arinkin and Gaitsgory enlarged the right-hand side to the category of ind-coherent sheaves with nilpotent singular support and corrected the conjecture [[ArinkinGaitsgory15]](/references/#arinkingaitsgory15).

$$
D\text{-}\mathrm{mod}(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\widehat G})
\qquad\text{(1)}
$$

The added part corresponds to the contribution of Eisenstein series on the automorphic side. It is interpreted as the geometric manifestation of the $\mathrm{SL}_2$ factor of Arthur parameters.

## Gauge theory and variants of the conjecture

In 2006 Kapustin and Witten derived this duality from the electric–magnetic duality (S-duality) of four-dimensional $N=4$ supersymmetric gauge theory [[KapustinWitten07]](/references/#kapustinwitten07). The exchange of $G$ and $\widehat G$ appears as the exchange of gauge groups.

Changing the kind of sheaf, or deforming both sides, gives other forms of the conjecture.

| Form | Automorphic side ($G$) | Dual side ($\widehat G$) |
|---|---|---|
| de Rham | $D$-modules | Sheaves on the moduli of flat connections |
| Betti [[BenZviNadler16]](/references/#benzvinadler16) | Sheaves with nilpotent singular support, not necessarily constructible | Sheaves on the moduli of representations of $\pi_1$ (the character stack) |
| Restricted variation [[AGKRRV20]](/references/#agkrrv20) | $\ell$-adic sheaves and others, with nilpotent singular support | Sheaves on the moduli of local systems with restricted variation |
| Quantum [[Stoyanovsky06]](/references/#stoyanovsky06), [[Gaitsgory16]](/references/#gaitsgory16) | Twisted $D$-modules of level $c$ on $\mathrm{Bun}_G$ | Twisted $D$-modules of level $-1/(rc)$ on $\mathrm{Bun}_{\widehat G}$ |

The restricted form makes sense in positive characteristic as well, and taking the trace of Frobenius leads back to automorphic forms over function fields [[AGKRRV21]](/references/#agkrrv21).

### The quantum geometric Langlands conjecture

The quantum version deforms both sides of the de Rham form simultaneously by a parameter $c$, the **level**. The idea is due to Drinfeld. For a simple group $G$ the expected equivalence has the following form [[Zhao17, §1.2]](/references/#zhao17).

$$
D\text{-}\mathrm{mod}_c(\mathrm{Bun}_G)\simeq D\text{-}\mathrm{mod}_{-1/(rc)}(\mathrm{Bun}_{\widehat G})
\qquad\text{(2)}
$$

A twisted $D$-module is a module over the ring of differential operators twisted by the "power determined by $c$" of the determinant line bundle on $\mathrm{Bun}_G$. The numbering is shifted so that $c=0$ is the critical level. The number $r$ is the largest multiplicity of an edge in the Dynkin diagram (1, 2 or 3).

- **The two sides become symmetric**: The right-hand side of (1) consists of sheaves on the moduli of local systems, whereas both sides of (2) consist of twisted $D$-modules on moduli of bundles.
- **The original conjecture is a limit**: As $c\to0$, the level on the dual side tends to $\infty$, and twisted $D$-modules degenerate to sheaves on $\mathrm{LocSys}_{\widehat G}$. Obtaining the right-hand side of (1) exactly requires an adjustment of the categories (renormalization) [[Zhao17, §1.2.2]](/references/#zhao17).
- **The role of the Satake correspondence changes**: In the quantum version the local foundation is no longer the geometric Satake correspondence but the fundamental local equivalence conjectured by Gaitsgory and Lurie. Campbell, Dhillon and Raskin proved it with some exceptions [[CDR21, abstract]](/references/#cdr21).

In October 2026 OpenAI released a manuscript that claims a proof of (2) for connected simple complex algebraic groups $G$ and all irrational $c\in\mathbb C$ [[OpenAICatalogue26, family 069]](/references/#openaicatalogue26). It has not been peer reviewed. Rational $c$ are not covered.

## The proof of the unramified case in 2024

Five papers [[GLC24a]](/references/#glc24a), [[GLC24b]](/references/#glc24b), [[GLC24c]](/references/#glc24c), [[GLC24d]](/references/#glc24d), [[GLC24e]](/references/#glc24e) appeared between May and September 2024. They prove (1) for smooth projective curves over fields of characteristic 0 and connected reductive groups $G$.

- The functor is constructed by the condition that Whittaker coefficients on the automorphic side correspond to global sections on the spectral side (Paper I).
- Methods of conformal field theory (localization of Kac–Moody algebras at the critical level) give control of the functor (Paper II).
- Compatibility with parabolic induction reduces the problem to the cuspidal part, which remains after the Eisenstein part is removed (Paper III).
- The equivalence is proved on the cuspidal part (Papers IV and V).

The case proved is the unramified one. The ramified case and the local geometric Langlands correspondence remain. In 2025 Gaitsgory and Raskin carried the result over to positive characteristic [[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25). The equivalence of restricted type is known for all $G$ in characteristic 0. In positive characteristic it was proved for $\mathrm{GL}_n$ when the characteristic is greater than $n$, and for general $G$ in a form in which the right-hand side is limited to some of its connected components [[Gaitsgory25, §1.4]](/references/#gaitsgory25), [[GaitsgoryRaskin25, §0.1]](/references/#gaitsgoryraskin25).

Ben-Zvi, Sakellaridis and Venkatesh formulated the relation between special values of $L$-functions and periods in terms of dual pairs of Hamiltonian spaces ([Relative Langlands duality](/history/relative-langlands/)) [[BZSV24]](/references/#bzsv24).

## Influence on the Langlands correspondence in number theory

- Over function fields it led to a theorem describing the space of automorphic forms as global sections of a sheaf on the moduli of local systems (see "Function fields: from the equivalence of categories to automorphic forms" below).
- Over $p$-adic fields it was the model for the formulation of Fargues and Scholze ([History of the local Langlands conjecture](/history/local-fields/)).
- Over number fields there is still no precise conjecture in the form of an equivalence of categories (see "Number fields: the objects needed to state an equivalence are missing" below).

### Function fields: from the equivalence of categories to automorphic forms

Let $X$ be a curve over $\mathbb F_q$. The equivalence of categories is a statement at the geometric level, after base change of $X$ to $\overline{\mathbb F}_q$. Taking the trace of Frobenius on it gives the statement about automorphic forms over $\mathbb F_q$, which is an isomorphism of vector spaces [[Gaitsgory25, §1]](/references/#gaitsgory25).

| Step | Statement | Status in the unramified case |
|---|---|---|
| 1. Over $\overline{\mathbb F}_q$ | Equivalence of categories $\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}^{\mathrm{restr}}_{\widehat G})$ | When the characteristic is not small, proved for $\mathrm{GL}_n$. For general $G$, proved in a form in which the right-hand side is limited to some of its connected components (Gaitsgory and Raskin, 2025) [[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25) |
| 2. Trace of Frobenius | The trace of the category on the left-hand side of step 1 is isomorphic to the space of unramified automorphic forms | Proved (Arinkin et al., 2021) [[AGKRRV21]](/references/#agkrrv21) |
| 3. Over $\mathbb F_q$ | The space of unramified automorphic forms is isomorphic to $\Gamma(\mathrm{LocSys}^{\mathrm{arithm}}_{\widehat G},\omega)$ | Proved for $\mathrm{GL}_n$. For general $G$ there is a restriction on connected components. The conditions on the characteristic are those of step 1 |

Here $\mathrm{LocSys}^{\mathrm{arithm}}_{\widehat G}$ is the stack of Frobenius fixed points of $\mathrm{LocSys}^{\mathrm{restr}}_{\widehat G}$, and $\omega$ is its dualizing sheaf. Its points are the $\widehat G$-local systems with a Weil structure. In step 3, "automorphic forms" means functions with finite support on $\mathrm{Bun}_G(\mathbb F_q)$.

The ramified case is conjectural. Gaitsgory conjectures a local theory in the form of an equivalence between 2-categories and uses it to state the global conjecture [[Gaitsgory25, §2–§3]](/references/#gaitsgory25).

### Number fields: the objects needed to state an equivalence are missing

The following objects are missing over number fields.

- **Automorphic side**: No geometric object playing the role of $\mathrm{Bun}_G$ has been constructed.
- **Frobenius**: Steps 1 and 2 over function fields use the base change of the curve to $\overline{\mathbb F}_q$ and the Frobenius acting on it. Number fields have no corresponding global operation.

The literature treats the question as follows.

- Zhu refrains from giving a precise formulation of the analogue of the conjecture for function fields, for reasons that include the absence so far of a stack of global Langlands parameters over number fields. What Zhu expects is a formula expressing the cohomology of Shimura varieties through coherent sheaves on the stack of parameters [[Zhu20, §4.7]](/references/#zhu20).
- Emerton, Gee and Hellmann say that it seems reasonable to hope for an equivalence of categories in the Langlands correspondence with $p$-adic coefficients, including the global case, but that the literature contains no precise conjecture [[EGH22, Remark 1.4.6]](/references/#egh22). They do define moduli stacks of global Galois representations [[EGH22, §9.1]](/references/#egh22).
- Scholze sets a theory of shtukas over $\mathrm{Spec}(\mathbb Z)$ as a goal and states explicitly that it cannot be constructed at present. A footnote in the same section notes that a proposed definition has appeared in [[constantterm26]](/references/#constantterm26) and says that its relation to the contents of the lectures is not clear [[Scholze26, §1.5]](/references/#scholze26).

For this reason, statements over number fields take the form of formulas for cohomology or of correspondences between individual representations. The claims of the OpenAI series and of [[constantterm26]](/references/#constantterm26), released at the end of December 2026, also concern a correspondence between individual representations and not an equivalence of categories like (1). The OpenAI series constructs the arithmetic tensor curve $\mathcal C_F$, but as far as we have checked it does not define the moduli of $G$-bundles on it.

For 3-manifolds, which are regarded as analogues of number fields, the conjectured Langlands duality is likewise an isomorphism of vector spaces and not an equivalence of categories ([Langlands duality for 3-manifolds](/history/three-manifolds/)).

### Manuscripts released by OpenAI in 2026

The manuscripts that OpenAI released in September and October 2026 include one that claims a proof of the equivalence of restricted type in positive characteristic [[OpenAICatalogue26, family 014]](/references/#openaicatalogue26) and one that claims a proof of the quantum version described above [[OpenAICatalogue26, family 069]](/references/#openaicatalogue26). Neither has been peer reviewed.
