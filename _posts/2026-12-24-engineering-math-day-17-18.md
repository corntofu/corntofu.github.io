---
layout: post
math: true
title: "공학수학 24일 학습 — Day 17–18: 푸리에 급수와 푸리에 변환"
date: 2026-12-24 08:00:00 +0900
description: "수상돌기의 같은 전압 분포를 사인과 코사인으로 각각 전개한다. 급수에서 연속 스펙트럼으로 넘어가고, 20 ms의 지연 차이가 두 EEG 트라이얼의 평균에 미치는 영향을 계산한다."
tags: math fourier-analysis engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 15–16]({% post_url 2026-12-22-engineering-math-day-15-16 %})에서는 경계조건으로 공간 모드를 고른 뒤 초기분포를 투영했다. 이번에는 한쪽 끝에서 다른 쪽 끝까지 전압이 일정한 기울기로 올라가는 수상돌기를 생각해 보자. **같은 직선을 전개하는데 왜 코사인 계수는 $$1/n^2$$로, 사인 계수는 $$1/n$$으로 줄어들까?**

- **Day 17** — 구간 밖으로 함수를 어떻게 연장하는지 살펴보고, 끝점의 점프가 계수와 부분합에 남기는 흔적을 계산한다.
- **Day 18** — 주기를 늘려 푸리에 변환을 얻고, 시간 이동으로 달라진 위상이 평균 파형을 어떻게 바꾸는지 확인한다.

---

## Day 17. 푸리에 급수

### 1. 상수항에만 왜 2가 붙을까?

주기가 $$2L$$인 실수 함수를 다음과 같이 전개한다.

$$
f(x)\sim\frac{a_0}{2}+\sum_{n=1}^{\infty}
\left[a_n\cos\frac{n\pi x}{L}+b_n\sin\frac{n\pi x}{L}\right].
$$

구간 $$[-L,L]$$에서 상수 함수 1의 제곱 노름은 $$2L$$이다. 양의 정수 $$n$$에 대해 사인과 코사인은 각각 제곱을 적분하면 $$L$$이 된다. 예를 들어

$$
\int_{-L}^{L}\cos^2\frac{n\pi x}{L}\,dx
=\frac12\int_{-L}^{L}\left(1+\cos\frac{2n\pi x}{L}\right)dx=L.
$$

급수 양변에 원하는 기저함수를 곱해 적분하면 직교성 때문에 해당 항만 남는다. 그 값을 기저함수의 제곱 노름으로 나누면 투영계수가 된다.

$$
\begin{aligned}
\frac{a_0}{2}&=\frac1{2L}\int_{-L}^{L}f(x)\,dx,\\
a_n&=\frac1L\int_{-L}^{L}f(x)\cos\frac{n\pi x}{L}\,dx,\\
b_n&=\frac1L\int_{-L}^{L}f(x)\sin\frac{n\pi x}{L}\,dx.
\end{aligned}
$$

따라서 **평균은 $$a_0/2$$**이다. 짝함수에 사인을 곱하거나 홀함수에 코사인을 곱하면 홀함수가 되어 대칭 구간의 적분이 사라진다. 이 성질을 이용하면 반구간에서 주어진 함수의 기저를 선택할 수 있다.

### 2. 양 끝을 막은 수상돌기에서 전압 램프 전개하기

초기 전압을 $$f(x)=x/L$$, $$0<x<L$$로 두자. 양 끝에서 축 방향 전류가 흐르지 않는 조건은 $$v_x(0,t)=v_x(L,t)=0$$이다. 코사인 모드는 양 끝에서 기울기가 0이므로 램프를 짝연장한다.

평균은 $$L^{-1}\int_0^L(x/L)\,dx=1/2$$이다. $$s=x/L$$, $$a=n\pi$$로 치환하고 부분적분하면

$$
\begin{aligned}
a_n&=2\int_0^1s\cos(as)\,ds\\
&=2\left[\frac{s\sin(as)}a+\frac{\cos(as)}{a^2}\right]_0^1\\
&=\frac{2[(-1)^n-1]}{(n\pi)^2}.
\end{aligned}
$$

짝수 항은 0이다. 첫 몇 항을 쓰면

$$
\frac{x}{L}=\frac12-\frac4{\pi^2}
\left(\cos\frac{\pi x}{L}+\frac19\cos\frac{3\pi x}{L}+\cdots\right).
$$

짝연장한 그래프는 주기 경계에서도 이어진다. 다만 기울기가 바뀌는 모서리가 있다. 부분적분의 첫 경계항이 사라져 계수에는 $$1/a^2$$ 항만 남았다.

### 3. 양 끝의 전압을 0으로 고정하면?

이번에는 $$v(0,t)=v(L,t)=0$$이므로 사인 모드를 쓴다. 같은 램프를 홀연장하고 앞과 같은 치환을 적용하면

$$
\begin{aligned}
b_n&=2\int_0^1s\sin(as)\,ds\\
&=2\left[-\frac{s\cos(as)}a+\frac{\sin(as)}{a^2}\right]_0^1\\
&=\frac{2(-1)^{n+1}}{n\pi}.
\end{aligned}
$$

이번에는 첫 경계항이 남는다. 주기적으로 이어 붙이면 $$x=L$$에서 왼쪽 극한은 $$+1$$, 오른쪽 극한은 $$-1$$이다. 구간 내부에서는

$$
\frac{x}{L}=\frac2\pi\left(\sin\frac{\pi x}{L}
-\frac12\sin\frac{2\pi x}{L}+\frac13\sin\frac{3\pi x}{L}-\cdots\right)
$$

이지만 오른쪽 끝에서 모든 사인 부분합은 0이다. 조각별로 매끄러운 주기함수의 급수가 점프에서 양쪽 극한의 중점으로 수렴하는 것과 일치한다.

초기 램프의 기울기 $$1/L$$은 양 끝을 막은 조건과 맞지 않고, 오른쪽 끝의 값 1은 전압 고정 조건과 맞지 않는다. 두 전개 모두 초기분포를 $$L^2(0,L)$$에서 회복하며 확산해는 $$t>0$$에서 각 경계조건을 만족한다.

정규화된 케이블 식 $$v_t=v_{xx}-v$$에서 양 끝을 막으면 평균은 $$e^{-t}/2$$이다. 양 끝의 전압을 고정하면 상수 고유모드가 없다. 그래도 첫 사인 모드의 평균은 $$L^{-1}\int_0^L\sin(\pi x/L)\,dx=2/\pi$$이다. **상수 모드가 없어도 공간 평균은 0이 아닐 수 있다.**

### 4. 부분합의 봉우리가 남는 Gibbs 현상

점프 근처를 더 자세히 보기 위해 $$(-\pi,0)$$에서 $$-1$$, $$(0,\pi)$$에서 $$1$$인 주기 사각파를 생각하자. 홀수 사인 항을 $$M$$개 남기면

$$
S_M(x)=\frac4\pi\sum_{m=0}^{M-1}\frac{\sin((2m+1)x)}{2m+1}.
$$

미분하고 유한 코사인 합을 정리하면

$$
S'_M(x)=\frac4\pi\sum_{m=0}^{M-1}\cos((2m+1)x)
=\frac2\pi\frac{\sin(2Mx)}{\sin x}.
$$

원점 오른쪽의 첫 극대점은 $$x=\pi/(2M)$$이다. $$S_M(0)=0$$이므로 도함수를 그 지점까지 적분하고 $$z=2Mx$$로 치환하면

$$
S_M\left(\frac{\pi}{2M}\right)
=\frac2\pi\int_0^\pi\frac{\sin z}{2M\sin(z/(2M))}\,dz
\longrightarrow\frac2\pi\int_0^\pi\frac{\sin z}{z}\,dz
\approx1.17898.
$$

봉우리는 점프에 가까워지지만 초과 높이는 점프 크기 2의 약 8.95%로 남는다. 오차가 큰 구간이 좁아지므로 전체 제곱 오차는 계속 줄어들 수 있다.

---

## Day 18. 푸리에 변환

### 1. 주기를 늘리면 주파수 간격이 좁아진다

오일러 공식으로 사인과 코사인을 복소지수로 묶으면 $$c_0=a_0/2$$, $$c_{\pm n}=(a_n\mp ib_n)/2$$이다. 시간 신호의 주기를 $$T$$초로 두면 주파수는 $$f_n=n/T$$ Hz, 간격은 $$\Delta f=1/T$$이다.

신호를 $$[-T/2,T/2]$$에서 잘라 변환한 값을 $$X_T(f)$$라고 하자. 이 구간을 반복한 신호의 복소 급수 계수는

$$
c_n=\frac1T\int_{-T/2}^{T/2}x(t)e^{-i2\pi f_nt}\,dt
=X_T(f_n)\Delta f.
$$

역으로 합치면 $$\sum_n X_T(f_n)e^{i2\pi f_nt}\Delta f$$라는 리만합이 된다. 충분히 매끄럽고 빠르게 감소하는 신호에서 $$T$$를 무한히 늘리면 다음 변환 쌍을 얻는다.

$$
X(f)=\int_{\mathbb R}x(t)e^{-i2\pi ft}\,dt,\qquad
x(t)=\int_{\mathbb R}X(f)e^{i2\pi ft}\,df.
$$

### 2. 짧은 펄스일수록 스펙트럼이 넓어지는 이유

중심이 0이고 폭이 $$W$$, 높이가 $$A$$인 사각 펄스의 변환은

$$
X(f)=A\int_{-W/2}^{W/2}e^{-i2\pi ft}\,dt
=A\frac{\sin(\pi fW)}{\pi f}=AW\,\mathrm{sinc}(fW)
$$

이다. 여기서 $$\mathrm{sinc}(z)=\sin(\pi z)/(\pi z)$$이며 원점의 값은 극한으로 1이다. $$X(0)=AW$$는 펄스의 넓이이고 첫 양의 영점은 $$1/W$$이다. 폭을 절반으로 줄이면 첫 영점까지의 거리는 두 배가 된다.

일반적으로 $$b\ne0$$일 때 $$x(bt)$$의 변환은 $$X(f/b)/\lvert b\rvert$$이다. 한편 $$x(t)e^{i2\pi f_ct}$$의 변환은 지수의 항을 묶으면 $$X(f-f_c)$$가 된다. 전자는 대역폭을 바꾸고 후자는 스펙트럼 전체를 옮긴다.

### 3. 인과적 지수 응답의 시작점

단위계단을 $$U(t)$$라 하고 $$h(t)=U(t)e^{-t/\tau}$$, $$\tau>0$$로 두면

$$
H(f)=\int_0^\infty e^{-(1/\tau+i2\pi f)t}\,dt
=\frac{\tau}{1+i2\pi f\tau}.
$$

매끄러운 신호를 부분적분하면 $$\mathcal F\{x'\}=[xe^{-i2\pi ft}]_{-\infty}^{\infty}+i2\pi fX$$이다. 무한대에서 경계항이 사라져도 내부의 점프는 따로 반영해야 한다. 위 응답은 원점에서 1만큼 뛰므로 분포 미분을 쓰면

$$
h'=\delta(t)-h/\tau,\qquad
(i2\pi f+1/\tau)H=1.
$$

직접 적분한 결과와 같다. 수동막 식 $$\tau_m v'+v=RI$$도 같은 계산으로 전류에서 전압으로의 전달함수 $$R/(1+i2\pi f\tau_m)$$를 얻는다.

### 4. 20 ms 늦은 반응을 평균하면 왜 25 Hz가 사라질까?

두 EEG 트라이얼의 자극 유발 반응을 $$h(t)$$와 $$h(t-\Delta)$$로 이상화하자. $$s=t-\Delta$$로 치환하면

$$
\int_{\mathbb R}h(t-\Delta)e^{-i2\pi ft}\,dt
=e^{-i2\pi f\Delta}\int_{\mathbb R}h(s)e^{-i2\pi fs}\,ds.
$$

두 트라이얼의 스펙트럼 크기는 같다. 자극 시점을 기준으로 두 파형을 평균하면

$$
M(f)=H(f)\frac{1+e^{-i2\pi f\Delta}}2
=H(f)e^{-i\pi f\Delta}\cos(\pi f\Delta).
$$

$$\Delta=0.020$$초를 대입해 보자.

| 주파수 | 두 반응의 위상차 크기 | 평균 후 상대 크기 |
|---|---|---|
| 0 Hz | 0 | 1 |
| 12.5 Hz | $$\pi/2$$ | $$1/\sqrt2$$ |
| 25 Hz | $$\pi$$ | 0 |
| 50 Hz | $$2\pi$$ | 1 |

25 Hz의 한 주기는 40 ms다. 20 ms는 정확히 반 주기여서 해당 성분이 상쇄된다. 50 Hz에서는 한 주기만큼 밀려 다시 같은 위상이 된다. 이 모형에서는 25 Hz의 홀수배에서도 상쇄가 일어나지만 시간 파형 전체는 남는다.

500 Hz로 표본화하면 20 ms는 10개 표본이다. DTFT에서도 10표본 지연의 위상 인자는 $$e^{-i2\pi( f/500 )10}$$이다. 이 상쇄 주파수는 두 반응의 지연 차이로 정해지며 EEG에 공통된 특성이 아니다.

---

## Day 17–18 핵심 정리

- 수상돌기 초기분포가 같아도 경계조건에 따라 주기 연장의 매끄러움과 계수의 감소 속도가 달라진다.
- 시간 이동은 단일 신호의 스펙트럼 크기를 보존한다. 여러 신호를 평균할 때는 위상차가 결과의 크기를 결정한다.

25 Hz에서 완전히 상쇄되고 50 Hz에서 그대로 남았다면, 평균 파형의 **전체 에너지**는 얼마나 줄었을까? 다음 글에서는 모든 주파수의 기여를 합쳐 계산한다.

## 참고 문헌

- [Brad Osgood, Stanford EE261 — The Fourier Transform and its Applications](https://see.stanford.edu/Course/EE261)
- [W. Gerstner et al., Neuronal Dynamics — Spatial Structure: The Dendritic Tree](https://neuronaldynamics.epfl.ch/online/Ch3.S2.html)
