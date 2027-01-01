---
title: "Riemann 予想の種類"
---

「Riemann 予想」と呼ばれる命題は、どの $L$ 関数の零点についてのものかで異なる。このノートでは、対象を付けて「ζ の Riemann 予想」のように書く。

## 数体の $L$ 関数についての予想

どれも、対象の $L$ 関数の自明でない零点の実部が全て $1/2$ である、という形をとる（ $L$ 関数は、対称軸が $\mathop{\mathrm{Re}}s=1/2$ になるように正規化する）。

| このノートでの書き方 | 対象 | よく使われる英語名 |
|---|---|---|
| ζ の Riemann 予想 | Riemann $\zeta$ 関数 | Riemann hypothesis（RH） |
| Dirichlet $L$ 関数の Riemann 予想 | $\mathbb Q$ の Dirichlet 指標の $L$ 関数 | generalized Riemann hypothesis（GRH） |
| Dedekind $\zeta$ 関数の Riemann 予想 | 数体 $F$ の $\zeta_F$ | extended Riemann hypothesis（ERH） |
| Hecke $L$ 関数の Riemann 予想 | 数体の Hecke 指標の $L$ 関数 | GRH または ERH |
| Grand Riemann 予想 | 任意の階数 $n$ の保型 $L$ 関数 | grand Riemann hypothesis |

**GRH と ERH は、文献によって指す範囲が違う**。Dirichlet $L$ 関数だけを指すことも、Hecke $L$ 関数や、より一般の $L$ 関数を指すこともある。略称だけでは対象が決まらないので、このノートでは使わない。

包含関係は次のとおりである。矢印の先の予想は、元の予想の特別な場合にあたる。

```mermaid
flowchart LR
  G["Grand Riemann 予想"] --> H["Hecke L 関数<br/>（階数 1）"]
  H --> D["Dirichlet L 関数<br/>（有理数体）"]
  H --> K["Dedekind ζ 関数<br/>（自明な指標）"]
  D --> Z["ζ"]
  K --> Z
```

このほかに、代数多様体の Hasse–Weil $L$ 関数や、純な Galois 表現の $L$ 関数についての Riemann 予想がある。Langlands 対応によって保型 $L$ 関数と一致すれば、Grand Riemann 予想から従う。

## 有限体上の類似

有限体上の代数多様体の合同 $\zeta$ 関数についての命題で、上の予想とは違い、どれも証明されている。

| このノートでの書き方 | 内容 | 証明 |
|---|---|---|
| 有限体上の曲線の Riemann 予想 | 曲線の合同 $\zeta$ 関数の零点の実部が $1/2$ である | 種数 1 は Hasse（1930 年代）、一般の場合は Weil（1940 年代） |
| Weil 予想 | 滑らかで射影的な多様体の合同 $\zeta$ 関数の有理性、関数等式、Riemann 予想の類似など | Riemann 予想の類似は Deligne（1974 年） |

**Weil 予想は、1 つの Riemann 予想の別名ではない**。Riemann 予想の類似は、その一部である。曲線の場合の証明は [Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/) で説明する。

## OpenAI 連作に現れる Riemann 予想

OpenAI 連作では、前提とするものと証明するものを区別する必要がある。

| $L$ 関数 | 論文 | Lean |
|---|---|---|
| $\zeta$ 関数、Dedekind $\zeta$ 関数 | 前提。[[ERH26]](/references/#erh26) から引用する | 前提とせず、証明する |
| ユニタリな Hecke 指標の $L$ 関数 | 証明する [[TensorCurveII26]](/references/#tensorcurveii26) | 証明する |
| $\mathrm{GL}_n$ のカスプ保型表現の標準 $L$ 関数と、対の $L$ 関数（Grand Riemann 予想） | 証明する [[TensorCurveVII26]](/references/#tensorcurvevii26) | 有限個の素点を除いた $L$ 関数について証明する |
| 滑らかで固有な多様体の Hasse–Weil $L$ 関数 | 証明する [[TensorCurveVI26]](/references/#tensorcurvevi26) | 証明する |

主張の詳細は [論文の主張](/claims/papers/) と [Lean コードの主張](/claims/lean-openai/) にある。

[[constantterm26]](/references/#constantterm26) が証明したと主張する範囲は [付録](/constantterm-gln/claims/#証明に現れる-riemann-予想) にある。


