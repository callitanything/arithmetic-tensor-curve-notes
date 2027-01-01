---
title: "記号と用語: 数論的テンソル曲線"
---

数論的テンソル曲線の構成と、Langlands 対応のノートで使う記号をまとめる。共通の記号は [記号表](/notation/) にある。

## 記号

| 記号 | 意味 |
|---|---|
| $\mathcal C_F$ | 数体 $F$ の数論的テンソル曲線（arithmetic tensor curve）。商スタック $[K_F\backslash Y]$ |
| $Y$ | 点の前層。全ての数体に共通 |
| $Z=\mathbb R\times K$ | $Y$ に作用する群。 $\mathbb R$ の作用を流れという。 $K$ はコンパクト群 |
| $\gamma$ | 全射 $K\to G_{\mathbb Q}$ |
| $K_F$ | $G_F$ の、 $\gamma$ による逆像 |
| $Z_F$ | $\mathbb R\times K_F$。大域 Langlands 群になる |
| $\phi_x$ | 流れによって、点を時間 $x$ だけ動かす写像 |
| $X_v$ | $Y$ の点のうち、 $\mathbb Q$ の素点 $v$ に対応するもの全体。 $Z$ の 1 つの軌道になる |
| $D_v$ | $F$ の素点 $v$ に対応する点の、 $Z_F$ の中での固定群 |
| $\mathrm{WD}_v(V)$ | $\ell$ 進表現 $V$ の、有限素点 $v$ での Weil–Deligne 表現の空間 |
| $I_v$ | $v$ での惰性群 |
| $h_v$、 $h_p$ | 閉軌道を 1 周した後、出発点に戻すために作用させる $K_F$、 $K$ の元 |
| $z_v$ | 有限素点 $v$ の閉軌道を 1 周して出発点に戻す元 $(\log q_v,h_v)\in Z_F$。原稿では first return と呼ぶ |
| $\mathrm{Fr}_v$ | $v$ での数論的 Frobenius の持ち上げ。 $\Phi_v$（幾何的 Frobenius）の逆にあたる |
| $V$ | $Z_F$ の有限次元表現。 $\mathcal C_F$ 上の同変局所系（流れの作用をもつ局所系）と同じものである |
| $\Lambda(V,s)$ | $V$ の完備 $L$ 関数 |
| $\mathcal H$ | $Y$ 上の調和 1 形式の Hilbert 空間 |
| $H^j_F(V)$ | $V$ に係数をもつ $j$ 次の調和形式の空間 |
| $m_\rho(t)$ | $K$ の既約表現 $\rho$ と周波数 $t$ についての重複度 |
| $\mathbb C(1)$ | $x\in\mathbb R$ が $e^x$ 倍で作用する 1 次元の表現（Tate 捻り） |

$\mathcal C_F$、 $V$ などは、原稿の記号と同じである。ただし、原稿は $\mathbb C(1)$ を $T$ と書く。また、原稿の $\Phi_v$ は数論的 Frobenius の持ち上げを表し、このノートの $\mathrm{Fr}_v$ にあたる。

## 原語のまま使う用語

| 用語 | 意味 |
|---|---|
| tensor price | Euclid 空間の点に添字を置いたテンソルの、計算量を測る関数 |
| admissible | tensor price が満たすべき、素数 2 での条件 |
| arithmetic bundle | 曲線上のベクトル束にあたる対象。階数と次数が実数値をとる |
| marking | 切断の空間に、コンパクト Lie 群のラベルをつけること |
| gallery | 格子の変形を並べた列 |

**同変局所系**は、 $Z_F$ の有限次元表現が定める、流れの作用をもつ $\mathcal C_F$ 上の局所系を指す、このノートの独自用語である。OpenAI 連作では、 $Z_F$ の有限次元表現を coefficient と呼ぶ。

原稿は、 $Y$ の点を position、 $Y$ を presheaf of positions と呼ぶ。このノートでは「点」「点の前層」と書く。
