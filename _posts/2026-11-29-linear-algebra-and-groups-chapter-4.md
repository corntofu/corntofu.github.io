---
layout: post
title: "선형대수와 군 4장 - 선형사상 (Linear Map)"
date: 2026-11-29 22:22:00 +0900
description: "선형사상, Kernel과 Image, 선형확장정리, 차원정리, 행 랭크와 열 랭크의 일치"
tags: [math, linear-algebra]
categories: [mathematics]
toc:
  sidebar: left
---

# 4. 선형사상 (Linear Map)

[제3장 기저와 차원]({{ '/blog/2026/linear-algebra-and-groups-chapter-3/' | relative_url }})에서는 벡터 공간을 기저와 차원으로 기술할 수 있음을 보였다. 이제 공간 자체에서 공간 사이의 관계로 관심을 옮겨 보자.

- 벡터 공간의 대수적 구조를 보존하는 함수는 무엇인가?
- 기저에 대한 정보만으로 함수 전체를 결정할 수 있는가?
- 선형사상에 의해 사라지는 자유도와 남는 자유도 사이에는 어떤 관계가 있는가?
- 행렬의 행과 열이 생성하는 공간의 차원은 왜 같은가?

이 질문들을 연결하는 것이 선형사상이다. 이 글은 이인석 저 『선형대수와 군』 개정판 제4장의 공개 목차(4.1–4.5)를 따르는 독립적인 학습 노트이다. 교재 본문 및 정리 번호는 직접 대조하지 않았으며, 공개 자료를 참고하여 설명, 증명, 예제를 새로 구성하였다.

이하 $$V,W$$는 같은 체 $$F$$ 위의 벡터 공간이다. 계산 및 기하학적 예제에서는 주로 $$F=\mathbb R$$을 사용한다.

---

## 4.1. Linear Map (선형사상)

### 4.1.1. Definition

함수 $$T:V\longrightarrow W$$가 모든 $$u,v\in V$$와 $$a,b\in F$$에 대하여

$$
\boxed{T(au+bv)=aT(u)+bT(v)}
$$

를 만족하면 선형사상(linear map)이라 한다. 이는 다음 두 조건과 동치이다.

$$
\begin{aligned}
T(u+v)&=T(u)+T(v),\\
T(av)&=aT(v).
\end{aligned}
$$

즉 선형사상은 벡터 공간을 구성하는 두 연산을 보존한다. 특히 귀납적으로 임의의 유한 일차결합에 대하여

$$
T\left(\sum_{i=1}^{n}a_iv_i\right)=\sum_{i=1}^{n}a_iT(v_i)
$$

가 성립한다.

선형성의 즉각적인 결과는

$$
T(0_V)=0_W,\qquad T(-v)=-T(v),\qquad T(u-v)=T(u)-T(v)
$$

이다. 첫 번째 식은 $$T(0v)=0T(v)$$에서, 나머지는 선형성에서 나온다.

> **주의:** 원점을 보존한다는 것은 필요조건일 뿐 충분조건이 아니다. 예를 들어 $$f:\mathbb R\to\mathbb R,\ f(x)=x^2$$는 $$f(0)=0$$이지만 $$f(2)=4\ne2f(1)$$이므로 선형이 아니다.

또한 $$f(x)=Ax+b$$에서 $$b\ne0$$이면 affine map이지 선형사상이 아니다. 고등학교에서 일차함수라 부르는 $$ax+b$$도 $$b=0$$인 경우에만 선형대수학의 의미에서 선형이다.

### 4.1.2. Kernel과 Image

선형사상 $$T:V\to W$$에 대해

$$
\begin{aligned}
\ker T&=\{v\in V:T(v)=0_W\},\\
\operatorname{im}T&=\{T(v):v\in V\}
\end{aligned}
$$

를 각각 핵(kernel, 영공간)과 상(image, 치역)이라 한다.

**정리.** $$\ker T\le V$$이고 $$\operatorname{im}T\le W$$이다.

**Proof.** 두 집합 모두 각각의 영벡터를 포함한다. $$u,v\in\ker T$$이면 $$T(au+bv)=a0+b0=0$$이므로 핵은 일차결합에 닫혀 있다. 또한 $$w_1=T(u),w_2=T(v)$$이면

$$
aw_1+bw_2=T(au+bv)\in\operatorname{im}T
$$

이므로 상도 부분공간이다.

핵은 사상이 구별하지 못하는 입력 방향을, 상은 실제로 도달 가능한 출력 공간을 기술한다. 공역 $$W$$와 상은 일반적으로 다르다.

**정리.** 임의의 $$S\subseteq V$$에 대하여

$$
T(\operatorname{span}S)=\operatorname{span}(T(S)).
$$

이는 양쪽 집합의 원소가 모두 $$\sum_i a_iT(s_i)=T(\sum_i a_is_i)$$ 형태로 표현된다는 사실에서 바로 따른다. 따라서 정의역의 생성집합을 알면 상의 생성집합도 알 수 있다.

### 4.1.3. Injectivity, Surjectivity and Isomorphism

**정리.** 선형사상 $$T$$에 대하여

$$
\boxed{T\text{ is injective}\iff\ker T=\{0_V\}.}
$$

**Proof.** 단사라면 $$T(v)=T(0_V)$$에서 $$v=0_V$$이다. 역으로 핵이 자명하다고 하자. $$T(u)=T(v)$$이면

$$
T(u-v)=0_W\Longrightarrow u-v=0_V\Longrightarrow u=v.
$$

따라서 단사이다.

전사의 조건은 $$\operatorname{im}T=W$$이다. 단사이면서 전사인 선형사상이 동형사상(isomorphism)이다. 동형사상의 역함수 역시 선형이다. 실제로 $$w_1=T(u),w_2=T(v)$$라 두면

$$
T^{-1}(aw_1+bw_2)=T^{-1}(T(au+bv))
=aT^{-1}(w_1)+bT^{-1}(w_2).
$$

또한 선형사상 두 개 $$T:V\to W$$, $$S:W\to U$$의 합성 $$S\circ T$$도 선형이다. 항등사상 $$I_V$$도 선형이므로 벡터 공간과 선형사상은 합성과 항등사상이 주어진 구조를 이룬다. 이는 이후 군의 준동형 및 범주론으로 이어지는 관점이다.

### 4.1.4. Fiber: 같은 출력을 만드는 입력들

선형사상에서

$$
T(u)=T(v)\iff u-v\in\ker T.
$$

따라서 $$w\in\operatorname{im}T$$이고 $$T(v_0)=w$$라면

$$
\boxed{T^{-1}(\{w\})=v_0+\ker T.}
$$

여기서 $$T^{-1}(\{w\})$$는 역함수가 아니라 집합의 역상이다. $$w$$가 상에 속하지 않으면 역상은 공집합이다.

이는 연립방정식의 해가 특수해 하나와 동차해 전체의 합으로 표현되는 이유이며, 제1장의 동치류와 제12장의 몫 공간을 연결한다. 실제로 $$u\sim v\iff T(u)=T(v)$$는 동치관계이며 그 동치류는 $$\ker T$$의 평행이동이다.

---

## 4.2. Linear Map의 보기 (Examples)

### 4.2.1. Matrix-induced linear map

$$A\in M_{m\times n}(F)$$에 대해

$$
L_A:F^n\to F^m,\qquad L_A(x)=Ax
$$

는 행렬 곱셈의 분배법칙에 의해 선형이다.

행렬의 열을 $$a_1,\ldots,a_n$$이라 하면

$$
Ax=x_1a_1+\cdots+x_na_n.
$$

따라서

$$
\ker L_A=\{x:Ax=0\},\qquad
\operatorname{im}L_A=\operatorname{span}\{a_1,\ldots,a_n\}.
$$

예를 들어

$$
A=\begin{bmatrix}1&2&0\\0&0&1\\1&2&1\end{bmatrix},
\qquad
L_A(x,y,z)=(x+2y,z,x+2y+z).
$$

그러면

$$
\begin{aligned}
\ker L_A&=\operatorname{span}\{(-2,1,0)^T\},\\
\operatorname{im}L_A&=\operatorname{span}\{(1,0,1)^T,(0,1,1)^T\}.
\end{aligned}
$$

정의역과 공역은 모두 3차원이지만, 실제 출력은 평면에 놓이고 한 방향의 정보는 소실된다.

### 4.2.2. Projection, inclusion and rotation

| 사상 | Kernel | Image |
| :--- | :--- | :--- |
| $$P:\mathbb R^2\to\mathbb R^2,\ P(x,y)=(x,0)$$ | $$y$$축 | $$x$$축 |
| $$J:\mathbb R\to\mathbb R^2,\ J(t)=(t,0)$$ | $$\{0\}$$ | $$x$$축 |
| $$R_\theta:\mathbb R^2\to\mathbb R^2$$ (원점 중심 회전) | $$\{0\}$$ | $$\mathbb R^2$$ |
| $$0:V\to W$$ | $$V$$ | $$\{0\}$$ |
| $$I_V:V\to V$$ | $$\{0\}$$ | $$V$$ |

회전은 다음과 같은 선형사상이다.

$$
R_\theta(x,y)=
(x\cos\theta-y\sin\theta,\ x\sin\theta+y\cos\theta).
$$

반면 projection $$P$$는 $$P^2=P$$를 만족하고 $$R_\theta^{-1}=R_{-\theta}$$이다. 모든 선형사상이 길이나 각도를 보존하는 것은 아니다.

<figure style="margin:1.5rem auto;max-width:640px;">
<svg viewBox="0 0 600 250" role="img" aria-label="수직선 위의 모든 점을 수평축의 한 점으로 보내는 projection" style="width:100%;height:auto;">
  <g stroke="currentColor" opacity=".35" fill="none"><path d="M25 130H270 M145 15V225 M330 130H575 M450 15V225"/></g>
  <path d="M145 20V220" stroke="#d97706" stroke-width="4" opacity=".65"/>
  <path d="M330 130H575" stroke="#1686b8" stroke-width="4"/>
  <g stroke="#1686b8" stroke-width="2" stroke-dasharray="5 4"><path d="M205 45V215"/></g>
  <g fill="#1686b8"><circle cx="205" cy="55" r="5"/><circle cx="205" cy="90" r="5"/><circle cx="205" cy="185" r="5"/><circle cx="510" cy="130" r="6"/></g>
  <path d="M265 80H330l-10 -6m10 6l-10 6" stroke="currentColor" fill="none" stroke-width="2"/>
  <g fill="currentColor" font-size="13"><text x="155" y="28">ker P</text><text x="214" y="49">fiber</text><text x="272" y="68">P</text><text x="475" y="150">im P</text><text x="515" y="119">(x, 0)</text></g>
  <g fill="currentColor" font-size="14" text-anchor="middle"><text x="150" y="242">Domain</text><text x="450" y="242">Codomain</text></g>
</svg>
<figcaption>Projection P(x,y)=(x,0): 같은 x좌표를 가진 입력은 모두 같은 점으로 이동한다. 수직 방향은 핵이며 수평 방향이 상이다.</figcaption>
</figure>

### 4.2.3. Differentiation and evaluation

행렬뿐 아니라 함수 공간 사이에서도 선형사상을 정의할 수 있다.

실수 다항식의 공간 $$P_n(\mathbb R)$$에서 $$n\ge1$$이라 하자.

$$
D:P_n(\mathbb R)\to P_{n-1}(\mathbb R),\qquad D(p)=p'
$$

는 미분의 선형성 때문에 선형이다.

$$
D(ap+bq)=ap'+bq'.
$$

핵은 상수 다항식들의 공간이고, 임의의 차수 $$n-1$$ 이하의 다항식에는 차수 $$n$$ 이하의 원시함수가 존재하므로 전사이다.

$$
\ker D=\operatorname{span}\{1\},\qquad
\operatorname{im}D=P_{n-1}(\mathbb R).
$$

평가사상(evaluation map)

$$
E_c:P_n(F)\to F,\qquad E_c(p)=p(c)
$$

도 선형이다. 핵은 $$c$$를 근으로 갖는 다항식들의 공간이며, 상수 다항식 때문에 전사이다. $$n\ge1$$이면 인수정리에 의해

$$
\ker E_c=(x-c)P_{n-1}(F).
$$

### 4.2.4. Integral and linear differential operators

$$C([0,1],\mathbb R)$$에서 다음과 같은 적분 사상은 선형이다.

$$
I(f)=\int_0^1 f(t)\,dt.
$$

핵은 적분값이 0인 연속함수들의 공간이다. $$I(f)=0$$이라고 해서 $$f=0$$인 것은 아니다. 예를 들어 $$f(t)=t-1/2$$이다.

미분 연산자 $$L:C^2(\mathbb R)\to C(\mathbb R)$$를

$$
L[y]=y''+y
$$

로 정의하면 선형이다. 이 경우

$$
\ker L=\operatorname{span}\{\cos t,\sin t\}.
$$

비동차 ODE $$L[y]=g$$의 특수해 $$y_p$$가 존재하면 일반해는

$$
y=y_p+c_1\cos t+c_2\sin t
$$

이다. 중첩 원리와 특수해/동차해 분해는 4.1.4의 일반적인 fiber 구조에서 직접 나온다.

### 4.2.5. Linearity depends on the field

복소켤레 사상 $$C:\mathbb C\to\mathbb C,\ C(z)=\overline z$$는 실수 위에서 선형이다.

그러나 복소수 위에서는

$$
C(iz)=-i\overline z\ne iC(z)
$$

가 $$z\ne0$$에서 성립하므로 복소 선형사상이 아니다. 같은 함수라도 스칼라 체에 따라 선형성이 달라진다.

---

## 4.3. Linear Extension Theorem (선형확장정리)

### 4.3.1. 기저 위의 값으로 사상 전체를 결정하기

제3장에서 기저는 모든 벡터를 유일한 일차결합으로 표현할 수 있게 한다고 하였다. 선형사상에서는 이 유일성이 더 강한 결과를 준다.

**정리 (Linear Extension Theorem).** $$B=(v_1,\ldots,v_n)$$이 $$V$$의 기저이고 $$w_1,\ldots,w_n\in W$$가 임의로 주어졌다고 하자. 그러면

$$
T(v_i)=w_i\quad(1\le i\le n)
$$

를 만족하는 선형사상 $$T:V\to W$$가 유일하게 존재한다.

**Proof (Existence).** 모든 $$v\in V$$는 유일하게 $$v=\sum_i a_iv_i$$로 표현된다. 이에 대해

$$
T(v):=\sum_{i=1}^{n}a_iw_i
$$

로 정의한다. 표현의 유일성 때문에 well-defined이다. 두 벡터 $$u=\sum_i a_iv_i$$, $$v=\sum_i b_iv_i$$에 대해

$$
\begin{aligned}
T(\alpha u+\beta v)
&=T\left(\sum_i(\alpha a_i+\beta b_i)v_i\right)\\
&=\sum_i(\alpha a_i+\beta b_i)w_i\\
&=\alpha T(u)+\beta T(v).
\end{aligned}
$$

따라서 선형이며 $$T(v_i)=w_i$$이다.

**Proof (Uniqueness).** 같은 기저값을 갖는 다른 선형사상 $$S$$가 존재한다고 하자. 임의의 $$v=\sum_i a_iv_i$$에 대해

$$
S(v)=\sum_i a_iS(v_i)=\sum_i a_iw_i=T(v).
$$

따라서 $$S=T$$이다.

> 기저벡터들이 어디로 이동하는지를 정하면 나머지 모든 벡터의 이동은 강제된다. 출력 벡터 $$w_i$$들은 독립일 필요도, 서로 다를 필요도 없다.

이 논증은 무한 Hamel 기저에도 적용된다. 모든 벡터의 기저 표현이 유한합이기 때문이다.

### 4.3.2. Example: nonstandard basis

$$\mathbb R^2$$의 기저 $$v_1=(1,1),v_2=(1,-1)$$에 대해

$$
T(v_1)=(2,0),\qquad T(v_2)=(0,4)
$$

인 선형사상을 구하자.

$$
(x,y)=\frac{x+y}{2}v_1+\frac{x-y}{2}v_2.
$$

따라서 선형성에 의해

$$
\boxed{T(x,y)=(x+y,2x-2y).}
$$

표준기저로 기록하면

$$
T(x,y)=
\begin{bmatrix}1&1\\2&-2\end{bmatrix}
\begin{bmatrix}x\\y\end{bmatrix}.
$$

행렬은 사상 자체라기보다는 선택한 좌표계에서 사상의 작용을 기록하는 방법이다. 이 관계를 일반적으로 정립하는 것이 다음 장의 기본정리이다.

### 4.3.3. 독립집합과 종속집합에 대한 확장

유한 차원 공간 $$V$$의 독립집합 $$v_1,\ldots,v_k$$에 임의의 출력값을 지정하자. 독립집합을 기저로 확장한 뒤 추가된 기저벡터의 출력값을 자유롭게 정할 수 있다.

따라서 선형확장은 항상 존재하지만, 독립집합이 공간 전체를 생성하지 않고 $$W\ne\{0\}$$이면 일반적으로 유일하지 않다.

반대로 종속집합의 출력값은 마음대로 지정할 수 없다. 유한 생성 목록 $$v_1,\ldots,v_k$$에 대해 출력값 $$w_i$$를 지정하는 선형사상이 그 span 위에 존재할 필요충분조건은

$$
\boxed{\sum_i a_iv_i=0\Longrightarrow\sum_i a_iw_i=0}
$$

이다.

**Proof.** 필요성은 선형성에서 즉시 나온다. 충분성은 $$T(\sum_i a_iv_i)=\sum_i a_iw_i$$로 정의하면 된다. 동일 벡터의 두 표현을 뺀 관계에 조건을 적용하면 출력이 같으므로 well-defined이고, 선형성도 따른다.

예를 들어 $$v_3=v_1+v_2$$인데 $$T(v_1)=1,T(v_2)=2,T(v_3)=4$$를 요구하면 선형확장은 불가능하다. 세 번째 값은 3으로 강제된다.

### 4.3.4. Extension from a subspace

$$U\le V$$이고 $$V$$가 유한 차원이라고 하자. 선형사상 $$S:U\to W$$는 $$V$$ 전체로 선형확장할 수 있다.

$$U$$의 기저를 $$V$$의 기저로 확장하고, 기존 기저에서는 $$S$$의 값을 사용하고 새로운 기저에서는 임의의 값을 지정하면 된다.

특히 $$V=U\oplus Z$$라는 보공간을 선택하면 $$T(u+z)=S(u)$$로 정의할 수 있다. 이 확장은 $$Z$$를 전부 0으로 보내지만 다른 확장도 가능하다.

---

## 4.4. Dimension Theorem (차원정리)

### 4.4.1. Rank and Nullity

정의역이 유한 차원인 선형사상 $$T:V\to W$$에 대하여

$$
\operatorname{rank}T=\dim\operatorname{im}T,\qquad
\operatorname{nullity}T=\dim\ker T
$$

로 정의한다.

**정리 (Dimension Theorem / Rank–Nullity Theorem).**

$$
\boxed{\dim V=\dim\ker T+\dim\operatorname{im}T.}
$$

공역 $$W$$의 차원이 유한할 필요는 없다. 정의역이 유한 차원이면 핵과 상의 차원도 유한하기 때문이다.

### 4.4.2. Proof

$$\dim V=n$$, $$\dim\ker T=k$$라 하고 핵의 기저를 $$u_1,\ldots,u_k$$로 잡는다. 제3장의 기저 확장정리에 의해

$$
B=(u_1,\ldots,u_k,v_1,\ldots,v_{n-k})
$$

가 $$V$$의 기저가 되게 할 수 있다. 이제

$$
T(v_1),\ldots,T(v_{n-k})
$$

가 상의 기저임을 증명하자.

**(1) Spanning.** $$w\in\operatorname{im}T$$이면 $$w=T(x)$$인 $$x\in V$$가 존재한다. 기저로 표현하면

$$
x=\sum_i a_iu_i+\sum_j b_jv_j
$$

이고 핵의 벡터는 0으로 보내지므로

$$
w=\sum_j b_jT(v_j).
$$

**(2) Independence.** $$\sum_j b_jT(v_j)=0$$이라 가정하면 $$\sum_j b_jv_j\in\ker T$$이다. 따라서 어떤 $$a_i$$에 대해

$$
\sum_j b_jv_j-\sum_i a_iu_i=0.
$$

그런데 $$B$$가 기저이므로 모든 계수가 0이다. 특히 모든 $$b_j=0$$이다. 따라서 상의 기저의 크기는 $$n-k$$이다.

$$
\dim\operatorname{im}T=n-k
\quad\Longrightarrow\quad
\dim V=\dim\ker T+\dim\operatorname{im}T.\qquad\Box
$$

### 4.4.3. 직관: 사라지는 방향과 남는 방향

기저 확장 과정에서 선택한 $$Z=\operatorname{span}\{v_1,\ldots,v_{n-k}\}$$에 대하여

$$
V=\ker T\oplus Z,\qquad T|_Z:Z\overset{\cong}{\longrightarrow}\operatorname{im}T.
$$

즉 핵의 방향은 모두 사라지고, 나머지 보공간은 상으로 정보 손실 없이 대응된다.

<figure style="margin:1.5rem auto;max-width:640px;">
<svg viewBox="0 0 600 220" role="img" aria-label="정의역을 핵과 보공간으로 분해하고 각각 영벡터와 상으로 보내는 선형사상" style="width:100%;height:auto;">
  <rect x="25" y="25" width="220" height="160" rx="10" fill="none" stroke="currentColor" opacity=".6"/>
  <rect x="355" y="25" width="220" height="160" rx="10" fill="none" stroke="currentColor" opacity=".6"/>
  <rect x="40" y="65" width="190" height="40" rx="5" fill="#d97706" fill-opacity=".18" stroke="#d97706"/>
  <rect x="40" y="113" width="190" height="52" rx="5" fill="#1686b8" fill-opacity=".15" stroke="#1686b8"/>
  <rect x="370" y="113" width="190" height="52" rx="5" fill="#1686b8" fill-opacity=".15" stroke="#1686b8"/>
  <g fill="currentColor" text-anchor="middle" font-size="15"><text x="135" y="48">V: n dimensions</text><text x="465" y="48">W</text><text x="135" y="90">ker T: k</text><text x="135" y="144">Z: n − k</text><text x="465" y="144">im T: n − k</text><text x="465" y="101">0</text><text x="300" y="204">dim V = nullity + rank</text></g>
  <circle cx="465" cy="90" r="4" fill="#d97706"/>
  <g stroke-width="2" fill="none"><path d="M230 85H455l-8 -5m8 5l-8 5" stroke="#d97706"/><path d="M230 139H370l-8 -5m8 5l-8 5" stroke="#1686b8"/></g>
</svg>
<figcaption>차원정리의 개념도. 보공간 Z는 선택에 따라 달라질 수 있지만 핵과 상의 차원은 사상 자체에 의해 결정된다. 오른쪽의 영벡터는 상에 속하며 그림에서는 설명을 위해 따로 표시하였다.</figcaption>
</figure>

이 관점은 정보의 손실을 자유도의 감소로 이해할 수 있게 한다. 다만 차원은 Shannon entropy와 같은 확률적 정보량은 아니다.

몫 공간을 사용하면 위 내용을 보공간 선택에 의존하지 않는 동형

$$
V/\ker T\cong\operatorname{im}T
$$

으로 표현할 수 있다. 이는 제12장의 동형정리에서 다시 다룰 것이다.

### 4.4.4. Consequences

$$\dim V=n,\dim W=m$$이 유한하다고 하자.

- $$\operatorname{rank}T\le\min(n,m)$$.
- $$n>m$$이면 $$\dim\ker T\ge n-m>0$$이므로 단사는 불가능하다.
- $$n<m$$이면 $$\dim\operatorname{im}T\le n<m$$이므로 전사는 불가능하다.
- $$n=m$$이면 단사, 전사, 동형의 세 조건이 서로 동치이다.

마지막 결과가 정사각행렬에서 $$Ax=0$$의 해가 0뿐이면 역행렬이 존재하는 이유이다. 예를 들어 $$AB=I_n$$이면 $$L_A$$는 전사이고 따라서 단사이기도 하므로 역함수를 적용하여 $$BA=I_n$$을 얻는다.

유한 차원 가정은 중요하다. 무한 차원 다항식 공간 $$\mathbb R[x]$$의 미분 사상은 전사이지만 상수 다항식이 핵에 있으므로 단사가 아니다. 반대로 $$p\mapsto xp$$는 단사이나 전사가 아니다.

### 4.4.5. Application: graphs and differential equations

정점이 $$n$$개, 간선이 $$m$$개인 무방향 그래프에 방향을 임의로 붙여 incidence matrix $$B\in\mathbb R^{n\times m}$$를 만든다. 각 간선 $$u\to v$$의 열은 $$e_v-e_u$$이다.

연결성분의 개수가 $$c$$이면 제3장에서 살펴본 spanning forest의 열들이 기저를 이룬다. 따라서

$$
\operatorname{rank}B=n-c,
\qquad
\boxed{\dim\ker B=m-n+c.}
$$

핵은 각 정점에서 순유량이 0인 간선 흐름들의 공간이다. 방향을 고려한 사이클 벡터들이 그 예이며, spanning forest 바깥의 간선 하나마다 기본 사이클을 얻는다. 이 기본 사이클들이 핵의 기저를 이룬다.

ODE의 예로 $$D:P_3(\mathbb R)\to P_2(\mathbb R)$$를 보면, 상수항에 해당하는 자유도 하나가 사라지고 나머지 세 자유도는 상에 대응한다.

$$
4=\dim P_3=\underbrace{1}_{\text{nullity}}+\underbrace{3}_{\text{rank}}.
$$

이는 적분상수가 왜 하나 필요한지에 대한 대수적 설명이다.

---

## 4.5. Rank Theorem (랭크 정리)

### 4.5.1. Row rank와 Column rank

행렬 $$A\in M_{m\times n}(F)$$의 행벡터들은 $$F^n$$의 원소이고, 열벡터들은 $$F^m$$의 원소이다.

$$
\begin{aligned}
\operatorname{rowrank}A&=\dim\operatorname{Row}(A),\\
\operatorname{colrank}A&=\dim\operatorname{Col}(A).
\end{aligned}
$$

**정리 (Rank Theorem).**

$$
\boxed{\operatorname{rowrank}A=\operatorname{colrank}A.}
$$

두 공간은 서로 다른 공간의 부분공간인데도 차원이 같다. 이 공통 값을 행렬의 rank라 한다. 차원정리와 결합하면

$$
\operatorname{rank}A=\operatorname{rank}A^T,\qquad
\operatorname{rank}A+\dim\ker L_A=n.
$$

### 4.5.2. Proof using RREF and Dimension Theorem

$$A$$의 RREF를 $$R$$이라 하자. 기본 행 연산은 가역이므로 어떤 가역행렬 $$E\in M_{m\times m}(F)$$에 대해 $$R=EA$$이다.

**(1) Row rank의 보존.** 기본 행 연산은 기존 행의 일차결합으로 새로운 행을 만든다. 역연산도 기본 행 연산들의 합성이므로

$$
\operatorname{Row}(A)=\operatorname{Row}(R).
$$

**(2) Column rank의 보존.** $$R=EA$$이고 $$E$$가 가역이므로

$$
Rx=0\iff EAx=0\iff Ax=0.
$$

따라서 $$\ker L_R=\ker L_A$$이다. 4.4의 차원정리를 각각 적용하면

$$
\begin{aligned}
\operatorname{colrank}A&=n-\dim\ker L_A,\\
\operatorname{colrank}R&=n-\dim\ker L_R.
\end{aligned}
$$

결국 두 열 랭크가 같다. 열공간 자체는 행 연산으로 바뀔 수 있지만 그 차원은 보존된다.

**(3) RREF에서 두 rank 비교.** $$R$$의 pivot 개수를 $$r$$이라 하자. 비영행은 서로 다른 pivot 위치를 가지므로 독립이고 행공간을 생성한다. 따라서 row rank는 $$r$$이다.

Pivot 열은 첫 $$r$$개의 표준기저벡터에 해당하고, 모든 열은 아래 $$m-r$$개 성분이 0이다. 그러므로 pivot 열이 열공간의 기저를 이루며 column rank도 $$r$$이다.

세 결과를 종합하면

$$
\operatorname{rowrank}A
=\operatorname{rowrank}R
=r
=\operatorname{colrank}R
=\operatorname{colrank}A.\qquad\Box
$$

이 증명은 제5장의 일반 행렬 표현 정리를 사용하지 않는다. 특히 열 랭크가 행 연산으로 보존된다는 사실을 생략하지 않는 것이 중요하다.

### 4.5.3. Example

$$
A=\begin{bmatrix}
1&2&1&0\\
2&4&3&1\\
1&2&2&1
\end{bmatrix}
\longrightarrow
R=\begin{bmatrix}
1&2&0&-1\\
0&0&1&1\\
0&0&0&0
\end{bmatrix}.
$$

Pivot은 첫 번째와 세 번째 열에 있다.

$$
\begin{aligned}
\operatorname{Row}(A)
&=\operatorname{span}\{(1,2,0,-1),(0,0,1,1)\},\\
\operatorname{Col}(A)
&=\operatorname{span}\{(1,2,1)^T,(1,3,2)^T\}.
\end{aligned}
$$

동차방정식은 $$x_1+2x_2-x_4=0,\ x_3+x_4=0$$이므로

$$
\ker L_A=\operatorname{span}
\left\{
\begin{bmatrix}-2\\1\\0\\0\end{bmatrix},
\begin{bmatrix}1\\0\\-1\\1\end{bmatrix}
\right\}.
$$

따라서

$$
\operatorname{rowrank}A=\operatorname{colrank}A=2,
\qquad \operatorname{nullity}A=2,
\qquad 4=2+2.
$$

> 열공간의 기저는 RREF의 pivot 위치를 사용하되 반드시 원래 행렬의 대응 열을 선택한다. 행공간의 기저는 RREF의 비영행을 그대로 선택해도 된다.

### 4.5.4. Linear equations and composition

연립방정식 $$Ax=b$$가 풀릴 조건은 $$b\in\operatorname{Col}(A)$$이다. 이는 확대행렬로 다음과 같이 표현할 수 있다.

$$
Ax=b\text{ has a solution}
\iff \operatorname{rank}A=\operatorname{rank}[A\mid b].
$$

해가 존재하면 해집합은 $$x_p+\ker L_A$$이고 그 자유도의 수는 $$n-\operatorname{rank}A$$이다.

또한 크기가 맞는 행렬 $$A,B$$에 대해

$$
\operatorname{rank}(AB)\le
\min(\operatorname{rank}A,\operatorname{rank}B).
$$

실제로 $$\operatorname{im}L_{AB}=L_A(\operatorname{im}L_B)\subseteq\operatorname{im}L_A$$이고, $$L_A$$를 $$\operatorname{im}L_B$$에 제한하여 차원정리를 적용하면 상의 차원이 $$\operatorname{rank}B$$ 이하임도 알 수 있다.

이는 선형 신경망에서 중간 층의 너비가 bottleneck으로 작용하는 이유와 연결된다. 활성화 함수 없는 여러 선형층의 합성은 하나의 선형사상이며, 그 rank는 각 층의 rank 이하이다. 비선형 활성화 함수가 들어가는 경우에는 전체 사상이 일반적으로 선형이 아니므로 이 명제를 그대로 적용할 수 없다.

---

## Summary

| 개념 | 핵심 |
| :--- | :--- |
| Linear Map | 일차결합 보존 |
| Kernel | 0으로 이동하는 입력 방향 |
| Image | 도달 가능한 출력 공간 |
| Linear Extension Theorem | 기저 위의 임의의 값은 유일한 선형사상을 결정 |
| Dimension Theorem | $$\dim V=\operatorname{nullity}T+\operatorname{rank}T$$ |
| Rank Theorem | $$\operatorname{rowrank}A=\operatorname{colrank}A$$ |

제3장이 벡터 공간을 분류하는 장이라면, 제4장은 공간 사이의 사상을 분류하고 그 사상이 자유도를 어떻게 변화시키는지 분석하는 장이다. 다음 장에서는 기저를 선택했을 때 선형사상과 행렬이 정확히 어떻게 대응하는지 살펴본다.

---

## Exercises

<details markdown="1">
<summary><strong>1. 선형성 판정</strong></summary>

$$T:\mathbb R^2\to\mathbb R^2$$가 $$T(x,y)=(x+y,2x-y+1)$$일 때 선형인지 판별하라.

**Solution.** $$T(0,0)=(0,1)\ne(0,0)$$이므로 선형이 아니다. 상수항을 제거하면 선형이다.

</details>

<details markdown="1">
<summary><strong>2. Kernel과 Image</strong></summary>

$$T:\mathbb R^3\to\mathbb R^2,\ T(x,y,z)=(x+y,y+z)$$의 핵과 상의 기저, rank와 nullity를 구하라.

**Solution.** $$x=-y,z=-y$$이므로 핵은 $$\operatorname{span}\{(-1,1,-1)\}$$이다. $$T(1,0,0)=(1,0)$$, $$T(0,0,1)=(0,1)$$이므로 상은 $$\mathbb R^2$$이다. rank는 2, nullity는 1이다.

</details>

<details markdown="1">
<summary><strong>3. 선형확장</strong></summary>

$$T:\mathbb R^2\to\mathbb R$$가 $$T(1,2)=3,\ T(2,1)=0$$을 만족한다. $$T(x,y)$$를 구하라.

**Solution.** 두 입력은 기저이므로 유일한 선형사상이 존재한다. $$T(x,y)=ax+by$$라 두면 $$a+2b=3,\ 2a+b=0$$이다. $$a=-1,b=2$$이므로 $$T(x,y)=-x+2y$$이다.

</details>

<details markdown="1">
<summary><strong>4. Evaluation과 다항식 보간</strong></summary>

$$T:P_3(\mathbb R)\to\mathbb R^2,\ T(p)=(p(0),p(1))$$의 핵과 rank를 구하라.

**Solution.** 핵의 원소는 0과 1을 근으로 가지므로 $$p=x(x-1)(a+bx)$$이다. 핵의 기저는 $$\{x(x-1),x^2(x-1)\}$$이고 차원은 2이다. 차원정리에 의해 rank는 $$4-2=2$$이며 전사이다.

</details>

<details markdown="1">
<summary><strong>5. 차원으로 단사와 전사 판정</strong></summary>

$$T:F^7\to F^5$$의 핵의 차원이 3이라 하자. 단사 또는 전사인가?

**Solution.** rank는 $$7-3=4$$이다. 핵이 자명하지 않아 단사가 아니고, 상의 차원이 공역의 차원 5보다 작아 전사도 아니다.

</details>

<details markdown="1">
<summary><strong>6. Rank Theorem</strong></summary>

$$A=\begin{bmatrix}1&2&3\\2&4&6\\0&1&1\end{bmatrix}$$의 rank, 열공간 및 영공간의 기저를 구하라.

**Solution.** RREF는 $$\begin{bmatrix}1&0&1\\0&1&1\\0&0&0\end{bmatrix}$$이다. rank는 2, 열공간 기저는 $$\{(1,2,0)^T,(2,4,1)^T\}$$이다. 영공간 기저는 $$\{(-1,-1,1)^T\}$$이며 차원정리를 만족한다.

</details>

<details markdown="1">
<summary><strong>7. 그래프의 사이클 공간</strong></summary>

정점 10개, 간선 15개, 연결성분 2개인 무방향 그래프의 incidence matrix의 rank와 nullity를 구하라.

**Solution.** rank는 $$10-2=8$$이고, nullity는 $$15-8=7$$이다. 각 연결성분의 spanning tree를 합한 forest는 8개의 간선을 가지며, 나머지 7개의 간선이 각각 기본 사이클을 결정한다.

</details>

---

## Reference

- 이인석, 『선형대수와 군』 (개정판), 서울대학교출판문화원, 제4장 선형사상. [출판사 공식 목차](https://uni.snupress.com/book/category?goodsidx=290&md=view).
- Pensieve, [이인석 선형대수와 군](https://nglee.github.io/2019/12/23/Benefits-of-Studying-LAAGT.html) — 특히 Rank Theorem 증명에서 열 랭크 보존을 확인하는 관점 참고.
- 생새우초밥집, [선형변환의 랭크, 무효차수, 차원정리](https://freshrimpsushi.github.io/ko/posts/3072/) — rank와 nullity의 용어 및 차원정리 참고.
- [선형대수학 1 학습 가이드: 선형사상, 핵, 상, 동형사상](https://dsm-iv.github.io/analysis/la1/ch05.html) — 기본 개념과 기저 확장을 통한 차원정리 참고.
- UCL, [MATH0007: Linear maps](https://www.homepages.ucl.ac.uk/~ucahmto/0007_2021/3-3-linear-maps.html) — 선형사상과 기저의 관계, 동형사상 및 차원정리 참고.

정의와 표준 정리를 제외한 해설, 증명 전개, 계산 예제, 그림 및 연습문제는 이 글의 목적에 맞게 독립적으로 구성하였다.
