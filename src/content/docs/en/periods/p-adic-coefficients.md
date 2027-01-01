---
title: "Expansion coefficients of p-adic L-functions"
---

For each prime $p$, the $\zeta$ function and Dirichlet $L$-functions have $p$-adic $L$-functions, whose variable is a $p$-adic number. [Euler's constant and expansion coefficients of L-functions](/periods/euler-constant/) discussed the expansion coefficients $J_{U,d}$ of complex $L$-functions. This page describes the expansion coefficients $\lambda_d$ of $p$-adic $L$-functions, also treated in Paper XXIX.

A $p$-adic $L$-function can be constructed from bases of determinants of Galois cohomology, and changing the choice of bases changes the coefficients. Paper XXIX treats two questions about the coefficients.

| Question | Choice of bases | Claim |
|---|---|---|
| If the bases are required to reproduce values of $L$-functions of abelian varieties, to what extent are the coefficients determined? | All choices satisfying the condition | For $p=2$, all coefficients of degree 1 and higher are determined. If $p$ is odd, only certain linear combinations are determined (Theorem 1.2) |
| Over which field are the coefficients algebraically independent? | Fixed to be the bases of Paper XV.A | All coefficients of degree 1 and higher are independent over the field defined by the localization maps of Galois cohomology (Theorem 1.3) |

## Bases of determinants and p-adic L-functions

### Compatible bases

The orders of finite groups such as ideal class groups of number fields appear in values of $L$-functions. Kazuya Kato and others expressed this relation in terms of determinants of Galois cohomology. A cohomology complex with coefficients in a Galois representation determines a one-dimensional vector space by combining top exterior powers. The value of an $L$-function corresponds to a basis of the integral part of this space.

As one runs over all finite Galois extensions of $\mathbb Q$, one obtains for each Galois group $G$ a determinant over the group ring $\mathbb Z_p[G]$. The paper calls a family of bases that are compatible under the projections between extensions an **orientation**. The example in [signs of bases and group rings](/heights-and-special-values/special-values/#基底の符号と群環) explains why the signs of the bases cannot be changed independently for each character. Paper XV.A determines one orientation from the leading terms of Artin representations.

### Expansion coefficients

The Galois representations considered are the Tate twists $Y=\alpha(h)$, by integers $h$, of absolutely irreducible Artin representations $\alpha$ of $G_{\mathbb Q}$ on which complex conjugation acts as $-1$. The trivial character with $h=1$ corresponds to the expansion of the $\zeta$ function at $s=1$.

Extending the twist $h$ continuously to $h+z$ makes the basis of the determinant a function of the $p$-adic variable $z$. With the orientation of Paper XV.A, this function is the Kubota–Leopoldt $p$-adic $L$-function in the case of Dirichlet characters. Write the function at $z=0$ as

$$
az^m\exp\left(\lambda_1z+\lambda_2z^2+\cdots\right)
$$

The $\lambda_d$ are the counterparts of the $J_{U,d}$ on the complex side. Choosing another orientation multiplies the function by an analytic function that does not vanish. The order $m$ does not change, but $a$ and the $\lambda_d$ may.

## The condition from abelian varieties of rank 0

### The condition

Let $X$ be a direct summand cut out of the $H_1$ of an abelian variety $A$ over $\mathbb Q$ by an idempotent of $\mathrm{End}(A)\otimes\overline{\mathbb Q}$. Consider all $X$ satisfying the following conditions.

- $X$ is irreducible, and over some finite extension the image of the Galois group becomes abelian (as in the case of complex multiplication).
- The rank of the rational points corresponding to $X$ is 0.
- $X$ is not isomorphic to $X^!=X^\vee(1)$.

In rank 0 the determinant space can be identified with the scalars, and the basis of Paper XV.A corresponds to the central value $L(X,0)$ ([Paper XV.B](/heights-and-special-values/special-values/#論文-xvb-代数的-hecke-指標)). Paper XXIX considers only the orientations that give the basis corresponding to the central value for every $X$.

It is important that the values for the individual $X$ are used. When the bases are changed, the values for $X$ and $X^!$ can be multiplied by factors that are inverse to each other, and prescribing only the value for $X\oplus X^!$ does not detect this change. Similarly, if one prescribes only the values for representations with $X\simeq X^!$, the coefficients are hardly determined at all. In that case there is even an orientation for which all coefficients of degree 1 and higher are algebraic numbers. For the orientation of Paper XV.A, the coefficients are transcendental (Theorem 1.3).

### Example: the trivial character and a quadratic character

Let $\chi_8$ be the quadratic character corresponding to $\mathbb Q(\sqrt2)$, and compare the coefficients $\lambda_d$ at $s=1$ of the $p$-adic versions of $\zeta(s)$ and $L(\chi_8,s)$.

| $p$ | Values that are uniquely determined |
|---|---|
| 2 | Both $\lambda_d$ for $\zeta$ and $\lambda_d$ for $\chi_8$ |
| Odd | The difference between $\lambda_d$ for $\zeta$ and $\lambda_d$ for $\chi_8$. The individual values are not determined |

The difference between the two cases comes from the ways in which the bases can be changed while the condition is preserved.

### The remaining freedom

A change of orientation is given by a compatible family of units $u$ in the group rings. The condition above is satisfied if and only if the change caused by $u$ vanishes over every CM field (totally imaginary quadratic extension of a totally real field) [[TensorCurveXXIX26, Theorem 6.3]](/references/#tensorcurvexxix26).

Using an element $g$ of the Galois group that fixes no embedding of any CM field, one can construct changes that vanish over CM fields but not over $\mathbb Q$. Let $\epsilon$ be the cyclotomic character. Then $\lambda_1$ for $\zeta$ changes by an amount proportional to $\log_p\epsilon(g)$ [[TensorCurveXXIX26, §8]](/references/#tensorcurvexxix26). Whether the coefficient can move therefore depends on whether there is such a $g$ with $\log_p\epsilon(g)\ne0$.

In the Galois group of the compositum of all CM fields, an element that fixes no embedding of any CM field can be written $ct$, where $c$ is complex conjugation and $t$ is an element whose order is odd in every finite quotient. Since the logarithm of $\epsilon(c)=-1$ is 0, we have $\log_p\epsilon(ct)=\log_p\epsilon(t)$.

- The case $p=2$: every finite quotient of $\mathbb Z_2^\times$ has order a power of 2, so $\epsilon(t)=1$ and the logarithm is 0. The $\lambda_d$ do not move, although the constant $a$ can [[TensorCurveXXIX26, Example 8.5]](/references/#tensorcurvexxix26).
- The case of odd $p$: there is a $t$ with $\log_p\epsilon(t)\ne0$, so $\lambda_1$ moves.

The same computation applies to $\chi_8$. We have $\chi_8(c)=1$, and the image of an element of odd order can only be 1 among $\pm1$, so $\chi_8(ct)=1$. Hence $\lambda_1$ for $\chi_8$ moves by the same amount as $\lambda_1$ for $\zeta$, and the difference does not change.

In general, when $p$ is odd, a finite linear combination of the $\lambda_d$ with coefficients in $\overline{\mathbb Q}$ is determined if and only if, for each $h$ and $d$, the corresponding linear combination of characters vanishes at all elements whose order is odd in finite quotients. A single coefficient is not determined, because the value of a character at the identity is nonzero.

## Independence of the coefficients

Theorem 1.3 states that the coefficients $\lambda_{p,Y,d}$ obtained from the orientation of Paper XV.A, for distinct $Y$ and all $d\ge1$, are algebraically independent over a field $\mathcal K_p$.

The field $\mathcal K_p$ is defined by the maps that restrict Galois cohomology of number fields to Galois cohomology of local fields. The coefficients allowed here include extensions of geometric Galois representations. The reason is that expanding a twist to first order in $z$ produces an extension of the trivial representation by the trivial representation, and this extension is not de Rham at $p$. Consider the automorphisms of the coefficient field that fix the field generated by the $p$-adic periods of pure objects and carry the whole collection of these maps to one isomorphic to the original. The field $\mathcal K_p$ is generated by the numbers fixed by these automorphisms together with the algebraic numbers [[TensorCurveXXIX26, Definition 52.3]](/references/#tensorcurvexxix26). Bases of determinants are not part of the data of the maps, so it makes sense to ask whether the $\lambda_{p,Y,d}$ arising from the bases add new numbers.

If a field isomorphism $\overline{\mathbb Q}_p\simeq\mathbb C$ is chosen suitably for each prime $p$, all the $\lambda_{p,Y,d}$ are carried simultaneously to the expansion coefficients of the complex $L$-functions with the Euler factor at $p$ removed. For the first coefficient of $\zeta$ this gives

$$
\lambda_1\ \longmapsto\ \gamma+\frac{\log p}{p-1}
$$

The right-hand side is $J_{\mathbb Q(1),1}=\gamma$ plus the correction for removing the factor at $p$. For $p=3$ it is $\gamma+\frac12\log3$. The image of $\mathcal K_p$ under this isomorphism contains the field $M$ generated by the periods of $\mathcal C_{\mathbb Q}$ ([Periods of the arithmetic tensor curve](/periods/periods-of-the-curve/#周期をもつ対象の圏)).

The field isomorphism is chosen so that independent coefficients correspond to each other, and it is not canonical. The claim does not give a standard correspondence between $p$-adic numbers and complex numbers.
