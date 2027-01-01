---
title: "constantterm/gln の ζ の Riemann 予想の証明"
---

[[constantterm26]](/references/#constantterm26) の ζ の Riemann 予想の証明は、有限体上の曲線についての **Stepanov–Bombieri の証明に近い**。素数を閉軌道とみなし、2 つのグラフの交わりを、切断の次元を数えて上から評価する。交点形式の正値性（Hodge 指数定理）は使わない。上からの評価だけから零点の位置を導くところでは、Landau の補題を使う。

既存の証明と共通する手法が多い。新しい点は、[後の節](#これまでの証明と比べて新しい点) にまとめた。

この証明の、全体の中での位置は [constantterm/gln の証明戦略](/constantterm-gln/strategy/) で説明する。同じ時期に発表された証明の方法は [2026 年に発表された ζ の Riemann 予想の証明](/background/proofs-of-rh-2026/) にまとめた。ここでは、29 定理に使われる `GaussianFoundations.Main.riemann`（部分 B）を扱う。

曲線の場合の 2 つの証明は [Weil の証明と Stepanov–Bombieri の証明](/background/weil-and-stepanov/) で、記号は [記号表](/constantterm-gln/notation/) で説明する。




## 全体の流れ

```mermaid
flowchart TD
  S["計算量下界<br/>交差は、小さい平面的な<br/>テンソルネットワークの<br/>少数の組合せで近似できない"] --> W["World と Code を構成<br/>素数の合同条件をもつ族 A"]
  E["素数の等分布<br/>素数定理と同程度の強さ"] --> W
  W --> C["Curve を構成<br/>切断の Riemann–Roch をもつ"]
  C --> B["交わりの上からの評価<br/>Curve.bezout"]
  B --> U["素数の和の上からの評価<br/>WeilBound"]
  U --> L["Landau の補題"]
  L --> R["ζ の Riemann 予想"]
```

| 段階 | 内容 | Lean |
|---|---|---|
| 1. 下界 | 交差を表す 4 階のテンソルは、結合次元の小さいテンソルネットワークの少数の線形結合では近似できない（計算量下界） | `PlanarCrossing/Main.lean` の `claim` |
| 2. 構成 | 階数と高さが実数値の線形代数（`World`）と、素数 $p$ による平行移動が $p$ を法として恒等になる族（`Code`）を作る | `Cube/`、`ChargedBits/`、`Theta/` |
| 3. 曲線 | `Code` の極限をとり、切断の空間について Riemann–Roch の定理が成り立つ `Curve` を作る | `CodesAndCurves/`、`RiemannRoch/` |
| 4. 交わりの評価 | 閉軌道についての交わりの和を、2 つの高さの和で抑える | `Orbits/Bezout.lean` の `bezout` |
| 5. 素数の和 | 4 を、素数についての和の上からの評価に直す | `Hecke/Defs.lean` の `WeilBound` |
| 6. 零点 | Landau の補題で、5 から零点の位置を導く | `Hecke/Landau.lean` の `landau`、`Hecke/Zeta.lean` の `zeta` |

最後の定理は `RiemannHypothesisAndCodes.lean` の `riemann` で、Mathlib の `RiemannHypothesis` をそのまま主張する。証明は `(Join.weilBound ℚ).zeta`、つまり段階 5 の評価に段階 6 を適用したものである。

## 出発点になる計算量下界

四角形の頂点に、それぞれ $2^k$ 個の値をとる添字 $x_0,\ldots,x_3$ を置く。 $x_0=x_2$ かつ $x_1=x_3$ のとき 1、それ以外で 0 となるテンソルは、2 本の対角線が交差する図にあたる（[計算量下界の例](/background/arithmetic-tensor-geometry/#計算量下界の例-交差した-2-本の辺)）。

これと比べるのは、次の条件を満たすテンソルネットワークである（Lean の `IsThin`）。 $0\le\theta\le1$ で、 $\delta\gt0$ は小さい定数とする。

| 辺 | 結合次元の上限 |
|---|---|
| 向かい合う 1 組の辺 | $2^{(\theta+\delta)k}$ |
| もう 1 組の辺 | $2^{(1-\theta+\delta)k}$ |
| 2 本の対角線 | $2^{\delta k}$ |

段階 1 の `claim` は、ある $\delta$ と $C$ について次が成り立つことを主張する。いくらでも大きい $k$ で、交差のテンソルは、このようなネットワークを $2^{\delta k}$ 個以下しか使わない方法では、誤差 $2^{-Ck}$ の範囲で作れない。使えるのは、それらの実係数の線形結合に近い整数値テンソルと、その有理係数の線形結合である。

証明は、計算量理論の対角線論法による。近似できると仮定すると、計算を小さい平面的なネットワークで模倣でき、自分自身の記述に適用して矛盾が生じる。

## 中心になる評価

段階 5 の `WeilBound` は、有理数体では次の形の不等式である。台が十分に小さい、0 でない関数 $f\ge0$ があって、大きい $z$ について

$$
\sum_p\log p\cdot f(\mathrm{cl}_p z^{-1})\le\lvert z\rvert\int\lvert u\rvert f(u)du+C\lvert z\rvert^{1/2}
$$

となる。左辺は、大きさが $\lvert z\rvert$ に近い素数を、 $\log p$ の重みで数えたものである。右辺の第 1 項は素数定理の主要項、第 2 項は**平方根の大きさの誤差**で、曲線の場合の $\sqrt q$ にあたる。主張されるのは上からの評価だけである。

平方根は、曲線の場合と同じ仕組みで現れる。2 つのグラフの一方に重複度 1、他方に重複度 $h$ をつけて段階 4 を適用すると、誤差は、 $h\lvert z\rvert$ と $1/h$ に比例する量の釣り合いで決まる。 $h=\lvert z\rvert^{-1/2}$ が最適な選び方になる。

## 曲線の場合の 2 つの証明との比較

| | Weil | Stepanov–Bombieri | [[constantterm26]](/references/#constantterm26) |
|---|---|---|---|
| 点または素数 | $\varphi$ の固定点 | $\varphi$ の固定点 | 長さ $\log p$ の閉軌道 |
| Frobenius | $\varphi$ | $\varphi$ | $Z$ による平行移動の族 |
| 証明の舞台となる空間 | $C\times C$ | $C$ | 互いに独立な 2 つの複製 |
| 証明の要点 | Hodge 指数定理 | Riemann–Roch の定理と、消える条件の数え上げ | Riemann の不等式と、消える条件の数え上げ |
| 重複度 | 使わない | $\sqrt q$ 位の零点 | 実数の重複度 $h=\lvert z\rvert^{-1/2}$ |
| 得られる評価 | 上と下の両方 | 上だけ | 上だけ |
| 残りの処理 | 不要 | Galois 被覆から下の評価を得る | Landau の補題 |

**Stepanov–Bombieri と同じところ**: 補助的な切断の空間の次元を数え、多くの点で消える条件と比べる。交点数の正値性は使わない。

**違うところ**

- **2 つの複製**: Bombieri の証明は曲線上だけで進む。[[constantterm26]](/references/#constantterm26) は互いに独立な 2 つの複製を使うので、使う場所は Weil の $C\times C$ に近い。
- **下からの評価**: 曲線では、下からの評価を別に示す必要があった。[[constantterm26]](/references/#constantterm26) では Landau の補題が代わりになる。0 以上の関数の Laplace 変換は、収束する範囲の端の実数の点に特異点をもつ。上からの評価との差は 0 以上なので、この補題を使うと、臨界線の右側に零点がないことが従う。あとは関数等式による。
- **種数にあたるもの**: 曲線の評価には種数 $g$ が現れるが、[[constantterm26]](/references/#constantterm26) には対応する整数がない。高さの評価の定数が、その位置にある。
- **曲線の構成**: 曲線の場合、 $C$ は初めから与えられている。[[constantterm26]](/references/#constantterm26) では、段階 1 から 3 で、 $\mathbb Z$ に対して `Curve` を作ること自体が、証明の大きな部分を占める。

## Spec Z を曲線とみなす構想との比較

[[constantterm26]](/references/#constantterm26) の Lean ファイルには、Connes への言及がなく、Deninger の名も一部の定義とファイル名に現れるだけである。しかし、ζ の Riemann 予想の証明は、係数体、積、Frobenius に代わるものを用意する点で、一元体、Connes–Consani、Deninger の理論（[Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)）とよく似ている。

| 有限体上の曲線 | [[constantterm26]](/references/#constantterm26) で対応する対象 |
|---|---|
| 係数体上の線形代数 | `World`: 階数が実数値をとる部分対象の lattice |
| Frobenius | `Flow`: 実数への準同型 `pos` と、群の中心に含まれる $\mathbb R$ をもつ群。素数の類の `pos` は、`Primes` の構造の中で長さの役割を果たす |
| 自分自身との積 | 互いに独立な複製（`Site` の置換で移り合う）と、その間の交叉の評価 |

素数を長さ $\log p$ の閉軌道とみなす点は、Deninger の力学系とよく似ている。証明の筋は、交点数の正値性を使う Weil の証明よりも、補助関数を使う Stepanov–Bombieri の証明に近い。

**実数値の次元**: `World` では、部分対象の階数が整数ではなく実数になる。Connes–Consani の理論でも、 $C_p$ についての Riemann–Roch の公式に実数値の次元が現れる [[ConnesConsani24, §1]](/references/#connesconsani24)。両者の間の数学的な関係は確認されていない。

[[constantterm26]](/references/#constantterm26) で実数値の階数を作る方法は、証明の部分によって異なる。

- **ζ の Riemann 予想の証明**: 大きさ $n!$ の行列の階数を $n!$ で割り、 $n\to\infty$ の極限をとる。
- **カスプ形式を被覆の表現とみなす定理など**: 有限の跡 $\tau$ をもつ von Neumann 環（`TracialVonNeumannAlgebra`）を使う部分がある。射影 $P$ の跡 $\tau(P)$ が実数の階数になる。ζ の Riemann 予想の証明は、この部分に依存しない。

`GaussianModel/Arakelov/Statement/ZerosAndHeights.lean` には `deningerCohomology` という定義があり、零点に対応する固有空間を定めている。名前は Deninger の構想に由来すると推測できる。この定義は、与えられた Weil コホモロジーと、群が作用する Hilbert 空間のテンソル積の部分空間で、Deninger の構想にある葉層構造をもつ空間は現れない。



## これまでの証明と比べて新しい点

ζ の Riemann 予想は、2026 年 11 月から 12 月に別の方法による証明も発表されていて、個々の手法の多くは、それらの証明でも使われている。これらと比べて新しいのは、素数を閉軌道としてもつ**曲線にあたる対象を実際に作り**、ζ の Riemann 予想をその対象についての定理から導いた点である。

### 既存の証明と共通する手法

| 手法・概念 | 先行する証明 |
|---|---|
| 交差についての計算量下界 | OpenAI の数論的テンソル幾何、Alpöge らの 12 月の証明 [[Washburn26]](/references/#washburn26) |
| 階数と次数が実数値の線形代数 | 12 月の各証明 |
| 周波数で添字づけられ、 $p$ を法として合同になる族（`Code`）と、その切断の空間 | [[EllipticRH26, §10]](/references/#ellipticrh26)。同じ code という名前の概念がある |
| 素数の和の片側評価と Landau の補題 | テータリフトの方法、高さの方法 |

`Code` については、[[EllipticRH26]](/references/#ellipticrh26) との類似が特に強い。どちらも、低い周波数では高さが小さく、大きい素数の還元で値が一致する連続な族を使う。[[constantterm26]](/references/#constantterm26) は [[EllipticRH26]](/references/#ellipticrh26) を引用していないので、両者の関係は分からない。

### 新しいと考えられる点

1. **曲線にあたる対象を作る**: [[EllipticRH26]](/references/#ellipticrh26) は、積の片方の因子上にだけ、切断と評価写像を作る。[[constantterm26]](/references/#constantterm26) は、`Code` から極限をとって `Curve` を作る。これは、定数、流れ、素点、Riemann–Roch の定理をもつ、曲線の関数体にあたる対象である。積 $C\times C$ には、独立な 2 つの複製を使う。
2. **素数が閉軌道であることを定理として示す**: `Curve` の素点のうち、流れで周期的に戻るものの同値類を閉軌道と定義する。有限個を除く素数 $p$ について、 $p$ に対応する流れの元 $\mathrm{cl}_p$ が、ある閉軌道の周期の冪になることを証明する（`Orbits/Theorems.lean` の `exists_orbit`）。Deninger の構想にある「素数は長さ $\log p$ の閉軌道」に対応する主張が、証明の一段階になっている。
3. **数論を使う場所を 1 か所に分ける**: `CodesGiveWeil` は、合同条件を満たす `Code` があれば素数の和の評価が従う、という一般的な定理である。主張に数体は現れず、等分布する「素数」の系であれば適用できる。数体の性質は、`Code` を作る段階だけで使う。
4. **ζ の場合を同じ枠組みの中で証明する**: [[EllipticRH26]](/references/#ellipticrh26) は、Dedekind $\zeta$ 関数の Riemann 予想を、別の証明 [[ERH26]](/references/#erh26) から引用する。[[constantterm26]](/references/#constantterm26) は、 $\zeta$ と、任意の数体の全ての Hecke 指標の $L$ 関数を、同じ `Curve` の議論で扱う。

閉軌道の考え方は、[[SynCohI26]](/references/#syncohi26) にも現れる。ただし、そこでは Artin $L$ 関数の Riemann 予想が証明の前提になっている。

### ζ の Riemann 予想より後での役割

ζ の Riemann 予想だけが目的なら、曲線にあたる対象を作る必要はない。部分 C は、対象を作らずに、ほぼ同じ行数（依存するファイルを含めて約 8 万 9 千行）で証明している。対象を作る利点は、後の段階で使えることにある。

- $\mathrm{GL}_n$ の全てのカスプ形式について、 $L$ 関数の Riemann 予想と Ramanujan 予想へ進む。Galois 表現をもたない Maass 形式も含む。
- 曲線の「被覆」を考え、カスプ形式を、被覆に付随する群の表現とみなす。この群が、大域 Langlands 群の役割をする。

12 月 25 日までに公開された証明は、カスプ形式については正則代数的で polarizable なものなどに限られ、被覆にあたる理論もなかった。[[constantterm26]](/references/#constantterm26) 全体としての新規性は、こちらのほうが大きい（[constantterm/gln の証明戦略](/constantterm-gln/strategy/)）。




## もう 1 つの証明との関係

[[constantterm26]](/references/#constantterm26) の部分 C には、Dedekind $\zeta$ 関数の Riemann 予想を示す別の証明がある（`GaussianModel/AbcAndZeta` の `NumberField.riemannHypothesis`）。これは[高さを 2 通りに評価する方法](/background/proofs-of-rh-2026/#高さを-2-通りに評価する方法12-月alpöge-ら)で、Alpöge らの 12 月の証明と同じ系統である。

Sernau が書き直した版 [[Sernau26b]](/references/#sernau26b) と比べると、中心の定理 `exists_castelnuovoSeveri` の名前、証明の段階、ファイルの分け方がほぼ一致する。10 文字以上の宣言名のうち Sernau の版にもあるものは、部分 C の `AbcAndZeta` では約半数、部分 B の `Foundations` では約 2% である。

Alpöge らの証明と Sernau の版は、[[constantterm26]](/references/#constantterm26) より前に公開されていたので、この一致から著者は特定できない。



## 正値性が使われる場所

[[constantterm26]](/references/#constantterm26) にも、Weil の証明に似た構造がある。`Zeros/Energy.lean` の `Energy` は 0 以上の量で、 $\mathrm{def}$ と同じ形の公式を満たす。[[EllipticRH26]](/references/#ellipticrh26) のエネルギーとも同じ形である。

ただし、ζ の Riemann 予想の証明には使われない。`Zeros/Primes.lean` の `exists_solved` は、仮定に `Riemann` を置いている。これは、臨界線上の零点だけで明示公式が成り立つという、ζ の Riemann 予想を前提とする条件である。したがって、これは ζ の Riemann 予想が示された**後の段階**である。ここから先の、カスプ形式や Galois 表現についての議論に使われる。

## 特に注意して読む箇所

- **循環がないこと**: 段階 2 で使う素数の等分布が、ζ の Riemann 予想を暗に仮定していないか。読解の記録では、実部が 1 以上の範囲の性質だけを使うとされている。
- **段階 1 の下界**: 数論と直接の関係がない、計算量下界の主張である。これがないと、段階 2 の族 $A$ が定数になる場合を除けない。
- **段階 3 の Riemann–Roch の定理**: `Curve` の定義は、切断の理論を**データとして含む**。内容は、それを実際に構成する `RiemannRoch/` の側にある。


