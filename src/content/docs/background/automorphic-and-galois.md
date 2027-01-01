---
title: "保型表現と Galois 表現"
---

Langlands 予想は、解析的な概念である保型表現と、代数的な概念である Galois 表現を、素数ごとの固有値を手がかりに対応させる。以下では、この対応を述べるのに使う用語を定義する。

主な参考文献は [[BuzzardGee10]](/references/#buzzardgee10)、[[Calegari21]](/references/#calegari21)、[[Frenkel05]](/references/#frenkel05) である。



## 出発点: 楕円曲線とモジュラー形式

$\mathbb Q$ 上の楕円曲線 $E$ について、よい還元をもつ素数 $p$ ごとに

$$
a_p(E)=p+1-\#E(\mathbb F_p)
$$

とおく。モジュラリティ定理は、重み 2 の Hecke 固有形式 $f=\sum a_n q^n$ で、ほとんど全ての $p$ で $a_p(f)=a_p(E)$ となるものがあると述べる。

- $a_p(E)$ は、 $E$ の Tate 加群に作用する Frobenius の跡である（Galois 側）。
- $a_p(f)$ は、Hecke 作用素 $T_p$ の固有値である（保型側）。

Langlands 対応は、この一致を任意の階数 $n$ へ一般化する。

## 保型表現と Satake パラメータ

$F$ を大域体（数体、または有限体上の曲線の関数体）、 $\mathbb A_F$ をアデール環とする。

**保型表現**とは、商空間 $\mathrm{GL}_n(F)\backslash\mathrm{GL}_n(\mathbb A_F)$ 上の保型形式の空間に、部分商として現れる $\mathrm{GL}_n(\mathbb A_F)$ の既約表現 $\pi$ である。全ての真の放物型部分群に沿う定数項が消える関数からなるとき、**カスプ的**という。

$\pi$ は局所成分のテンソル積 $\pi=\bigotimes'_v\pi_v$ に分解する。ほとんど全ての有限素点 $v$ で、 $\pi_v$ は $\mathrm{GL}_n(\mathcal O_v)$ で固定される 0 でないベクトルをもつ（**不分岐**）。

**Satake パラメータ**: 不分岐な $\pi_v$ は、 $n$ 個の 0 でない複素数の重複集合 $A_v(\pi)=\lbrace\alpha_{v,1},\dots,\alpha_{v,n}\rbrace$ で決まる。これは $\mathrm{GL}_n(\mathbb C)$ の半単純共役類とみなせる。 $n=2$ で $f$ が重み $k$ の固有形式のとき、正規化を除いて $\alpha_{p,1}+\alpha_{p,2}=a_p(f)/p^{(k-1)/2}$ となる。

**isobaric 和**: カスプ保型表現 $\pi_1,\dots,\pi_r$ から作る $\pi_1\boxplus\cdots\boxplus\pi_r$ は、Satake パラメータの重複集合の和をもつ保型表現である。Galois 側の直和にあたる。

## ℓ 進 Galois 表現

$\ell$ 進表現とは、連続な準同型 $\rho:G_F\to\mathrm{GL}_n(\overline{\mathbb Q}_\ell)$ である。素点 $v$ で不分岐なら、Frobenius $\Phi_v$ の共役類の像の固有多項式が定まる。

数体では、代数多様体のエタールコホモロジーに現れる表現は次の 2 つの条件を満たす。両方を満たす表現を**幾何的**という。

1. 有限個を除く素点で不分岐である。
2. $\ell$ の上の素点で de Rham である（ $p$ 進 Hodge 理論の条件）。

**Fontaine–Mazur 予想**は、逆に、既約で幾何的な Galois 表現は代数多様体のコホモロジーから Tate 捻りを除いて得られると述べる（[モチーフと Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/)）。

## 重みの種類

「重み」は、次の 3 つの意味で使われる。

| 名称 | 定義 | 例: 重み $k\ge2$ のカスプ固有形式 $f$ と、付随する 2 次元の $\rho_f$ |
|---|---|---|
| Hodge–Tate 重み | $\ell$ の上の素点での $\ell$ 進表現の、 $p$ 進 Hodge 理論による重み。次元と同じ個数の整数の組 | $0$ と $k-1$ |
| Frobenius 重み | 不分岐な素点での Frobenius の固有値の絶対値が $q_v^{w/2}$ となる $w$。全ての固有値で共通の $w$ をもつ表現を**純**という | $k-1$ |
| モジュラー形式の重み | 変換公式 $f(\gamma z)=(cz+d)^kf(z)$ の $k$ | $k$ |

Hodge–Tate 重みの符号は文献によって異なる。ここでは、円分指標の逆が重み $1$ をもつ規約 [[Saha26, §5.1]](/references/#saha26) に従う。代数的な保型表現が**正則**であることは、付随する表現の Hodge–Tate 重みが、埋め込みごとに互いに異なることにあたる。

## Langlands 対応（相互律）の主張

**相互律**: 同型 $\overline{\mathbb Q}_\ell\simeq\mathbb C$ を固定する。 $L$ 代数的な保型表現 $\pi$（必要なら、 $\lvert\det\rvert$ の半整数冪で捻って正規化を合わせる）と幾何的な $\rho$ が、ほとんど全ての $v$ で $A_v(\pi)$ と $\rho(\Phi_v)$ の固有値が一致するという条件で対応する。

保型側に代数性の条件が必要なのは、数体上では、Hecke 固有値が代数的数でないと考えられている保型形式（Laplace 固有値が $1/4+t^2$ で $t\ne0$ の一般の Maass 形式）があり、 $\ell$ 進表現の付随が期待されないためである。

全ての保型表現を含む対応を述べるには、 $G_F$ より大きい群が要る。この仮説上の群 $\mathcal L_F$ を**大域 Langlands 群**という [[Arthur02]](/references/#arthur02)。 $n$ 次元の既約ユニタリ表現が、 $\mathrm{GL}_n$ のユニタリなカスプ保型表現に対応することが期待される。

## Langlands 双対群と関手性

一般の連結簡約群 $G$ では、固有値の代わりに**双対群** $\widehat G$（ $\mathbb C$ 上の簡約群で、 $G$ のルートとコルートを入れ替えたもの）の共役類を使う。

| $G$ | $\widehat G$ |
|---|---|
| $\mathrm{GL}_n$ | $\mathrm{GL}_n(\mathbb C)$ |
| $\mathrm{SL}_n$ | $\mathrm{PGL}_n(\mathbb C)$ |
| $\mathrm{Sp}_{2n}$ | $\mathrm{SO}_{2n+1}(\mathbb C)$ |
| $\mathrm{SO}_{2n+1}$ | $\mathrm{Sp}_{2n}(\mathbb C)$ |

$G$ が分裂しない場合の情報を Galois 群の作用で加えたものが、 $L$ 群 ${}^LG=\widehat G\rtimes G_F$ である。

**L 準同型**（L-homomorphism）とは、 $L$ 群の間の連続な準同型 $u:{}^LG\to{}^LH$ のうち、 $G_F$ への射影と両立し、 $\widehat G$ への制限が代数群の準同型 $\widehat G\to\widehat H$ になるものをいう。

**関手性予想**: $H$ が準分裂とする。 $L$ 準同型 $u:{}^LG\to{}^LH$ があれば、 $G$ の保型表現 $\pi$ に $H$ の保型表現 $\Pi$ が対応し、不分岐な素点で $A_v(\Pi)=u(A_v(\pi))$ となる。例は次のとおりである。

- **対称冪**: $\mathrm{Sym}^m:\mathrm{GL}_2(\mathbb C)\to\mathrm{GL}_{m+1}(\mathbb C)$。全ての $m$ について成り立てば、Ramanujan 予想と Sato–Tate 予想が従う。
- **底変換**: 有限次拡大 $F'/F$ について、 $\rho$ の $G_{F'}$ への制限にあたる操作。
- **保型誘導**: $G_{F'}$ の表現を $G_F$ へ誘導する操作にあたる。

相互律と関手性の関係は、群の表現を $u$ で合成する操作が、Galois 側では自明であることにある。相互律があれば、代数的な $\pi$ についての関手性の多くは相互律から従う。

## 保型 $L$ 関数

カスプ保型表現 $\pi$ の標準 $L$ 関数は、不分岐な素点では次の因子の積である。 $q_v$ は剰余体の位数とする。

$$
L_v(s,\pi)=\prod_{i=1}^n\frac{1}{1-\alpha_{v,i}q_v^{-s}}
$$

- $n=1$ で $\pi$ が自明なら、 $F$ の $\zeta$ 関数（数体では Dedekind $\zeta$ 関数）になる。
- $\pi$ がユニタリなとき、**Ramanujan 予想**は $\lvert\alpha_{v,i}\rvert=1$ を、**Grand Riemann 予想**は完備 $L$ 関数の零点が $\mathop{\mathrm{Re}}s=1/2$ にあることを主張する（[Riemann 予想の種類](/background/riemann-hypotheses/)）。
- 全平面への解析接続と関数等式は、標準 $L$ 関数については証明されている（Godement と Jacquet、1972 年）[[GodementJacquet72]](/references/#godementjacquet72)。カスプ保型表現で極をもつのは、 $n=1$ のときの $F$ の $\zeta$ 関数と、それを平行移動したものだけである。Galois 表現の $L$ 関数の解析接続は、保型性を経由して示すのが基本的な方法である。

逆に、十分に多くの捻りの $L$ 関数がよい解析的性質をもつことから保型性を導く定理を、**逆定理**という。
