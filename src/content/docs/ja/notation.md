---
title: "記号表"
---

全体で共通の記号と、文脈によって意味が変わる記号を示す。[[constantterm26]](/references/#constantterm26) の Lean の識別子は [付録の記号表](/constantterm-gln/notation/) にある。

## 全体で共通の記号

### 体と Galois 群

| 記号 | 意味 |
|---|---|
| $F$ | 大域体。数体、または有限体上の曲線の関数体 |
| $F'/F$ | $F$ の有限次拡大 |
| $E$ | 楕円曲線 |
| $\overline F$ | $F$ の代数閉包 |
| $G_F$ | $F$ の絶対 Galois 群 $\mathrm{Gal}(\overline F/F)$ |
| $v$ | $F$ の素点 |
| $\mathcal O_v$ | 有限素点 $v$ での整数環 |
| $q_v$ | 有限素点 $v$ での剰余体の位数 |
| $\mathbb A_F$ | $F$ のアデール環 |
| $\mathbb O$ | 関数体の整アデール環 |
| $\mathbb F_q$ | 位数 $q$ の有限体 |
| $W_K$ | 局所体 $K$ の Weil 群 |

### 群と双対群

| 記号 | 意味 |
|---|---|
| $G$、 $H$ | 連結簡約群 |
| $\widehat G$ | $G$ の Langlands 双対群 |
| ${}^LG$ | $G$ の $L$ 群 $\widehat G\rtimes G_F$ |
| $u$ | $L$ 準同型 |
| $\mathcal L_F$ | 大域 Langlands 群（仮説上の群） |

### 保型表現と Galois 表現

| 記号 | 意味 |
|---|---|
| $\pi$ | $\mathrm{GL}_n(\mathbb A_F)$ または $G(\mathbb A_F)$ の保型表現。 $\pi_v$ は $v$ での局所成分 |
| $\Pi$ | isobaric 和、または関手性で移した先の保型表現 |
| $\boxplus$ | isobaric 和をとる演算 |
| $A_v(\pi)$ | 不分岐な $v$ での Satake パラメータ（重複集合または共役類） |
| $\alpha_{v,i}$ | $A_v(\pi)$ の元 |
| $\rho$ | Galois 表現。主に $\ell$ 進表現 |
| $\overline\rho$ | $\rho$ の剰余表現（mod $\ell$ 表現） |
| $\Phi_v$ | $v$ での幾何的 Frobenius |
| $\iota$ | 固定した体の同型 $\overline{\mathbb Q}_\ell\simeq\mathbb C$ |
| $\chi_\ell$ | $\ell$ 進円分指標。整係数と $p$ 進のノートでは $\varepsilon$ と書く |
| $(r,N)$ | Weil–Deligne 表現。 $N$ は冪零作用素 |
| $\rho_{E,p}$、 $\rho_{f,p}$ | 楕円曲線 $E$、固有形式 $f$ に付随する $p$ 進表現 |

### 曲線上の束と層

| 記号 | 意味 |
|---|---|
| $X$ | 有限体または複素数体上の、滑らかで射影的な曲線 |
| $\mathrm{Bun}_G$、 $\mathrm{Bun}_n$ | $X$ 上の $G$ 束、階数 $n$ のベクトル束のモジュライ |
| $\mathrm{LocSys}_{\widehat G}$ | $\widehat G$ 局所系のモジュライ |
| $\mathrm{Loc}_G(M)$ | 3 次元多様体 $M$ 上の $G$ 局所系のモジュライスタック |
| $\varphi_G$ | $\mathrm{Loc}_G(M)$ 上の DT 層 |
| $\mathrm{Sk}_{G,q}(M)$ | $M$ の、群 $G$ についての skein 加群 |
| $\mathrm{Gr}_G$ | アフィン Grassmannian $G((t))/G[[t]]$ |
| $\mathrm{Sht}_m$ | $m$ 本の leg をもつ shtuka のモジュライ |
| $\mathcal E$ | ベクトル束 |
| $\mathcal F$、 $\mathcal F_\sigma$ | $\mathrm{Bun}_G$ 上の層、 $\sigma$ を固有値とする Hecke 固有層 |
| $\mathbb H_V$ | $\widehat G$ の表現 $V$ に対応する Hecke 関手 |

### 数論的テンソル曲線

OpenAI 連作だけで使う記号は [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) にある。

| 記号 | 意味 |
|---|---|
| $\mathcal C_F$ | 数体 $F$ の数論的テンソル曲線（arithmetic tensor curve）。商スタック $[K_F\backslash Y]$ |
| $K_F$ | $G_F$ への全射をもつコンパクト群 |
| $Z_F$ | $\mathbb R\times K_F$。大域 Langlands 群 $\mathcal L_F$ の役割をする |

## 文脈によって意味が変わる記号

| 記号 | 意味 | 使用箇所 |
|---|---|---|
| $F$ | 大域体 | 全体 |
| | $F_S$ の形で、 $S$ の側に作用する Frobenius | [shtuka](/background/shtukas/) |
| | 配置されたテンソルを測る汎関数 | [2026 年 11 月以降](/history/since-2026-11/) |
| $G$ | 簡約群 | 全体 |
| | $G_F$ の形で、絶対 Galois 群 | 全体 |
| $K$ | 局所体 | [局所体](/history/local-fields/) |
| | $K$、 $K_F$ の形で、数論的テンソル曲線のコンパクト群 | [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) |
| $D$ | $Z_F\to W_F$ の核 | [大域 Langlands 群](/langlands-correspondence/global-langlands-group/) |
| | $D_v$ の形で、素点 $v$ に対応する点の固定群 | [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) |
| | de Rham 空間（ $B$ は Betti 空間） | [数論的テンソル曲線の周期](/periods/periods-of-the-curve/) |
| $Y$ | 点の前層 | [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) |
| $\gamma$、 $l(\gamma)$ | 流れの閉軌道と、その長さ | [Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/) |
| | $\gamma$ だけで、Euler 定数 | [Euler 定数](/periods/euler-constant/) |
| $h$ | 重複度の公式の重み | [F4 型と E 型の群](/reductive-groups/exceptional-groups/) |
| $\xi$ | 緩増加からのずれを表す Lie 環の元 | [一般の簡約群の緩増加性](/reductive-groups/temperedness/) |
| $\psi$、 $S_\psi$ | Arthur パラメータと、その中心化群から作る有限群 | [関手性と重複度](/reductive-groups/functoriality-and-multiplicity/) |
| $\phi$ | 楕円カスプ固有形式 | [関手性と重複度](/reductive-groups/functoriality-and-multiplicity/) |
| | Euler の関数 | [整数点の個数](/reductive-groups/poisson-summation/) |
| $\lambda_d$、 $J_{U,d}$ | $L$ 関数を主要項で割り、対数をとったものの展開係数。 $\lambda_d$ は $p$ 進、 $J_{U,d}$ は複素数 | [Euler 定数](/periods/euler-constant/)、[p 進 L 関数の展開係数](/periods/p-adic-coefficients/) |
| $M$ | $\mathcal C_F$ の周期が生成する体 | [数論的テンソル曲線の周期](/periods/periods-of-the-curve/) |
| | Levi 部分群 | [F4 型と E 型の群](/reductive-groups/exceptional-groups/) |
| $J$ | $p$ 進体上の簡約群の有理点の群 | [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) |
| $\tau$ | 惰性群の生成元 | [結び目と素数の類似](/background/knots-and-primes/) |
| | von Neumann 環の跡 | [Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/) |
| $c$ | 量子幾何学的 Langlands 予想のレベル | [幾何学的](/history/geometric/) |
| $S$ | 有限体上のスキーム（shtuka の族の底） | [shtuka](/background/shtukas/) |
| | 分岐を許す素点の有限集合 | [モチーフ](/background/motives-and-fontaine-mazur/) |
| | 整数点を数える 4 次超曲面 | [整数点の個数](/reductive-groups/poisson-summation/) |
| $X$ | 曲線 | [shtuka](/background/shtukas/)、[束と Hecke modification](/background/bundles-and-hecke/) |
| | 数体上の滑らかで射影的な多様体 | [モチーフ](/background/motives-and-fontaine-mazur/) |
| | $X_U$ の形で、 $\mathrm{GL}_n$ の局所対称空間。志村多様体は $Y_U$ | [局所対称空間](/integral-and-p-adic/locally-symmetric-spaces/)、[志村多様体](/integral-and-p-adic/shimura-varieties/) |
| | 固有多項式の変数 | [constantterm/gln の主張](/constantterm-gln/claims/) の式 (1) |
| $\mathcal X_K$、 $\mathcal X_S$ | $p$ 進体 $K$ の Galois 表現のスタック、 $S$ の外で不分岐な大域 Galois 表現のスタック | [p 進係数の局所対応](/integral-and-p-adic/local-correspondence/) |
| $T$ | $T_p$ の形で Hecke 作用素、単独で Hecke 環 | [保型表現と Galois 表現](/background/automorphic-and-galois/)、[Taylor–Wiles の方法](/background/taylor-wiles/) |
| $N$ | Weil–Deligne 表現の冪零作用素 | [局所体](/history/local-fields/) |
| | Taylor–Wiles 素数の合同の深さ（ $q\equiv1\pmod{p^N}$ ） | [Taylor–Wiles の方法](/background/taylor-wiles/) |
| | パラメータの共役類の個数、または階数の上限 | [F4 型と E 型の群](/reductive-groups/exceptional-groups/)、[整数点の個数](/reductive-groups/poisson-summation/) |
| $q$ | 有限体の位数 | 関数体と shtuka のファイル |
| | skein 加群の量子パラメータ | [3 次元多様体](/history/three-manifolds/) |
| | $q$ 展開の変数、または Taylor–Wiles 素数 | [保型表現と Galois 表現](/background/automorphic-and-galois/)、[Taylor–Wiles の方法](/background/taylor-wiles/) |
| $W$ | $W_K$ の形で Weil 群、 $W(k)$ の形で Witt ベクトルの環 | [局所体](/history/local-fields/)、[Taylor–Wiles の方法](/background/taylor-wiles/) |
| $k$ | モジュラー形式の重み | [重みの種類](/background/automorphic-and-galois/#重みの種類) |
| | 代数閉体、または剰余体 | [shtuka](/background/shtukas/)、[モチーフ](/background/motives-and-fontaine-mazur/) |
| $\sigma$ | $\widehat G$ 局所系、または Galois パラメータ | 関数体と幾何学的 Langlands 予想のファイル |
| $r$ | Weil–Deligne 表現の $r$、leg の数、modification の型、Dynkin 図形の辺の重複度の最大値など | ファイルごとに定義する |

### 係数の素数の書き方

$\ell$ 進表現の係数の素数は、ふつう $\ell$ と書く。[Taylor–Wiles の方法](/background/taylor-wiles/) では文献の慣例に合わせて $p$ と書き、 $\ell$ は Frobenius を考える素数を表す。

| | 係数の素数 | Frobenius を考える素数 |
|---|---|---|
| 通常 | $\ell$ | $p$ または $v$ |
| Taylor–Wiles の方法 | $p$ | $\ell$ |
