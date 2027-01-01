---
title: "全体の証明戦略"
---

OpenAI 連作のうち、論文 I〜VIII の証明の流れを説明する。 $\mathrm{GL}_n$ の Langlands 対応、Ramanujan 予想、Grand Riemann 予想は、これらの論文で証明される。論文 IX 以降については [Langlands 対応以後の論文の全体像](/proof-overview/after-langlands/) にまとめた。

証明では、まず数論的テンソル曲線 $\mathcal C_F$ と大域 Langlands 群 $Z_F$ を構成し、次に、カスプ保型表現と Galois 表現のそれぞれを $Z_F$ の表現と対応させる。 $Z_F$ の表現は、 $\mathcal C_F$ 上の同変局所系（流れの作用をもつ局所系）とみなせる。[[constantterm26]](/references/#constantterm26) の証明は [constantterm/gln の証明戦略](/constantterm-gln/strategy/) で扱う。

## 論文の依存関係

```mermaid
flowchart TD
  ERH["前提: Dedekind ζ 関数の Riemann 予想、<br/>Artin L 関数の正則性"] --> S
  P["tensor price<br/>テンソルの計算量を測る関数"] --> S["切断の体系と marking（I）"]
  S --> D["切断の次数の公式（I）"]
  D --> C["大域 Langlands 群 Z_F と数論的テンソル曲線（I、III）"]
  D --> H["調和 1 形式の Hilbert 空間（II）"]
  C --> L["Z_F の表現の L 関数の零点（IV）"]
  H --> L
  C --> G["代数的な表現と Galois 表現の対応（V、VI）"]
  L --> G
  G --> V["カスプ保型表現から Z_F の表現へ（VII）"]
  L --> V
  V --> R["Ramanujan 予想、Grand Riemann 予想（VII）"]
  V --> E["Langlands 対応と関手性（VIII）"]
  G --> E
```

図には主な依存関係だけを示した。論文 I は、綜合的数論コホモロジー [[SynCohI26]](/references/#syncohi26) の次数の公式と、楕円曲線の $L$ 関数に関する原稿 [[EllipticRH26]](/references/#ellipticrh26) の結果も使う。

## 段階ごとの内容

| 段階 | 入力 | 出力 | 論文 |
|---|---|---|---|
| 1. 切断の体系 | 素数 2 での条件を満たす tensor price | 全ての素点で評価できる「束」の圏。階数と次数は実数値 | I §2–§8 |
| 2. 次数の公式 | 零点の条件をつけた切断の空間 | 表現ごとの重複度 $m_\rho(t)$。0 以上の整数 | I §9–§15 |
| 3. 数論的テンソル曲線 | 次数の公式と、素数での切断の一致 | 群 $Z_F$、閉軌道、 $\mathcal C_F$ | I §16–§23 |
| 4. 局所 Langlands 群 | 素点の近くでの切断の長さ | 固定群 $W_{F_v}\times\mathrm{SU}(2)$ | III |
| 5. 調和形式 | 楕円曲線のベクトル束から arithmetic bundle への関手 | Hilbert 空間 $\mathcal H$ と、流れのユニタリな作用 | II |
| 6. 零点 | $Z_F$ のユニタリ表現 $V$ | $L$ 関数の零点と調和形式の対応 | IV |
| 7. カスプ保型表現 | $\mathrm{GL}_n$ のカスプ形式 | $Z_F$ の $n$ 次元ユニタリ表現 | VII |
| 8. 逆対応 | $Z_F$ の既約ユニタリ表現 | 対応するカスプ保型表現 | VIII |
| 9. Galois 表現 | 幾何的な $\ell$ 進表現 | 代数的な $Z_F$ の表現。逆対応も構成する | V、VI |

1 から 4 は [数論的テンソル曲線の構成](/arithmetic-tensor-curve/construction/) と [局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/)、5 と 6 は [調和形式と零点](/arithmetic-tensor-curve/harmonic-forms/)、7 と 8 は [カスプ形式と Langlands 対応](/langlands-correspondence/cusp-forms/)、9 は [Galois 表現と同変局所系の対応](/langlands-correspondence/galois-representations/) で説明する。

## 有限体上の曲線の場合との比較

| 有限体上の曲線 | OpenAI 連作 |
|---|---|
| 曲線、積、Frobenius | 段階 1–3。数論的テンソル曲線は、切断から作る |
| Weil の証明（曲線の Riemann 予想） | 段階 2 と 5。ただし Dedekind $\zeta$ 関数の場合は前提にする |
| Deligne の証明（一般の係数） | 段階 2 と 6。ユニタリな表現を係数にする。零点の位置は段階 2 で決まり、段階 6 で、分岐素点と無限素点の因子も含む $L$ 関数に広げる |
| Drinfeld と L. Lafforgue の証明（Langlands 対応） | 段階 7 と 8。shtuka のモジュライの代わりに、格子の変形の列と切断の交点数を使う |

段階 2 では、零点の条件をつけた切断の空間の次元を評価する。有限体上の曲線に対する証明の中では Stepanov–Bombieri の方法に近く、論文 I もこの方法から着想を得たと述べている [[TensorCurveI26, §1.4]](/references/#tensorcurvei26)。

## 証明の前提

OpenAI 連作は、Dedekind $\zeta$ 関数の Riemann 予想と Artin $L$ 関数の正則性を、別の原稿の結果として引用する。これらは論文 I で切断の体系と次数の公式を作るときに使われ、その結果として、 $\mathrm{GL}_n$ のカスプ保型表現の $L$ 関数の Riemann 予想が得られる。零点の位置を仮定するのは、 $\zeta$ 関数と Artin 表現の $L$ 関数だけである（[2026 年に発表された ζ の Riemann 予想の証明](/background/proofs-of-rh-2026/)）。

前提となる原稿は OpenAI 連作を引用していない。ただし、論文 I が使う楕円曲線の原稿 [[EllipticRH26]](/references/#ellipticrh26) は [[BSD26]](/references/#bsd26) と互いに引用し合っており、両者の証明が循環していないかどうかは確認されていない。OpenAI 連作の Lean コードは、 $\zeta$ 関数の Riemann 予想も独自に証明する（[論文と Lean コードの証明方法の違い](/claims/lean-openai/#論文と-lean-コードの証明方法の違い)）。

## Galois 表現との対応の証明

代数的な $Z_F$ の表現と幾何的な $\ell$ 進表現の対応（論文 VI）は、カスプ保型表現を使わずに証明される。カスプ保型表現との対応（論文 VII、VIII）の証明では、この結果が使われる。

- **Galois 表現から同変局所系へ**: Frobenius の固有値の絶対値と半単純性を示した後（論文 V）、Frobenius の跡を、数論的テンソル曲線の 2 点での切断の比較によって、 $K_F$ の指標として実現する。
- **同変局所系から Galois 表現へ**: 素数での跡の代数性と高さの評価を示し、 $\ell$ 進の補間で Galois 群上の連続関数を作る。この関数を既約な Galois 表現の跡に分解し、各成分が幾何的であることを示す。

どちらの証明も、カスプ保型表現との対応を使わない [[TensorCurveGuide26, §2.4]](/references/#tensorcurveguide26)。志村多様体のコホモロジーや、Taylor–Wiles の方法による保型性の持ち上げも、論文 V と VI には現れない。



