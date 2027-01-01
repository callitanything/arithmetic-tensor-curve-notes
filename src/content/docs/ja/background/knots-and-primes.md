---
title: "結び目と素数の類似"
---

数体の整数環を 3 次元多様体に、素イデアルを結び目にたとえる類似は、数論的位相幾何（arithmetic topology）の出発点である。Mumford の着想を Mazur が発展させ、Kapranov、Reznikov、Morishita らが研究を進めた。



## 対応の出発点

数体 $k$ の整数環 $\mathcal O_k$ は、エタールコホモロジーで 3 次元の Poincaré 双対性にあたるもの（Artin–Verdier 双対性）をもつ（2 の torsion を除く）。このため、 $\mathrm{Spec}(\mathcal O_k)$ は 3 次元多様体に似ている。素イデアル $\mathfrak p$ の剰余体 $\mathbb F_{\mathfrak p}$ の絶対 Galois 群は、Frobenius で生成される $\widehat{\mathbb Z}$ で、円周の基本群 $\mathbb Z$ に似ている。そこで、素イデアルの埋め込み $\mathrm{Spec}(\mathbb F_{\mathfrak p})\to\mathrm{Spec}(\mathcal O_k)$ は結び目 $S^1\to M$ にあたる [[Morishita09, §1]](/references/#morishita09)。

| 位相幾何 | 数論 |
|---|---|
| 3 次元多様体 $M$ | $\mathrm{Spec}(\mathcal O_k)$ |
| 3 次元球面 $S^3$ | $\mathrm{Spec}(\mathbb Z)$ に無限素点を加えたもの |
| 結び目 | 素イデアル $\mathfrak p$ |
| 結び目の管状近傍の境界（トーラス） | 局所体 $k_{\mathfrak p}$ のスペクトル |
| 結び目に沿って進むロンジチュード | Frobenius の持ち上げ |
| 結び目のまわりを回るメリディアン | 惰性群の馴な商の生成元 |
| 絡み目の補空間の基本群 | 有限集合 $S$ の外で不分岐な最大拡大の Galois 群 $G_S$ |
| 2 つの結び目の絡み数（mod 2） | Legendre 記号 |

## 絡み数と平方剰余の相互法則

表の最後の行は、 $p,q\equiv1\pmod4$ の相異なる素数について、 $\mathbb Q(\sqrt p)$ での $q$ の Frobenius を絡み数 $\mathrm{lk}_2(p,q)$ とみなすもので、

$$
(-1)^{\mathrm{lk}_2(p,q)}=\left(\frac pq\right)
$$

となる。平方剰余の相互法則は、絡み数の対称性 $\mathrm{lk}_2(p,q)=\mathrm{lk}_2(q,p)$ にあたる [[Morishita09, §2]](/references/#morishita09)。Langlands の相互律は、平方剰余の相互法則を高次元の Galois 表現へ広げたものなので、この類似は Langlands 対応の最も簡単な場合に触れている。

## 結び目の定理と数論の定理の対応

対象だけでなく、定理にも対応がある。次の表に、結び目と数論のそれぞれで知られている、同じ形の定理をまとめる。群の表示や被覆の塔を使う点で、証明の方法も似ていることが多い。詳しい解説は Morishita のサーベイ [[Morishita09]](/references/#morishita09) にある。

| 主題 | 結び目と 3 次元多様体 | 素数と数体 |
|---|---|---|
| 被覆と類体論 | $H_1(M)\simeq\mathrm{Gal}(M^{\mathrm{ab}}/M)$（Hurewicz） | イデアル類群 $\simeq\mathrm{Gal}(H_k/k)$。 $H_k$ は Hilbert 類体（不分岐類体論） |
| 群の表示 | 絡み目群の冪零商の関係式 $[x_i,y_i]=1$（Milnor） | $G_S$ の最大 pro- $l$ 商の関係式 $x_i^{p_i-1}[x_i,y_i]=1$（Koch） |
| 高次の絡み | Milnor 不変量。長さ 2 は絡み数 | 数論的 Milnor 不変量。長さ 2 は冪剰余記号、長さ 3 は Rédei の 3 重記号 |
| 分岐被覆の 1 次ホモロジー | $l$ 次巡回分岐被覆の $H_1$ の階数を、高次の絡み行列で決める | $l$ 次巡回拡大の類群の階数を、同じ形の行列で決める。Rédei の公式を含む |
| **多項式不変量** | **Alexander 多項式** $\Delta_K(t)$。無限巡回被覆の $H_1$ へのメリディアンの作用の特性多項式 | **岩澤多項式** $I_p(T)$。岩澤加群への $\gamma-1$ の作用の特性多項式 |
| 塔での増大 | $p^n$ 次巡回分岐被覆の $H_1$ の $p$ 部分の位数 $p^{\lambda n+\mu p^n+\nu}$ | $\mathbb Z_p$ 拡大の $n$ 段目の類群の $p$ 部分の位数 $p^{\lambda n+\mu p^n+\nu}$（岩澤の公式） |
| 零点の意味 | $\Delta_K(\rho(\alpha))=0$ と $H^1(G_K,\rho)\ne0$ が同値 | 岩澤多項式の零点と、対応する 1 次元表現の $H^1$ が 0 でないことが同値 |
| 解析的な量との一致 | Reidemeister torsion と解析的 torsion の一致（Cheeger、Müller、Lück） | 岩澤主予想: 岩澤多項式と $p$ 進 $L$ 関数の一致 |
| 2 次元表現の変形 | 双曲結び目では、メリディアンの跡が指標多様体の局所座標になる（Thurston） | ordinary な保型的 Galois 表現では、惰性群の元の跡が変形空間の局所座標になる（Hida） |
| 周期 | 境界トーラスの周期 $q_K$ と、変形の微分の関係（Neumann–Zagier） | 楕円曲線の Tate 周期 $q_E$ と、変形の微分の関係（Greenberg–Stevens） |



どの行にも適当な仮定が付く。たとえば、零点の行では自明な表現を別に扱う。 $\alpha$ はメリディアン、 $\gamma$ は $\mathbb Z_p$ 拡大の Galois 群の生成元である。

岩澤主予想は、円分体の塔 $\mathbb Q(\mu_{p^\infty})$ の類群については（ $p$ は奇素数）Mazur と Wiles が 1984 年に証明したが、モチーフへ一般化した形は予想である。結び目の側の対応する主張は、定理として成り立つ。

### Alexander 多項式と岩澤多項式

2 つの多項式は、同じ手順で得られる。

| 手順 | 結び目 $K$ | 素数 $p$ |
|---|---|---|
| 1. 分岐を $K$ または $p$ に限る | 補空間 $X=S^3\setminus K$ | $\mathrm{Spec}(\mathcal O_k)\setminus\lbrace\mathfrak p\rbrace$。 $k$ は、 $p$ の上の素点が $\mathfrak p$ だけである数体（例: $\mathbb Q(\mu_p)$ ） |
| 2. アーベル被覆の無限の塔をとる | 無限巡回被覆 $X_\infty\to X$、群は $\mathbb Z$ | $\mathbb Z_p$ 拡大 $k_\infty/k$、群は $\mathbb Z_p$ |
| 3. 塔の上の 1 次ホモロジーをとる | $H_1(X_\infty)$ | 類群の $p$ 部分の逆極限 $H_\infty$ |
| 4. 群環上の加群とみなす | $\mathbb Z[t^{\pm1}]$ 加群 | $\mathbb Z_p[[T]]$ 加群（ $\gamma$ と $1+T$ が対応） |
| 5. 生成元の作用の特性多項式をとる | $\Delta_K(t)=\det(t-\alpha)$ | $I_p(T)=\det(T-(\gamma-1))$ |

岩澤理論では、 $\gamma$ を、関数体での定数体の拡大の Frobenius にたとえることが多い。Morishita は、 $\gamma$ が $p$ の上で分岐する拡大の惰性群の生成元であることから、メリディアン $\alpha$ にたとえるほうが自然だと述べる [[Morishita09, §7]](/references/#morishita09)。

### 1 次元の表現から 2 次元の表現へ

Alexander 多項式と岩澤多項式は、1 次元の表現の族についての不変量とみなせる。 $n$ 次元の Galois 表現を扱う Langlands 対応と並べるには、2 次元以上の表現が必要になる。

- 結び目群の $\mathrm{SL}_2$ 表現にも普遍変形があり、Mazur の Galois 表現の変形理論に対応する。双曲結び目の普遍変形環と双曲構造の変形空間の関係は、ordinary な変形環と Hecke 環の同型（ $R=T$ ）に類似する [[MTTU17, 注意 5.2.2]](/references/#mttu17)。
- 随伴表現の Selmer 加群にあたるものも、結び目群で定義されている [[KMTT22]](/references/#kmtt22)。

$R=T$ の役割は [Taylor–Wiles の方法](/background/taylor-wiles/) で説明する。結び目の側には、保型形式にあたる対象が独立に与えられているわけではないので、この類似は変形環の側に限られる。

## 類似がずれるところ

**対応の性格**: 結び目と素数、3 次元多様体と数体の間に、1 対 1 の対応があるわけではない。Morishita は、これらを概念上の類似と位置づけている [[Morishita09, §6]](/references/#morishita09)。

**局所 Galois 群**: トーラスの基本群ではロンジチュードとメリディアンが可換だが、局所体では、Frobenius の持ち上げ $\sigma$ と惰性の生成元 $\tau$ が $\tau^{q-1}[\tau,\sigma]=1$ を満たす（ $q$ は剰余体の位数）。位相幾何の側は、形の上で $q=1$ の場合にあたる。

**相互法則の符号**: 相異なる奇素数 $p$、 $q$ がどちらも 4 を法として 3 に合同なときは、 $\left(\frac pq\right)=-\left(\frac qp\right)$ となり、絡み数の対称性と合わない。Kapranov と Smirnov は、 $\mathrm{Spec}(\mathbb Z)$ を $S^3$ とみなすのは単純化しすぎで、より一般の 3 次元多様体を使えば類似を回復できると説明した [[Deninger23, §2]](/references/#deninger23)。

## この類似から先の 2 つの方向

- **次元**: 数体を 3 次元多様体とみなすと、数体の Langlands 対応は、3 次元多様体の Langlands 双対性に対比される（[3 次元多様体の Langlands 双対性](/history/three-manifolds/)）。
- **長さ**: 結び目には決まった長さがないが、素数 $p$ には $\log p$ という大きさがある。素数を流れの閉軌道とみなすと、長さも類似に入る（[Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)）。


