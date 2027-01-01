---
title: "3 次元多様体の Langlands 双対性と Donaldson–Thomas 理論"
---

幾何学的 Langlands 対応は、曲線（実 2 次元の曲面）に圏を対応させ、その圏同値を主張する。同じ双対性を閉 3 次元多様体 $M$ で考えると、圏の代わりに**ベクトル空間**が現れ、予想は $G$ と $\widehat G$ のベクトル空間の同型になる。3d Langlands と呼ばれるこの予想には、skein 加群による形と、Donaldson–Thomas（DT）理論による形がある。どちらも一般には証明されていない。

数体は、数論的位相幾何では 3 次元多様体の類似である（[結び目と素数の類似](/background/knots-and-primes/)）。そのため、数体の Langlands 対応に次元が合うのは、曲面の圏同値よりもこちらである。



## 次元と、対応する対象

Kapustin と Witten は、幾何学的 Langlands 対応を、4 次元のゲージ理論の双対性として説明した [[KapustinWitten07]](/references/#kapustinwitten07)。4 次元の位相的場の理論は、3 次元多様体にベクトル空間を、2 次元多様体に圏を対応させる。Ben-Zvi、Sakellaridis、Venkatesh は、数論の対象も同じ表に並べた [[BZSV24, 表 1.3.1]](/references/#bzsv24)。

| 次元 | 位相幾何 | 数論での類似 | 付随する代数的対象 |
|---|---|---|---|
| 3 | 閉 3 次元多様体 | 数体、有限体上の曲線の関数体 | ベクトル空間（保型形式の空間） |
| 2 | 閉曲面 | $\overline{\mathbb F}_q$ 上の曲線の関数体 | 圏（保型的な層の圏） |
| 2 | 閉曲面 | 局所体 $F_v$ | 圏（ $G(F_v)$ の表現の圏） |

$\mathbb F_q$ 上の曲線は、 $\overline{\mathbb F}_q$ 上の曲線を Frobenius で貼り合わせた写像トーラスとみなされる [[BZSV24, 付録 D.5]](/references/#bzsv24)。圏の Frobenius の跡をとって保型形式の空間を得る手順（[幾何学的 Langlands 予想](/history/geometric/#関数体-圏同値から保型形式へ)）は、曲面の圏から写像トーラスのベクトル空間を得る操作にあたる。

[結び目と素数の類似](/background/knots-and-primes/) は、この表の作用素にも及ぶ。素点での Hecke 作用素は、 $M\times[0,1]$ の中に、結び目に沿って線状の欠陥（line defect）を置く操作にあたる [[BZSV24, 注意 1.3.1]](/references/#bzsv24)。

## skein 加群による予想

閉 3 次元多様体 $M$ の **skein 加群** $\mathrm{Sk}_{G,q}(M)$ は、 $M$ の中の、量子群 $U_q\mathfrak g$ の表現でラベルを付けたリボングラフが張る空間を、局所的な関係式で割ったものである。 $G=\mathrm{SL}_2$ では Kauffman bracket skein 加群になる。 $q=1$ では、 $\pi_1(M)\to G$ の指標多様体上の関数環になる。

Jordan は、Ben-Zvi、Gunningham、Safronov との共同の予想として、次を述べた [[Jordan23, 予想 1.1]](/references/#jordan23)。 $G$ が半単純で $q$ が一般のとき、

$$
\mathrm{Sk}_{G,q}(M)\simeq\mathrm{Sk}_{\widehat G,\widehat q}(M)
$$

となる。 $q$ と $\widehat q$ の関係は、[量子幾何学的 Langlands 予想](/history/geometric/#量子幾何学的-langlands-予想) のレベルの関係と同じ形である。一般の $q$ では有限次元になる（Witten が予想し、Gunningham、Jordan、Safronov が証明した [[Jordan23, 注意 1.2]](/references/#jordan23)）ので、予想は 2 つの整数（次元）が等しいという主張にもなる。

- **A 型の証拠**: 曲面と円周の積 $\Sigma\times S^1$ の $\mathrm{SL}_2$ と $\mathrm{PGL}_2$、3 次元トーラス $T^3$ の $\mathrm{SL}_N$ と $\mathrm{PGL}_N$（ $N$ は素数）などで、両辺の次元を計算して確認したとされる [[Jordan23, §5]](/references/#jordan23)。一部の証明は、当時未公開の論文による。
- **反証の可能性**: Pei は、ゲージ理論による計算から、A 型以外では $T^3$ でも次元が一致しないことが多いと予測した。この不一致について 3 つの解釈を挙げ、もとの形の予想は B 型と C 型の組などで成り立たず、't Hooft 作用素を加えて空間を広げれば双対性が回復する、という解釈が好ましいとしている。ただし、正式な立場はとらないと断っている [[Pei26, §1、§3]](/references/#pei26)。物理的な議論で、数学の証明ではない。

## Donaldson–Thomas 理論による予想

**DT 不変量**は、もとは 3 次元 Calabi–Yau 多様体上の層を数える不変量である。層のモジュライは、局所的に、ある関数 $f$ の臨界点の集合として書ける。cohomological DT 理論は、 $f$ の消滅サイクルを貼り合わせた偏屈層（**DT 層**）を作り、数の代わりにそのコホモロジーを調べる。

3 次元多様体にも同じ構造がある。 $G$ 局所系のモジュライスタック $\mathrm{Loc}_G(M)$ は、Poincaré 双対性から $(-1)$ シフトシンプレクティック構造をもち、DT 層 $\varphi_G$ が定まる。Calabi–Yau 多様体では、Serre 双対性が同じ役割を果たす [[Kaubrys24, §1]](/references/#kaubrys24)。

Safronov は次を予想した [[Kaubrys24, 予想 1]](/references/#kaubrys24)、[[BDINKP25, §1.2.19]](/references/#bdinkp25)。

$$
H^*(\mathrm{Loc}_G(M),\varphi_G)\simeq H^*(\mathrm{Loc}_{\widehat G}(M),\varphi_{\widehat G})
$$

| 結果 | 内容 |
|---|---|
| Kaubrys | $M=T^3$、 $\mathrm{SL}_n$ と $\mathrm{PGL}_n$（ $n$ は素数）で証明した [[Kaubrys24, 定理 1.5]](/references/#kaubrys24) |
| Kinjo、Park、Safronov | Levi 部分群から $G$ への放物型誘導を構成した。幾何学的 Langlands 対応の Eisenstein 級数関手の、3 次元での類似である [[KinjoParkSafronov24, §1]](/references/#kinjoparksafronov24) |
| Bu、Davison、Ibáñez Núñez、Kinjo、Pădurariu | コホモロジーを、有限次元の **BPS コホモロジー** と Levi 部分群からの寄与に分解した。3d Langlands 双対性を BPS コホモロジーの同型として述べ直した [[BDINKP25, 予想 10.3.33]](/references/#bdinkp25) |
| Hennecart、Kinjo | 上の分解を、向きづけられた閉 3 次元多様体の指標スタック一般へ拡張し、もとの予想を BPS コホモロジーの比較に帰着した [[HennecartKinjo25, 要旨]](/references/#hennecartkinjo25) |

## 2 つの予想の関係

Gunningham と Safronov は、一般の $q$ の skein 加群が、表現多様体 $R_G(M)=\mathrm{Hom}(\pi_1(M),G)$ の DT 層の 0 次コホモロジーから得られると予想した [[GunninghamSafronov23, 予想 C]](/references/#gunninghamsafronov23)。ある整数 $d$ について、

$$
\mathrm{Sk}^{\mathrm{gen}}_G(M)\simeq H^0(R_G(M),\varphi_{R_G(M)})\otimes_{\mathbb C}\mathbb C(q^{1/d})
$$

となる。 $G=\mathrm{SL}_2$ では、右辺のコホモロジーは Abouzaid と Manolescu の $\mathrm{SL}(2,\mathbb C)$ Floer コホモロジーの枠つきの形である [[AbouzaidManolescu20]](/references/#abouzaidmanolescu20)。

skein 加群は 0 次の部分だけを見る。DT 理論による予想は、skein 加群を導来化したものの双対性と同値かもしれない、とされている [[BDINKP25, 注意 10.3.37]](/references/#bdinkp25)。Pei の予測した不一致が DT 理論の側の予想に反するかは、ここで挙げた文献からは分からない。

## 数体の Langlands 対応との関係

**期待できる主張の形**: 曲面の圏同値を数体へ直接移すのではなく、ベクトル空間の同型を求めるのが、この類比の示す方向である。[数体で圏同値を述べにくい](/history/geometric/#数体-圏同値を述べるための対象がない) ことと整合する。Jordan も、保型形式の空間と、数論的な指標多様体上の関数の空間が、どちらも数体に付随するベクトル空間だという点を、予想の動機に挙げている [[Jordan23, §1]](/references/#jordan23)。

**対応の弱いところ**

- **素数にあたる結び目**: 数体では、Hecke 作用素が素点ごとにあり、固有値で保型表現を分ける。上の 2 つの予想は、結び目ごとの作用素の固有値についての主張を含まない。
- **量子パラメータ**: $q$ の数論的な意味は分かっていない。Jordan は、量子版の数論的 Langlands 双対性に意味を付けられるかを、未解決の問いとして挙げた [[Jordan23, 問い 1.3]](/references/#jordan23)。




