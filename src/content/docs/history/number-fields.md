---
title: "数体の Langlands 予想の歴史"
---

数体では、2026 年の前半までに、正則な保型表現（Hodge–Tate 重みが互いに異なる場合）や $\mathrm{GL}_2$ を中心に多くの場合が証明された。任意の数体・任意の階数での対応と、代数的でない Maass 形式についての Ramanujan 予想は未解決だった。

用語は [保型表現と Galois 表現](/background/automorphic-and-galois/) にある。概説には [[Calegari21]](/references/#calegari21) と [[CaraianiShin23]](/references/#caraianishin23) がある。



## 前史: 可換な場合と 2 次元の場合

$\mathrm{GL}_1$ の Langlands 対応は類体論である。1920 年代の Artin の相互律は、有限次アーベル拡大の Galois 群の指標と、イデール類群の有限位数の指標を対応させる。Artin は非可換な Galois 表現にも $L$ 関数を定義し、非自明な既約表現では整関数になると予想した（Artin 予想）。

2 次元では、モジュラー形式と楕円曲線の関係が、1950 年代の谷山、志村の仕事から知られるようになった。Eichler と志村は、重み 2 の固有形式から、モジュラー曲線の $\ell$ 進コホモロジーの中に 2 次元の Galois 表現を見いだした。Deligne は重み 2 以上へ [[Deligne71]](/references/#deligne71)、Deligne と Serre は重み 1 へ [[DeligneSerre74]](/references/#deligneserre74) 拡張した。重み 1 では像が有限で、奇な Artin 表現になる。

## Langlands 予想の提唱と初期の証明（1967–1980 年代）

1967 年 1 月、Langlands は Weil への手紙で、任意の簡約群 $G$ の保型形式と双対群を結ぶ構想を示した（経緯は [[Mueller18]](/references/#mueller18)）。1970 年の講義録 [[Langlands70]](/references/#langlands70) は、 $L$ 群を導入し、関手性を予想として述べた。Artin 予想は、Galois 表現を $\mathrm{GL}_n$ の保型表現に結びつける相互律から従う。

最初の検証は $\mathrm{GL}_2$ で行われた。

- Jacquet と Langlands は、 $\mathrm{GL}_2$ と四元数環の間の対応を証明した [[JacquetLanglands70]](/references/#jacquetlanglands70)。
- Godement と Jacquet は、 $\mathrm{GL}_n$ の標準 $L$ 関数の解析接続と関数等式を証明した [[GodementJacquet72]](/references/#godementjacquet72)。
- Langlands は $\mathrm{GL}_2$ の巡回底変換を跡公式で証明し、像が四面体型の Artin 表現などの保型性を導いた。Tunnell は八面体型を扱った [[Tunnell81]](/references/#tunnell81)。
- Arthur と Clozel は、巡回底変換と保型誘導を $\mathrm{GL}_n$ へ一般化した [[ArthurClozel89]](/references/#arthurclozel89)。

可解な拡大を経由するこの方法は、像が $A_5$ の 2 次元表現や、一般の高次元表現には届かない。

## Galois 表現の保型性: Wiles 以後

Wiles と Taylor は、半安定な楕円曲線のモジュラリティを証明し、Fermat の最終定理を導いた [[Wiles95]](/references/#wiles95)、[[TaylorWiles95]](/references/#taylorwiles95)。証明は 2 段からなる。

1. **剰余表現の保型性**: mod 3 表現は像が可解なので、Langlands と Tunnell の定理から保型的である。
2. **持ち上げ**: Galois 表現の普遍変形環 $R$ と Hecke 環 $T$ の同型 $R\simeq T$ を示し、保型性を $3$ 進表現へ持ち上げる。

2 段目の技法は Taylor–Wiles の方法と呼ばれ、その後の証明の基本になった（[Taylor–Wiles の方法](/background/taylor-wiles/)）。主な結果は次のとおりである。

| 年 | 結果 | 文献 |
|---|---|---|
| 2001 | $\mathbb Q$ 上の全ての楕円曲線のモジュラリティ | [[BCDT01]](/references/#bcdt01) |
| 2009 | $\mathbb Q$ 上の 2 次元の奇な剰余表現の保型性（Serre 予想） | [[KhareWintenberger09]](/references/#kharewintenberger09) ほか |
| 2009 | Hodge–Tate 重みが異なる 2 次元 Fontaine–Mazur 予想の多くの場合。剰余表現が可約な場合は、通常（ordinary）な場合を Skinner と Wiles（1999 年）が、より一般の場合を [[Pan19]](/references/#pan19) が扱った | [[Kisin09]](/references/#kisin09) |
| 2008–2011 | 潜在的保型性による、楕円曲線と正則モジュラー形式の Sato–Tate 予想 | [[CHT08]](/references/#cht08)、[[HSBT10]](/references/#hsbt10)、[[BLGHT11]](/references/#blght11) |
| 2021 | 重み 2 以上で CM をもたない正則モジュラー形式の、全ての対称冪の保型性 | [[NewtonThorne21]](/references/#newtonthorne21) |
| 2021 | 総実体上のアーベル曲面の潜在的モジュラリティ | [[BCGP21]](/references/#bcgp21) |
| 2025 | アーベル曲面のモジュラリティについての続編（プレプリント） | [[BCGP25]](/references/#bcgp25) |

**潜在的保型性**とは、基礎体を適当な有限次拡大へ取り替えれば保型的になることをいう。 $L$ 関数の有理型接続には、これで足りる。

## 保型表現に付随する Galois 表現の構成

志村多様体のコホモロジーを使うと、総実体と CM 体上で、自己双対性をもつ正則な代数的保型表現に Galois 表現が付随する。自己双対性の仮定は、Harris、Lan、Taylor、Thorne [[HLTT16]](/references/#hltt16) と Scholze [[Scholze15]](/references/#scholze15) が除いた。Scholze の構成は、局所対称空間の捩れコホモロジー類にも及ぶ。

これを使い、10 人の共著 [[ACC23]](/references/#acc23) は CM 体上で持ち上げの定理を証明した。CM 体上の楕円曲線の対称冪の潜在的保型性と、Sato–Tate 予想が従う。 $R\simeq T$ の議論をこの設定に広げる枠組みは [[CalegariGeraghty18]](/references/#calegarigeraghty18) による。虚 2 次体上の楕円曲線のモジュラリティは、Caraiani と Newton が扱った [[CaraianiNewton23]](/references/#caraianinewton23)。

## 跡公式による関手性の証明

別の系統として、群の間の移送を跡公式の比較で証明する方法がある。その障害だった基本補題を Ngô が証明し [[Ngo10]](/references/#ngo10)、Arthur は準分裂な直交群と斜交群の保型表現を $\mathrm{GL}_N$ の言葉で分類した [[Arthur13]](/references/#arthur13)。Arthur の証明が前提とした結果のうち、twisted weighted fundamental lemma は、2024 年の時点で証明されていない [[AGIKMS24, 要旨]](/references/#agikms24)。

一般の Maass 形式については、Kim による 4 次対称冪の持ち上げから、Kim と Sarnak が Ramanujan 予想に向けた評価 $\lvert\alpha_p\rvert\le p^{7/64}$ を導いた [[KimSarnak03]](/references/#kimsarnak03)。

## 2026 年前半に未解決だった場合

| 未解決の場合 | 理由 |
|---|---|
| 総実でも CM でもない数体 | 志村多様体との直接の関係がなく、Galois 表現を作る場所がない |
| 正則でない場合（Hodge–Tate 重みに重複がある） | 保型形式が、志村多様体のエタールコホモロジーに直接は現れないことが多い |
| 代数的でない Maass 形式 | $\ell$ 進表現が付随せず、代数幾何を使えない |
| 一般の関手性 | 跡公式の比較で扱えるのは、endoscopic な場合など限られた $L$ 準同型である |

2026 年 12 月末に公開された OpenAI 連作と [[constantterm26]](/references/#constantterm26) は、 $\mathrm{GL}_n$ についてこの表の全ての場合を解決したと主張する。代数的でない Maass 形式については、Galois 表現の代わりに、大域 Langlands 群の表現を対応させる（[論文で主張されている定理](/claims/papers/)）。
