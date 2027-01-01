---
title: "既約な Galois 表現の幾何的起源"
---

数体 $F$ の絶対 Galois 群の $\ell$ 進表現のうち、幾何的なもの（有限個の素点の外で不分岐で、 $\ell$ の上の全ての素点で de Rham であるもの）は、代数多様体のコホモロジーから得られると予想されている。既約な Galois 表現については、これが [Fontaine–Mazur 予想](/background/motives-and-fontaine-mazur/#fontainemazur-予想の主張)である。既約でない Galois 表現については、成分をつなぐ拡大も代数多様体から得られるかが問題になる。

[Galois 表現と同変局所系の対応](/langlands-correspondence/galois-representations/) と、[Higgs 束との対応](/extensions-and-selmer-groups/higgs-bundles/) は、幾何的な Galois 表現を[数論的テンソル曲線](/arithmetic-tensor-curve/curve/) $\mathcal C_F$ 上の対象に対応させた。論文 XVI、XVI.A〜XVI.D、XVII は、 $F$ 上の代数多様体や代数的サイクルから Galois 表現を得る問題を扱う。

| 対象 | 問題 | 論文 | 主張の範囲 |
|---|---|---|---|
| 既約な Galois 表現 | ある代数多様体のコホモロジーに現れるか | XVII | Hodge–Tate 重みが隣り合う 2 つの整数だけの場合。ほかの重みでは、像の Zariski 閉包についての条件を満たす場合 |
| Galois 表現の拡大 | 代数多様体と閉部分多様体の対の、[相対コホモロジー](/geometric-origin/extensions-and-cycles/#冪根が定める拡大)から得られるか | XVI.B〜XVI.D | 正の Tate 捻りがある場合と、 $\mathbb Q$ 上の楕円曲線の Tate 加群をつなぐ場合 |
| 代数多様体の対から得られる拡大 | どの種類のサイクルで表せるか | XVI.A | 必要な[高次 Chow 群](/geometric-origin/extensions-and-cycles/#サイクルが定める拡大) $\mathrm{CH}^b(Z,r)$ の、最小の $r$ |
| 指定した多様体 $X$ の Selmer 群の元 | $X$ 上の代数的サイクルから得られるか | XVI | サイクルから得られる元の特徴づけ。全ての元が得られることは示していない |

初めの 3 つでは、多様体を自由に選んでよい。最後の問題では、多様体が初めに指定されている。このファイルでは論文 XVII を扱う。残りの 3 つは [Galois 表現の拡大とサイクル](/geometric-origin/extensions-and-cycles/) で扱う。

このファイルでは、論文に合わせて、円分指標の Hodge–Tate 重みを 1 とする。ほかのノートの規約とは、符号が逆になる。

## 例: 虚数乗法をもつ楕円曲線

楕円曲線 $E/F$ の Tate 加群 $V_\ell E$ は、 $E$ の 1 次のコホモロジーの双対で、Hodge–Tate 重みは 0 と 1 である。

$E:y^2=x^3-x$ を $\mathbb Q(i)$ 上で考えると、 $(x,y)\mapsto(-x,iy)$ が $E$ に作用する。係数を $\overline{\mathbb Q}_\ell$ に広げた $V_\ell E$ は、この作用の固有値 $i$ と $-i$ により、1 次元の Galois 表現 2 つに分かれる。それぞれの Galois 表現は、2 つの埋め込み $\mathbb Q(i)\hookrightarrow\overline{\mathbb Q}_\ell$ の一方で重み 0、他方で重み 1 をもつ。1 次元の Galois 表現は、どちらの埋め込みでも重みを 1 つしかもたないが、全ての埋め込みを合わせると $\lbrace0,1\rbrace$ になる。

この 1 次元の Galois 表現の一方だけから、 $E$ は同種を除いて決まる [[TensorCurveXVII26, §1]](/references/#tensorcurvexvii26)。この例では、楕円曲線が初めに与えられている。XVII の主定理は、初めに Galois 表現だけが与えられたときに、Hodge–Tate 重みの条件から、対応するアーベル多様体が存在することを主張する。

## 論文 XVII の主張

$V$ を、 $\overline{\mathbb Q}_\ell$ を係数とする既約で幾何的な Galois 表現とし、全ての埋め込みでの Hodge–Tate 重みを集めた集合が $\lbrace0,1\rbrace$ であるとする。このとき、 $F$ 上単純なアーベル多様体 $A$ があり、 $V$ は $V_\ell A\otimes\overline{\mathbb Q}_\ell$ の直和因子になる。 $A$ は、 $F$ 上の同種を除いて 1 つに決まる [[TensorCurveXVII26, 定理 1.1]](/references/#tensorcurvexvii26)。数体 $F$ と、Galois 表現の次元には、制限がない。

| | 数体 | 次元 | 方法 |
|---|---|---|---|
| 2025 年以前の主な結果 [[Kisin09]](/references/#kisin09)、[[Taylor02]](/references/#taylor02) | $\mathbb Q$、総実体 | 2 | 保型形式との対応と、モジュラー曲線や志村多様体 |
| 論文 XVII | 全ての数体 | 制限なし | Frobenius の固有値の比が一致するアーベル多様体の構成 |

2025 年以前の結果は、奇な Galois 表現であることなどの条件も必要とする。一方、Hodge–Tate 重みは $\lbrace0,1\rbrace$ に限らない。

## 証明の考え方

2025 年以前の方法では、 $V$ が保型的であることを示し、志村多様体のコホモロジーから多様体を得ていた。総実体と CM 体以外の数体では、 $\mathrm{GL}_n$ の保型表現を志村多様体のコホモロジーに実現する方法がない。XVII は、志村多様体を使わず、アーベル多様体を次の順に見つける [[TensorCurveXVII26, §1.3]](/references/#tensorcurvexvii26)。

1. $V$ の Frobenius の固有値の比と同じ比をもつ有限体上のアーベル多様体を、多くの素数で見つける。次に、その比を十分多くの素数で実現する、数体上のアーベル多様体 $B$ を 1 つ選ぶ。
2. 比が十分多くの素数で一致することから、スカラーを除いた $V$ への作用が $V_\ell B$ から得られることを示す。
3. スカラーの作用は、Hodge 構造の側で合わせる。重みが 0 と 1 だけなら、できあがる Hodge 構造は、あるアーベル多様体の $H_1$ になる。

数論的テンソル曲線は、手順 1 で、多くの素数での Frobenius の固有値を同時に比べるために使われる。この議論は、Dedekind $\zeta$ 関数の Riemann 予想を、別の原稿 [[ERH26]](/references/#erh26) から引用して前提とする（[証明の考え方](/background/proofs-of-rh-2026/)）。

## ほかの Hodge–Tate 重み

重みの範囲が広い Galois 表現でも、アーベル多様体の Tate 加群から、テンソル積、双対、部分商などの操作で得られるものがある。例えば、虚数乗法をもたない楕円曲線の対称冪 $\mathrm{Sym}^kV_\ell E$ は、重み $0,1,\ldots,k$ をもつが、重みが $\lbrace0,1\rbrace$ の $V_\ell E$ から作られる。

XVII は、半単純で幾何的な Galois 表現 $V$ について、像の Zariski 閉包から得られる単純群 $J$ を調べる。 $V$ の Hodge–Tate 重みの差のうち、 $J$ から生じる部分は、 $J$ の極大トーラスの（有理的な）余指標で表される。余指標は、 $F$ の埋め込みごとに定まる。これらの全ての余指標について、測った重みの差が 1 以下である $J$ の既約表現を、**許容される**表現と呼ぶ。 $\mathrm{Sym}^kV_\ell E$ の場合、 $J=\mathrm{SL}_2$ で、2 次元の標準表現が許容される。

| 各 $J$ についての条件 | 結論 |
|---|---|
| $V$ の $J$ への制限が、許容される表現から、テンソル積などの操作で得られる | $V$ は、アーベル多様体の Tate 加群から同じ操作で得られる。逆も成り立つ [[TensorCurveXVII26, 定理 1.2]](/references/#tensorcurvexvii26) |
| 許容される表現の中に、自明でないものがある | $V$ は、滑らかで射影的な多様体のコホモロジー（Tate 捻りを付けたもの）から得られる [[TensorCurveXVII26, 定理 1.3]](/references/#tensorcurvexvii26) |

許容される自明でない表現をもたない単純群が現れる場合は、示されていない。このため、一般の重みでの Fontaine–Mazur 予想は、未解決である。


