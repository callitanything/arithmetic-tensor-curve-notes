---
title: "Overview of the papers after the Langlands correspondence"
---

Papers I–VIII of the OpenAI series establish a correspondence between cuspidal automorphic representations of $\mathrm{GL}_n$, irreducible equivariant local systems on the arithmetic tensor curve $\mathcal C_F$, and Galois representations ([Strategy of the proof](/proof-overview/strategy/)). Papers IX–XXIX use this correspondence to study extensions of representations, heights of rational points, general reductive groups and other topics. This page divides these papers into seven themes and summarizes their main results and dependencies.

| Theme | Subject | Related conjectures | Papers |
|---|---|---|---|
| A. Extensions of representations and orders of vanishing | Galois representations that are not semisimple, and the corresponding objects on $\mathcal C_F$. The relation between dimensions of Selmer groups and orders of vanishing of $L$-functions | The rank part of the Birch–Swinnerton-Dyer conjecture, the part of the Bloch–Kato conjecture on orders of vanishing | IX, XI, XII, XIII |
| B. Heights and special values | Heights of rational points, and the coefficients of leading terms of $L$-functions | The formula for the leading term in the Birch–Swinnerton-Dyer conjecture, Stark's conjecture, Beilinson's conjecture, the equivariant Tamagawa number conjecture | XIV, XV, XV.A, XV.B, XVIII |
| C. Geometric origin | The problem of constructing Galois representations and their extensions from the cohomology of algebraic varieties | The Fontaine–Mazur conjecture, the part of the Bloch–Kato conjecture on Selmer groups and algebraic cycles | XVI, XVI.A–XVI.D, XVII |
| D. General reductive groups | Functoriality, temperedness and multiplicities of automorphic representations for reductive groups other than $\mathrm{GL}_n$ | Langlands's functoriality conjecture, the generalized Ramanujan conjecture, Arthur's multiplicity formula | XIX–XXIV, XXVI.A |
| E. Integral and $p$-adic coefficients | The Langlands correspondence with coefficients modulo powers of $p$ and with $p$-adic coefficients | The $p$-adic Langlands correspondence, the categorical $p$-adic Langlands correspondence (the Emerton–Gee–Hellmann conjecture) | XXV–XXVIII |
| F. Structure of the global Langlands group | Uniqueness of the global Langlands group $Z_F$ and its structure as a group | Existence and structure of the global Langlands group (proposals of Langlands, Kottwitz and Arthur) | X, X.A |
| G. Periods | Periods obtained from $\mathcal C_F$, and their dependence on the tensor price | Transcendence of Euler's constant $\gamma$, the conjecture of Kontsevich and Zagier that $\gamma$ is not a period, Grothendieck's period conjecture | XXIX |

The column "Related conjectures" includes conjectures of which only some cases are proved, and conjectures for which the series cites results of separate manuscripts. The sections below give the exact scope of what the papers claim.

## Dependencies between the themes

```mermaid
flowchart TD
  G["Correspondence with<br/>Galois representations (I–VI)"] --> A
  G --> L["Correspondence with cuspidal<br/>automorphic representations (VII, VIII)"]
  X["F. Structure of the global<br/>Langlands group<br/>X, X.A"] --> A
  L --> X
  A["A. Extensions of representations<br/>and orders of vanishing<br/>IX, XI–XIII"] --> B["B. Heights and special values<br/>XIV, XV, XVIII"]
  A --> C["C. Geometric origin<br/>XVI, XVII"]
  L --> D["D. General reductive groups<br/>XIX–XXIV"]
  D --> E["E. Integral and p-adic coefficients<br/>XXV–XXVIII"]
  A --> P["G. Periods<br/>XXIX"]
  B --> P
  P --> E
```

The figure shows only the main dependencies. Themes A–E fall into two lines, and both use the results of F and G.

- **Arithmetic geometry (A, B, C)**: This line rests mainly on the correspondence between Galois representations and representations of $Z_F$ (Paper VI). Papers XI and XII do not directly cite Papers VII and VIII, which prove the correspondence with cuspidal automorphic representations, but X.A, which both of them cite, uses results of VIII.
- **Automorphic forms (D, E)**: This line rests on Paper XXI, which extends to general reductive groups the method by which Paper VII constructs representations of $Z_F$ from cuspidal automorphic representations.

## A. Extensions of representations and orders of vanishing

The correspondence of Paper VI is obtained by comparing traces of Frobenius, so it covers only semisimple Galois representations. Rational points of abelian varieties and units of number fields define nontrivial extensions involving the trivial representation, but traces alone do not distinguish such an extension from a direct sum. Papers IX and XI–XIII define objects on $\mathcal C_F$ corresponding to extensions of representations, and express dimensions of Selmer groups as orders of vanishing of $L$-functions.

```mermaid
flowchart LR
  VI["VI"] --> IX["IX Logarithmic connections"]
  V["V"] --> XI["XI Upper bound"]
  VI --> XI
  XA["X.A"] --> XII["XII Lower bound"]
  XI --> XII
  IX --> XIII["XIII Bloch–Kato conjecture"]
  XI --> XIII
  XII --> XIII
  V --> XIII
```

| Paper | Claim |
|---|---|
| IX | Constructs a category of logarithmic connections on $\mathcal C_F$. The dimensions of spaces of extensions in this category are determined by orders of vanishing of $L$-functions. The comparison with extensions of Galois representations is made in Paper XIII |
| XI | For a Galois representation of Frobenius weight $-1$, the dimension of the Selmer group is at most the order of vanishing |
| XII | In the semisimple case the reverse inequality also holds |
| XIII | The category of general geometric Galois representations becomes equivalent to the category of logarithmic connections after extension of coefficients to $\mathbb C$. The part of the Bloch–Kato conjecture on orders of vanishing holds in general weight |

Papers XI and XII are explained in [Selmer groups and orders of zeros](/extensions-and-selmer-groups/selmer-groups/), and Papers IX and XIII in [Higgs bundles and extensions of representations](/extensions-and-selmer-groups/higgs-bundles/).

## B. Heights and special values

The results of A give the dimensions of Selmer groups but say nothing about individual elements. Paper XIV attaches a harmonic one-form to each element of a Selmer group and expresses heights of rational points as inner products of harmonic one-forms. Papers XV, XV.A and XV.B treat leading terms of $L$-functions.

```mermaid
flowchart LR
  XII["XII"] --> XIV["XIV Heights"]
  XIII["XIII"] --> XIV
  XIV --> XV["XV Leading terms and volumes"]
  XIV --> XVA["XV.A Artin L-functions"]
  XIV --> XVB["XV.B Hecke L-functions"]
  XVA --> XVB
  IX["IX"] --> XVIII["XVIII Rational points and<br/>splitting of zeros"]
  XIV --> XVIII
```

| Paper | Claim |
|---|---|
| XIV | Determines a harmonic one-form for each element of a Selmer group. For rational points, the inner product of these forms is the Néron–Tate height |
| XV | Expresses the leading term of the $L$-function of an abelian variety as a regularized determinant of the generator of the flow. The formula for the leading term in the Birch–Swinnerton-Dyer conjecture is taken from a separate manuscript [[StrongBSD26]](/references/#strongbsd26) |
| XV.A | Expresses the leading terms of Artin $L$-functions at all integers, including their signs and arguments, as the period and regulator evaluations of a single vector. This includes the part of Stark's conjecture on the rationality of the leading term at $s=0$ |
| XV.B | Extends XV.A to potentially abelian Galois representations, such as those of algebraic Hecke characters |
| XVIII | When the Euler factors at places of good reduction are varied, the central zero of an elliptic curve of rank $r$ over $\mathbb Q$ without complex multiplication separates into $r$ zeros. The harmonic form corresponding to a rational point also separates into $r$ components, and the sum of the squares of their lengths is twice the height |

Papers XIV and XVIII are explained in [Heights of rational points and harmonic forms](/heights-and-special-values/heights/), and Papers XV, XV.A and XV.B in [Leading terms of L-functions and determinants](/heights-and-special-values/special-values/). The related conjectures and their history are collected in [Rational points on elliptic curves and special values of L-functions](/background/rational-points-and-l-functions/).

## C. Geometric origin

A Galois representation is called geometric if it is unramified outside finitely many places and de Rham at the places above $\ell$. The Fontaine–Mazur conjecture asserts that every irreducible geometric Galois representation occurs in the cohomology of an algebraic variety ([Motives and the Fontaine–Mazur conjecture](/background/motives-and-fontaine-mazur/)). Paper XVII claims to prove part of this conjecture. Papers XVI and XVI.A–XVI.D treat similar questions for extensions of Galois representations.

```mermaid
flowchart LR
  XIII["XIII"] --> XVI["XVI Support of cycles"]
  XIV["XIV"] --> XVI
  XIII --> XVIA["XVI.A Degrees of<br/>higher Chow groups"]
  XIII --> XVIB["XVI.B Positive Tate twists"]
  XVIA --> XVIB
  XVIA --> XVIC["XVI.C Products of elliptic curves"]
  XVIB --> XVIC
  XVIB --> XVID["XVI.D Iterated extensions<br/>of Tate modules"]
  XVIC --> XVID
  XVIB --> XVII["XVII Fontaine–Mazur conjecture"]
  XIII --> XVII
  VI["V, VI"] --> XVII
```

| Paper | Claim |
|---|---|
| XVI | For sufficiently large primes $p$ and Selmer groups with $\mathbb Q_p/\mathbb Z_p$-coefficients in the odd-degree cohomology of a smooth projective variety $X$, determines in which codimension an element can be realized as a class supported on a closed subset of $X$. Characterizes the elements coming from algebraic cycles by this condition |
| XVI.A | Determines the least degree in which a given extension of representations can be obtained from a cycle in a higher Chow group |
| XVI.B | In the presence of a positive Tate twist, geometric extensions of Galois representations come from the relative cohomology of pairs of algebraic varieties |
| XVI.C | Shows that the regulator map is surjective for a product of two elliptic curves over $\mathbb Q$ |
| XVI.D | Geometric Galois representations that are iterated extensions of Tate modules of elliptic curves over $\mathbb Q$ come from the cohomology of pairs of algebraic varieties |
| XVII | An irreducible geometric Galois representation whose set of Hodge–Tate weights is $\lbrace0,1\rbrace$ (with the cyclotomic character of weight 1) becomes, after extension of coefficients, a direct summand of the Tate module of an abelian variety (the Fontaine–Mazur conjecture in this case) |

Whether all elements of Selmer groups come from algebraic cycles is open, as is the Fontaine–Mazur conjecture for general Hodge–Tate weights. Details are in [Geometric origin of irreducible Galois representations](/geometric-origin/irreducible-representations/) and [Extensions of Galois representations and cycles](/geometric-origin/extensions-and-cycles/).

As an application, Ueda proved that for an odd prime $p$ every $p$-divisible group over $\mathbb Z$ is a product of copies of $\mathbb Q_p/\mathbb Z_p$ and $\mu_{p^\infty}$, assuming any one of certain theorems of Papers VI, VIII and XVII [[Ueda27]](/references/#ueda27). Tate had asked whether any other $p$-divisible groups exist.

## D. General reductive groups

Paper VIII deduces functoriality between products of $\mathrm{GL}_n$ from tensor products and other operations on representations of $Z_F$. For a general reductive group, cuspidal automorphic representations need not be tempered, and several automorphic representations can correspond to one parameter. Besides functoriality, one therefore has to study conditions for temperedness and multiplicities in the discrete spectrum.

```mermaid
flowchart LR
  VIII["VIII"] --> XIX["XIX Integral operators<br/>on automorphic forms"]
  VIII --> XX["XX Counts of integral points"]
  VII["VII, VII.A, VII.B"] --> XXI["XXI Temperedness"]
  XXI --> XXII["XXII Functoriality<br/>and multiplicities"]
  XXII --> XXIII["XXIII Cuspidality and base change"]
  XIX --> XXIII
  XXII --> XXIV["XXIV Reduction to type E8"]
  XXII --> XXVIA["XXVI.A Weights for<br/>types F4 and E"]
  XXV["XXV"] --> XXVIA
```

| Paper | Claim |
|---|---|
| XIX | Realizes functoriality not only as a correspondence of automorphic representations but also by integral operators that take automorphic forms to automorphic forms. Uses a Poisson summation formula of Braverman–Kazhdan type |
| XX | For each upper bound $N$ on the rank, constructs a smooth quartic hypersurface over $\mathbb Z$. The counts of its positive integral points determine the zeros of all cuspidal automorphic $L$-functions over $\mathbb Q$ of rank at most $N$ |
| XXI | If a representation in the discrete spectrum has a Whittaker model at one place, or is tempered at infinitely many places, then it is tempered at all places |
| XXII | Shows functoriality from any connected reductive group to quasi-split groups whose dual group has simple factors of types A–D or $G_2$, in a form that preserves local parameters at all places. Expresses multiplicities in the discrete spectrum of a general reductive group as a sum over parameters of $Z_F$ |
| XXIII | Determines the condition under which functoriality to groups of types A–D always takes cuspidal automorphic representations to cuspidal automorphic representations over every finite extension |
| XXIV | Reduces functoriality to all quasi-split groups to two assertions about split $E_8$. The two assertions are not proved |
| XXVI.A | Studies the weights in the multiplicity formula of XXII for types $F_4$, $E_6$, $E_7$ and $E_8$. In type $F_4$ the weight is 1 for parameters that factor through the Weil group, under a condition at the archimedean places. In type $E$ additional assumptions are made |

Paper XXI is explained in [Temperedness for general reductive groups](/reductive-groups/temperedness/), Papers XXII and XXIII in [Functoriality and multiplicities of automorphic representations](/reductive-groups/functoriality-and-multiplicity/), Papers XXIV and XXVI.A in [Functoriality and weights for groups of types F4 and E](/reductive-groups/exceptional-groups/), and Papers XIX and XX in [Transfer of automorphic forms and counts of integral points](/reductive-groups/poisson-summation/).

## E. Integral and $p$-adic coefficients

The integral cohomology of locally symmetric spaces has torsion, and with coefficients modulo $p$ the action of Hecke operators is not determined by eigenvalues alone. Papers XXV–XXVIII replace cohomology groups by complexes, and Hecke eigenvalues by sheaves on stacks of Galois parameters. Their main theorems are stated in a form close to the categorical $p$-adic Langlands correspondence.

```mermaid
flowchart LR
  XXV["XXV Local correspondence"] --> XXVI["XXVI Global comparison<br/>for GL_n"]
  VIIA["VII.A"] --> XXVI
  XXV --> XXVIII["XXVIII Shimura varieties"]
  XXII["XXI, XXII, XXVI.A"] --> XXVIII
  XXVI <--> XXVIII
  XXV --> XXVII["XXVII Eigenvarieties"]
  XXVI --> XXVII
  XXIX["XXIX"] --> XXVII
```

| Paper | Claim |
|---|---|
| XXV | Embeds the derived category of smooth representations of a reductive group over a $p$-adic field in which every element is killed by a power of $p$ fully faithfully into a category of sheaves on a stack of Galois parameters |
| XXVI | Describes the integral complexes of locally symmetric spaces for $\mathrm{GL}_n$, including the action of Hecke operators, in terms of Galois parameters and local representations |
| XXVII | Determines the action of the group at $p$ on Hecke eigenspaces in completed cohomology. Shows the dimension formula for eigenvarieties conjectured by Hansen at points corresponding to absolutely irreducible, odd, geometric Galois representations |
| XXVIII | Computes the compactly supported cohomology of Shimura varieties with coefficients modulo $p$, including the Galois and Hecke actions. Determines, up to isomorphism, the map from compactly supported cohomology to ordinary cohomology with coefficients modulo powers of $p$ |

Papers XXVI and XXVIII cite each other. According to the guide, XXVIII uses the local results of XXVI to study the boundary of Shimura varieties, and the global comparison in XXVI uses the outcome. It has not been checked whether the proofs are circular.

Paper XXV is explained in [The local correspondence with p-adic coefficients](/integral-and-p-adic/local-correspondence/), Paper XXVI in [Integral cohomology of locally symmetric spaces](/integral-and-p-adic/locally-symmetric-spaces/), Paper XXVII in [Completed cohomology and eigenvarieties](/integral-and-p-adic/eigenvarieties/), and Paper XXVIII in [Cohomology of Shimura varieties](/integral-and-p-adic/shimura-varieties/).

## F. Structure of the global Langlands group

The construction of $\mathcal C_F$ and of the global Langlands group $Z_F$ depends on the choice of auxiliary data called a tensor price. Paper X shows that $Z_F$ is independent of this choice up to isomorphism, and Paper X.A determines the structure of the kernel of the surjection from $Z_F$ to the Weil group $W_F$.

```mermaid
flowchart LR
  I["I"] --> XA["X.A Simple connectedness<br/>of the kernel"]
  VIII["VIII"] --> XA
  XA --> X["X Uniqueness"]
  VIII --> X
  IX["IX"] --> X
```

| Paper | Claim |
|---|---|
| X.A | The kernel of $Z_F\to W_F$ is a product of simply connected compact simple groups. This is a property that Arthur required of the global Langlands group |
| X | Different choices of tensor price give groups $Z_F$ that are isomorphic as groups over $W_F$ |

Details are in [Uniqueness and structure of the global Langlands group](/langlands-correspondence/global-langlands-group/).

## G. Periods

Paper XXIX uses $\mathcal C_F$ to construct a category of objects that carry Betti, de Rham and $\ell$-adic structures together. Objects obtained from the cohomology of algebraic varieties belong to this category. In these notes, the entries of the matrices comparing the Betti and de Rham structures are called "periods of $\mathcal C_F$." They include the periods of Kontsevich and Zagier, which are integrals of expressions with rational coefficients, but it is not known whether the two kinds of period generate the same field ([two kinds of period](/periods/periods-of-the-curve/#kontsevichzagier-の周期との関係)). The main results on periods are the following. Their proofs use results of XIII, XV.A and XV.B.

- **Dependence on the choices in the construction**: The periods of objects obtained from algebraic varieties do not depend on the choice of tensor price. It is not known whether the periods agree for all objects.
- **Algebraic relations**: For finitely many objects of the category, the transcendence degree of the field generated by their periods equals the dimension of the symmetry group of the corresponding tensor category. This equality resembles Grothendieck's period conjecture, but the group has not been shown to agree with the motivic Galois group.
- **Euler's constant**: $\gamma$ and $\log(2\pi)$ are algebraically independent over the field generated by the periods of all objects over $\mathbb Q$. In particular, $\gamma$ is a transcendental number.

Details are in [Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/), [Euler's constant and expansion coefficients of L-functions](/periods/euler-constant/) and [Expansion coefficients of p-adic L-functions](/periods/p-adic-coefficients/). The definition of periods and related conjectures are collected in [Periods and transcendental numbers](/background/periods/).

## Reading order by theme

| Theme | Papers |
|---|---|
| Rational points and $L$-functions | XI → XII → XIV → XVIII |
| Categories of Galois representations and the geometry of $\mathcal C_F$ | IX → XIII |
| Motives | XIII → XVII → XVI |
| General reductive groups | XXI → XXII |
| Integral cohomology and the categorical Langlands correspondence | XXV → XXVI |

The numbers of the main theorems of each paper are listed in [Theorems claimed in the papers](/claims/papers/#定理の一覧), and the open problems in [Problems the OpenAI series leaves open](/claims/papers/#openai-連作で未解決とされている問題).
