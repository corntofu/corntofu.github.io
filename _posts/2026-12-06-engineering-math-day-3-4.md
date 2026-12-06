---
layout: post
math: true
title: "공학수학 24일 학습 — Day 3–4: 라플라스 변환과 급수해법"
date: 2026-12-06 00:01:00 +0900
description: "매개변수변환법, 라플라스 변환, 테일러 급수와 Airy 방정식을 유도 문제와 누적 복습 카드로 정리한다."
tags: math ODE engineering-mathematics
categories: Mathematics
---

[Day 1–2]({% post_url 2026-11-24-engineering-math-day-1-2 %})에서는 동차해와 특수해를 구분하고 방정식의 형태에 맞는 풀이법을 골랐다. Day 3에는 외부 입력이 있는 방정식을 풀고, Day 4에는 미지함수를 멱급수로 놓아 미분방정식에서 계수의 점화식을 얻는다. 각 문제를 먼저 풀어 보고 **뒷면**을 열어 유도 과정을 확인하자.

## Day 3. 매개변수변환법과 라플라스 변환

### 카드 1. 매개변수변환법

**앞면.** $$y^{\prime\prime}+p(x)y^{\prime}+q(x)y=f(x)$$의 독립인 동차해가 $$y_1,y_2$$일 때, $$y_p=u_1y_1+u_2y_2$$로 놓고 $$u_1^{\prime},u_2^{\prime}$$를 유도하라. 이어서 $$y^{\prime\prime}+y=\sec x$$, $$y(0)=y^{\prime}(0)=0$$을 풀어라.

<details markdown="1">
<summary><strong>뒷면 · 론스키안과 특수해</strong></summary>

두 함수를 하나의 해에 맞추는 자유도를 이용해 $$u_1^{\prime}y_1+u_2^{\prime}y_2=0$$을 부과한다. 그러면 $$y_p^{\prime}=u_1y_1^{\prime}+u_2y_2^{\prime}$$가 된다. 한 번 더 미분해 원래 식에 대입하면 $$u_1,u_2$$에 곱해진 동차방정식 항은 모두 사라진다.

$$
\begin{aligned}
y_1u_1^{\prime}+y_2u_2^{\prime}&=0,\\
y_1^{\prime}u_1^{\prime}+y_2^{\prime}u_2^{\prime}&=f.
\end{aligned}
$$

이 연립방정식의 행렬식은 론스키안 $$W=y_1y_2^{\prime}-y_1^{\prime}y_2$$다. 따라서

$$
u_1^{\prime}=-\frac{y_2f}{W},\qquad u_2^{\prime}=\frac{y_1f}{W}.
$$

예제에서 $$y_1=\cos x$$, $$y_2=\sin x$$, $$W=1$$이므로 $$u_1^{\prime}=-\tan x$$, $$u_2^{\prime}=1$$이다. 적분의 시작점을 0으로 잡으면 $$u_1(0)=u_2(0)=0$$이어서 $$y_p(0)=y_p^{\prime}(0)=0$$을 만족한다.

$$
\boxed{y(x)=\cos x\ln(\cos x)+x\sin x},\qquad -\frac{\pi}{2}<x<\frac{\pi}{2}.
$$

$$y^{\prime}=-\sin x\ln(\cos x)+x\cos x$$를 한 번 더 미분하면 $$y^{\prime\prime}+y=\sin^2 x/\cos x+\cos x=\sec x$$가 된다.

</details>

### 카드 2. 라플라스 변환에서 초기값이 나오는 이유

**앞면.** $$Y(s)=\int_0^\infty e^{-st}y(t)\,dt$$라고 하자. 부분적분으로 $$\mathcal L\{y^{\prime}\}$$와 $$\mathcal L\{y^{\prime\prime}\}$$를 유도하라.

<details markdown="1">
<summary><strong>뒷면 · 적분 경계항</strong></summary>

$$y,y^{\prime}$$가 지수 차수 이하로 증가하고 $$\operatorname{Re}s$$가 충분히 크면 위쪽 경계항은 0으로 간다. 아래쪽 경계에서 $$e^{-s0}=1$$이므로

$$
\mathcal L\{y^{\prime}\}
=\left[e^{-st}y(t)\right]_0^\infty+s\int_0^\infty e^{-st}y(t)\,dt
=sY(s)-y(0).
$$

같은 공식을 $$y^{\prime}$$에 적용하면

$$
\mathcal L\{y^{\prime\prime}\}
=s\bigl(sY(s)-y(0)\bigr)-y^{\prime}(0)
=s^2Y(s)-sy(0)-y^{\prime}(0).
$$

상수계수 ODE에서 시간 미분은 $$s$$의 다항식으로 바뀌고, 초기값은 적분의 시작점에서 나오는 항으로 식에 들어간다.

</details>

### 카드 3. 라플라스 변환으로 다시 푸는 공진

**앞면.** Day 2의 $$y^{\prime\prime}+4y=3\cos 2t$$, $$y(0)=1$$, $$y^{\prime}(0)=0$$을 라플라스 변환으로 풀어라. 특수해에 $$t$$가 붙는 과정도 설명하라.

<details markdown="1">
<summary><strong>뒷면 · 반복 인수와 역변환</strong></summary>

양변을 변환하면 $$(s^2+4)Y-s=3s/(s^2+4)$$이다. 따라서

$$
Y(s)=\frac{s}{s^2+4}+\frac{3s}{(s^2+4)^2}.
$$

입력 $$\cos 2t$$의 변환과 ODE의 응답에 같은 인수 $$s^2+4$$가 들어 있어 입력에 의한 항의 분모에서는 그 인수가 제곱된다. 라플라스 적분을 $$s$$로 미분하면 $$\mathcal L\{tf(t)\}=-F^{\prime}(s)$$이므로

$$
\mathcal L\{t\sin 2t\}=-\frac{d}{ds}\frac{2}{s^2+4}
=\frac{4s}{(s^2+4)^2}.
$$

따라서 $$\boxed{y(t)=\cos 2t+\frac{3}{4}t\sin 2t}$$를 얻는다. $$t\sin 2t$$와 그 1계 도함수는 $$t=0$$에서 모두 0이므로 초기조건도 성립한다.

</details>

### 카드 4. 입력을 쌓아 응답을 만드는 법

**앞면.** 역치와 리셋을 적용하기 전의 LIF 막전위에서 휴지막전위를 뺀 값을 $$v(t)$$라 하자. $$\tau v^{\prime}+v=RI(t)$$, $$v(0)=0$$, $$\tau>0$$일 때 임펄스 응답을 구하고 일반 입력의 응답을 적어라.

<details markdown="1">
<summary><strong>뒷면 · 지수 필터와 그린 함수</strong></summary>

라플라스 변환으로 $$(\tau s+1)V(s)=R\mathcal L\{I\}(s)$$를 얻는다. 단위 임펄스 입력에 대한 전달함수 $$R/(\tau s+1)$$의 역변환은 $$h(t)=(R/\tau)e^{-t/\tau}$$이다. 이 식은 $$t\ge0$$에서 적용하고, $$t<0$$에서는 $$h(t)=0$$으로 둔다.

$$
\boxed{v(t)=\int_0^t h(t-\xi)I(\xi)\,d\xi
=\frac{R}{\tau}\int_0^t e^{-(t-\xi)/\tau}I(\xi)\,d\xi}.
$$

시각 $$\xi$$의 입력은 현재 시각 $$t$$에서 $$e^{-(t-\xi)/\tau}$$만큼 감쇠된 응답을 남긴다. $$I(t)=I_0$$이면 적분 결과는 $$RI_0(1-e^{-t/\tau})$$이다. 두 시각을 따로 표시한 핵 $$h(t-\xi)$$는 이 입력–출력 문제에서 그린 함수의 역할을 한다.

</details>

### 카드 5. Day 1–2 누적 복습

**앞면.** $$y^{\prime}+2y=e^x$$의 좌변을 곱의 미분으로 바꾸고 일반해를 구하라. 이어서 $$y^{\prime\prime}-4y^{\prime}+4y=e^{2x}$$의 특수해 후보에 왜 $$x^2$$를 곱하는지 연산자로 설명하라.

<details markdown="1">
<summary><strong>뒷면 · 적분인자와 중근</strong></summary>

첫 식의 적분인자는 $$e^{2x}$$다. $$(e^{2x}y)^{\prime}=e^{3x}$$를 적분하면 $$y=\frac13 e^x+Ce^{-2x}$$이다.

두 번째 식의 연산자는 $$(D-2)^2$$다. $$(D-2)(e^{2x}u)=e^{2x}u^{\prime}$$이므로 $$(D-2)^2(e^{2x}u)=e^{2x}u^{\prime\prime}$$이다. $$u=1,x$$는 두 번 미분하면 0이다. $$u=x^2/2$$를 택하면 $$u^{\prime\prime}=1$$이어서 특수해 $$y_p=\tfrac12 x^2e^{2x}$$를 얻는다.

</details>

## Day 4. 테일러 급수와 급수해법

### 카드 6. 테일러 계수와 근사 오차

**앞면.** $$f(x)=\sum_{n=0}^\infty a_n(x-x_0)^n$$가 $$x_0$$ 근방에서 성립할 때 $$a_n$$을 유도하라. $$e^{0.1}$$을 3차 테일러 다항식으로 근사하고 오차의 상한을 구하라.

<details markdown="1">
<summary><strong>뒷면 · 중심에서 미분하기</strong></summary>

수렴반경 내부에서 항별로 $$n$$번 미분한다. $$x=x_0$$을 대입하면 차수가 낮은 항은 미분 과정에서 사라지고, 차수가 높은 항은 $$(x-x_0)$$의 인수가 남아 0이 된다. 따라서 $$f^{(n)}(x_0)=n!a_n$$이고

$$
a_n=\frac{f^{(n)}(x_0)}{n!}.
$$

$$e^x$$는 모든 도함수의 0에서의 값이 1이다. 따라서 $$T_3(0.1)=1+0.1+0.1^2/2!+0.1^3/3!\approx 1.1051667$$이다. 라그랑주 나머지항은 어떤 $$\xi\in(0,0.1)$$에 대해 $$R_3(0.1)=e^\xi(0.1)^4/4!$$이므로

$$
0<R_3(0.1)\le \frac{e^{0.1}(0.1)^4}{4!}<4.61\times10^{-6}.
$$

</details>

### 카드 7. 무한히 미분 가능하면 테일러 급수와 같을까?

**앞면.** $$f(x)=e^{-1/x^2}$$ ($$x\ne0$$), $$f(0)=0$$의 0 중심 테일러 급수를 구하라. 이 급수는 어떤 구간에서 원래 함수와 일치하는가?

<details markdown="1">
<summary><strong>뒷면 · 매끄러움과 해석성</strong></summary>

$$x\ne0$$에서 미분할 때마다 도함수는 $$1/x$$의 다항식과 $$e^{-1/x^2}$$의 곱으로 표현된다. 절댓값을 취하면 지수항이 모든 역거듭제곱보다 빠르게 0으로 가므로, 0에서의 차분 몫도 매번 0으로 수렴한다. 따라서 $$f^{(n)}(0)=0$$이 모든 $$n$$에 대해 성립한다.

테일러 급수는 모든 실수에서 0으로 수렴한다. 원래 함수는 $$x\ne0$$에서 양수이므로 둘이 일치하는 점은 $$x=0$$ 하나다. 해석성을 확인하려면 급수의 수렴과 함께 그 극한이 원래 함수와 일치하는지도 봐야 한다.

</details>

### 카드 8. 사인 함수를 미분방정식에서 유도하기

**앞면.** $$y^{\prime\prime}+y=0$$, $$y(0)=0,\ y^{\prime}(0)=1$$에 $$y=\sum_{n=0}^\infty a_nx^n$$을 대입하라. 점화식과 7차까지의 급수해를 구하라.

<details markdown="1">
<summary><strong>뒷면 · 같은 차수끼리 비교</strong></summary>

$$y^{\prime\prime}=\sum_{n=0}^\infty(n+2)(n+1)a_{n+2}x^n$$이므로 $$x^n$$의 계수는 $$(n+2)(n+1)a_{n+2}+a_n=0$$이다.

$$
a_{n+2}=-\frac{a_n}{(n+2)(n+1)},\qquad a_0=0,\quad a_1=1.
$$

짝수 계수는 모두 0이다. 홀수 계수는 $$a_{2k+1}=(-1)^k/(2k+1)!$$이므로

$$
y=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\cdots=\sin x.
$$

연속한 홀수차 항의 절댓값 비는 $$\lvert x\rvert^2/((2k+3)(2k+2))$$로, 고정된 모든 $$x$$에서 0으로 간다. 따라서 수렴반경은 무한대다.

</details>

### 카드 9. Airy 방정식의 세 칸 점화식

**앞면.** Airy 방정식 $$y^{\prime\prime}-xy=0$$에서 정칙점 $$x=0$$을 중심으로 급수해를 구하라. $$a_0,a_1$$을 남긴 채 처음 세 개의 0이 아닌 항을 두 계열별로 적고 수렴반경을 구하라.

<details markdown="1">
<summary><strong>뒷면 · 계수의 세 계열</strong></summary>

$$xy=\sum_{n=1}^\infty a_{n-1}x^n$$에는 상수항이 없다. 따라서 상수항에서 $$2a_2=0$$이다. $$n\ge1$$인 항의 계수를 비교하면

$$
(n+2)(n+1)a_{n+2}=a_{n-1}
\quad\Longrightarrow\quad
a_{k+3}=\frac{a_k}{(k+3)(k+2)},\quad k\ge0.
$$

점화식이 세 칸씩 이동한다. $$a_2=0$$이므로 $$a_2,a_5,\dots$$는 모두 0이다. $$a_0=y(0)$$과 $$a_1=y^{\prime}(0)$$은 자유롭게 정할 수 있다.

$$
y(x)=a_0\left(1+\frac{x^3}{6}+\frac{x^6}{180}+\cdots\right)
+a_1\left(x+\frac{x^4}{12}+\frac{x^7}{504}+\cdots\right).
$$

각 0이 아닌 계열에서 다음 항과 현재 항의 절댓값 비는 $$\lvert x\rvert^3/((k+3)(k+2))$$로, 고정된 모든 $$x$$에서 0으로 간다. 두 계열의 수렴반경은 모두 무한대다.

</details>

### 카드 10. 수렴반경과 경계점

**앞면.** $$\sum_{n=0}^\infty(-1)^n x^{2n}$$의 실수 수렴구간을 구하라. 그 합이 $$1/(1+x^2)$$일 때, 이 함수가 실수 전체에서 정의되어 있다는 사실과 수렴구간의 관계를 설명하라.

<details markdown="1">
<summary><strong>뒷면 · 급수의 중심과 유효 범위</strong></summary>

공비가 $$-x^2$$인 등비급수이므로 $$\lvert x\rvert<1$$에서 수렴하고 합은 $$1/(1+x^2)$$이다. $$x=\pm1$$이면 항이 0으로 가지 않으므로 양쪽 경계에서 모두 발산한다. 따라서 수렴반경은 1, 실수 수렴구간은 $$(-1,1)$$이다.

함수는 모든 실수에서 정의되어 있다. 복소평면에서 보면 중심 0으로부터 거리 1인 $$x=\pm i$$에 극점이 있고, 그 거리가 이 테일러 급수의 수렴반경이다.

</details>

### 카드 11. Day 1–3 누적 복습

**앞면.** 다음 세 문제의 풀이법을 고르고 첫 줄을 써 보라.

1. $$y^{\prime}+2y=e^x$$
2. $$y^{\prime\prime}-4y^{\prime}+4y=0$$
3. $$y^{\prime\prime}+4y=3\cos 2t$$, $$y(0)=1,\ y^{\prime}(0)=0$$

이어서 $$y^{\prime\prime}-xy=0$$의 0 근방 해를 구할 때 급수해법이 편리한 이유를 설명하라.

<details markdown="1">
<summary><strong>뒷면 · 식의 구조로 방법 고르기</strong></summary>

1. **적분인자.** $$(e^{2x}y)^{\prime}=e^{3x}$$.
2. **특성방정식.** $$(r-2)^2=0$$이므로 독립인 동차해는 $$e^{2x},xe^{2x}$$이다.
3. **라플라스 변환.** $$(s^2+4)Y-s=3s/(s^2+4)$$. 미정계수법으로 풀 때는 공진 때문에 특수해 후보에 $$t$$를 곱한다.

Airy 방정식의 계수 $$-x$$는 0 근방에서 해석적이고 최고차항의 계수는 1이다. 따라서 0은 정칙점이다. 미분은 급수 계수의 인덱스를 두 칸 옮기고 $$x$$를 곱하면 한 칸 밀린다. 같은 차수끼리 비교하면 이 두 연산을 하나의 점화식으로 정리할 수 있다.

</details>
