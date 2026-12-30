---
layout: post
math: true
title: "공학수학 24일 학습 — Day 5–6: 디랙 델타, 임펄스 응답과 경계값 그린 함수"
date: 2026-12-12 00:01:00 +0900
description: "디랙 델타의 분포적 정의, 헤비사이드 미분, 임펄스 응답에서 그린 함수의 도출, Dirichlet 경계값 그린 함수의 직접 구성과 론스키안 공식, 케이블 방정식까지 상세히 유도한다."
tags: math ODE green-functions engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 1–2]({% post_url 2026-11-24-engineering-math-day-1-2 %})에서는 동차해와 특수해, 적분인자법과 특성방정식을 정리했고, [Day 3–4]({% post_url 2026-12-06-engineering-math-day-3-4 %})에서는 매개변수변환법·라플라스 변환·급수해법을 다뤘다. 이번에는 **미분방정식의 역연산자를 하나의 적분핵으로 나타낼 수 있을까?** 라는 질문으로 출발한다.

- **Day 5:** 디랙 델타, 헤비사이드 함수, 순간 입력에 대한 임펄스 응답, 초기값 문제의 그린 함수
- **Day 6:** 경계값 문제의 그린 함수, 연속 조건과 도함수의 점프, 론스키안 공식, 수동 신경 케이블

핵심 연결은 다음과 같다.

$$
\boxed{
L[y]=f
\quad\Longrightarrow\quad
L_xG(x,\xi)=\delta(x-\xi)
\quad\Longrightarrow\quad
y(x)=\int G(x,\xi)f(\xi)\,d\xi
}
$$

마지막 적분 표현은 **적절한 동차 초기조건 또는 경계조건과 역연산자의 존재**를 전제로 한다. 비동차 조건이나 영이 아닌 초기 상태가 있다면 그에 맞는 동차해 항을 별도로 더한다.

---

## Day 5. 디랙 델타, 임펄스 응답과 그린 함수

### 1. 디랙 델타는 왜 등장하는가?

일반 입력 $$f(t)$$를 무수히 많은 순간 입력의 중첩으로 나타내고 싶다. 이를 위해 각 시각 $$\xi$$에 집중된 단위 입력 $$\delta(t-\xi)$$를 도입한다.

$$
f(t)=\int_{-\infty}^{\infty}f(\xi)\delta(t-\xi)\,d\xi.
$$

이 식은 각 순간의 입력을 다시 합하면 원래 입력을 복원한다는 뜻이다. 다만 디랙 델타는 특정 시점에서 무한대인 **보통의 함수**로 엄밀하게 정의할 수 없다. 시험함수 $$\varphi\in C_c^\infty(\mathbb R)$$에 작용하는 분포로 정의한다.

$$
\boxed{\langle\delta_a,\varphi\rangle=\varphi(a).}
$$

직관을 얻기 위해 폭 $$2\varepsilon$$, 높이 $$1/(2\varepsilon)$$인 펄스를 생각하자.

$$
\delta_\varepsilon(t)=
\begin{cases}
\dfrac{1}{2\varepsilon},&|t|\le\varepsilon,\\
0,&|t|>\varepsilon.
\end{cases}
$$

전체 면적은 1이다.

$$
\int_{\mathbb R}\delta_\varepsilon(t)\,dt
=\int_{-\varepsilon}^\varepsilon\frac{1}{2\varepsilon}\,dt=1.
$$

연속인 시험함수를 곱하여 적분하면

$$
\int_{\mathbb R}\varphi(t)\delta_\varepsilon(t)\,dt
=\frac{1}{2\varepsilon}\int_{-\varepsilon}^{\varepsilon}\varphi(t)\,dt.
$$

적분의 평균값 정리에 의해 오른쪽은 어떤 $$c_\varepsilon\in[-\varepsilon,\varepsilon]$$에서의 $$\varphi(c_\varepsilon)$$와 같다. $$\varepsilon\to0$$일 때 $$c_\varepsilon\to0$$이므로

$$
\lim_{\varepsilon\to0}\int\varphi(t)\delta_\varepsilon(t)\,dt=\varphi(0).
$$

**펄스가 점별로 수렴한다는 주장과 분포로 수렴한다는 주장을 구별해야 한다.** 여기서는 시험함수에 적분하여 작용시킨 결과가 수렴하는 것이다.

### 2. 델타의 변수 치환과 헤비사이드 미분

$$a\ne0$$일 때, $$u=at-b$$로 치환하면 적분 방향까지 고려하여

$$
\begin{aligned}
\int_{\mathbb R}f(t)\delta(at-b)\,dt
&=\frac{1}{|a|}\int_{\mathbb R}
f\left(\frac{u+b}{a}\right)\delta(u)\,du\\
&=\frac{1}{|a|}f\left(\frac ba\right).
\end{aligned}
$$

따라서 분포의 의미에서

$$
\boxed{\delta(at-b)=\frac{1}{|a|}\delta\left(t-\frac ba\right).}
$$

예를 들어

$$
\int_{\mathbb R}t^2\delta(3t-6)\,dt
=\frac13(2)^2=\boxed{\frac43}.
$$

스케일을 무시하고 $$\delta(3t-6)=\delta(t-2)$$라고 쓰면 잘못이다.

헤비사이드 함수 $$H(t-a)$$는 $$t<a$$에서 0, $$t>a$$에서 1이다. 일반적인 도함수는 불연속점에서 존재하지 않지만 **분포 미분**으로 보면

$$
\langle DH(t-a),\varphi\rangle
=-\langle H(t-a),\varphi'\rangle
=-\int_a^\infty\varphi'(t)\,dt
=\varphi(a).
$$

이는 $$\langle\delta(t-a),\varphi\rangle$$와 같으므로

$$
\boxed{DH(t-a)=\delta(t-a).}
$$

### 3. 임펄스 응답을 직접 구하기

$$\lambda>0$$, 충격 이전에 정지한 계를 생각하자.

$$
h'(t)+\lambda h(t)=\delta(t),\qquad h(0^-)=0.
$$

충격점에서 상수 값을 결정해야 하므로 $$[-\varepsilon,\varepsilon]$$에서 적분한다.

$$
h(\varepsilon)-h(-\varepsilon)
+\lambda\int_{-\varepsilon}^{\varepsilon}h(t)\,dt=1.
$$

$$h$$가 이 지점에서 유계라고 가정하고 $$\varepsilon\to0^+$$를 취하면 적분항은 0으로 간다.

$$
h(0^+)-h(0^-)=1.
$$

따라서 $$h(0^+)=1$$이다. $$t>0$$에서는 외력이 사라지므로

$$
h'+\lambda h=0
\quad\Longrightarrow\quad
h(t)=Ce^{-\lambda t}.
$$

$$h(0^+)=1$$을 적용하면 $$C=1$$이고, 입력 이전 응답이 0이라는 조건을 포함하면

$$
\boxed{h(t)=H(t)e^{-\lambda t}.}
$$

**검산.** 분포 미분을 취하면

$$
h'=\delta(t)e^{-\lambda t}-\lambda H(t)e^{-\lambda t}
=\delta(t)-\lambda h.
$$

따라서 $$h'+\lambda h=\delta(t)$$가 맞다.

### 4. 그린 함수와 적분인자법의 관계

$$
y'(t)+p(t)y(t)=f(t),\qquad y(0)=0
$$

를 생각하자. 시각 $$\xi$$에 단위 충격을 넣은 응답 $$G(t,\xi)$$를 구하고, 전체 입력을 중첩하면 된다.

$$
\partial_tG(t,\xi)+p(t)G(t,\xi)=\delta(t-\xi).
$$

인과성을 가정하면 $$t<\xi$$에서 $$G=0$$이고, $$t>\xi$$에서

$$
\partial_tG+p(t)G=0.
$$

변수분리로

$$
G(t,\xi)=C(\xi)\exp\left(-\int_\xi^t p(u)\,du\right).
$$

충격점 적분으로 $$[G]_{t=\xi}=1$$을 얻으므로 $$C(\xi)=1$$이다.

$$
\boxed{
G(t,\xi)=H(t-\xi)\exp\left(-\int_\xi^t p(u)\,du\right).
}
$$

이때

$$
\boxed{
y(t)=\int_0^t\exp\left(-\int_\xi^t p(u)\,du\right)f(\xi)\,d\xi.
}
$$

적분인자 $$\mu(t)=\exp(\int_0^t p(u)\,du)$$를 이용한 식

$$
y(t)=\frac{1}{\mu(t)}\int_0^t\mu(\xi)f(\xi)\,d\xi
$$

와 같은 결과다. 실제로

$$
\frac{\mu(\xi)}{\mu(t)}
=\exp\left(-\int_\xi^t p(u)\,du\right).
$$

즉, **적분인자법은 일계 미분연산자의 그린 함수를 구하는 한 가지 방법**이기도 하다.

### 5. 뉴런의 임펄스 응답과 스파이크열

역치와 리셋을 무시한 수동 막전위에서 휴지전위를 뺀 값을 $$v$$라고 하면

$$
C_m\dot v+\frac{v}{R_m}=I(t),\qquad \tau_m=R_mC_m.
$$

시각 $$t_0$$에 전하 $$Q$$가 순간적으로 주입되면 $$I(t)=Q\delta(t-t_0)$$이다. 충격 주변을 적분하여

$$
C_m\bigl(v(t_0^+)-v(t_0^-)\bigr)=Q
$$

를 얻는다. 충격 이전 $$v=0$$이라면 $$v(t_0^+)=Q/C_m$$이다. 이후 동차해는 감쇠하므로

$$
\boxed{
v(t)=\frac{Q}{C_m}H(t-t_0)e^{-(t-t_0)/\tau_m}.
}
$$

여러 시점의 입력 $$I(t)=\sum_kQ_k\delta(t-t_k)$$에 대해서는 선형성으로

$$
\boxed{
v(t)=\sum_k\frac{Q_k}{C_m}H(t-t_k)e^{-(t-t_k)/\tau_m}.
}
$$

이는 [Dayan & Abbott Chapter 1]({% post_url 2026-11-26-dayan-abbott-chapter-1 %})에서 스파이크열을 $$\rho(t)=\sum_i\delta(t-t_i)$$로 표현한 것과 바로 연결된다. **스파이크 시각을 델타로 표현하고, 각 델타에 대한 선형 응답을 더한다.** 단, 발화 임계값과 리셋을 적용한 전체 LIF 계는 선형이 아니다.

### Day 5 연습 카드

#### 카드 1. 델타의 변수 치환

**앞면.** $$\int_{\mathbb R}t^2\delta(3t-6)\,dt$$를 구하고 계수 $$1/3$$이 나오는 이유를 설명하라.

<details markdown="1">
<summary><strong>뒷면 · 치환과 검산</strong></summary>

$$u=3t-6$$이면 $$t=(u+6)/3$$, $$dt=du/3$$이다.

$$
\begin{aligned}
\int t^2\delta(3t-6)\,dt
&=\frac13\int\left(\frac{u+6}{3}\right)^2\delta(u)\,du\\
&=\frac13\left(\frac63\right)^2\\
&=\boxed{\frac43}.
\end{aligned}
$$

$$1/3$$은 변수 치환의 야코비안이고, 일반적으로 $$1/\lvert a\rvert$$가 된다.

</details>

#### 카드 2. 임펄스의 점프 조건

**앞면.** 초기 정지 상태에서 $$2y'+6y=4\delta(t-1)$$을 풀고 분포 미분으로 검산하라.

<details markdown="1">
<summary><strong>뒷면 · 충격 전후 계산</strong></summary>

$$t=1$$ 양쪽을 적분하여 $$2[y]_{t=1}=4$$이므로 $$y(1^+)=2$$이다. $$t>1$$에서는 $$y'+3y=0$$이므로 $$y(t)=2e^{-3(t-1)}$$이다. 따라서

$$
\boxed{y(t)=2H(t-1)e^{-3(t-1)}}.
$$

분포 미분으로 $$y'=2\delta(t-1)-6H(t-1)e^{-3(t-1)}$$이므로

$$
2y'+6y
=4\delta(t-1)-12He^{-3(t-1)}+12He^{-3(t-1)}
=4\delta(t-1).
$$

</details>

#### 카드 3. 그린 함수로 다시 푸는 적분인자법

**앞면.** $$y'+2y=3,\ y(0)=0$$을 그린 함수로 풀고 직접 미분하여 검산하라.

<details markdown="1">
<summary><strong>뒷면 · 적분 응답</strong></summary>

$$G(t,\xi)=H(t-\xi)e^{-2(t-\xi)}$$이므로

$$
\begin{aligned}
y(t)&=3\int_0^te^{-2(t-\xi)}\,d\xi\\
&=3e^{-2t}\left[\frac{e^{2\xi}}2\right]_0^t\\
&=\boxed{\frac32(1-e^{-2t})}.
\end{aligned}
$$

미분하면 $$y'=3e^{-2t}$$이고, $$2y=3(1-e^{-2t})$$이므로 $$y'+2y=3$$이다. $$y(0)=0$$도 성립한다.

</details>

#### 카드 4. 라플라스 변환으로 지연 입력 풀기

**앞면.** $$y'+2y=3\delta(t-1),\ y(0)=0$$을 라플라스 변환으로 풀어라.

<details markdown="1">
<summary><strong>뒷면 · 시간 지연 정리</strong></summary>

$$\mathcal L\{y'\}=sY(s)-y(0)$$, $$\mathcal L\{\delta(t-1)\}=e^{-s}$$이므로

$$
(s+2)Y(s)=3e^{-s},
\qquad
Y(s)=e^{-s}\frac3{s+2}.
$$

$$\mathcal L^{-1}\{3/(s+2)\}=3e^{-2t}$$이고, 지연 정리 $$\mathcal L^{-1}\{e^{-as}F(s)\}=H(t-a)f(t-a)$$를 적용하면

$$
\boxed{y(t)=3H(t-1)e^{-2(t-1)}}.
$$

충격 직후 $$y(1^+)=3$$이어서 점프 조건도 성립한다.

</details>

#### 카드 5. 누적 복습: 적분인자와 중근

**앞면.** $$y'+2y=3,\ y(0)=0$$을 적분인자법으로 풀어 Day 5 카드 3과 비교하라. 또한 $$y''+4y'+4y=0,\ y(0)=0,\ y'(0)=1$$을 풀어라.

<details markdown="1">
<summary><strong>뒷면 · 두 기초 풀이법</strong></summary>

첫 식에서 $$\mu=e^{2t}$$이므로 $$(e^{2t}y)'=3e^{2t}$$이다. 적분과 초기조건 적용으로 $$y=\frac32(1-e^{-2t})$$를 얻어 카드 3과 일치한다.

두 번째 식은 특성방정식 $$(r+2)^2=0$$의 중근 $$r=-2$$를 가지므로 $$y=(A+Bt)e^{-2t}$$이다. $$y(0)=0$$에서 $$A=0$$, $$y'(0)=1$$에서 $$B=1$$이므로

$$
\boxed{y(t)=te^{-2t}}.
$$

</details>

---

## Day 6. 경계값 문제의 그린 함수

### 1. 초기값 문제와 경계값 문제의 차이

Day 5에서 초기값 문제는 보통 **인과성**을 이용했다. $$t<\xi$$이면 단위 입력이 아직 가해지지 않았으므로 그린 함수가 0이었다. 반면 경계값 문제에서는 구간 양쪽의 조건을 동시에 만족해야 한다.

가장 간단한 예는

$$
-y''(x)=f(x),\qquad 0<x<1,\qquad y(0)=y(1)=0.
$$

여기서 그린 함수는

$$
\boxed{
-G_{xx}(x,\xi)=\delta(x-\xi),\qquad
G(0,\xi)=G(1,\xi)=0.
}
$$

경계조건을 포함한 연산자 $$L=-D^2$$의 역연산이 존재하면

$$
y(x)=\int_0^1G(x,\xi)f(\xi)\,d\xi.
$$

왜 이 식이 맞는가? 분포의 의미에서 미분연산자를 적분 안으로 이동하면

$$
\begin{aligned}
-y''(x)
&=\int_0^1[-G_{xx}(x,\xi)]f(\xi)\,d\xi\\
&=\int_0^1\delta(x-\xi)f(\xi)\,d\xi=f(x).
\end{aligned}
$$

그리고 $$G(0,\xi)=G(1,\xi)=0$$이므로 적분해의 두 경계값도 0이다.

이 문제에서 동차방정식 $$-z''=0$$의 해는 $$z=Ax+B$$이고, $$z(0)=z(1)=0$$이면 $$A=B=0$$이다. 따라서 동차 문제의 자명해만 존재해 유일성도 확보된다.

### 2. 왜 연속 조건과 점프 조건이 필요한가?

입력 위치 $$\xi$$를 하나 고정하고, 관찰 위치 $$x$$를 움직이면서 그린 함수 $$G(x,\xi)$$의 그래프를 보자. 아래 식에서 $$G_{xx}$$는 $$x$$에 대한 두 번째 미분이다.

$$
-G_{xx}(x,\xi)=\delta(x-\xi).
$$

단위 충격은 $$x=\xi$$에만 있으므로, 그 점의 양쪽에서는 두 번째 미분이 0이다. 따라서 양쪽 그래프는 각각 직선이다. 두 직선을 이으려면 **만나는 높이**와 **기울기가 얼마나 달라지는지**를 알아야 한다.

**함숫값이 연속인 이유**

두 직선의 높이가 입력점에서 다르다고 가정하자. 왼쪽에서 오른쪽으로 입력점을 지날 때 생기는 높이 변화는 Day 5의 계단 함수와 같다. 분포의 의미에서 계단을 한 번 미분하면 높이 차만큼의 델타가 생기고, 한 번 더 미분하면 같은 높이 차가 델타의 도함수 $$\delta'(x-\xi)$$에 곱해진다.

원래 방정식의 오른쪽에는 단위 델타만 있으므로, 델타의 도함수 항이 생기지 않으려면 높이 차가 0이어야 한다. 즉, **두 직선은 입력점에서 같은 높이로 만난다.**

**오른쪽 기울기가 왼쪽보다 1 작은 이유**

이제 두 직선이 같은 높이에서 만나므로, 첫 번째 미분 $$G_x$$는 양쪽에서 각각 일정한 기울기를 나타낸다. 입력점에서 기울기가 바뀌면, 그 변화를 한 번 더 미분할 때 델타가 생긴다. 델타의 크기는 입력점 양쪽으로 작은 거리 $$\varepsilon$$만큼 떨어진 구간을 잡고 적분하면 확인할 수 있다.

$$
-\int_{\xi-\varepsilon}^{\xi+\varepsilon} G_{xx}(x,\xi)\,dx
=
\int_{\xi-\varepsilon}^{\xi+\varepsilon}\delta(x-\xi)\,dx
=1.
$$

오른쪽은 단위 충격 전체를 포함하므로 1이다. 왼쪽은 구간 오른쪽 끝의 기울기에서 왼쪽 끝의 기울기를 뺀 뒤 부호를 바꾼 값이다. 입력점에 오른쪽에서 다가갈 때를 $$\xi^+$$, 왼쪽에서 다가갈 때를 $$\xi^-$$로 쓰면 구간을 좁혔을 때 다음 식을 얻는다.

$$
G_x(\xi^+,\xi)-G_x(\xi^-,\xi)=-1.
$$

예를 들어 입력점이 구간의 가운데라면, 다음 절에서 구할 두 직선의 기울기는 각각 왼쪽에서 $$1/2$$, 오른쪽에서 $$-1/2$$다. 두 직선은 같은 높이에서 만나고, 기울기는 그 점을 지날 때 정확히 1만큼 줄어든다.

이후에 쓰는 점프 기호 $$[\,\cdot\,]_\xi$$는 입력점에서의 **오른쪽 값 빼기 왼쪽 값**을 뜻한다. 두 조건을 이 기호로 쓰면 다음과 같다.

$$
[G]_\xi=0,\qquad [G_x]_\xi=-1.
$$

### 3. Dirichlet 그린 함수의 네 조건과 직접 구성

$$x\ne\xi$$에서는 $$G_{xx}=0$$이므로 $$G$$는 구간별 일차함수다.

$$
G(x,\xi)=
\begin{cases}
Ax+B,&x<\xi,\\
Cx+D,&x>\xi.
\end{cases}
$$

**첫 번째 조건: 왼쪽 경계.** $$G(0,\xi)=0$$에서 $$B=0$$.

**두 번째 조건: 오른쪽 경계.** $$G(1,\xi)=0$$에서 $$C+D=0$$. 오른쪽을 $$K(1-x)$$로 다시 쓰면

$$
G(x,\xi)=
\begin{cases}
Ax,&x<\xi,\\
K(1-x),&x>\xi.
\end{cases}
$$

**세 번째 조건: 연속성.**

$$
A\xi=K(1-\xi).
$$

**네 번째 조건: 도함수 점프.** 왼쪽 기울기는 $$A$$, 오른쪽 기울기는 $$-K$$이므로

$$
-K-A=-1
\quad\Longrightarrow\quad
A+K=1.
$$

이제 두 식을 풀면

$$
\begin{aligned}
K&=1-A,\\
A\xi&=(1-A)(1-\xi)\\
&=1-\xi-A+A\xi,\\
A&=1-\xi,\qquad K=\xi.
\end{aligned}
$$

따라서

$$
\boxed{
G(x,\xi)=
\begin{cases}
x(1-\xi),&0\le x\le\xi,\\
\xi(1-x),&\xi\le x\le1.
\end{cases}
}
$$

검산을 해보자. 우선 두 경계에서

$$
G(0,\xi)=0,\qquad G(1,\xi)=0.
$$

$$x=\xi$$에서 좌우 값은 모두 $$\xi(1-\xi)$$이다. 도함수 점프는

$$
G_x(\xi^+,\xi)-G_x(\xi^-,\xi)
=-\xi-(1-\xi)=-1.
$$

따라서 $$-G_{xx}=\delta(x-\xi)$$가 성립한다. 또한

$$
\boxed{G(x,\xi)=G(\xi,x)}
$$

가 성립한다. 이 대칭성은 여기서 $$-D^2$$가 동차 Dirichlet 경계조건에서 자기수반(self-adjoint)인 사실과 연결된다.

### 4. 실제 입력을 적분하여 경계값 ODE 풀기

$$
-y''(x)=x,\qquad y(0)=y(1)=0
$$

을 방금 구한 그린 함수로 풀어보자.

$$
y(x)=\int_0^1G(x,\xi)\xi\,d\xi.
$$

여기서 **$$x$$는 고정하고 $$\xi$$에 대해 적분한다**는 점에 주의한다. 따라서 $$\xi=x$$에서 적분을 나누어야 한다.

$$
\begin{aligned}
y(x)
&=\int_0^x\xi(1-x)\xi\,d\xi
+\int_x^1x(1-\xi)\xi\,d\xi\\
&=(1-x)\int_0^x\xi^2d\xi
+x\int_x^1(\xi-\xi^2)d\xi\\
&=(1-x)\frac{x^3}{3}
+x\left(\frac16-\frac{x^2}{2}+\frac{x^3}{3}\right)\\
&=\frac{x^3}{3}-\frac{x^4}{3}
+\frac{x}{6}-\frac{x^3}{2}+\frac{x^4}{3}\\
&=\boxed{\frac{x-x^3}{6}}.
\end{aligned}
$$

검산하면

$$
y'(x)=\frac{1-3x^2}{6},\qquad y''(x)=-x.
$$

따라서 $$-y''=x$$이고 $$y(0)=y(1)=0$$이다.

입력 $$f$$가 바뀌더라도 **경계조건과 연산자가 그대로이면 동일한 $$G$$를 재사용**할 수 있다. 그린 함수의 실용적인 장점이 바로 이것이다.

### 5. 론스키안을 이용한 일반 공식

보다 일반적으로

$$
L=a(x)D^2+b(x)D+c(x),\qquad a(x)\ne0
$$

를 생각하자. 계수들은 충분히 매끄럽고, 양 끝에는 분리된 동차 선형 경계조건을 부여한다고 하자. 왼쪽 조건을 만족하는 동차해를 $$u(x)$$, 오른쪽 조건을 만족하는 동차해를 $$v(x)$$로 잡는다.

$$
Lu=0,\qquad Lv=0.
$$

그린 함수를

$$
G(x,\xi)=
\begin{cases}
A(\xi)u(x),&x<\xi,\\
B(\xi)v(x),&x>\xi
\end{cases}
$$

로 놓는다. 연속 조건은

$$
Au(\xi)=Bv(\xi)
$$

이다. 이번에는 최고차항의 계수가 $$a(x)$$이므로 점프 조건은

$$
a(\xi)[G_x]_\xi=1,
$$

즉,

$$
Bv'(\xi)-Au'(\xi)=\frac1{a(\xi)}
$$

이다. 두 식을 행렬로 표현하면

$$
\begin{pmatrix}
u&-v\\
-u'&v'
\end{pmatrix}
\begin{pmatrix}A\\B\end{pmatrix}
=
\begin{pmatrix}0\\1/a\end{pmatrix}
$$

이며 모든 $$u,v,a$$의 값은 $$\xi$$에서 평가한다. 행렬식은 론스키안

$$
W(\xi)=u(\xi)v'(\xi)-u'(\xi)v(\xi)
$$

이다. $$W(\xi)\ne0$$이면 크래머 공식으로

$$
A(\xi)=\frac{v(\xi)}{a(\xi)W(\xi)},\qquad
B(\xi)=\frac{u(\xi)}{a(\xi)W(\xi)}
$$

를 얻는다. 최종적으로

$$
\boxed{
G(x,\xi)=
\begin{cases}
\dfrac{u(x)v(\xi)}{a(\xi)W(\xi)},&x\le\xi,\\[5pt]
\dfrac{u(\xi)v(x)}{a(\xi)W(\xi)},&x\ge\xi.
\end{cases}
}
$$

**검산:** 좌우에서 $$x=\xi$$를 대입한 값이 같으며,

$$
\begin{aligned}
[G_x]_\xi
&=\frac{u(\xi)v'(\xi)-u'(\xi)v(\xi)}{a(\xi)W(\xi)}\\
&=\frac1{a(\xi)}.
\end{aligned}
$$

따라서 $$L_xG=\delta(x-\xi)$$가 성립한다. 예를 들어 $$L=-D^2$$, $$u=x$$, $$v=1-x$$이면 $$a=-1$$, $$W=-1$$이어서 앞에서 구한 Dirichlet 그린 함수를 다시 얻는다.

**가역성에 대한 주의.** 동차 경계값 문제에 0이 아닌 해가 존재하면 모든 입력에 대해 역연산자를 정의할 수 없다. 실제로 $$-y''=1$$에 $$y'(0)=y'(1)=0$$을 부여하면 적분하여 $$-y'(1)+y'(0)=1$$, 즉 $$0=1$$이라는 모순을 얻는다.

### 6. 계산신경과학: 수동 케이블의 공간적 그린 함수

Day 5는 시간적으로 순간적인 입력을 다뤘다. 공간적으로 한 점에 집중된 입력도 같은 방식으로 해석할 수 있다. 균일한 수동 케이블의 정규화된 방정식을 생각하자.

$$
\tau_m\frac{\partial V}{\partial t}
=\lambda^2\frac{\partial^2V}{\partial x^2}
-V+RI(x,t).
$$

$$\tau_m$$은 막 시간상수, $$\lambda$$는 공간상수다. 정상상태에서는 $$\partial V/\partial t=0$$이므로

$$
-\lambda^2V''+V=RI(x).
$$

무한 케이블의 원점에 점 전류 입력 $$I(x)=I_0\delta(x)$$를 가하고 $$V(\pm\infty)=0$$이라고 하자. 단위 점원의 그린 함수는

$$
-\lambda^2G''+G=\delta(x).
$$

$$x\ne0$$에서 특성방정식은 $$-\lambda^2r^2+1=0$$이므로 $$r=\pm1/\lambda$$이다. 무한대에서 감쇠해야 하므로

$$
G(x)=
\begin{cases}
Ae^{x/\lambda},&x<0,\\
Be^{-x/\lambda},&x>0.
\end{cases}
$$

연속 조건으로 $$A=B$$이다. 점프 조건은

$$
-\lambda^2[G']_0=1.
$$

$$G'(0^-)=A/\lambda$$, $$G'(0^+)=-A/\lambda$$이므로

$$
-\lambda^2\left(-\frac A\lambda-\frac A\lambda\right)
=2\lambda A=1.
$$

따라서 $$A=1/(2\lambda)$$이고

$$
\boxed{G(x)=\frac{1}{2\lambda}e^{-|x|/\lambda}.}
$$

입력의 계수를 곱하면

$$
\boxed{
V(x)=\frac{RI_0}{2\lambda}e^{-|x|/\lambda}.
}
$$

검산하면 $$x\ne0$$에서 $$G''=G/\lambda^2$$이므로 $$-\lambda^2G''+G=0$$이고, 원점의 점프에서는 $$-\lambda^2[G']_0=1$$이다. 무한대에서의 경계조건도 만족한다.

$$
\frac{V(\lambda)}{V(0)}=e^{-1}\simeq0.368.
$$

즉, 입력점에서 공간상수 $$\lambda$$만큼 떨어지면 전위는 약 36.8%로 줄어든다.

| 시간적 임펄스 응답 (Day 5) | 공간적 점원 응답 (Day 6) |
| --- | --- |
| $$e^{-t/\tau_m}H(t)$$ | $$e^{-\lvert x\rvert/\lambda}$$ |
| 막 시간상수 $$\tau_m$$ | 공간상수 $$\lambda$$ |
| 과거 입력의 감쇠 | 공간적으로 떨어진 입력의 감쇠 |
| 인과적인 초기값 문제 | 양쪽 공간을 포함하는 경계값 문제 |

이 결과는 **균일하고 무한한 선형 수동 케이블의 정상상태 모델**이다. 유한한 수상돌기 길이, 분기, 비선형 이온 채널, 발화 임계값은 추가 모델링이 필요하다.

### Day 6 연습 카드

#### 카드 6. 연속성과 점프

**앞면.** $$-G_{xx}=\delta(x-\xi)$$에서 $$[G]_\xi=0$$, $$[G_x]_\xi=-1$$을 분포 미분으로 유도하라.

<details markdown="1">
<summary><strong>뒷면 · 델타와 델타의 도함수</strong></summary>

구간별 $$G$$에 대해

$$
D^2G=G''_{\mathrm{pw}}+[G']_\xi\delta_\xi+[G]_\xi\delta'_\xi.
$$

우변은 $$\delta_\xi$$뿐이므로 $$\delta_\xi'$$의 계수 $$-[G]_\xi$$는 0이어야 하고, $$\delta_\xi$$의 계수 $$-[G']_\xi$$는 1이어야 한다. 따라서

$$
\boxed{[G]_\xi=0,\qquad [G']_\xi=-1.}
$$

</details>

#### 카드 7. Dirichlet 그린 함수

**앞면.** $$-G_{xx}=\delta(x-\xi)$$, $$G(0,\xi)=G(1,\xi)=0$$을 직접 풀고 네 조건을 검산하라.

<details markdown="1">
<summary><strong>뒷면 · 양쪽 경계조건을 먼저 사용</strong></summary>

$$G=Ax$$ ($$x<\xi$$), $$G=K(1-x)$$ ($$x>\xi$$)로 놓으면 양 끝 조건을 만족한다. 연속 조건과 점프 조건은

$$
A\xi=K(1-\xi),\qquad -K-A=-1.
$$

따라서 $$A=1-\xi$$, $$K=\xi$$이고

$$
\boxed{G(x,\xi)=
\begin{cases}x(1-\xi),&x\le\xi,\\
\xi(1-x),&x\ge\xi.\end{cases}}
$$

양 끝의 값은 0이고, $$x=\xi$$에서 좌우 값은 $$\xi(1-\xi)$$로 같다. 도함수 점프는 $$-\xi-(1-\xi)=-1$$이므로 $$-G_{xx}=\delta$$를 만족한다.

</details>

#### 카드 8. 그린 함수 적분 계산

**앞면.** $$-y''=x,\ y(0)=y(1)=0$$을 그린 함수로 풀어라.

<details markdown="1">
<summary><strong>뒷면 · 적분구간 두 조각</strong></summary>

$$
\begin{aligned}
y(x)&=\int_0^1G(x,\xi)\xi\,d\xi\\
&=(1-x)\int_0^x\xi^2d\xi
+x\int_x^1(\xi-\xi^2)d\xi\\
&=\frac{x^3-x^4}{3}
+\frac{x}{6}-\frac{x^3}{2}+\frac{x^4}{3}\\
&=\boxed{\frac{x-x^3}{6}}.
\end{aligned}
$$

$$y''=-x$$이고 $$y(0)=y(1)=0$$이므로 원래 문제를 만족한다.

</details>

#### 카드 9. 론스키안 공식

**앞면.** $$L=aD^2+bD+c$$에서 왼쪽 조건을 만족하는 동차해 $$u$$, 오른쪽 조건을 만족하는 동차해 $$v$$로 그린 함수를 구하라.

<details markdown="1">
<summary><strong>뒷면 · 크래머 공식</strong></summary>

$$G=Au$$ ($$x<\xi$$), $$G=Bv$$ ($$x>\xi$$)로 놓는다. 조건은

$$
Au=Bv,\qquad Bv'-Au'=1/a.
$$

행렬식은 $$W=uv'-u'v$$이고 크래머 공식에 의해 $$A=v/(aW)$$, $$B=u/(aW)$$다. 따라서

$$
G(x,\xi)=
\begin{cases}
u(x)v(\xi)/(a(\xi)W(\xi)),&x\le\xi,\\
u(\xi)v(x)/(a(\xi)W(\xi)),&x\ge\xi.
\end{cases}
$$

좌우 극한은 동일하고 $$[G_x]_\xi=1/a(\xi)$$이므로 검산된다. $$W(\xi)\ne0$$과 역연산자의 존재가 필요하다.

</details>

#### 카드 10. 수동 케이블과 누적 복습

**앞면.** $$-\lambda^2G''+G=\delta(x)$$, $$G(\pm\infty)=0$$에서 $$G$$를 구하라. Day 5의 지수 감쇠 응답과 어떤 점이 같고 다른가?

<details markdown="1">
<summary><strong>뒷면 · 공간적 감쇠</strong></summary>

특성근은 $$\pm1/\lambda$$다. 무한대에서 감쇠하는 조각을 선택하면 $$G=Ae^{x/\lambda}$$ ($$x<0$$), $$G=Ae^{-x/\lambda}$$ ($$x>0$$)가 된다. 점프 조건은

$$
-\lambda^2[G']_0
=-\lambda^2\left(-\frac A\lambda-\frac A\lambda\right)
=2\lambda A=1.
$$

따라서

$$
\boxed{G(x)=\frac1{2\lambda}e^{-|x|/\lambda}.}
$$

Day 5의 $$H(t)e^{-t/\tau}$$는 시간의 인과적인 감쇠이고, 여기의 $$e^{-\lvert x\rvert/\lambda}$$는 점원을 중심으로 양방향으로 나타나는 공간적 감쇠다.

</details>

---

## Day 5–6 핵심 정리

1. **디랙 델타**는 일반 함수가 아닌 분포이며 $$\langle\delta_a,\varphi\rangle=\varphi(a)$$를 만족한다.
2. **헤비사이드 미분**은 $$DH(t-a)=\delta(t-a)$$이다.
3. **임펄스 응답**은 단위 충격에 대한 해이며, 일반적인 선형 입력 응답을 중첩하는 기본 구성요소다.
4. **그린 함수**는 $$L_xG(x,\xi)=\delta(x-\xi)$$를 만족하는 역연산자의 적분핵이다.
5. **경계값 문제**에서는 양쪽 경계조건을 먼저 적용한 뒤 연속 조건과 도함수의 점프를 이용해 구간별 함수를 접합한다.
6. **도함수 점프**는 이계 연산자 $$a(x)D^2+\cdots$$에서 $$[G_x]_\xi=1/a(\xi)$$다.
7. **론스키안**은 두 독립인 동차해를 이용해 그린 함수를 구성하는 과정의 행렬식이다.
8. **뉴런 모델**에서는 시간적 임펄스 응답과 공간적 케이블 응답이 모두 지수 감쇠를 보이지만 물리적 의미와 경계조건이 다르다.

이후 **Day 7: 합성곱과 그린 함수**에서는 시간 이동 불변성을 추가했을 때 $$G(t,\xi)=h(t-\xi)$$가 되는 이유를 정리한다. 그 결과

$$
y(t)=\int_{-\infty}^{\infty}h(t-\xi)f(\xi)\,d\xi=(h*f)(t)
$$

가 되고, 라플라스 변환·푸리에 변환·신호처리의 전달함수로 이어진다.

## 참고 문헌

- [Russell Herman, Green's Functions — Mathematics LibreTexts](https://math.libretexts.org/Bookshelves/Differential_Equations)
- [W. Gerstner et al., *Neuronal Dynamics*, Chapter 1](https://neuronaldynamics.epfl.ch/online/Ch1.html)
- [W. Gerstner et al., *Neuronal Dynamics*, Chapter 3](https://neuronaldynamics.epfl.ch/online/Ch3.html)
