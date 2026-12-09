---
layout: post
math: true
title: "선형대수와 군 6장 - 행렬식 (Determinant)"
date: 2026-12-09 22:30:00 +0900
description: "교대 다중선형성과 순열의 부호로 행렬식을 구성하고, 행렬식의 성질과 크래머 공식을 유도한다."
tags: [math, linear-algebra, group-theory]
categories: [mathematics]
toc:
  sidebar: left
---

# 6. 행렬식 (Determinant)

[제5장 기본정리]({% post_url 2026-12-06-linear-algebra-and-groups-chapter-5 %})에서 행렬의 열은 기저벡터가 어디로 가는지를 기록했다. 정사각행렬의 열들이 더 낮은 차원의 부분공간에 놓이면 선형변환이 전체 공간을 그 부분공간 안으로 보낸다. 행렬식은 이때 0이고, 열들이 기저를 이루면 0이 아니다. 실수 공간에서는 그 수의 절댓값이 부피의 배율이고, 가역인 경우 부호는 방향을 보존하는지 뒤집는지를 나타낸다.

이 글은 이인석 저 『선형대수와 군』 개정판의 공개 목차 6.1–6.6절을 따라 구성한 학습 노트이다. 이하 $$n\ge 1$$, $$F$$는 체이고, 부피의 해석에서는 $$F=\mathbb R$$로 둔다.

## 6.1. 교대 다중선형 형식 (Alternating Multilinear Form)

### 한 자리씩 선형이라는 뜻

$$n$$개 벡터를 받아 스칼라를 돌려주는 함수 $$D:V^n\to F$$가 **다중선형**이라는 것은, 나머지 입력을 고정했을 때 각 자리의 함수가 선형이라는 뜻이다. 예를 들어 $$j$$번째 자리에서는

$$
D(\ldots,\alpha u+\beta v,\ldots)
=\alpha D(\ldots,u,\ldots)+\beta D(\ldots,v,\ldots).
$$

두 자리의 입력을 동시에 $$c$$배 하면 $$c$$가 각 자리에서 하나씩 빠져나와 결과는 $$c^2$$배가 된다. 행렬식의 열별 선형성을 사용할 때도 한 번에 어느 열을 바꾸는지 지정한다.

### 같은 벡터가 두 번 나오면 0

다중선형 형식 $$D$$가 서로 다른 두 자리에 같은 벡터를 넣었을 때 항상 0이면 **교대 형식**이라 한다. 두 자리에 모두 $$u+v$$를 넣고 전개하면 $$D(\ldots,u,\ldots,u,\ldots)$$와 $$D(\ldots,v,\ldots,v,\ldots)$$가 0이므로

$$
D(\ldots,u,\ldots,v,\ldots)
=-D(\ldots,v,\ldots,u,\ldots).
$$

따라서 두 입력을 교환할 때마다 부호가 바뀐다. 또 입력 벡터들이 일차종속이면 그중 하나를 나머지의 일차결합으로 쓸 수 있다. 그 자리에서 전개하면 모든 항에 같은 벡터가 두 번 나오므로 값은 0이다.

예를 들어 $$u=(x_1,y_1)^T$$와 $$v=(x_2,y_2)^T$$에 대해 $$D(u,v)=x_1y_2-x_2y_1$$은 교대 이중선형 형식이다. 실수 평면에서 $$\lvert D(u,v)\rvert$$는 두 벡터가 만드는 평행사변형의 넓이이고, 값의 부호는 순서쌍 $$(u,v)$$의 방향을 나타낸다.

## 6.2. 대칭군 (Symmetric Group)

집합 $$\{1,\ldots,n\}$$에서 자기 자신으로 가는 전단사를 **순열**이라 한다. 모든 순열을 모은 $$S_n$$은 함수 합성으로 군을 이룬다. 합성은 결합법칙을 만족하고, 항등순열과 역순열은 각각 항등원과 역원이다. $$\sigma\tau$$는 $$\tau$$를 먼저 적용하는 $$\sigma\circ\tau$$로 쓴다. 첫 번째 원소의 상은 $$n$$가지, 두 번째는 $$n-1$$가지로 고를 수 있으므로 $$\lvert S_n\rvert=n!$$이다.

예를 들어 $$S_3$$에서 순환 표기 $$(12)$$는 1과 2를 서로 교환한다. $$(12)(23)$$은 1을 2로 보내고, $$(23)(12)$$는 1을 3으로 보낸다. 즉 $$S_3$$에서는 합성 순서에 따라 결과가 달라진다.

$$\sigma$$를 값의 목록 $$(\sigma(1),\ldots,\sigma(n))$$으로 쓸 때, $$i<j$$인데 $$\sigma(i)>\sigma(j)$$이면 $$(i,j)$$는 **역전**이다. 역전의 개수를 $$\operatorname{inv}(\sigma)$$라 하면 순열의 부호는

$$
\operatorname{sgn}(\sigma)=(-1)^{\operatorname{inv}(\sigma)}
$$

이다. 예를 들어 $$\sigma=(2,3,1)$$은 역전이 $$(1,3),(2,3)$$ 두 개이므로 부호는 $$+1$$이다. $$\tau=(2,1,3)$$은 역전이 하나이므로 부호는 $$-1$$이다.

이웃한 두 위치를 교환하면 그 두 값의 상대 순서만 뒤집히므로 역전 개수의 홀짝이 바뀐다. 순열은 이웃한 교환을 반복해서 만들 수 있으므로, 어떤 교환 순서를 사용하더라도 교환 횟수의 홀짝은 순열의 부호로 결정된다. 두 순열을 합성하는 것은 두 교환 목록을 이어 붙이는 일이므로

$$
\operatorname{sgn}(\sigma\tau)
=\operatorname{sgn}(\sigma)\operatorname{sgn}(\tau),
\qquad
\operatorname{sgn}(\sigma^{-1})=\operatorname{sgn}(\sigma).
$$

즉 $$\operatorname{sgn}:S_n\to\{+1,-1\}$$은 곱셈을 보존하는 군 준동형이다. 교대 형식에서 입력을 $$\sigma$$ 순서로 재배열했을 때 붙는 부호도 이 값이다.

## 6.3. Determinant의 정의 I (정사각행렬)

$$A=(a_{ij})\in M_n(F)$$의 $$j$$번째 열을 $$a_j$$라 하자. 행렬식은 열에 관하여 교대 다중선형이고 $$D(e_1,\ldots,e_n)=1$$로 정규화한 형식의 값 $$D(a_1,\ldots,a_n)$$이다. 이런 형식이 어떻게 결정되는지 표준기저로 전개해 보자.

$$
\begin{aligned}
D(a_1,\ldots,a_n)
&=\sum_{i_1,\ldots,i_n=1}^n
  \left(\prod_{j=1}^n a_{i_j,j}\right)D(e_{i_1},\ldots,e_{i_n})\\
&=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)
  \prod_{j=1}^n a_{\sigma(j),j}.
\end{aligned}
$$

첫 줄에는 $$n^n$$개 항이 있다. 교대성 때문에 인덱스가 중복된 항은 0이다. 남은 인덱스 목록은 $$1,\ldots,n$$을 한 번씩 쓰므로 정확히 순열이고, 정규화 조건과 교환 법칙으로 그 항의 계수에 순열의 부호가 붙는다.

이 전개로 유일성이 성립한다. 또 이 합으로 함수를 만들면 각 항에서 각 열의 성분을 하나씩 곱하므로 열마다 선형이다. 두 열이 같으면 그 두 열에 배정된 행을 맞바꾼 순열끼리 항이 쌍을 이루어 서로 상쇄된다. 단위행렬에서는 항등순열 항만 남아 값이 1이다. 따라서 세 조건을 만족하는 함수가 실제로 존재한다. 순열을 역순열로 바꾸면 행마다 성분을 하나 뽑는 형태의 **라이프니츠 공식**도 얻는다.

$$
\boxed{\det A
=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)
  \prod_{j=1}^n a_{\sigma(j),j}
=\sum_{\sigma\in S_n}\operatorname{sgn}(\sigma)
  \prod_{i=1}^n a_{i,\sigma(i)}.}
$$

이제 $$2\times 2$$에서 $$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$$가 되는 이유도 보인다. 항등순열이 고른 곱 $$ad$$에는 $$+1$$이, 두 자리를 바꾸는 순열이 고른 곱 $$bc$$에는 $$-1$$이 붙는다. 순열행렬 $$P_\sigma=[\,e_{\sigma(1)}\ \cdots\ e_{\sigma(n)}\,]$$에서는 $$\det P_\sigma=\operatorname{sgn}(\sigma)$$이다.

## 6.4. Determinant의 성질

### 행 연산과 계산

라이프니츠 공식에서 $$A$$를 $$A^T$$로 바꾸면 두 형태가 서로 바뀌므로 $$\det A^T=\det A$$이다. 따라서 열에 대한 다음 성질을 행에도 적용할 수 있다.

| 기본 행 연산                     | 행렬식의 변화 |
| :------------------------------- | :------------ |
| 두 행을 교환                     | $$-1$$배      |
| 한 행을 $$c$$배                  | $$c$$배       |
| 한 행에 다른 행의 $$c$$배를 더함 | 그대로        |

마지막 행 연산에서 추가로 생기는 항은 같은 행을 두 개 갖기 때문에 0이다. 상삼각행렬은 라이프니츠 공식에서 항등순열 항만 남아 대각원소의 곱이 행렬식이다. 실제로 0이 아닌 항이 되려면 행마다 고른 열 번호가 $$\sigma(i)\ge i$$여야 한다. 순열은 전체 인덱스의 합을 보존하므로 모든 $$i$$에서 등호가 성립한다. 하삼각행렬의 결과는 전치로 따라온다.

예를 들어 이후에도 사용할 행렬 $$A$$에 행 덧셈만 적용하면

$$
A=\begin{bmatrix}2&1&0\\1&3&1\\0&2&2\end{bmatrix}
\longrightarrow
\begin{bmatrix}2&1&0\\0&5/2&1\\0&2&2\end{bmatrix}
\longrightarrow
\begin{bmatrix}2&1&0\\0&5/2&1\\0&0&6/5\end{bmatrix}.
$$

두 연산 모두 행렬식을 보존하므로 $$\det A=2\cdot(5/2)\cdot(6/5)=6$$이다.

### 여인수 전개 (Cofactor Expansion)

$$A_{\widehat i,\widehat j}$$를 $$i$$행과 $$j$$열을 지운 부분행렬이라 하면, $$C_{ij}=(-1)^{i+j}\det A_{\widehat i,\widehat j}$$를 여인수라 한다. $$n=1$$일 때 빈 행렬의 행렬식은 1로 둔다. $$j$$번째 열을 $$a_j=\sum_i a_{ij}e_i$$로 전개하면

$$
\det A=\sum_{i=1}^n a_{ij}C_{ij}.
$$

각 항에서는 $$j$$열이 $$e_i$$이다. $$i$$행과 $$j$$열을 맨 앞으로 옮기면 총 $$i-1+j-1$$번의 이웃 교환이 필요하다. 새 첫 열에서 첫 번째 성분만 1이므로 라이프니츠 공식은 남은 부분행렬의 행렬식으로 줄어든다. 이때 교환 횟수가 $$(-1)^{i+j}$$를 설명한다. 전치 성질로 임의의 행에서도 같은 방식으로 전개할 수 있다. 위 예제의 첫 행으로 전개하면 $$2(3\cdot2-1\cdot2)-1(1\cdot2-1\cdot0)=6$$이 나온다.

### 곱셈성과 가역성

행렬 $$A$$를 고정하면 $$D_A(b_1,\ldots,b_n)=\det[\,Ab_1\ \cdots\ Ab_n\,]$$도 교대 다중선형이다. 6.3절의 기저 전개에서 $$D_A(e_1,\ldots,e_n)=\det A$$를 그대로 두면, 이 형식은 $$\det A$$에 행렬식을 곱한 것임을 얻는다. $$B=[\,b_1\ \cdots\ b_n\,]$$이면 따라서

$$
\boxed{\det(AB)=\det A\,\det B.}
$$

$$A$$가 가역이면 $$\det A\,\det A^{-1}=\det I_n=1$$이므로 $$\det A\ne 0$$이다. $$A$$가 가역이 아니면 열들이 일차종속이어서 교대 다중선형성에 의해 $$\det A=0$$이다. 따라서 $$\det A\ne 0$$일 때에만 열들이 $$F^n$$의 기저를 이루고 $$Ax=b$$는 모든 $$b$$에 대해 유일한 해를 가진다.

## 6.5. Determinant의 정의 II (선형변환)

$$n$$차원 벡터 공간 $$V$$의 선형변환 $$T:V\to V$$에 대해, 같은 순서기저 $$B$$를 정의역과 공역에 사용하여

$$
\boxed{\det T=\det[T]_{B\leftarrow B}}
$$

로 정의한다. 이 값이 기저와 무관해야 $$T$$에 부여할 수 있다. 다른 기저 $$C$$에서 $$P$$를 $$C$$-좌표를 $$B$$-좌표로 옮기는 가역행렬로 두면

$$
[T]_{C\leftarrow C}=P^{-1}[T]_{B\leftarrow B}P.
$$

양변에 행렬식을 적용하면 $$\det P^{-1}\det P=1$$이므로 두 표현 행렬의 행렬식이 같다.

기저를 고르기 전에 이 값을 설명할 수도 있다. 6.3절처럼 기저로 전개하면 교대 $$n$$중선형 형식은 순서기저의 벡터를 차례로 넣은 값 하나로 결정된다. 기저 좌표로 만든 행렬에 행렬식을 적용하면 0이 아닌 형식도 얻을 수 있으므로, 이 형식들의 공간은 1차원이다. 0이 아닌 형식 $$\omega$$를 고르자. $$(v_1,\ldots,v_n)\mapsto\omega(Tv_1,\ldots,Tv_n)$$도 같은 공간에 속하므로 유일한 스칼라 $$\lambda$$에 대해

$$
\omega(Tv_1,\ldots,Tv_n)=\lambda\,\omega(v_1,\ldots,v_n)
$$

가 성립한다. 양변에 순서기저를 대입하면 $$\lambda=\det[T]_{B\leftarrow B}$$가 된다. 실수 공간에서 이 관계는 선형변환이 방향 있는 부피를 $$\det T$$배 한다는 뜻이다.

## 6.6. Cramer’s Rule (크래머 공식)

$$A=[\,a_1\ \cdots\ a_n\,]$$가 가역이고 $$Ax=b$$라 하자. 해의 좌표 $$x_j$$는 $$b=\sum_k x_k a_k$$에서 $$a_j$$에 붙는 계수다. $$A_j(b)$$를 $$A$$의 $$j$$번째 열만 $$b$$로 바꾼 행렬이라 두고 그 열을 전개하자.

$$
\begin{aligned}
\det A_j(b)
&=\sum_{k=1}^n x_k\,\det[\,a_1\ \cdots\ a_{j-1}\ \ a_k\ \ a_{j+1}\ \cdots\ a_n\,]\\
&=x_j\det A.
\end{aligned}
$$

$$k\ne j$$이면 $$a_k$$가 원래 위치와 $$j$$번째 위치에 모두 있어서 해당 항은 0이다. $$k=j$$ 항만 남으므로

$$
\boxed{x_j=\frac{\det A_j(b)}{\det A}\qquad(1\le j\le n).}
$$

예를 들어 6.4절의 $$A$$에 대해 $$b=(4,6,2)^T$$를 택하자. $$\det A=6$$이고 열을 교체하여 계산하면 다음과 같다.

| 교체 행렬  | 행렬식 | 해의 좌표  |
| :--------- | :----- | :--------- |
| $$A_1(b)$$ | $$6$$  | $$x_1=1$$  |
| $$A_2(b)$$ | $$12$$ | $$x_2=2$$  |
| $$A_3(b)$$ | $$-6$$ | $$x_3=-1$$ |

실제로 $$A(1,2,-1)^T=(4,6,2)^T$$이다. 이 공식은 한 열을 바꿨을 때 방향 있는 부피가 몇 배로 변하는지를 측정해서, 원래 열기저에서의 좌표 하나를 꺼낸다.

## 참고 자료

- 이인석, 『선형대수와 군』 개정판, 제6장. [서울대학교출판문화원 공개 목차](https://uni.snupress.com/book/category?goodsidx=290&md=view)
- Gilbert Strang, MIT OpenCourseWare 18.06. [행렬식의 성질](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-18-properties-of-determinants/), [행렬식 공식과 여인수](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-19-determinant-formulas-and-cofactors/), [크래머 공식과 부피](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-20-cramers-rule-inverse-matrix-and-volume/)
- Sheldon Axler, _Linear Algebra Done Right_, 4판. [제9장 다중선형대수와 행렬식](https://linear.axler.net/LADR4e.pdf#page=346)
