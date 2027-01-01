---
title: "The Riemann hypothesis for curves over finite fields: the proofs of Weil and of Stepanov and Bombieri"
---

For curves over finite fields, the analogue of the Riemann hypothesis is a theorem. Hasse proved it for genus 1 in the 1930s and Weil proved the general case in the 1940s. There are two main methods of proof. Weil's method, published in detail in 1948, uses the **positivity** of intersection numbers on the surface $C\times C$. The method of Stepanov (1969) and Bombieri (1974) constructs an **auxiliary function** that vanishes to high order at many points, and compares the number of its zeros with the order of its poles. The proofs of Riemann hypotheses for $L$-functions of number fields announced in 2026 can be organized by which of the two methods they resemble.

## Statement of the theorem

Let $C$ be a smooth projective geometrically connected curve over a finite field $\mathbb F_q$, let $g$ be its genus, and let $N_r$ be its number of points over $\mathbb F_{q^r}$. There are algebraic integers $\omega_1,\dots,\omega_{2g}$, independent of $r$, such that

$$
N_r=q^r+1-\sum_{i=1}^{2g}\omega_i^r
$$

The analogue of the Riemann hypothesis is $\lvert\omega_i\rvert=q^{1/2}$. It is equivalent to the statement that the zeros of $\zeta_C(s)$ have real part $1/2$. It is also equivalent to the estimate, for all $r\ge1$,

$$
\lvert N_r-q^r-1\rvert\le2g q^{r/2}
$$

for the number of points, and both methods estimate the number of points.

## Weil's method: positivity of intersection numbers

The points over $\mathbb F_q$ are the fixed points of the $q$-power Frobenius $\varphi$. They can be counted as intersections of the diagonal $\Delta$ with the graph $\Gamma_\varphi$ of $\varphi$ on the surface $C\times C$.

$$
N_1=\Delta\cdot\Gamma_\varphi
$$

For a divisor $D$ on $C\times C$, let $d_1$ and $d_2$ be its intersection numbers with the fibers in the two directions, and put

$$
\mathrm{def}(D)=2d_1d_2-D\cdot D
$$

The key is the Castelnuovo–Severi inequality $\mathrm{def}(D)\ge0$, proved by Castelnuovo in characteristic 0 in 1906 and by Weil in general characteristic. Today it is derived from the **Hodge index theorem** on the signature of the intersection form of a surface.

1. Since $\mathrm{def}$ is a positive quadratic form, the Cauchy–Schwarz inequality applies.
2. One computes $\mathrm{def}(\Delta)=2g$ and $\mathrm{def}(\Gamma_\varphi)=2gq$.
3. Hence $\lvert N_1-q-1\rvert\le\sqrt{2g\cdot2gq}=2g\sqrt q$.

This gives the upper and lower bounds at the same time. Grothendieck's standard conjectures aim to extend this positivity to algebraic varieties of higher dimension.

## The Stepanov–Bombieri method: auxiliary functions

Stepanov introduced the method in 1969 for special curves, and Bombieri turned it into a short proof for general curves. It does not use intersection theory on $C\times C$. The Riemann–Roch theorem on $C$ suffices.

**Idea**: Suppose that a nonzero rational function $f$ has zeros of order at least $m$ at every point over $\mathbb F_q$ except one point $x_0$. Zeros and poles are equal in number when counted with multiplicity, so

$$
m(N_1-1)\le\deg(f)
$$

where $\deg(f)$ is the sum of the orders of the poles of $f$. If one can construct $f$ with large $m$ and few poles, this bounds $N_1$ from above.

**Constructing the auxiliary function**: The function is found by counting dimensions in spaces of functions whose only pole is at a single point $x_0$.

1. Choose functions $\sigma_i$ and $s_i$, and consider $f=\sum_i\sigma_i^{p^\mu}(s_i\circ\varphi)$.
2. At a fixed point of $\varphi$, the values of $s_i\circ\varphi$ and $s_i$ agree. If the functions are chosen so that $\sum_i\sigma_i^{p^\mu}s_i=0$, then $f$ vanishes at every fixed point.
3. Since $f$ has the form of a $p^\mu$-th power, its zeros automatically have order at least $p^\mu$.
4. The Riemann–Roch theorem shows that functions satisfying the condition exist, by comparing the dimensions of the spaces. If the pole orders of the $\sigma_i$ are kept small, $f$ is not identically 0.

With $p^\mu=\sqrt q$ one obtains $N_1\lt q+(2g+1)\sqrt q+1$ when $q$ is an even power of $p$ and $q\gt(g+1)^4$ [[Bombieri74, Theorem 1]](/references/#bombieri74).

**The lower bound**: The method directly gives only an upper bound. Bombieri related $C$ to a Galois covering of the projective line. The upper bound also holds for Frobenius twisted by elements of the Galois group of the covering. The sum of these counts is known from the number of points of the projective line, so a lower bound for each of them follows.

## Comparison of the two methods

| | Weil | Stepanov–Bombieri |
|---|---|---|
| Space on which the proof takes place | The surface $C\times C$ | The curve $C$ |
| Main point of the proof | The Hodge index theorem (positivity of the intersection form) | The Riemann–Roch theorem (comparison of dimensions of spaces) |
| Source of $\sqrt q$ | The Cauchy–Schwarz inequality for $\Delta$ and $\Gamma_\varphi$ | The choice of $\sqrt q$ as the order of the zeros |
| Bounds obtained directly | Both upper and lower | Upper only. The lower bound comes from a Galois covering |
| Generalization | The standard conjectures suggest a path to higher dimensions | Elementary. No intersection theory on a surface is needed |

The Stepanov–Bombieri method can also be rephrased on $C\times C$. It amounts to constructing a function that vanishes on the diagonal but not identically on the graph of $\varphi$, restricting it to the graph, and counting its zeros at the intersections with the diagonal. The difference is whether one only **bounds an intersection number from above** or goes on to construct a **positive form**.

## Transfer to the integers

The two methods meet different difficulties when transferred to $\mathbb Z$.

- **Weil's method**: It needs a surface playing the role of $\mathop{\mathrm{Spec}}\mathbb Z\times\mathop{\mathrm{Spec}}\mathbb Z$, and positivity on that surface ([Viewing Spec Z as a curve](/background/spec-z-as-a-curve/)). Synthetic intersection theory carries out only this computation, without constructing a surface.
- **The Stepanov–Bombieri method**: No surface is needed, but something must replace "vanishing to high order" at a prime. The step that gives $f$ the form of a $p^\mu$-th power is specific to characteristic $p$.

The proofs announced in 2026 can be classified as follows.

| Proof | Closer method | Basis |
|---|---|---|
| Alpöge and Claude (November 20) | Stepanov–Bombieri | The announcement describes it as a descendant of Stepanov's argument and likens a chain of theta lifts to multiplicity [[Alpoge26]](/references/#alpoge26) |
| Alpöge, an anonymous collaborator and Claude (December 7) | Weil | The exposition added by Sernau describes an analogue of the inequality in Weil's proof [[Sernau26b]](/references/#sernau26b) |
| OpenAI, Riemann hypothesis for Dedekind $\zeta$ functions (December 12) | Stepanov–Bombieri | The manuscript names it as its model [[ERH26, introduction]](/references/#erh26) |
| OpenAI, Riemann hypothesis for $L$-functions of elliptic curves and their symmetric powers (December 19) | Weil | In explaining its plan, the manuscript takes Weil's proof as a model and sets up an analogue of the Hodge index inequality [[EllipticRH26, introduction]](/references/#ellipticrh26) |
| Part B of [[constantterm26]](/references/#constantterm26) (December 29) | Stepanov–Bombieri | Compared in the [appendix](/constantterm-gln/riemann-hypothesis/) |
| Part C of [[constantterm26]](/references/#constantterm26) (December 29) | Weil | Same line as the proof of December 7 ([The proof of the Riemann hypothesis for ζ in constantterm/gln](/constantterm-gln/riemann-hypothesis/#もう-1-つの証明との関係)) |
| The degree formula for sections in the OpenAI series (December 31) | Stepanov–Bombieri | The manuscript cites it as a source of inspiration [[TensorCurveI26, §1.4]](/references/#tensorcurvei26) |

Each method is explained in [Proofs of the Riemann hypothesis for ζ announced in 2026](/background/proofs-of-rh-2026/).
