---
title: "局所 Langlands 予想の歴史"
---

局所 Langlands 対応は、局所体 $K$ 上の簡約群の既約表現を、 $K$ の Weil 群から $L$ 群への準同型で分類する。 $\mathrm{GL}_n$ では、実数体と複素数体（Langlands、1973 年）、正標数（Laumon、Rapoport、Stuhler、1993 年）、 $p$ 進体（Henniart、2000 年。Harris と Taylor、2001 年）の順に証明された。一般の群については、2021 年の Fargues と Scholze の仕事で、半単純なパラメータの構成と、幾何的な定式化が得られた。



## 局所 Langlands 対応の主張

$K$ を $\mathbb Q_p$ の有限次拡大、または $\mathbb F_q((t))$、 $W_K$ をその Weil 群とする。 $W_K$ は、絶対 Galois 群の元のうち、剰余体に Frobenius の整数冪で作用するもののなす群である。

**Weil–Deligne 表現** $(r,N)$ は、 $W_K$ の有限次元表現 $r$ と冪零作用素 $N$ の組で、 $r(w)Nr(w)^{-1}=\lvert w\rvert N$ を満たすものをいう。 $N$ は、 $\ell$ 進表現への惰性群の作用の冪単部分を記録する。

$\mathrm{GL}_n$ の局所 Langlands 対応は、次の 2 つの一対一対応である。

1. $\mathrm{GL}_n(K)$ の既約で滑らかな複素表現の同型類。
2. $n$ 次元の Frobenius 半単純な Weil–Deligne 表現の同型類。

$n=1$ では局所類体論になる。表現の対の $L$ 因子と $\varepsilon$ 因子の一致を課すと、この対応は一意に決まる。Galois 側の $\varepsilon$ 因子の存在は、Langlands と Deligne による [[Deligne73]](/references/#deligne73)。

## 実数体と複素数体の場合

Langlands は 1973 年の原稿で、実簡約群 $G(\mathbb R)$ の既約許容表現を分類した（出版は 1989 年）[[Langlands89]](/references/#langlands89)。パラメータは、 $\mathbb R$ の Weil 群 $W_{\mathbb R}=\mathbb C^\times\sqcup j\mathbb C^\times$ から $L$ 群への準同型である。

1 つのパラメータに複数の表現が対応することがあり、この有限集合を $L$ パケットという。 $\mathrm{GL}_n$ では、各パケットは 1 個の表現からなる。

## 非アルキメデス的局所体の一般線形群の場合

- Bernstein と Zelevinsky は、 $\mathrm{GL}_n(K)$ の既約表現の分類を超カスプ表現に帰着した [[Zelevinsky80]](/references/#zelevinsky80)。残る問題は、超カスプ表現と $W_K$ の既約表現の対応である。
- Kutzko が $n=2$ を証明した [[Kutzko80]](/references/#kutzko80)。
- Laumon、Rapoport、Stuhler が正標数の場合を証明した [[LRS93]](/references/#lrs93)。
- Harris と Taylor [[HarrisTaylor01]](/references/#harristaylor01)、Henniart [[Henniart00]](/references/#henniart00) が $p$ 進体の場合を証明した。
- Scholze が $p$ 進体の場合の別証明を与えた [[Scholze13]](/references/#scholze13)。

Laumon らと Harris らの証明は大域的である。局所表現を大域的な保型表現の成分として実現し、志村多様体（正標数では $D$ 楕円層のモジュライ）のコホモロジーから Galois 表現を取り出す。局所 Langlands 対応の証明に大域 Langlands 対応を使う構造は、その後も繰り返し現れる。

## 非アルキメデス的局所体の一般の簡約群の場合

- **岩堀不変ベクトルをもつ表現**: Kazhdan と Lusztig が、中心が連結な分裂群について、Hecke 環の表現論から分類した [[KazhdanLusztig87]](/references/#kazhdanlusztig87)。
- **古典群**: Arthur が、準分裂な直交群と斜交群の緩増加表現の $L$ パケットを、跡公式から構成した [[Arthur13]](/references/#arthur13)。証明は、twisted weighted fundamental lemma という、2024 年の時点で未証明の補題を仮定している [[AGIKMS24, 要旨]](/references/#agikms24)。
- **正標数**: Genestier と V. Lafforgue が、任意の簡約群の半単純なパラメータを、restricted shtuka から構成した [[GenestierLafforgue17]](/references/#genestierlafforgue17)。

## $p$ 進局所 Langlands 対応

上の対応では、表現の係数は $\mathbb C$ か、 $\ell\ne p$ の $\overline{\mathbb Q}_\ell$ である。 $\ell=p$ では $\mathbb Q_p$ の Galois 表現がはるかに多く、対応する $\mathrm{GL}_n(\mathbb Q_p)$ の表現は $p$ 進 Banach 空間上のものになる。

この $p$ 進局所 Langlands 対応は、Breuil が提唱し、 $\mathrm{GL}_2(\mathbb Q_p)$ について Colmez らが完成させた [[CDP14]](/references/#cdp14)。それ以外の群や体では、全単射としての対応の形も分かっていない。Emerton と Gee の $(\varphi,\Gamma)$ 加群のモジュライスタック [[EmertonGee19]](/references/#emertongee19) を使い、圏の間の関手として定式化する計画がある [[EGH22]](/references/#egh22)。

## 局所 Langlands 対応の幾何化（Fargues と Scholze）

Fargues と Fontaine は、 $p$ 進体に付随する「曲線」を構成した [[FarguesFontaine18]](/references/#farguesfontaine18)。その上のベクトル束が、 $p$ 進 Hodge 理論の線形代数の対象を分類する。Fargues は、局所 Langlands 対応を、この曲線上の幾何学的 Langlands 対応として理解することを提案した。

Fargues と Scholze [[FarguesScholze21]](/references/#farguesscholze21) は、この構想を次の形で実現した。 $\mathrm{Bun}_G$ を Fargues–Fontaine 曲線上の $G$ 束のモジュライとする。

- 自明な束の自己同型群は $G(K)$ なので、 $G(K)$ の滑らかな表現の圏は、 $\mathrm{Bun}_G$ 上の $\ell$ 進層の圏の一部になる。
- 幾何的 Satake 対応と excursion 作用素を使い、任意の $G$ の既約で滑らかな表現に、半単純な $L$ パラメータを付随させた。
- 次の形の圏同値を予想した。

$$
D(\mathrm{Bun}_G,\overline{\mathbb Q}_\ell)\simeq\mathrm{IndCoh}(\mathrm{LocSys}_{\widehat G})
$$

この式は、関手の細かい条件を省いた略式の形である [[Scholze26, 予想 4.2]](/references/#scholze26)。関数体の大域理論（shtuka）と幾何学的 Langlands 対応の方法が、ここで $p$ 進体に移された。実数体についても、Scholze が、twistor $\mathbb P^1$ を使って局所 Langlands 対応を幾何化する枠組みを、2024 年の草稿で作った。草稿には予想の正確な形がまだ書かれておらず、主結果は、局所志村多様体の類似のコホモロジーに $L$ パラメータを実現する定理である [[Scholze24, 序論]](/references/#scholze24)。

### 圏論的局所 Langlands 予想の現状

この圏同値の予想は、categorical local Langlands conjecture（CLLC）と呼ばれる。係数が $\overline{\mathbb Q}_\ell$ の場合と整係数の場合があり、2026 年 12 月の時点で状況が異なる。

| 係数 | 群 | 状況 |
|---|---|---|
| $\overline{\mathbb Q}_\ell$ | $\mathrm{GL}_n$ | Hansen と Mann が、 $c_\psi$ と Eisenstein 級数の両立という 1 つの仮説に帰着した [[HansenMann26, 要旨]](/references/#hansenmann26)。Zhang、Cho、Li が、 $\mathbb Q_p$ の有限次拡大での証明を主張する 361 ページの原稿を公開した [[ZhangChoLi26, 定理 0.1]](/references/#zhangcholi26) |
| 整係数（ $\ell=2$ ） | $\mathrm{PGL}_2$ | Li、Cho、Zhang が、もとの形の予想への反例を主張する 12 ページの原稿を公開した [[LiChoZhang26, 定理 1.1]](/references/#lichozhang26) |

$c_\psi$ は、Whittaker 層への spectral action $\mathcal E\mapsto\mathcal E\star\mathcal W_\psi$ の右随伴で、予想の圏同値を与えるはずの関手である。

**整係数の反例**: 整係数の予想 [[FarguesScholze21, 予想 I.10.2]](/references/#farguesscholze21) は、右辺を、冪零な特異台をもつ有界な連接複体の圏 $D^{b,\mathrm{qc}}_{\mathrm{coh},\mathrm{Nilp}}$ とする。反例は $K=\mathbb F_5((u))$、 $G=\mathrm{PGL}_2$、係数 $\mathbb Z_2[\zeta_5]$ で、両辺の自己 Ext を比べる。

- 左辺では、どのコンパクト対象 $A$ についても、 $i$ が十分大きければ $\mathrm{Ext}^i(A,A)=0$ となる。
- 右辺には、全ての $m\ge0$ で $\mathrm{Ext}^{3m}(P,P)\ne0$ となる対象 $P$ がある。 $P$ は、自明な剰余パラメータに台をもつ。
- 圏同値は Ext を保つので、両立しない。

原因は、双対群 $\mathrm{SL}_2$ の標数 2 での性質にある。Lie 環 $\mathfrak{sl}_2$ のスカラー行列 $I$ が、標数 2 では跡 0 の不変元になる。また、標準表現の Frobenius 捻り $V^{(1)}$ の対称冪を係数とする $\mathrm{SL}_2$ の有理コホモロジーは、いくらでも高い次数で 0 にならない [[LiChoZhang26, 命題 3.3]](/references/#lichozhang26)。

Fargues と Scholze も、悪い素数では「冪零な特異台」の条件に修正が必要になりうると、予想の直後に書いていた [[FarguesScholze21, §I.10]](/references/#farguesscholze21)。反例が否定するのは整係数でのもとの形だけで、 $\overline{\mathbb Q}_\ell$ 係数の予想には及ばない [[LiChoZhang26, §1]](/references/#lichozhang26)。

**検証の状況（2026-12-31 時点）**: 2 つの原稿は同じ 3 人の著者によるもので、どちらも AI を大幅に使ったと明記している。査読を経ておらず、第三者による検証の報告は見つかっていない。反例には Lean コードが付くが、確認するのは代数的な計算の一部で、Ext の有界性と非消滅は仮定に置かれている。



## OpenAI 連作での局所 Langlands 対応

OpenAI 連作は、 $\mathrm{GL}_n$ の局所 Langlands 対応そのものは、既知の定理として使う。新しい主張は、局所 Langlands 対応の Galois 側の群が、数論的テンソル曲線 $\mathcal C_F$ の中に現れることである。 $\mathcal C_F$ の点のうち、 $F$ の素点 $v$ に対応するものを固定する群は、有限素点では $W_{F_v}\times\mathrm{SU}(2)$、無限素点では $W_{F_v}$ と同型になる [[TensorCurveIII26, 定理 1.1]](/references/#tensorcurveiii26)。

大域 Langlands 群 $Z_F$ の表現をこの部分群に制限すると、対応するカスプ保型表現の、 $v$ での局所パラメータが得られる [[TensorCurveVIII26, 定理 1.1、1.2]](/references/#tensorcurveviii26)。大域と局所の対応の整合性が、群の埋め込みとして表される（[局所 Langlands 群](/arithmetic-tensor-curve/local-langlands-groups/)）。

[[constantterm26]](/references/#constantterm26) での局所対応の形式化は [付録](/constantterm-gln/claims/#langlands-対応の変種との重なり) にある。
