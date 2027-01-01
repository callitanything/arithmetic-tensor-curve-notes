---
title: "相対 Langlands 双対性"
---

Langlands 対応は、群 $G$ の保型形式と、双対群 $\widehat G$ への Galois 表現を対応させる。相対 Langlands 双対性は、この対応に**群が作用する空間**を加える。 $G$ の作用する空間 $M$ は保型形式の**周期**を定め、 $\widehat G$ の作用する空間 $\widehat M$ は **L 関数**を定める。Ben-Zvi、Sakellaridis、Venkatesh は、 $M$ と $\widehat M$ が双対な組をなし、周期と $L$ 関数の関係がこの双対性から生じるという予想を 2024 年に提案した [[BZSV24]](/references/#bzsv24)。

精密な予想が述べられているのは、関数体の不分岐な場合と、幾何学的 Langlands 対応の場合である。数体への拡張は未解決の問題である。

## 出発点: 周期と $L$ 関数の特殊値

**周期**とは、保型形式を部分群などの上で積分した値である。重み 2 のカスプ形式 $f$ を虚軸に沿って積分すると、 $L$ 関数の中心での値が得られる。

$$
\int_0^\infty f(iy)dy=\frac{1}{2\pi}L(f,1)
$$

これは $\mathrm{PGL}_2$ の保型形式を、対角行列の部分群 $A$ 上で積分したものである（Hecke の積分）。同じ種類の関係は多く知られている。

| 周期 | 対応する $L$ 関数 |
|---|---|
| $A\subset\mathrm{PGL}_2$ 上の積分（Hecke） | 標準 $L$ 関数の中心での値 |
| $\mathrm{GL}_n$ の 2 つの形式とテータ級数の積の積分（Rankin–Selberg） | 対の $L$ 関数 |
| $\mathrm{SO}_{2n}\subset\mathrm{SO}_{2n}\times\mathrm{SO}_{2n+1}$ 上の積分（Gan–Gross–Prasad） | 絶対値の 2 乗が、テンソル積の $L$ 関数の中心での値に関係する |

どの部分群がどの $L$ 関数を与えるかは、例ごとに調べられてきた。Sakellaridis と Venkatesh は、球多様体と呼ばれる種類の空間 $X=H\backslash G$ について、周期を統一的に扱う枠組みを作った [[SakellaridisVenkatesh17]](/references/#sakellaridisvenkatesh17)。相対 Langlands 双対性は、その対応の規則を与えようとするものである。

### Gan–Gross–Prasad 予想

代表的な例で、古典群の保型形式を小さい群に制限したときの周期が 0 でないことと、 $L$ 関数の中心での値が 0 でないことを結びつける [[GGP12]](/references/#ggp12)。ユニタリ群 $\mathrm{U}_n\times\mathrm{U}_{n+1}$ の場合は、残っていた endoscopic の場合を Beuzart-Plessis、Chaudouard、Zydor が 2022 年に証明した [[BPCZ22]](/references/#bpcz22)。

## 双対性の主張

記号を次のように定める。

- $M$: $G$ が作用するシンプレクティック多様体で、モーメント写像 $M\to\mathfrak g^\ast$ をもつもの（ハミルトン空間）。多くの例では、 $G$ の作用する多様体 $X$ の余接束 $T^\ast X$ である。
- $\widehat M$: $\widehat G$ が作用する、同じ種類の空間。

対象になるのは、hyperspherical という条件を満たす空間である。[[BZSV24]](/references/#bzsv24) の提案は次のようにまとめられる。

```mermaid
flowchart LR
  M["G の空間 M"] <-->|"双対"| D["双対群の空間 M^"]
  M --> P["周期<br/>（保型側）"]
  D --> L["L 関数<br/>（Galois 側）"]
  P <-->|"Langlands 対応で一致"| L
```

双対性なので、 $M$ と $\widehat M$ の役割を交換できる。つまり、 $\widehat G$ の側で $\widehat M$ の周期を考えると、 $M$ の定める $L$ 関数になる。このため、別々に知られていた 2 つの定理が 1 つの組になる [[BZSV24, 序論]](/references/#bzsv24)。

| $M$ が定める周期 | $\widehat M$ が定める周期 |
|---|---|
| Godement–Jacquet の積分 | Rankin–Selberg の積分 |
| Whittaker 周期 | 自明な周期（群全体上の積分） |
| Gan–Gross–Prasad の周期 | 直交群とシンプレクティック群の間のテータ対応 |

この組では、Langlands 対応と同じく、 $G$ と $\widehat G$ のどちらも保型側に置ける。

## 位相的場の理論としての見方

[幾何学的 Langlands 予想](/history/geometric/) は、4 次元のゲージ理論の双対性として説明できる [[KapustinWitten07]](/references/#kapustinwitten07)。相対 Langlands 双対性は、その理論の**境界条件の双対性**にあたる。 $M$ が保型側の理論の境界条件を、 $\widehat M$ がスペクトル側の理論の境界条件を定める [[BZSV24, §1.2–1.3]](/references/#bzsv24)。

| 体・曲線 | Langlands 対応 | 境界条件 $M$ から定まる対象 |
|---|---|---|
| 数体、または有限体上の曲線の関数体 | 保型形式のベクトル空間 | その空間上の周期の汎関数 |
| 局所体 $F_v$ | $G(F_v)$ の表現の圏 | $X(F_v)$ 上の関数のなす表現 |
| 代数閉体上の曲線 | $\mathrm{Bun}_G$ 上の層の圏 | その圏の対象（周期層） |

[3d Langlands](/history/three-manifolds/) も同じ 4 次元の理論から説明されるが、主張する内容が異なる。3 次元多様体には、 $G$ の側と $\widehat G$ の側で、それぞれベクトル空間が対応する。

- **3d Langlands** は、この 2 つのベクトル空間が同型だと主張する。
- **相対 Langlands 双対性** は、ベクトル空間の元についての主張である。空間 $M$ を選ぶと $G$ の側の元が、双対な $\widehat M$ を選ぶと $\widehat G$ の側の元が決まり、この 2 つが対応すると主張する。

3 次元多様体を大域体に置き換えると、 $G$ の側のベクトル空間は保型形式の空間になり、 $M$ の決める元が周期を表す。

## 証明の状況

| 場合 | 状況 |
|---|---|
| 数値の等式（関数体や数体の個別の例） | 双対な組の多くで、周期と $L$ 関数の関係が以前から証明されている |
| strongly tempered と呼ばれる種類の球多様体の一部 | Mao、Wan、Zhang が 2025 年に双対性についての結果を発表した [[MWZ25]](/references/#mwz25) |
| $\mathrm{Sp}_{2n}\backslash\mathrm{GL}_{2n+1}$ | Lu、Wang、Xi が、数体と関数体での数値的な証拠と、幾何的な証拠を与えた [[LuWangXi25, 要旨]](/references/#luwangxi25) |
| 幾何の場合の一般の予想 | 主に予想の段階 [[BZSV24, §1.1.5]](/references/#bzsv24) |
| 数体の一般の場合 | 同じ精度の予想は、まだ述べられていない [[BZSV24, 注意 14.2.5]](/references/#bzsv24) |

[[BZSV24, 注意 14.2.5]](/references/#bzsv24) は、数体の場合について次の 2 点を述べている。1 つ目が主な困難とされる。

- 分岐や無限素点があると、保型表現の中から、よい公式が成り立つ標準的なベクトルを 1 つ選べない。
- $L$ 関数の側の式は、保型表現 $\pi$ に対応する**仮説上の**大域 Langlands パラメータの、固定点についての和として書かれる。

## OpenAI 連作との関係

上の 2 つ目の点とは接点がある。OpenAI 連作は、 $\mathrm{GL}_n$ のユニタリなカスプ保型表現に、大域 Langlands 群 $Z_F$ の既約ユニタリ表現が対応すると主張する [[TensorCurveVIII26, 定理 1.1]](/references/#tensorcurveviii26)。この表現が大域 Langlands パラメータの役割をもつので、数体の場合の予想を述べるための材料の 1 つになりうると考えられる。


