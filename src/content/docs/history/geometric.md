---
title: "幾何学的 Langlands 予想の歴史"
---

幾何学的 Langlands 対応は、関数体の Langlands 対応の保型形式を層に置き換え、任意の体上の曲線で考えるものである。2024 年に、Gaitsgory と Raskin を中心とする 9 人のグループが、標数 0 の体上の不分岐な場合の圏同値を証明したと発表した。

$\mathrm{Bun}_G$、Hecke modification、Hecke 固有層は [束のモジュライと Hecke modification](/background/bundles-and-hecke/) で説明する。概説には [[BenZvi26]](/references/#benzvi26) がある。



## Hecke 固有層の構成（1983–2004 年）

Drinfeld は 1983 年に、有限体上の曲線の 2 次元既約 $\ell$ 進局所系 $\sigma$ から、階数 2 の束のモジュライ上の層を構成した [[Drinfeld83]](/references/#drinfeld83)。Frobenius の跡をとると、 $\sigma$ に対応する保型形式になる。関数を直接作る代わりに層を作り、層の性質から保型性を示すという方法は、ここで始まった。

階数 1 の場合は、Deligne による幾何的類体論がある。Laumon は、 $\ell$ 進 Fourier 変換を使い、一般の階数の構成の候補を示した。Frenkel、Gaitsgory、Vilonen は、構成が成り立つための条件をある消滅の主張に帰着し [[FGV02]](/references/#fgv02)、Gaitsgory がそれを証明した [[Gaitsgory04]](/references/#gaitsgory04)。これで、 $\mathrm{GL}_n$ の既約な局所系に対する Hecke 固有層が得られた。

## 複素数体上の曲線への拡張（Beilinson と Drinfeld）

1990 年代に、Beilinson と Drinfeld は、複素数体上の曲線と $D$ 加群を使って、任意の半単純群 $G$ について構成を行った（未出版の原稿 "Quantization of Hitchin's integrable system and Hecke eigensheaves"）。

- Hitchin のハミルトニアンを量子化すると、 $\mathrm{Bun}_G$ 上に、互いに可換な大域的な微分作用素の族が得られる。
- その同時固有値の問題は、**oper** という特別な $\widehat G$ 接続で添字づけられる。
- oper ごとに定まる $D$ 加群が、Hecke 固有層になる。

鍵になるのは、臨界レベルのアフィン Lie 環の中心を記述する Feigin と Frenkel の定理である。この仕事で、幾何学的 Langlands 対応は表現論、共形場理論と結びついた [[Frenkel05]](/references/#frenkel05)。

双対群の由来も、この時期に明確になった。幾何的 Satake 対応 [[Ginzburg95]](/references/#ginzburg95)、[[MirkovicVilonen07]](/references/#mirkovicvilonen07) は、 $\widehat G$ の表現の圏を、アフィン Grassmannian 上の層の圏として復元する。

## 圏同値としての定式化

個々の固有層の構成から進んで、Beilinson と Drinfeld は、圏同値を期待した。

$$
D\text{-}\mathrm{mod}(\mathrm{Bun}_G)\overset{?}{\simeq}\mathrm{QCoh}(\mathrm{LocSys}_{\widehat G})
$$

可換群では、Laumon と Rothstein による Fourier–Mukai 型の同値がこれにあたる。

非可換群では、この形のままでは成り立たない。Arinkin と Gaitsgory は、自明な局所系のような特異点の寄与を補うために、右辺を、冪零な特異台をもつ ind 連接層の圏へ広げ、予想を修正した [[ArinkinGaitsgory15]](/references/#arinkingaitsgory15)。

$$
D\text{-}\mathrm{mod}(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}_{\widehat G})
\qquad\text{(1)}
$$

広げた部分は、保型側の Eisenstein 級数の寄与と対応し、Arthur パラメータの $\mathrm{SL}_2$ 因子の幾何的な現れと解釈される。

## ゲージ理論との関係と、予想の変種

Kapustin と Witten は 2006 年に、この双対性を 4 次元の $N=4$ 超対称ゲージ理論の電磁双対性（S 双対性）から導いた [[KapustinWitten07]](/references/#kapustinwitten07)。 $G$ と $\widehat G$ の入れ替えは、ゲージ群の入れ替えとして現れる。

層の種類を変えたり、両辺を変形したりすると、別の形の予想が得られる。

| 形 | 保型側（ $G$ ） | 双対側（ $\widehat G$ ） |
|---|---|---|
| de Rham | $D$ 加群 | 平坦接続のモジュライ上の層 |
| Betti [[BenZviNadler16]](/references/#benzvinadler16) | 冪零な特異台をもつ層。構成可能とは限らない | $\pi_1$ の表現のモジュライ（指標スタック）上の層 |
| 制限型（restricted variation）[[AGKRRV20]](/references/#agkrrv20) | 冪零な特異台をもつ $\ell$ 進層など | restricted variation をもつ局所系のモジュライ上の層 |
| 量子（quantum）[[Stoyanovsky06]](/references/#stoyanovsky06)、[[Gaitsgory16]](/references/#gaitsgory16) | $\mathrm{Bun}_G$ 上の、レベル $c$ の twisted $D$ 加群 | $\mathrm{Bun}_{\widehat G}$ 上の、レベル $-1/(rc)$ の twisted $D$ 加群 |

制限型は正標数でも意味をもち、Frobenius の跡をとると、関数体の保型形式に戻る [[AGKRRV21]](/references/#agkrrv21)。

### 量子幾何学的 Langlands 予想

量子版は、de Rham の形の両辺を、パラメータ $c$（**レベル**）で同時に変形する。構想は Drinfeld による。 $G$ が単純群のとき、期待される圏同値は次の形である [[Zhao17, §1.2]](/references/#zhao17)。

$$
D\text{-}\mathrm{mod}_c(\mathrm{Bun}_G)\simeq D\text{-}\mathrm{mod}_{-1/(rc)}(\mathrm{Bun}_{\widehat G})
\qquad\text{(2)}
$$

twisted $D$ 加群は、 $\mathrm{Bun}_G$ 上の行列式直線束の「 $c$ に応じた冪」でひねった微分作用素の環の加群である。 $c=0$ が臨界レベルになるように番号をずらしてある。 $r$ は、Dynkin 図形の辺の重複度の最大値（1、2、3 のいずれか）である。

- **両辺が対称になる**: 式 (1) の右辺は局所系のモジュライ上の層だが、式 (2) では両辺とも束のモジュライ上の twisted $D$ 加群になる。
- **もとの予想は極限にあたる**: $c\to0$ とすると、双対側のレベルは $\infty$ に向かい、twisted $D$ 加群が $\mathrm{LocSys}_{\widehat G}$ 上の層に退化する。式 (1) の右辺を正確に得るには、圏の調整（renormalization）が要る [[Zhao17, §1.2.2]](/references/#zhao17)。
- **Satake 対応の役割が変わる**: 量子版では、幾何的 Satake 対応に代わって、Gaitsgory と Lurie が予想した fundamental local equivalence が局所的な基礎になる。Campbell、Dhillon、Raskin が、一部の例外を除いて証明した [[CDR21, 要旨]](/references/#cdr21)。

2026 年 10 月には、OpenAI が、連結な単純複素代数群 $G$ と有理数でない全ての $c\in\mathbb C$ について、式 (2) の証明を主張する原稿を公開した [[OpenAICatalogue26, family 069]](/references/#openaicatalogue26)。査読は経ていない。有理数の $c$ は対象に入っていない。



## 2024 年の不分岐な場合の証明

2024 年 5 月から 9 月にかけて、5 編の論文 [[GLC24a]](/references/#glc24a)、[[GLC24b]](/references/#glc24b)、[[GLC24c]](/references/#glc24c)、[[GLC24d]](/references/#glc24d)、[[GLC24e]](/references/#glc24e) が公開された。標数 0 の体上の、滑らかで射影的な曲線と連結簡約群 $G$ について、式 (1) を証明する内容である。

- 関手は、保型側の Whittaker 係数を、スペクトル側の大域切断に対応させる条件で構成される（論文 I）。
- 共形場理論の方法（臨界レベルの Kac–Moody 代数の局所化）で、関手を制御する（論文 II）。
- 放物型誘導と両立することから、Eisenstein 級数の部分を除いたカスプ的な部分に問題を帰着する（論文 III）。
- カスプ的な部分で同値を示す（論文 IV、V）。

証明されたのは不分岐な場合である。分岐を許す場合と、局所幾何学的 Langlands 対応は残る。2025 年には、Gaitsgory と Raskin が正標数の場合への移行を行った [[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25)。制限型の圏同値は、標数 0 では全ての $G$ で示されている。正標数では、 $\mathrm{GL}_n$ の場合が、標数が $n$ より大きいときに示され、一般の $G$ の場合が、右辺をいくつかの連結成分に限った形で示された [[Gaitsgory25, §1.4]](/references/#gaitsgory25)、[[GaitsgoryRaskin25, §0.1]](/references/#gaitsgoryraskin25)。

Ben-Zvi、Sakellaridis、Venkatesh は、 $L$ 関数の特殊値と周期の関係を、双対なハミルトン空間の組として定式化した（[相対 Langlands 双対性](/history/relative-langlands/)）[[BZSV24]](/references/#bzsv24)。

## 数論の Langlands 対応への影響

- 関数体では、保型形式の空間を局所系のモジュライ上の層の大域切断として記述する定理につながった（下の「関数体: 圏同値から保型形式へ」）。
- $p$ 進体では、Fargues と Scholze の定式化の手本になった（[局所体](/history/local-fields/)）。
- 数体では、圏同値の形の正確な予想はまだない（下の「数体: 圏同値を述べるための対象がない」）。

### 関数体: 圏同値から保型形式へ

$X$ を $\mathbb F_q$ 上の曲線とする。圏同値は、 $X$ を $\overline{\mathbb F}_q$ 上へ底変換した幾何的な段階で成り立つ主張である。 $\mathbb F_q$ 上の保型形式についての主張は、その圏同値の Frobenius の跡をとって得られる、ベクトル空間の同型になる [[Gaitsgory25, §1]](/references/#gaitsgory25)。

| 段階 | 主張 | 不分岐な場合の状況 |
|---|---|---|
| 1. $\overline{\mathbb F}_q$ 上 | 圏同値 $\mathrm{Shv}_{\mathrm{Nilp}}(\mathrm{Bun}_G)\simeq\mathrm{IndCoh}_{\mathrm{Nilp}}(\mathrm{LocSys}^{\mathrm{restr}}_{\widehat G})$ | 標数が小さくない場合に、 $\mathrm{GL}_n$ では証明済み。一般の $G$ では、右辺をいくつかの連結成分に限った形で証明済み（Gaitsgory と Raskin、2025 年）[[GaitsgoryRaskin25]](/references/#gaitsgoryraskin25) |
| 2. Frobenius の跡 | 段階 1 の左辺の圏の跡は、不分岐な保型形式の空間と同型である | 証明済み（Arinkin ほか、2021 年）[[AGKRRV21]](/references/#agkrrv21) |
| 3. $\mathbb F_q$ 上 | 不分岐な保型形式の空間は、 $\Gamma(\mathrm{LocSys}^{\mathrm{arithm}}_{\widehat G},\omega)$ と同型である | $\mathrm{GL}_n$ では証明済み。一般の $G$ では連結成分の制限が付く。標数の条件は段階 1 と同じ |

$\mathrm{LocSys}^{\mathrm{arithm}}_{\widehat G}$ は、 $\mathrm{LocSys}^{\mathrm{restr}}_{\widehat G}$ の Frobenius 固定点のスタックで、 $\omega$ はその双対化層である。その点は、Weil 構造をもつ $\widehat G$ 局所系にあたる。段階 3 の「保型形式」は、 $\mathrm{Bun}_G(\mathbb F_q)$ 上の有限な台をもつ関数を指す。

分岐を許す場合は予想の段階にある。Gaitsgory は、局所理論を 2-圏の間の同値として予想し、それを使って大域の予想を述べている [[Gaitsgory25, §2–§3]](/references/#gaitsgory25)。

### 数体: 圏同値を述べるための対象がない

数体では、次の対象が欠けている。

- **保型側**: $\mathrm{Bun}_G$ にあたる幾何的な対象が構成されていない。
- **Frobenius**: 関数体の段階 1 と 2 は、曲線の $\overline{\mathbb F}_q$ への底変換と、そこに作用する Frobenius を使う。数体には、これにあたる大域的な操作がない。

文献での扱いは次のとおりである。

- Zhu は、大域 Langlands パラメータのスタックが数体ではまだないことなどを理由に、関数体の予想にあたるものの正確な定式化を見送った。期待するのは、Shimura 多様体のコホモロジーを、パラメータのスタック上の連接層で表す公式である [[Zhu20, §4.7]](/references/#zhu20)。
- Emerton、Gee、Hellmann は、 $p$ 進係数の Langlands 対応について、大域の場合も含めて圏同値を望むのは妥当に見えるが、正確な予想は文献にないと述べた [[EGH22, 注意 1.4.6]](/references/#egh22)。大域 Galois 表現のモジュライスタックは定義している [[EGH22, §9.1]](/references/#egh22)。
- Scholze は、 $\mathrm{Spec}(\mathbb Z)$ 上の shtuka の理論を目標に掲げ、現時点では構成できないと明記した。同じ節の脚注は、[[constantterm26]](/references/#constantterm26) に定義の提案が現れたことに触れ、講義の内容との関係は分からないとしている [[Scholze26, §1.5]](/references/#scholze26)。

このため、数体では、コホモロジーの公式や、個々の表現の対応の形で主張が述べられる。2026 年 12 月末に公開された OpenAI 連作と [[constantterm26]](/references/#constantterm26) の主張も、個々の表現の対応であり、式 (1) のような圏同値ではない。OpenAI 連作は、数論的テンソル曲線 $\mathcal C_F$ を構成するが、その上の $G$ 束のモジュライは、確認した範囲では定義していない。

数体の類似とされる 3 次元多様体でも、Langlands 双対性の予想は、圏同値ではなくベクトル空間の同型になる（[3 次元多様体の Langlands 双対性](/history/three-manifolds/)）。



### OpenAI が 2026 年に公開した原稿

2026 年 9 月から 10 月に、OpenAI が公開した原稿には、正標数の制限型の同値の証明を主張するもの [[OpenAICatalogue26, family 014]](/references/#openaicatalogue26) と、上で述べた量子版の証明を主張するもの [[OpenAICatalogue26, family 069]](/references/#openaicatalogue26) が含まれる。どちらも査読を経ていない。
