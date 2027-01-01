---
title: "さまざまな Langlands 対応"
---

「Langlands 対応」と呼ばれるものには多くの変種がある。どれも、保型側の対象と、双対群 $\widehat G$ への Galois 側の対象を対応させる。違いは、**どの体で、何を係数にし、どの種類の対象を比べるか**にある。

比較の基準は、数体 $F$ 上の簡約群 $G$ の複素係数の保型表現と、 $\ell$ 進表現 $G_F\to{}^LG(\overline{\mathbb Q}_\ell)$ の対応である（[数体](/history/number-fields/)）。OpenAI 連作と [[constantterm26]](/references/#constantterm26) が主張するのは、主に $G=\mathrm{GL}_n$ の場合のこの対応である。

## 体を変える

| 変種 | 基準からの変更 | 状況 |
|---|---|---|
| [関数体](/history/function-fields/) | 数体を、有限体上の曲線の関数体に変える | $\mathrm{GL}_n$ は L. Lafforgue が証明した [[LafforgueL02]](/references/#lafforguel02)。一般の $G$ は、保型から Galois への向きを V. Lafforgue が構成した [[LafforgueV18]](/references/#lafforguev18) |
| [局所体](/history/local-fields/) | 大域体を局所体に変え、 $G(K)$ の表現を考える | $p$ 進体上の $\mathrm{GL}_n$ は Harris と Taylor、Henniart が証明した [[HarrisTaylor01]](/references/#harristaylor01)、[[Henniart00]](/references/#henniart00) |
| 2 次元の体 | 曲面の関数体や、2 次元局所体を考える | 主張の形を探る段階。Parshin が 1 次元の表現の場合を述べ、2 次元と 1 次元の対応を結ぶ予想を立てた [[Parshin12, 要旨]](/references/#parshin12) |

## 関数を層に変える

| 変種 | 基準からの変更 | 状況 |
|---|---|---|
| [幾何学的 Langlands](/history/geometric/) | 保型形式を $\mathrm{Bun}_G$ 上の層に変え、圏同値を主張する | 標数 0 の体上の曲線の不分岐な場合は、2024 年に証明が公開された [[GLC24a]](/references/#glc24a) |
| 分岐のある幾何学的 Langlands、局所幾何学的 Langlands | 局所系に特異点を許す。局所版では、ループ群 $G((t))$ の作用する圏を考える | Frenkel と Gaitsgory が予想の形を提案した [[FrenkelGaitsgory06, 要旨]](/references/#frenkelgaitsgory06)。一般には未解決 |
| [量子幾何学的 Langlands](/history/geometric/#量子幾何学的-langlands-予想) | 両辺をレベル $c$ で変形し、 $G$ と $\widehat G$ を対称にする | 予想。有理数でない $c$ について、OpenAI が 2026 年 10 月に証明を主張した |
| [圏論的局所 Langlands](/history/local-fields/#圏論的局所-langlands-予想の現状) | 局所体で、表現の集合の対応を圏同値に強める | 一般には予想 [[FarguesScholze21]](/references/#farguesscholze21)。2026 年には、 $\mathrm{GL}_n$ の場合の証明と、整係数の場合の反例を主張する原稿が公開された |
| 実簡約群の幾何化 | Fargues と Scholze の方法を実数体に移す | Scholze が 2024 年の草稿で枠組みを作った。予想の正確な形は、まだ書かれていない [[Scholze24, 序論]](/references/#scholze24) |
| 解析的 Langlands | 局所体上の曲線で、層の代わりに $\mathrm{Bun}_G$ 上の $L^2$ 空間と、Hecke 作用素の固有値を考える | Etingof、Frenkel、Kazhdan の予想 [[EFK21]](/references/#efk21)、[[EFK23]](/references/#efk23) |

解析的 Langlands は、層を再び関数に戻したものである。複素数体上の曲線では、固有値の全体が、実のモノドロミーをもつ $\widehat G$ の oper の全体に対応すると予想される [[EFK23, 要旨]](/references/#efk23)。

## 係数を変える

| 変種 | 基準からの変更 | 状況 |
|---|---|---|
| [p 進 Langlands](/history/local-fields/) | $p$ 進体の表現の係数も $p$ 進体にする（ $\ell=p$ ） | $\mathrm{GL}_2(\mathbb Q_p)$ は Colmez らが完成させた [[CDP14]](/references/#cdp14)。ほかの群では対応の形も分かっていない |
| mod $p$ 係数、捩れ係数 | 局所対称空間の、捩れを含むコホモロジーを考える | 総実体と CM 体の $\mathrm{GL}_n$ で、Scholze が Galois 表現を構成した [[Scholze15]](/references/#scholze15) |
| 導来版 | Hecke 環と Galois 表現の変形環を、次数付きの環や導来環に広げる | Venkatesh の導来 Hecke 環 [[Venkatesh19]](/references/#venkatesh19) と、Galatius と Venkatesh の導来変形環 [[GalatiusVenkatesh18]](/references/#galatiusvenkatesh18)。概説は [[FengHarris24]](/references/#fengharris24) |
| モチーフ係数 | $\ell$ 進層をモチーフの層に変え、 $\ell$ の選択によらない形にする | 幾何的 Satake 同値のモチーフ版を、Richarz と Scholbach が証明した [[RicharzScholbach21]](/references/#richarzscholbach21) |

捩れ係数の対応は、標数 0 の保型形式から来ないコホモロジー類も扱う。[Taylor–Wiles の方法](/background/taylor-wiles/) を、志村多様体のない場合へ広げるときに使われる。

## 比べる対象を広げる

| 変種 | 基準からの変更 | 状況 |
|---|---|---|
| Arthur の予想 | 緩増加でない保型表現も含める。パラメータに $\mathrm{SL}_2(\mathbb C)$ を加える | 予想は [[Arthur89]](/references/#arthur89)。準分裂なシンプレクティック群と直交群の分類は [[Arthur13]](/references/#arthur13) |
| 被覆群（metaplectic 群） | $G$ を、代数群ではない有限次の被覆に変える。半整数の重みの保型形式を含む | Weissman が $L$ 群を定義した [[Weissman18]](/references/#weissman18)。幾何学的な版は [[GaitsgoryLysenko18]](/references/#gaitsgorylysenko18) |
| [相対 Langlands](/history/relative-langlands/) | $G$ の作用する空間を加え、周期と $L$ 関数を比べる | 予想 [[BZSV24]](/references/#bzsv24)。多くの個別の例は証明されている |
| [3 次元多様体（3d Langlands）](/history/three-manifolds/) | 体を 3 次元多様体に変え、ベクトル空間の同型を主張する | 予想 [[Jordan23]](/references/#jordan23) |

## OpenAI 連作と重なる変種

中心となる主張は数体上の $\mathrm{GL}_n$ の対応だが、後半の論文は次の変種も扱う。

| 変種 | OpenAI 連作の主張 | 論文 |
|---|---|---|
| 局所体 | 素点に対応する点の固定群が、局所 Langlands 群になる（[局所体](/history/local-fields/#openai-連作での局所-langlands-対応)） | [[TensorCurveIII26]](/references/#tensorcurveiii26) |
| 一般の簡約群 | 連結簡約群から、双対群が $A$〜 $D$ 型と $G_2$ 型の準分裂群へ、全ての素点で局所パラメータを保つ持ち上げがある。全ての準分裂群の場合は、分裂型の $E_8$ についての未証明の 2 つの主張と同値である | [[TensorCurveXXII26]](/references/#tensorcurvexxii26)、[[TensorCurveXXIV26]](/references/#tensorcurvexxiv26) |
| $p$ 進 Langlands | $p$ 進体上の群の、 $p$ 冪で捩れる滑らかな表現を、導来圏の中で Galois 側へ移す充満忠実な変換を作る | [[TensorCurveXXV26]](/references/#tensorcurvexxv26) |
| 捩れ係数、整係数 | 数体上の $\mathrm{GL}_n$ の、数論的な商の整係数コホモロジーと Hecke 作用を、Galois パラメータで記述する | [[TensorCurveXXVI26]](/references/#tensorcurvexxvi26) |

[[constantterm26]](/references/#constantterm26) と重なる変種は [付録](/constantterm-gln/claims/#langlands-対応の変種との重なり) にある。


