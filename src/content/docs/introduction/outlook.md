---
title: "数論的テンソル曲線を底空間とする数論の展望"
---

関数体の数論では、曲線は $L$ 関数を調べる道具であるだけでなく、その上で代数幾何を展開する底空間でもある。数論的テンソル曲線（arithmetic tensor curve） $\mathcal C_F$ は、 $\mathop{\mathrm{Spec}}\mathbb Z$ を $\mathbb F_1$ 上の曲線のように扱う構想の、具体的な候補とみなせる。このファイルでは、 $\mathcal C_F$ を数体の底空間とする数論で何を目指せるか、そのために何が足りないかをまとめる。 $\mathcal C_F$ について現在使える結果は [ユーザーガイド](/introduction/user-guide/) にある。

$\mathcal C_F$ の存在と性質は OpenAI 連作の主張によるもので、2027-01-01 の時点で、査読や専門家による検証の報告はない。文献を示していない構想や問題設定は、このノートで考えたものである。

## 関数体との比較

$\mathbb F_q$ 上の曲線 $C$ の関数体では、数論の問題を $C$ 上の幾何に翻訳できる。 $\mathbb F_q(C)$ 上の楕円曲線は $C$ 上の曲面になり、 $G$ の不分岐な保型形式は、 $C$ 上の $G$ 束のモジュライ $\mathrm{Bun}_G$ の $\mathbb F_q$ 有理点上の関数になる。数体で同じことを行うために、Manin は $\mathop{\mathrm{Spec}}\mathbb Z$ の絶対的な直積をもつ幾何を求め、Deninger は素数を閉軌道とする力学系を構想し、Connes はアデール類空間を導入して、後に Consani と発展させた（[Spec Z を曲線とみなす構想](/background/spec-z-as-a-curve/)）。論文 I は、これらの構想を動機として $\mathcal C_F$ を導入している [[TensorCurveI26, §1]](/references/#tensorcurvei26)。

$C$ を代数閉体に底変換した曲線 $\overline C$ には、 $q$ 乗 Frobenius $\mathrm{Fr}$ が作用する。 $\mathcal C_F$ に相当するのは、 $\overline C$ の各点 $z$ と $\mathrm{Fr}(z)$ を長さ $\log q$ の区間で結んだ空間である [[TensorCurveGuide26, §1]](/references/#tensorcurveguide26)。この空間を $M_C$ と書く。次数 $f$ の閉点は、 $M_C$ では長さ $f\log q$ の閉軌道になる。 $M_C$ を流れで割ると、 $\overline C$ を Frobenius の作用で割った商になり、 $C$ とほぼ同じ情報をもつ。したがって、「 $\mathbb F_1$ 上の曲線」に最も近いのは、 $\mathcal C_F$ を流れで割った商 $[Z_F\backslash Y]$ である。ここで、 $Y$ は $\mathcal C_F=[K_F\backslash Y]$ の被覆、 $Z_F=\mathbb R\times K_F$ は大域 Langlands 群である。 $C$ の閉点とは違い、この商の有限素点には局所 Langlands 群が、無限素点にも流れを含む群が、固定群として残る。

関数体の場合に使われる幾何的な対象や理論のうち、 $\mathcal C_F$ 上で対応する構成が得られている部分と、不足している部分は次のとおりである。

| 関数体の場合 | $\mathcal C_F$ 上の構成 | 不足している理論 |
|---|---|---|
| 曲線 $C$ | $\mathcal C_F$ とその有限次被覆。補助的なデータの選択を含む | 選択によらない構成 |
| 直積 $C\times C$ 上の交点理論 | 直積 $\mathcal C_F^n$ と、流れや $K_F$ の作用のグラフから作る類の交点数 [[TensorCurveIV26, 定理 18.6]](/references/#tensorcurveiv26) | 一般のサイクルの定義と、その交点理論 |
| $C$ 上の層コホモロジー | 次数 0、1、2 の調和形式と、その Poincaré 双対性 [[TensorCurveIX26, 定理 3.2]](/references/#tensorcurveix26) | 調和形式を使わずに定義した係数による層コホモロジー |
| $C$ 上の代数多様体の族 | コホモロジーに対応する同変局所系、有理点に対応する調和 1 形式、高さを表すカップ積 | $\mathcal C_F$ 上の空間としての多様体の族 |
| $\mathrm{Bun}_G$ と shtuka のモジュライ | 格子の変形の列のモジュライと、その上の交点数（素数ごとに作る） | $\mathcal C_F$ 上の $G$ 束のモジュライ |
| 閉点での完備化 | 閉軌道、局所 Langlands 群、軌道に沿う留数 [[TensorCurveIX26]](/references/#tensorcurveix26) | 閉軌道の近傍の、空間としての構成 |

## 層コホモロジー

ほかの理論の土台になるのは、 $\mathcal C_F$ 上の層コホモロジーである。現状は次の 3 つにまとめられる。

**調和形式は、特別な係数の超コホモロジーになる。** 論文 IV は、調和形式の値から微分次数付き代数の前層 $\mathscr E^\bullet$ を作る。次数 $j$ の調和形式の空間は、 $\mathscr E^\bullet$ の重み $j$ の部分 $\mathscr E^\bullet_j$ の超コホモロジーに一致する [[TensorCurveIV26, 定理 16.4、補題 18.2]](/references/#tensorcurveiv26)。

$$
\mathbb H^j(\mathcal C_F,\mathscr E^\bullet_j\otimes V)\simeq H^j_F(V)\qquad(j=0,1,2)
$$

$V$ は $K_F$ の有限次元表現、 $H^j_F(V)$ は $V$ を係数とする $j$ 次の調和形式の空間である。カップ積と Künneth 公式も得られる。ただし、 $\mathscr E^\bullet$ は調和形式を使って定義されているので、調和形式が $\mathcal C_F$ の幾何だけから決まることの説明にはならない。

**定数係数では、零点が現れない。** $\mathcal C_F$ は、アフィンスキームを基にした試験対象の圏に、自明な Grothendieck 位相を入れて定義されている。この位相では、 $Y$ 上の定数前層の高次コホモロジーは消える [[TensorCurveIV26, 命題 9.11]](/references/#tensorcurveiv26)。したがって、 $V$ を係数とする $\mathcal C_F$ のコホモロジーは、 $K_F$ を離散群とみなしたときの群コホモロジーになる。この計算に流れの情報は入らず、 $L$ 関数の零点は得られない。

**関数体の場合には、流れの方向の関数を係数にすればよい。** $M_C$ でも、定数係数のコホモロジーには流れが自明に作用し、零点は現れない。 $M_C$ 上の関数のうち、 $\overline C$ の方向に局所定数で、流れの方向に滑らかなものの層を係数にすると、 $H^1(\overline C)$ に値をもつ円周上の関数の空間が得られる。Frobenius の固有値 $\alpha$ ごとに、 $q^s=\alpha$ を満たす全ての $s$ が、流れの生成作用素の固有値として現れる。

**最初の問題**: $\mathcal C_F$ 上で、流れの方向の関数の層に相当する係数を、調和形式を使わずに定義する。係数を定めるには、流れと $K_F$ の位相を反映するように、試験対象や Grothendieck 位相も選び直す必要があると考えられる。その係数のコホモロジーと $H^j_F(V)$ の比較定理が得られれば、 $\mathscr E^\bullet$ で作られたカップ積や双対性に、幾何的な意味を与えられる。

## 標準的な底空間

関数体は、それを関数体とする滑らかな射影曲線を一意に定める。これに対して $\mathcal C_F$ の構成は、tensor price と呼ばれる補助的なデータなどの選択を含む。異なる選択から得られた空間が、流れ、切断、次数も含めて同値になるかどうかは分かっていない [[TensorCurveGuide26, §7.2]](/references/#tensorcurveguide26)。一致が示されているのは、大域 Langlands 群、零点の位数、高さなど、 $\mathcal C_F$ から取り出した個々の不変量である。

$\mathcal C_F$ が選択によらずに定まれば、切断や次数から作る量も数体 $F$ の不変量になる。考えられる方法は 2 つある。

- 異なる選択から作った $\mathcal C_F$ の間に、標準的な同値を構成する。
- 全ての選択を同時に扱う空間の族を作り、どのファイバーも標準的に同値であることを示す。

**最初の問題**: 2 つの tensor price から作った $\mathcal C_{\mathbb Q}$ で、どの切断の次数が一致し、どの切断の次数が異なりうるかを調べる。

## $\mathcal C_F$ 上の代数幾何

$\mathbb F_q(C)$ 上の楕円曲線 $E$ は、 $C$ 上の楕円曲面 $\mathcal E\to C$ に延長される。 $E$ の有理点は $\mathcal E$ の切断になり、高さは曲面上の交点数で計算できる。OpenAI 連作では、高さは調和 1 形式のカップ積として得られるが、 $\mathcal E$ に相当する $\mathcal C_F$ 上の空間は構成されていない。

数体上の多様体 $X$ から、 $\mathcal C_F$ 上の空間 $\mathcal X\to\mathcal C_F$ を作れれば、次の問題を幾何として扱える可能性がある。

- **Diophantus 問題**: 標数 0 の体上の多項式に対する abc 予想の類似（Mason–Stothers の定理）は、微分を使って短く証明できる。整数環 $\mathbb Z$ には 0 以外の導分がない。多様体の族の変化を測る Kodaira–Spencer 類の数論版は、Diophantus 問題への応用が期待されてきたが、素朴な定式化では存在しないことを Faltings が示した。Scholze は、 $\mathop{\mathrm{Spec}}\mathbb Z$ 全体でこの類を定義できる枠組みを目標の 1 つに挙げている [[Scholze26, §1.2]](/references/#scholze26)。 $\mathcal C_F$ 上でも、底空間の方向の微分を定義できるかが問題になる。
- **サイクルの構成**: Selmer 群の元を、 $\mathcal X$ 上のサイクルから作る。OpenAI 連作では Selmer 群の次元は求まるが、与えられた多様体の上に十分な数のサイクルを作ることは、一般には未解決である。

OpenAI は、OpenAI 連作より前の 2026 年 12 月 11 日付の原稿で、abc 予想 [[ABC26]](/references/#abc26) と Vojta 予想 [[Vojta26]](/references/#vojta26) を証明したと主張している。証明は、テンソルの大きさを測る関数を使う点で OpenAI 連作と共通するが、 $\mathcal C_F$ は使わない。これらの不等式を $\mathcal X$ の幾何から説明できるかどうかは、 $\mathcal C_F$ 上の代数幾何が有効かどうかを確かめる問題になる。

**最初の問題**: 楕円曲線 $E$ に対して、 $\mathcal E\to\mathcal C_F$ を構成する。条件は、切断が $E$ の有理点に対応し、切断どうしの交点数が Néron–Tate の高さを与えることである。

## $\mathcal C_F$ 上の幾何学的 Langlands 対応

OpenAI 連作の Langlands 対応は、個々のカスプ保型表現と、 $Z_F$ の個々の既約ユニタリ表現の間の一対一対応である。幾何学的 Langlands 対応は、これを圏同値に高めたもので、 $\mathrm{Bun}_G$ 上の層の圏と、Langlands パラメータのスタック上の層の圏を比べる。関数体では、圏同値から Frobenius の跡をとることで、保型形式の空間を記述できる（[幾何学的 Langlands 予想の歴史](/history/geometric/)）。個々の表現だけでなく、表現の族や拡大、カスプ的でない部分も同時に扱える点が、一対一対応との違いである。

数体で同じ形の主張を述べるには、次の対象が必要になる。

- **保型側**: $\mathcal C_F$ 上の $G$ 束のモジュライと、その上の層の理論。
- **Galois 側**: 半単純でないものも含む、Langlands パラメータのモジュライ。 $K_F$ はコンパクトなので、 $Z_F$ から $\widehat G$ への準同型だけを考えると、 $\mathbb R$ の作用による捻りを除いて変形がなく、ほぼ離散的な空間になる。論文 IX、XIII の対数的接続や、論文 XXVIII が使う大域 Galois パラメータの導来スタックが、出発点の候補になる。
- **局所理論との接続**: 素数 $p$ の閉軌道の近傍と、Fargues–Fontaine 曲線の比較。局所 Langlands 対応の幾何化 [[FarguesScholze21]](/references/#farguesscholze21) と結びつけるために使う。この比較は未解決である [[TensorCurveGuide26, §1.1]](/references/#tensorcurveguide26)。

Scholze は、 $\mathop{\mathrm{Spec}}\mathbb Z$ 上の shtuka の理論を目標として、流れをもつ解析的スタックを求めている。そのうち、 $p$ の絶対値が $0\lt\lvert p\rvert\lt1$ を満たす部分を流れで割ると、Fargues–Fontaine 曲線になることが期待されている [[Scholze26, §4.4]](/references/#scholze26)。このスタックは試験対象 $S$ ごとに与えられるもので、 $\mathcal C_{\mathbb Q}$ とは対象の種類が違う。両者を結ぶには、 $\mathcal C_{\mathbb Q}$ にも同じような族を作る必要がある。

**最初の問題**: $G=\mathrm{GL}_1$ の場合に、 $\mathcal C_F$ 上の直線束のモジュライを定義し、イデール類群 $F^\times\backslash\mathbb A_F^\times$ が得られるかを調べる。

## 数論的位相幾何

数論的位相幾何では、数体の整数環を 3 次元多様体に、素数を結び目にたとえる（[結び目と素数の類似](/background/knots-and-primes/)）。 $M_C$ は、 $\overline C$ の 2 次元と流れの 1 次元を合わせた、3 次元多様体に似た空間である。これに相当する $\mathcal C_{\mathbb Q}$ でも、素数は長さ $\log p$ の閉軌道になる。このため、結び目と素数の類似を、 $\mathcal C_{\mathbb Q}$ の幾何として書き直せる可能性がある。

この類似の最も簡単な例は、平方剰余である。 $p$ と $q$ を、4 を法として 1 に合同な相異なる素数とする。2 次体 $\mathbb Q(\sqrt p)$ に対応する 2 重被覆 $\mathcal C_{\mathbb Q(\sqrt p)}\to\mathcal C_{\mathbb Q}$ で、 $q$ の閉軌道の逆像は次のようになる [[TensorCurveI26, 定理 21.1]](/references/#tensorcurvei26)。

| $\left(\frac pq\right)$ | $q$ の閉軌道の逆像 | 結び目の 2 重分岐被覆での類似 |
|---|---|---|
| $1$ | 長さ $\log q$ の閉軌道 2 つ | 絡み数が偶数 |
| $-1$ | 長さ $2\log q$ の閉軌道 1 つ | 絡み数が奇数 |

Legendre 記号は、 $q$ の閉軌道が、被覆の中で 1 周で閉じるかどうかを表している。

3 次元球面の中の 2 つの結び目の絡み数は、一方の結び目を境界とする曲面と、他方の結び目の交点数として、被覆を使わずに定義できる。 $\mathcal C_{\mathbb Q}$ の閉軌道で同じ定義をするには、整数または $\mathbb Z/2$ を係数とするホモロジーと、閉軌道を境界とする 2 次元の鎖、その交点理論が必要になる。調和形式は複素係数なので、2 を法とする絡み数は得られない。これらの理論があれば、Milnor 不変量の類似や、Kim の数論的 Chern–Simons 理論 [[Kim20]](/references/#kim20) を、 $\mathcal C_F$ 上の幾何として定式化することも考えられる。この方向の議論は、OpenAI 連作には見当たらない。

**最初の問題**: $\mathcal C_{\mathbb Q}$ の 2 つの閉軌道に対して、2 を法とする絡み数を定義し、 $\left(\frac pq\right)$ と一致することを示す。

## 理論どうしの依存関係

```mermaid
flowchart TD
  T0["位相と係数の選択"] --> S["層コホモロジー"]
  T0 --> L["閉軌道の近傍の空間"]
  S --> X["多様体の族、サイクル、微分"] --> V["C_F 上の代数幾何"]
  S --> B["G 束と Langlands パラメータの<br/>モジュライ"] --> G["C_F 上の<br/>幾何学的 Langlands 対応"]
  L --> G
  S --> K["整係数のホモロジー、<br/>鎖の交点理論"] --> K2["数論的位相幾何"]
  L --> K2
  A["標準的な底空間"] -.-> V
  A -.-> G
  A -.-> K2
```

実線は、理論を定義するために必要な関係を表す。破線は、理論の結果を数体の不変量とみなすために必要な関係を表す。標準的な底空間がなくても、補助的なデータを 1 つ固定すれば、ほかの理論を考えることはできる。全ての理論に共通する出発点は、位相と係数の選択である。




