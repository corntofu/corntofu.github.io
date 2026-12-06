---
layout: post
math: true
title: "선형대수와 군 5장 - 선형대수학의 기본정리"
date: 2026-12-06 00:01:00 +0900
description: "선형사상들의 벡터 공간에서 출발해 표준기저와 일반 기저에서 선형사상의 행렬 표현을 유도한다."
tags: [math, linear-algebra]
categories: [mathematics]
toc:
  sidebar: left
---

# 5. 기본정리 (Fundamental Theorem)

[제4장 선형사상]({% post_url 2026-11-29-linear-algebra-and-groups-chapter-4 %})의 선형확장정리에 따르면, 기저벡터들이 어디로 가는지 정하면 선형사상 전체가 결정된다. 그렇다면 그 도착점들을 좌표로 적는 것만으로 사상 전체를 계산할 수 있을까? 이 질문에서 행렬의 $$(i,j)$$ 성분이 무엇을 뜻하는지, 행렬 곱셈이 왜 선형사상의 합성과 같은 순서로 나타나는지가 나온다.

이 글은 이인석 저 『선형대수와 군』 개정판의 5.1–5.3절 목차를 따라 구성한 학습 노트이다. 이하 $$F$$는 체이고, $$V,W$$는 $$F$$ 위의 유한차원 벡터 공간이다. [서울대학교출판문화원 목차](https://uni.snupress.com/book/category?goodsidx=290&md=view)

## 5.1. 선형사상들의 벡터 공간 (Vector Space of Linear Maps)

$$V$$에서 $$W$$로 가는 선형사상들의 집합을 $$\mathcal L(V,W)$$라고 쓰자. 두 사상 $$S,T\in\mathcal L(V,W)$$와 스칼라 $$a,b\in F$$에 대해 같은 입력 $$v$$에서의 출력끼리 일차결합을 취한다.

$$
(aS+bT)(v):=aS(v)+bT(v).
$$

이 연산이 다시 선형사상을 만드는지 확인하자. $$u,v\in V$$와 $$\alpha,\beta\in F$$에 대해

$$
\begin{aligned}
(aS+bT)(\alpha u+\beta v)
&=a\bigl(\alpha S(u)+\beta S(v)\bigr)
  +b\bigl(\alpha T(u)+\beta T(v)\bigr)\\
&=\alpha(aS+bT)(u)+\beta(aS+bT)(v).
\end{aligned}
$$

따라서 $$\mathcal L(V,W)$$는 이 연산에 닫혀 있다. 영원소는 모든 입력을 $$0_W$$로 보내는 영사상이고, $$T$$의 덧셈 역원은 $$v\mapsto -T(v)$$이다. 나머지 벡터 공간 공리도 각 입력에서 $$W$$의 공리를 적용하면 성립한다. 예를 들어 $$((R+S)+T)(v)=(R(v)+S(v))+T(v)=R(v)+(S(v)+T(v))$$이므로 사상의 덧셈은 결합법칙을 만족한다.

이제 $$\dim V=n$$, $$\dim W=m$$이라 하자. $$V$$의 기저벡터 $$n$$개 각각에 대해 $$W$$의 벡터 하나를 자유롭게 고를 수 있다. 그 벡터 하나를 기록하는 데 좌표 $$m$$개가 필요하므로, 선형사상 하나를 기록하는 데 모두 $$mn$$개의 스칼라가 필요하다. 이 스칼라들을 기저벡터 하나당 한 열씩 놓으면 $$m\times n$$ 행렬이 된다. 다음 두 절에서는 이 대응이 선형동형임을 증명한다.

## 5.2. 기본정리 (표준기저의 경우)

### 표준기저의 상이 행렬의 열이 된다

선형사상 $$T:F^n\to F^m$$과 $$F^n$$의 표준기저 $$e_1,\ldots,e_n$$을 생각하자. 입력 $$x=(x_1,\ldots,x_n)^T$$는 $$x=\sum_{j=1}^n x_je_j$$이므로

$$
T(x)
=T\left(\sum_{j=1}^n x_je_j\right)
=\sum_{j=1}^n x_jT(e_j).
$$

$$a_j:=T(e_j)\in F^m$$를 $$j$$번째 열로 두어 $$A=[\,a_1\ \cdots\ a_n\,]$$을 만들면, 행렬과 벡터의 곱은 바로 이 열들의 일차결합이다.

$$
T(x)=\sum_{j=1}^n x_j a_j=Ax.
$$

$$A$$의 성분 $$a_{ij}$$는 $$T(e_j)$$의 $$i$$번째 좌표이다. 열 번호 $$j$$는 어떤 입력 기저벡터를 보냈는지를, 행 번호 $$i$$는 출력의 어느 좌표를 읽는지를 나타낸다.

### 존재와 유일성

**정리.** 모든 선형사상 $$T:F^n\to F^m$$에 대해 모든 $$x\in F^n$$에서 $$T(x)=Ax$$를 만족하는 $$m\times n$$ 행렬 $$A$$가 유일하게 존재한다. 역으로 모든 $$A\in M_{m\times n}(F)$$는 선형사상 $$x\mapsto Ax$$를 정의한다.

**증명.** 위에서 열들을 $$T(e_j)$$로 정해 존재를 보였다. 다른 행렬 $$A'$$도 같은 사상을 나타내면, 각 $$j$$에 대해 $$A'e_j=T(e_j)=Ae_j$$이다. 표준기저벡터 $$e_j$$를 곱하면 행렬의 $$j$$번째 열이 나오므로 모든 열이 같고 $$A'=A$$이다. 역으로 행렬의 분배법칙에 의해 $$A(\alpha x+\beta y)=\alpha Ax+\beta Ay$$이므로 $$x\mapsto Ax$$는 선형이다.

이 대응을 $$T\mapsto A_T$$라고 쓰면, $$aS+bT$$의 $$j$$번째 열은 $$aS(e_j)+bT(e_j)$$이다. 따라서 $$A_{aS+bT}=aA_S+bA_T$$이고, 위의 전단사성과 합쳐 아래의 선형동형을 얻는다.

$$
\mathcal L(F^n,F^m)\cong M_{m\times n}(F).
$$

예를 들어 $$T:\mathbb R^3\to\mathbb R^2$$가 $$T(x,y,z)=(2x-y,x+3z)$$라면, 표준기저의 상은 순서대로 $$(2,1)^T,(-1,0)^T,(0,3)^T$$이다. 이들을 열에 넣으면

$$
A_T=\begin{bmatrix}2&-1&0\\1&0&3\end{bmatrix},\qquad
A_T\begin{bmatrix}x\\y\\z\end{bmatrix}
=\begin{bmatrix}2x-y\\x+3z\end{bmatrix}.
$$

## 5.3. 기본정리 (일반적인 경우)

### 기저를 고르면 좌표사상을 얻는다

$$V$$의 순서 있는 기저를 $$B=(v_1,\ldots,v_n)$$, $$W$$의 순서 있는 기저를 $$C=(w_1,\ldots,w_m)$$이라 하자. 각 벡터는 기저의 일차결합으로 유일하게 표현되므로 다음 좌표사상이 정의된다.

$$
\kappa_B:V\to F^n,\qquad
\kappa_B(v)=[v]_B=
\begin{bmatrix}x_1\\\vdots\\x_n\end{bmatrix}
\quad\text{if}\quad
v=\sum_{j=1}^n x_jv_j.
$$

$$\kappa_B^{-1}$$는 좌표를 받아 $$\sum_j x_jv_j$$를 돌려준다. 두 벡터를 일차결합하면 각 기저벡터의 계수도 같은 방식으로 일차결합되므로 $$\kappa_B$$는 선형이고, 역함수가 있으므로 선형동형이다. $$\kappa_C:W\to F^m$$도 마찬가지다.

$$T:V\to W$$를 좌표로 계산하려면 입력 좌표에서 벡터를 복원하고, $$T$$를 적용한 다음, 그 결과를 $$C$$-좌표로 적으면 된다. 이 세 단계를 합성하면

$$
\widetilde T:=\kappa_C\circ T\circ\kappa_B^{-1}:F^n\longrightarrow F^m.
$$

이제 5.2절을 $$\widetilde T$$에 적용할 수 있다. $$\kappa_B^{-1}(e_j)=v_j$$이므로 $$\widetilde T$$의 행렬에서 $$j$$번째 열은

$$
\widetilde T(e_j)=\kappa_C(T(v_j))=[T(v_j)]_C
$$

이다. 따라서 다음 정리를 얻는다.

### 선형대수학의 기본정리

**정리.** 순서 있는 기저 $$B,C$$를 고정하자. 모든 선형사상 $$T:V\to W$$에 대해

$$
\boxed{[T(v)]_C=[T]_{C\leftarrow B}[v]_B\qquad(v\in V)}
$$

를 만족하는 행렬 $$[T]_{C\leftarrow B}\in M_{m\times n}(F)$$가 유일하게 존재한다. 그 $$j$$번째 열은 $$[T(v_j)]_C$$이다. 또한 $$T\mapsto[T]_{C\leftarrow B}$$는 $$\mathcal L(V,W)$$와 $$M_{m\times n}(F)$$ 사이의 선형동형이다.

**증명.** 표준기저의 경우에서 $$\widetilde T$$를 나타내는 행렬 $$A$$가 유일하게 존재함을 보였다. 여기에 $$x=[v]_B$$를 대입하면

$$
[T(v)]_C=\widetilde T([v]_B)=A[v]_B.
$$

식을 만족하는 행렬은 $$v=v_j$$를 대입하면 $$[v_j]_B=e_j$$이므로 열마다 하나로 결정된다. 역으로 임의의 행렬 $$A=(a_{ij})$$가 주어지면 각 $$j$$에 대해

$$
T(v_j):=\sum_{i=1}^m a_{ij}w_i
$$

로 지정한다. 선형확장정리에 의해 이 기저값들은 유일한 선형사상으로 확장된다. 따라서 모든 행렬에 정확히 하나의 선형사상이 대응한다. 마지막으로 $$[(aS+bT)(v_j)]_C=a[S(v_j)]_C+b[T(v_j)]_C$$이므로 이 대응은 열마다 덧셈과 스칼라 곱셈을 보존한다. $$\square$$

### 예제 (다항식의 미분)

$$T:P_2(\mathbb R)\to P_1(\mathbb R)$$를 $$T(p)=p'$$로 두고, 정의역과 공역에 각각

$$
B=(1,x+1,(x+1)^2),\qquad C=(1,2x)
$$

를 기저로 고르자. $$B$$의 원소를 순서대로 미분하면 $$0,1,2+2x$$이다. 마지막 다항식의 $$C$$-좌표가 $$(2,1)^T$$인 이유는 두 번째 기저벡터가 $$2x$$이기 때문이다. 세 결과를 열로 놓으면

$$
[T]_{C\leftarrow B}=\begin{bmatrix}0&1&2\\0&0&1\end{bmatrix}.
$$

예를 들어 $$p=3-(x+1)+2(x+1)^2$$는 $$[p]_B=(3,-1,2)^T$$로 표현된다. 행렬을 곱하면 $$[p']_C=(3,2)^T$$를 얻으므로 $$p'=3\cdot 1+2\cdot(2x)=3+4x$$이다. 실제로 직접 미분해도 $$-1+4(x+1)=3+4x$$가 나온다.

### 합성이 행렬 곱으로 표현되는 이유

$$S:W\to U$$와 $$U$$의 순서 있는 기저 $$D$$가 주어졌다고 하자. $$A=[T]_{C\leftarrow B}$$, $$M=[S]_{D\leftarrow C}$$로 두면 $$T$$의 출력과 $$S$$의 입력을 모두 $$C$$-좌표로 표현하므로 두 좌표 공식을 바로 이어 쓸 수 있다.

$$
[S(T(v))]_D
=M[T(v)]_C
=MA[v]_B.
$$

표현 행렬의 유일성에 의해 $$[S\circ T]_{D\leftarrow B}=MA$$이다. $$T$$가 먼저 작용하기 때문에 $$T$$의 행렬 $$A$$가 입력 좌표 바로 옆에 놓인다. 같은 방식으로 항등사상은 같은 기저에서 단위행렬로 표현된다.
