---
title: "数論的テンソル曲線のユーザーガイド"
---

数論的テンソル曲線（arithmetic tensor curve） $\mathcal C_F$ を数論に応用する読者のために、数論的対象との対応、応用例、未解決問題、注意事項をまとめる。構成と証明は扱わない。

ここでは、主に保型表現と Galois 表現を結びつける道具として $\mathcal C_F$ を使う。 $\mathcal C_F$ を数体の底空間とみなし、その上で代数幾何や層の理論を展開する構想は、[数論的テンソル曲線を底空間とする数論の展望](/introduction/outlook/) で扱う。

ここに挙げる結果は、OpenAI 連作の論文が証明を主張しているものである。2027-01-01 の時点で、査読や専門家による検証の報告はない。引用する場合は、OpenAI 連作を仮定した結論であることを明記する必要がある。

## 基本的な使い方

$\mathcal C_F$ には、**大域 Langlands 群** $Z_F=\mathbb R\times K_F$ が付随する。大域 Langlands 群とは、その表現が保型表現と対応する群で、以前から存在が予想されていた。 $K_F$ はコンパクト群であり、絶対 Galois 群 $G_F$ への全射をもつ。 $Z_F$ の有限次元表現は、 $\mathcal C_F$ 上の同変局所系（流れの作用をもつ局所系）を定める。

保型表現や Galois 表現を $Z_F$ の表現に置き換えると、テンソル積や誘導などの構成を、群の表現論の範囲で行える。その結果を再び保型表現や Galois 表現に翻訳する。 $L$ 関数の零点と極は、 $\mathcal C_F$ 上の調和形式から求まる。

```mermaid
flowchart TD
  A["カスプ保型表現、Galois 表現、<br/>多様体のコホモロジー"] -->|"Langlands 対応など"| V["大域 Langlands 群 Z_F の表現"]
  V -->|"テンソル積、制限、誘導、分解"| W["大域 Langlands 群 Z_F の別の表現"]
  W -->|"Langlands 対応など"| B["保型表現、Galois 表現"]
  W -->|"調和形式"| L["L 関数の零点と極"]
```

$\mathcal C_F$ の構成は、tensor price と呼ばれる補助的なデータに依存する。応用で $\mathcal C_F$ のどの構造を使うかによって、結論が tensor price に依存するかどうかも変わる。

| 構造 | 主な応用 | tensor price への依存 | 参照先 |
|---|---|---|---|
| 大域 Langlands 群 $Z_F$ とその表現 | Langlands 対応、関手性、Frobenius の等分布 | なし。Weil 群への全射 $Z_F\to W_F$ も含めて、同型を除いて一意に定まる | [カスプ形式](/langlands-correspondence/cusp-forms/)、[Galois 表現](/langlands-correspondence/galois-representations/)、[大域 Langlands 群](/langlands-correspondence/global-langlands-group/) |
| 調和形式と流れ | $L$ 関数の零点と極、有理点の高さ | 零点の位数と、高さの内積は依存しない | [調和形式](/arithmetic-tensor-curve/harmonic-forms/)、[Selmer 群](/extensions-and-selmer-groups/selmer-groups/)、[有理点の高さ](/heights-and-special-values/heights/) |
| Higgs 束と対数的接続 | 半単純でない Galois 表現、表現の拡大 | tensor price を変えても圏は同値である。圏同値が全ての構造を同時に保つかどうかは未解決 | [Higgs 束と表現の拡大](/extensions-and-selmer-groups/higgs-bundles/) |
| 切断とその階数、次数 | 上の 3 つの構造に関する定理の証明 | あり | [構成](/arithmetic-tensor-curve/construction/) |

多くの応用では、 $Z_F$ の表現と調和形式だけで十分であり、 $\mathcal C_F$ の点や切断は必要ない。その場合は、次の対応表を認めて使えばよい。

## 対応表

定理の一覧は [論文で主張されている定理](/claims/papers/#定理の一覧) にある。

### 大域 Langlands 群の表現に対応する対象

| 数論的対象 | 大域 Langlands 群 $Z_F$ の表現 | 出典 |
|---|---|---|
| Artin 表現 | $Z_F\to K_F\to G_F$ による引き戻し | 構成から従う |
| ユニタリな Hecke 指標 $\chi$ | 全射 $Z_F\to F^\times\backslash\mathbb A_F^\times$ による $\chi^{-1}$ の引き戻し（次の行の $n=1$ の場合） | [[TensorCurveI26, 定理 23.1]](/references/#tensorcurvei26)、[[TensorCurveGuide26, §2.2]](/references/#tensorcurveguide26) |
| $\mathrm{GL}_n(\mathbb A_F)$ のユニタリなカスプ保型表現 $\pi$ | $n$ 次元既約ユニタリ表現 $V_\pi$（一対一対応） | [[TensorCurveVIII26, 定理 1.1、1.2]](/references/#tensorcurveviii26) |
| 半単純で幾何的な $\ell$ 進 Galois 表現 | 代数的な表現（一対一対応） | [[TensorCurveVI26, 定理 1.1]](/references/#tensorcurvevi26) |
| 固有かつ滑らかな多様体の $i$ 次コホモロジー | 双対の半単純化に対応する代数的な表現 | [[TensorCurveVI26, 定理 1.1、系 113.3]](/references/#tensorcurvevi26) |

$Z_F$ の表現が代数的であるとは、各無限素点の固定群に含まれる $\mathbb C^\times$ への制限が、 $z^a\bar z^b$（ $a,b\in\mathbb Z$ ）の形の指標の直和になることをいう。

カスプ保型表現 $\pi$ の性質は、次のように $V_\pi$ に反映される [[TensorCurveVIII26, 定理 1.1、1.2]](/references/#tensorcurveviii26)。 $z_v\in Z_F$ は、有限素点 $v$ の閉軌道を 1 周して出発点に戻す元とする。

| カスプ保型表現 $\pi$ | 大域 Langlands 群 $Z_F$ の表現 $V_\pi$ |
|---|---|
| 不分岐素点 $v$ での Satake パラメータ | $V_\pi(z_v)$ の固有値 |
| 有限素点 $v$ で不分岐 | $v$ の固定群に含まれる惰性群と $\mathrm{SU}(2)$ が自明に作用する |
| 無限素点に共通の正のスカラーが自明に作用する | $\mathbb R\subset Z_F$ が自明に作用する |
| 中心指標 | $\det V_\pi$ |
| 完備 $L$ 関数 $\Lambda_\pi(s)$ | $\Lambda(V_\pi,s)$ |

### 調和形式や Higgs 束に対応する対象

次の対象を扱うには、 $Z_F$ の表現に加えて、 $\mathcal C_F$ 上の調和形式や Higgs 束が必要になる。

| 数論的対象 | $\mathcal C_F$ 上の対象 | 出典 |
|---|---|---|
| 幾何的な Galois 表現（半単純とは限らない） | Higgs 束、対数的接続 | [[TensorCurveXIII26, 定理 1.2]](/references/#tensorcurvexiii26) |
| 重み $-1$ の半単純で幾何的な Galois 表現の Selmer 群 | 対応する代数的な表現を係数とする、流れで不変な調和 1 形式の空間（次元が等しい） | [[TensorCurveIX26, 定理 1.1]](/references/#tensorcurveix26)、[[TensorCurveXII26, 定理 1.1]](/references/#tensorcurvexii26) |
| アーベル多様体 $A$ の有理点 | $A$ の 1 次ホモロジーを係数とする、流れで不変な調和 1 形式 | [[TensorCurveXIV26, 定理 1.1]](/references/#tensorcurvexiv26) |

### 大域 Langlands 群の表現の不変量

$V$ を $Z_F$ の有限次元ユニタリ表現とする。

| 不変量 | 計算方法 | 出典 |
|---|---|---|
| 素点 $v$ での局所パラメータ、 $L$ 因子、導手 | $V$ を $v$ の固定群（局所 Langlands 群）に制限する | [[TensorCurveIII26, 定理 1.1、1.2]](/references/#tensorcurveiii26)、[[TensorCurveVIII26, 定理 1.1]](/references/#tensorcurveviii26) |
| 完備 $L$ 関数 $\Lambda(V,s)$ の $s=s_0$ での零点の位数 | $V^\vee$ 係数の調和 1 形式のうち、時間 $x$ の流れが $e^{s_0x}$ 倍で作用する部分の次元を求める | [[TensorCurveIV26, 定理 1.1]](/references/#tensorcurveiv26) |
| $\Lambda(V,s)$ の $s=1$ での極の位数（ $\mathbb R$ が自明に作用する場合） | 不変部分空間 $V^{K_F}$ の次元を求める | [[TensorCurveIV26, 定理 1.1]](/references/#tensorcurveiv26) |
| $\mathrm{tr}V(z_v)$ の平均（ $\mathbb R$ が自明に作用する場合） | $V$ の指標を $K_F$ 上で Haar 積分する。平均は、有限素点を $q_v$ の小さい順に並べてとる | [[TensorCurveX26, 補題 4.2]](/references/#tensorcurvex26) |

$\Lambda(V,s)$ の零点の実部は全て $1/2$ である [[TensorCurveIV26, 定理 1.1]](/references/#tensorcurveiv26)。また、 $V$ のテンソル積、対称冪、有限次拡大への制限、誘導は、それぞれ保型表現の対応する操作と一致する [[TensorCurveVIII26, 定理 1.3]](/references/#tensorcurveviii26)。

## 応用例

対応表の定理から短い議論で導ける例を 2 つ挙げる。

### Satake パラメータの和が異なる素数の密度

$\pi$ と $\pi'$ を、 $\mathrm{GL}_n(\mathbb A_{\mathbb Q})$ の同型でないユニタリなカスプ保型表現とし、どちらにも無限素点の正のスカラーが自明に作用すると仮定する。不分岐な素数 $p$ での Satake パラメータの和を、それぞれ $a_p$、 $a'_p$ とする。このとき、 $a_p\ne a'_p$ となる素数の自然密度は $1/(2n^2)$ 以上である。

1. $V=V_\pi$、 $V'=V_{\pi'}$ とおく。仮定から $\mathbb R$ は自明に作用するので、 $V$ と $V'$ は $K_{\mathbb Q}$ の同型でない既約表現である。また、 $a_p=\mathrm{tr}V(z_p)$、 $a'_p=\mathrm{tr}V'(z_p)$ が成り立つ。
2. 跡の平均は Haar 積分に等しいので、指標の直交関係から、 $\lvert a_p-a'_p\rvert^2$ の平均は $1+1=2$ である。
3. $V$ と $V'$ はユニタリなので、 $\lvert a_p-a'_p\rvert\le2n$ である。したがって、 $a_p\ne a'_p$ となる素数の密度は $2/(2n)^2=1/(2n^2)$ 以上である。

$n=2$ のときの下界 $1/8$ は、Ramakrishnan が 1994 年に $\mathrm{GL}_2$ に対して示した値と同じである。 手順 3 の不等式は Ramanujan 予想から従う評価で、ここでは $V$ と $V'$ のユニタリ性から得られる。

### レベル 1 の Maass 形式の Sato–Tate 分布

$\pi$ を、レベル 1 の Maass カスプ形式で、Hecke 固有形式であるものが定める $\mathrm{GL}_2(\mathbb A_{\mathbb Q})$ の保型表現とし、素数 $p$ での Satake パラメータの和を $a_p$ とする。 $\pi$ に対応する Galois 表現は知られていないが、Galois 群の代わりに $K_{\mathbb Q}$ の像を調べることで、 $a_p$ が Sato–Tate 分布に従うことを示せる。

1. $V=V_\pi$ は 2 次元既約ユニタリ表現である。 $\pi$ の中心指標は自明なので、 $\det V$ と $\mathbb R$ の作用は自明である。したがって、 $V$ の像 $G$ は $\mathrm{SU}(2)$ の閉部分群になる。
2. $\mathrm{SU}(2)$ の閉部分群のうち、 $\mathbb C^2$ に既約に作用するものは、 $\mathrm{SU}(2)$ 全体、極大トーラスの正規化群、または有限群である。
3. $G$ の単位元の連結成分を $G^\circ$ とすると、有限群への全射 $K_{\mathbb Q}\to G/G^\circ$ が得られる。 $K_{\mathbb Q}$ の有限商は $G_{\mathbb Q}$ の商なので [[TensorCurveVI26, 定理 82.1]](/references/#tensorcurvevi26)、この全射は $\mathbb Q$ の有限次 Galois 拡大を定める。 $\pi$ は全ての素数 $p$ で不分岐なので、 $p$ の固定群に含まれる惰性群は $V$ に自明に作用する。この惰性群の $G_{\mathbb Q}$ での像は $p$ の惰性群だから、拡大は全ての素数で不分岐である。Minkowski の定理により、そのような拡大は $\mathbb Q$ だけである。
4. したがって $G$ は連結であり、手順 2 から $G=\mathrm{SU}(2)$ となる。素数を小さい順に並べると、 $V(z_p)$ の共役類は $\mathrm{SU}(2)$ の Haar 測度について等分布する。その跡 $a_p$ の分布が Sato–Tate 分布である。

## 証明の状況

### 保型表現、Galois 表現、 $L$ 関数

| 主題 | OpenAI 連作の結果 | 未解決問題 |
|---|---|---|
| $\mathrm{GL}_n$ の Langlands 対応 | 任意の数体と任意の $n$ で成り立ち、全ての素点で局所パラメータと両立する | — |
| 一般の簡約群の関手性 | 任意の連結簡約群から、双対群の単純因子が A〜D 型または $G_2$ 型の準分裂群への移送。分裂型の $F_4$ への移送は、条件付きで成り立つ | $F_4$ 型の群への移送の残りの場合と、 $E$ 型の群への移送 |
| $L$ 関数の零点 | 実部は $1/2$ である | 虚部の分布、 $\zeta$ 関数などの零点の単純性 |
| Galois 表現の幾何的起源 | Hodge–Tate 重みが 0 と 1 の場合など | 一般の Fontaine–Mazur 予想 |
| Selmer 群の次元 | 重み $-1$ では、 $L$ 関数の中心での零点の位数に等しい。一般の重みでは、Selmer 群の次元から不変部分の次元を引いた値が、Tate 双対の $L$ 関数の $s=0$ での位数に等しい [[TensorCurveXIII26, 定理 1.1]](/references/#tensorcurvexiii26) | 与えられた多様体の代数的サイクルによる Selmer 群の生成 |
| $\mathcal C_F$ から得られる[周期](/periods/periods-of-the-curve/) | 代数多様体から得られる対象では、tensor price に依存しない | 一般の対象での、tensor price への依存の有無 |

零点の虚部の分布と単純性に関する主張は、OpenAI 連作には見当たらない。調和形式の理論では、零点の位数は固有空間の次元に等しいが、この次元が 1 以下であることは導かれない。一般の $L$ 関数には多重零点があり、階数 2 以上の楕円曲線の $L$ 関数は中心で 2 位以上の零点をもつ。

### 数論的テンソル曲線の性質

| 問題 | 状況 |
|---|---|
| $\mathcal C_F$ は、流れ、切断、次数も含めて tensor price に依存しないか | 未解決 [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26) |
| 有限素点の局所 Langlands 群の埋め込みは、共役を除いて tensor price に依存しないか | 部分的に解決 [[TensorCurveX26, 定理 1.3]](/references/#tensorcurvex26) |
| $\mathcal C_F$ は代数的スタックか | 主張されていない [[TensorCurveI26, §21]](/references/#tensorcurvei26) |
| 調和形式は層コホモロジーとして得られるか | 調和形式から作った係数の超コホモロジーとしては得られる [[TensorCurveIV26, 定理 16.4、補題 18.2]](/references/#tensorcurveiv26)。定数層のような、調和形式を使わずに定義した係数から得られるとは主張されていない（[展望](/introduction/outlook/#層コホモロジー)） |
| 素数 $p$ の閉軌道の近傍は、Fargues–Fontaine 曲線とどう関係するか | 未解決 [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26) |
| $Z_F\to W_F$ の核はどのような群か | 単連結なコンパクト単純群の積である [[TensorCurveXA26, 定理 1.1]](/references/#tensorcurvexa26)。Arthur が提案した、保型表現の族による各因子の分類は示されていない |

## 注意事項

### 正規化

| 項目 | 規約 |
|---|---|
| Frobenius | $z_v$ は数論的 Frobenius に対応する。一方、局所 Langlands 対応は幾何的 Frobenius で正規化されている。そのため、 $\pi_v$ の局所パラメータは $V_\pi$ ではなく、双対 $P_\pi=V_\pi^\vee$ の制限になる。論文 VIII は $P_\pi$ を $\pi$ のパラメータと呼ぶ |
| Frobenius 重みの符号 | 論文 VI と、論文 IX、XII〜XIV では符号が逆である。アーベル多様体の $V_\ell A$ の重みは、論文 VI では $1$、論文 IX などでは $-1$ になる。Selmer 群に関する「重み $-1$」は、論文 IX などの符号による |
| ユニタリ性 | カスプ保型表現にはユニタリ表現が対応する。論文 VI の符号で重み $w$ の Galois 表現には、 $x\in\mathbb R$ が $e^{wx/2}$ 倍で作用する表現が対応し、 $w\ne0$ ではユニタリにならない |
| 係数体 | Galois 表現との対応は、同型 $\overline{\mathbb Q}_\ell\simeq\mathbb C$ の選択に依存する |

### 表現の拡大

$\mathbb R$ は $Z_F=\mathbb R\times K_F$ の中心に含まれるので、 $\mathbb R$ が異なる指標で作用する 2 つの表現の拡大は、必ず分裂する。たとえば、楕円曲線の位数無限の有理点は Galois 表現の非自明な拡大を定めるが、 $Z_F$ の表現の拡大としては分裂し、有理点の情報が失われる。このような拡大は、調和形式や Higgs 束を使って扱う。

### 循環論法

次の結果は、 $\mathcal C_F$ の構成や対応表の定理の証明に使われている。 $\mathcal C_F$ を使ってこれらの結果を導いても、独立した証明にはならない。

| 前提 | 使用箇所 | 出典 |
|---|---|---|
| Dedekind $\zeta$ 関数の Riemann 予想 | 切断の体系の構成、次数の公式 | [[ERH26]](/references/#erh26) |
| Artin $L$ 関数の正則性 | 次数の公式 | OpenAI の 2026 年 12 月 25 日の原稿 |
| 楕円曲線の $L$ 関数に関する結果 | 切断の体系の構成、楕円曲線に対応する表現の構成 | [[EllipticRH26]](/references/#ellipticrh26) |
| Tate–Shafarevich 群の有限性 | 有理点と調和 1 形式の対応 | [[ShaFiniteness26, 定理 1.1]](/references/#shafiniteness26) |
| アーベル多様体の BSD 予想 | $L$ 関数の主要項の公式 | [[StrongBSD26]](/references/#strongbsd26) |

### 具体的な計算

$\mathcal C_F$ は極限と存在定理を使って構成され、点や切断を具体的に計算する方法は与えられていない。 $z_v$ の共役類や零点の位置を求めるには、対応する保型表現や $L$ 関数を従来の方法で計算する必要がある。



