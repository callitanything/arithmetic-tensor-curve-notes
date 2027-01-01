---
title: "記号と用語: 表現の拡大、高さ、幾何的起源"
---

論文 IX〜XVIII のノートで使う記号をまとめる。ノート全体で共通の記号は [記号表](/notation/)、 $\mathcal C_F$ と大域 Langlands 群 $Z_F$ に関する記号は [記号と用語: 数論的テンソル曲線](/arithmetic-tensor-curve/notation/) にある。

## 記号

| 記号 | 意味 |
|---|---|
| $U$ | $G_F$ の幾何的な $\ell$ 進表現 |
| $U^!$ | $U^\vee(1)$。 $U$ の双対を円分指標でひねったもの |
| $R_F(U)$ | $U$ に対応する $Z_F$ の複素表現（[Galois 表現と同変局所系の対応](/langlands-correspondence/galois-representations/)） |
| $L(U,s)$ | $U$ の $L$ 関数。有限素点だけの積で、幾何的 Frobenius を使う |
| $H^1_f(F,U)$ | Bloch–Kato の Selmer 群 |
| $H^1_F(R)_0$ | $R$ を係数とする調和 1 形式のうち、流れで動かないものの空間 |
| $c_P$ | 有理点 $P$ の Kummer 類を表すコサイクル |
| $\omega_P$ | $c_P$ に対応する、 $\mathcal C_F$ 上の調和 1 形式 |
| $u_P$ | 論文 XIV の方法で正規化した、 $P$ に対応する調和 1 形式。 $\omega_P$ を $u_P$ にとることができる |
| $\hat h_L$ | 対称で豊富な直線束 $L$ についての Néron–Tate の高さ |
| $S$ | $F$ の有限素点の有限集合。1 形式が留数をもつことを許す素点 |
| $\mathcal V$、 $\theta$ | $\mathcal C_F$ 上の Higgs 束の、束と Higgs 場 |
| $\Xi_S$ | Higgs 場が値をとる、1 形式の層 |

## Frobenius 重みの符号

論文 IX 以降は、幾何的 Frobenius による重みを使う。論文 V と VI は数論的 Frobenius を使うので、[Galois 表現のノート](/langlands-correspondence/galois-representations/#符号の規約)の $w$ とは符号が逆になる。

| 表現 | 幾何的 Frobenius による重み（論文 IX〜XVIII のノート） | 数論的 Frobenius による重み（論文 V、VI） |
|---|---|---|
| 円分指標 $\mathbb Q_\ell(1)$ | $-2$ | 2 |
| アーベル多様体 $A$ の Tate 加群 $V_\ell A$ | $-1$ | 1 |
| $H^i_{\text{ét}}(X_{\overline F},\overline{\mathbb Q}_\ell)$ | $i$ | $-i$ |

幾何的 Frobenius による重みが $w$ の表現 $U$ では、 $x\in\mathbb R$ は $R_F(U)$ に $e^{-wx/2}$ 倍で作用する。例えば $\mathbb Q_\ell(1)$ では $w=-2$ なので、 $e^x$ 倍になる。


