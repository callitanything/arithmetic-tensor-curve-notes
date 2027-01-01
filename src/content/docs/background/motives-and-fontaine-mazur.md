---
title: "モチーフと Fontaine–Mazur 予想"
---

数体上の Langlands 対応（相互律）は、モチーフ、Galois 表現、保型表現の 3 つを結ぶ主張である。Fontaine–Mazur 予想は、このうち Galois 表現とモチーフの間を受け持ち、「幾何的」な Galois 表現は全て代数多様体から来る、と述べる。

用語は [保型表現と Galois 表現](/background/automorphic-and-galois/) にある。



## モチーフ・Galois 表現・保型表現の関係

```mermaid
flowchart LR
    M["モチーフ<br/>（代数多様体のコホモロジー）"]
    G["Galois 表現<br/>（幾何的な ℓ 進表現）"]
    A["保型表現<br/>（代数的なもの）"]
    M -->|"エタールコホモロジー"| G
    G -.->|"Fontaine–Mazur 予想"| M
    G -.->|"相互律<br/>（Taylor–Wiles の方法など）"| A
    A -.->|"相互律<br/>（志村多様体など）"| G
```

実線は一般に構成できる向き、点線は予想を含む向きである。

| 出発 | 到着 | 手段 | 状況（2026 年前半まで） |
|---|---|---|---|
| モチーフ | Galois 表現 | $\ell$ 進エタールコホモロジー | 構成できる |
| Galois 表現 | モチーフ | Fontaine–Mazur 予想 | 主に $\mathbb Q$ 上の 2 次元で、多くの場合が既知 |
| Galois 表現 | 保型表現 | 相互律（保型性） | [Taylor–Wiles の方法](/background/taylor-wiles/) で多くの場合が既知 |
| 保型表現 | Galois 表現 | 相互律（志村多様体のコホモロジーなど） | 総実体と CM 体上の正則な場合が既知 |

相互律の最も単純な形は、 $F$ 上の既約なモチーフと、 $\mathrm{GL}_n(\mathbb A_F)$ の代数的なカスプ保型表現が、 $L$ 関数の一致によって一対一に対応する、というものである [[Calegari21, §1]](/references/#calegari21)。Galois 表現は、モチーフを扱いやすい線形代数の対象に置き換える役割を担う。

## モチーフ

$X$ を数体 $F$ 上の滑らかで射影的な多様体とする。 $X$ の $i$ 次のコホモロジーには複数の種類がある。

| 種類 | 係数 | 付加構造 |
|---|---|---|
| Betti（埋め込み $F\hookrightarrow\mathbb C$ ごと） | $\mathbb Q$ | 実の埋め込みでは、複素共役の作用 |
| de Rham | $F$ | Hodge フィルトレーション |
| $\ell$ 進エタール（素数 $\ell$ ごと） | $\mathbb Q_\ell$ | $G_F$ の作用 |

これらは次元が等しく、係数を広げると比較同型で結ばれる。Grothendieck は、共通の起源となる対象があると考え、**モチーフ** $h^i(X)$ と呼んだ。各コホモロジーは、モチーフの**実現**とみなす。

モチーフは、多様体のコホモロジーから、代数的サイクル（代数的対応）で定まる射影子で切り出した部分である。例を挙げる。

- **楕円曲線** $E$: $h^1(E)$ は 2 次元である。 $\ell$ 進実現は、Tate 加群 $V_\ell E=\varprojlim E[\ell^n]\otimes\mathbb Q$ の双対になる。
- **Tate モチーフ**: $\mathbb Q(-1)=h^2(\mathbb P^1)$ は 1 次元で、 $\ell$ 進実現は円分指標の逆になる。これによるテンソル積を **Tate 捻り**という。
- **Artin モチーフ**: 0 次元の多様体から生じ、像が有限な Galois 表現に対応する。
- **モジュラー形式**: 重み $k\ge2$ のカスプ形式の新形式 $f$ には、 $f$ の Hecke 固有値が生成する体を係数とする、2 次元のモチーフが付随する [[Scholl90]](/references/#scholl90)。

楕円曲線では、Galois 表現はモチーフの情報を同種の違いを除いて失わない。Faltings の定理により、2 つの楕円曲線（一般にアーベル多様体）が $F$ 上で同種であることと、 $V_\ell$ が $G_F$ の表現として同型であることは同値である [[Faltings83]](/references/#faltings83)。一般のモチーフについては Tate 予想がこれにあたる。

## モチーフから来る Galois 表現の条件

$G_F$ の $\ell$ 進表現は連続的に変形でき、その大半は代数多様体と関係がない。

**例**: 円分指標 $\chi_\ell:G_{\mathbb Q}\to\mathbb Z_\ell^\times$ の、 $1+\ell\mathbb Z_\ell$ への射影を $\langle\chi_\ell\rangle$ とする（ $\ell$ は奇素数）。任意の $s\in\mathbb Z_\ell$ について、 $\langle\chi_\ell\rangle^s$ は連続な指標で、 $\ell$ の外で不分岐である。しかし、多様体のコホモロジーに現れるのは $s$ が整数の場合に限られる。この指標の Hodge–Tate 重みは $-s$ にあたり、多様体から来る Galois 表現では Hodge–Tate 重みが整数になるためである。

モチーフから来る Galois 表現 $\rho$ は、次の 2 条件を満たす。

1. 有限個を除く全ての素点で不分岐である。 $\ell$ の上になく、 $X$ がよい還元をもつ素点では、smooth and proper base change から従う。
2. $\ell$ の上の全ての素点で de Rham である。 $p$ 進 Hodge 理論の比較定理から従う。

この 2 条件を満たす Galois 表現を**幾何的**という。条件 2 が、上の例のような $p$ 進的な変形を除く。

## Fontaine–Mazur 予想の主張

**予想**: $\rho:G_F\to\mathrm{GL}_n(\overline{\mathbb Q}_\ell)$ が既約で幾何的なら、 $\rho$ はモチーフから来る。つまり、滑らかで射影的な多様体 $X$ と整数 $i,j$ があり、 $\rho$ は $H^i_{\text{ét}}(X_{\overline F},\overline{\mathbb Q}_\ell)(j)$ の部分商になる [[FontaineMazur95]](/references/#fontainemazur95)。

この予想は、局所的な条件だけから、大域的な幾何の存在を導く。次の帰結からも、強さが分かる。

- 全ての素点で不分岐な $\ell$ 進表現は、像が有限になる。Serre は当初この主張を疑い、反例を探したが見つからなかった [[Calegari21, 脚注 4]](/references/#calegari21)。
- Hodge–Tate 重みと、 $\ell$ の上での分岐の型を固定した幾何的な変形は、有限個しかない（次節）。

## 変形環と Fontaine–Mazur 予想

絶対既約な剰余表現 $\overline\rho:G_F\to\mathrm{GL}_n(k)$（ $k$ は標数 $\ell$ の有限体）を固定する。Mazur の**普遍変形環**は、 $\overline\rho$ の持ち上げで、有限集合 $S$ の外で不分岐なものを全て分類する [[Mazur89]](/references/#mazur89)。その点の空間は、一般に正の次元をもつ。

$\ell$ の上の素点で、de Rham という条件を課し、Hodge–Tate 重みと、惰性群の作用の型（inertial type）を固定すると、商の環 $R$ が得られる。分岐の型を固定しないと、円分指標から得られる位数有限の指標だけで、無限個の変形が生じる。Fontaine–Mazur 予想を仮定すると、 $R$ の $\overline{\mathbb Q}_\ell$ 値点はモチーフに対応する。さらに相互律を仮定すると、有限次元の空間に属する保型形式に対応する。したがって、 $R$ の $\overline{\mathbb Q}_\ell$ 値点は**有限個**だと予想される [[Calegari21, §1.1]](/references/#calegari21)。この点と保型形式を実際に対応させるのが、Taylor–Wiles の方法である。

## 相互律を経由する Fontaine–Mazur 予想の証明

Fontaine–Mazur 予想を直接示す、つまり $\rho$ から多様体を構成する一般的な方法はない。知られている証明の多くは、保型形式を経由する。

1. $\rho$ が保型的であることを示す。
2. 対応する保型形式が、志村多様体（ $\mathrm{GL}_2$ ではモジュラー曲線上のファイバー積）のコホモロジーに現れることを使う。

$\mathbb Q$ 上の 2 次元の奇な Galois 表現で、Hodge–Tate 重みが異なる場合は、Kisin らがこの方法で多くを証明した [[Kisin09]](/references/#kisin09)。潜在的保型性からも、多くの 2 次元 Galois 表現について同じ結論が得られる [[Taylor02]](/references/#taylor02)。

## OpenAI 連作での Fontaine–Mazur 予想

OpenAI 連作は、任意の数体 $F$ 上で、Fontaine–Mazur 予想のうち次の場合を証明したと主張する。多様体を構成するのは 2 番目の場合で、得られる多様体はアーベル多様体である。

| $\rho$ の条件 | 結論 | 定理 |
|---|---|---|
| 半単純で幾何的、Hodge–Tate 重みが全て 0 | 像は有限である（Artin モチーフ） | [[TensorCurveXVII26, 命題 2.5]](/references/#tensorcurvexvii26) |
| 既約で幾何的、Hodge–Tate 重みの全体が $\lbrace0,1\rbrace$ （ここでは円分指標の重みを 1 とする） | $\rho$ は、 $F$ 上のあるアーベル多様体の、係数を広げた有理 Tate 加群の直和因子になる。このアーベル多様体は $F$ 上単純で、同種を除いて 1 つに定まる | [[TensorCurveXVII26, 定理 1.1]](/references/#tensorcurvexvii26) |

有限個の素点の外で不分岐で、 $\ell$ の上でも不分岐な $\ell$ 進表現は、半単純で、Hodge–Tate 重みが全て 0 になることも示される [[TensorCurveGuide26, §2.4]](/references/#tensorcurveguide26)。1 番目の場合と合わせると、像が有限になり、[上で挙げた帰結](#fontainemazur-予想の主張) が従う。詳しくは [既約な Galois 表現の幾何的起源](/geometric-origin/irreducible-representations/) で説明する。ほかの Hodge–Tate 重みでは、Galois 表現がアーベル多様体の Tate 加群からテンソル積などで得られるための条件が与えられているが、予想は一般には未解決である [[TensorCurveGuide26, §4.1]](/references/#tensorcurveguide26)。

モチーフではなく保型形式との対応は、Hodge–Tate 重みによらず主張されている。既約で幾何的な $\rho$ と、 $L$ 代数的なカスプ保型表現が、一対一に対応する [[TensorCurveVIII26, 定理 18.1]](/references/#tensorcurveviii26)。

Scholze は、Hodge 予想、Tate 予想、Fontaine–Mazur 予想のような「幾何から来るように見える構造は、幾何から来る」という形の予想が、「幾何」を代数多様体に限ると誤りかもしれない、という見方を示している [[Scholze26, §1.3]](/references/#scholze26)。多様体よりも一般的な幾何的対象が必要だという立場である。

[[constantterm26]](/references/#constantterm26) の主張は [付録](/constantterm-gln/claims/#fontainemazur-型の同値条件) にある。
