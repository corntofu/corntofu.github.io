---
layout: post
math: true
title: "공학수학 24일 학습 — Day 19–20: 합성곱과 Parseval 정리, 푸리에 변환으로 미분방정식 풀기"
date: 2026-12-26 08:00:00 +0900
description: "두 EEG 트라이얼의 평균에서 줄어든 에너지를 시간과 주파수 영역에서 각각 계산한다. 공간 푸리에 변환으로 열 방정식과 무한 수상돌기 케이블 방정식을 풀어 확산과 누설을 구분한다."
tags: math PDE fourier-analysis engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 17–18]({% post_url 2026-12-24-engineering-math-day-17-18 %})에서 모양이 같은 두 반응을 20 ms 차이로 평균했더니 25 Hz 성분은 사라지고 50 Hz 성분은 그대로 남았다. **평균 파형 전체의 에너지가 얼마나 줄었는지 알려면 지연 시간 외에 무엇이 더 필요할까?**

- **Day 19** — 두 반응이 겹치는 정도를 시간 영역에서 적분하고 Parseval 정리로 같은 결과를 확인한다.
- **Day 20** — 시간 대신 공간을 푸리에 변환해 수상돌기의 중심 전압이 낮아지는 두 가지 원인을 분리한다.

---

## Day 19. 합성곱과 Parseval 정리

### 1. 겹치는 길이에서 주파수별 곱셈까지

높이가 1이고 각각 $$[0,2]$$, $$[0,1]$$에서만 켜지는 펄스 $$x,h$$를 생각하자.

$$
y(t)=(x*h)(t)=\int_{\mathbb R}x(s)h(t-s)\,ds.
$$

두 함수가 동시에 1이려면 $$0\le s\le2$$와 $$t-1\le s\le t$$를 만족해야 한다. 두 구간의 교집합 길이를 읽으면

$$
y(t)=\begin{cases}
t & 0\le t<1,\\
1 & 1\le t<2,\\
3-t & 2\le t<3,\\
0 & \text{그 밖의 경우}.
\end{cases}
$$

사다리꼴의 넓이는 $$1/2+1+1/2=2$$로 두 펄스 넓이의 곱과 같다. 이 관계는 주파수 0에서 합성곱 정리를 확인한 셈이다.

시간 주파수는 Hz로 두고 $$X(f)=\int x(t)e^{-i2\pi ft}\,dt$$를 사용한다. $$x,h\in L^1(\mathbb R)$$이면 이중적분의 절댓값 적분이 $$\lVert x\rVert_1\lVert h\rVert_1<\infty$$이므로 적분 순서를 바꿀 수 있다. 안쪽에서 $$r=t-s$$로 치환하면

$$
\begin{aligned}
Y(f)&=\int_{\mathbb R}x(s)\int_{\mathbb R}h(t-s)e^{-i2\pi ft}\,dt\,ds\\
&=\int_{\mathbb R}x(s)e^{-i2\pi fs}\,ds
\int_{\mathbb R}h(r)e^{-i2\pi fr}\,dr\\
&=X(f)H(f).
\end{aligned}
$$

시간 영역에서 과거 입력의 기여를 적분하는 선형 시불변 필터는 주파수마다 입력에 $$H(f)$$를 곱한다.

### 2. Parseval 정리는 내적을 보존한다

먼저 빠르게 감소하는 매끄러운 함수에서 $$y$$의 역변환에 복소켤레를 취해 내적에 대입한다.

$$
\begin{aligned}
\langle x,y\rangle
&=\int_{\mathbb R}x(t)\overline{y(t)}\,dt\\
&=\int_{\mathbb R}\overline{Y(f)}
\left[\int_{\mathbb R}x(t)e^{-i2\pi ft}\,dt\right]df\\
&=\int_{\mathbb R}X(f)\overline{Y(f)}\,df.
\end{aligned}
$$

Plancherel 정리에 의해 이 관계는 제곱 적분 가능한 신호로 확장된다. $$y=x$$로 놓으면

$$
E_x=\int_{\mathbb R}\lvert x(t)\rvert^2\,dt
=\int_{\mathbb R}\lvert X(f)\rvert^2\,df.
$$

예를 들어 $$h(t)=U(t)e^{-t/\tau}$$, $$\tau>0$$의 시간 영역 에너지는 $$\int_0^\infty e^{-2t/\tau}\,dt=\tau/2$$이다. 주파수 영역에서도 $$H(f)=\tau/(1+i2\pi f\tau)$$에 $$z=2\pi f\tau$$를 대입하면

$$
\int_{\mathbb R}\frac{\tau^2}{1+(2\pi f\tau)^2}\,df
=\frac{\tau}{2\pi}[\arctan z]_{-\infty}^{\infty}
=\frac\tau2.
$$

이 응답을 $$\tau$$로 나누어 DC 이득을 1로 맞춘 필터는 모든 주파수에서 이득의 크기가 1 이하이다. 따라서 출력 에너지는 $$\int \lvert X(f)\rvert^2/[1+(2\pi f\tau)^2]\,df\le E_x$$이다. 변환 과정에서는 에너지가 보존되고, 필터를 통과할 때는 주파수별 이득에 따라 달라진다.

### 3. 지연된 두 반응을 평균하면 에너지가 얼마나 남을까?

자극에 맞춰 기록한 두 EEG 트라이얼을 $$h(t)$$와 $$h(t-\Delta)$$로 단순화한다. $$\Delta\ge0$$이고 두 트라이얼 모두 에너지는 $$\tau/2$$이다. 평균 파형 $$m(t)=[h(t)+h(t-\Delta)]/2$$의 제곱을 전개하면 교차항이 생긴다.

두 반응이 모두 시작된 구간은 $$t\ge\Delta$$이므로

$$
\begin{aligned}
C(\Delta)&=\int_{\mathbb R}h(t)h(t-\Delta)\,dt\\
&=e^{\Delta/\tau}\int_\Delta^\infty e^{-2t/\tau}\,dt
=\frac\tau2e^{-\Delta/\tau}.
\end{aligned}
$$

따라서 평균 파형의 에너지는

$$
E_m=\frac{2E_h+2C(\Delta)}4
=\frac\tau4(1+e^{-\Delta/\tau}),\qquad
\frac{E_m}{E_h}=\frac{1+e^{-\Delta/\tau}}2.
$$

| 지연 차이 | 개별 에너지 대비 평균 파형의 에너지 |
|---|---|
| $$0$$ | 100% |
| $$\tau/2$$ | 80.33% |
| $$\tau$$ | 68.39% |
| $$2\tau$$ | 56.77% |
| $$\Delta\to\infty$$ | 50% |

앞 글의 20 ms 지연에서도 시간상수가 40 ms라면 80.33%, 20 ms라면 68.39%가 남는다. 상쇄되는 주파수는 같아도 그 주변에 원래 신호의 에너지가 얼마나 모여 있는지가 다르다.

### 4. 주파수 영역에서 교차항 찾기

교차상관을 $$R_{xy}(s)=\int x(t)\overline{y(t-s)}\,dt$$로 정의한다. 시간 반전과 켤레를 취한 $$\widetilde y(t)=\overline{y(-t)}$$를 쓰면 $$R_{xy}=x*\widetilde y$$이다. 따라서 변환은 $$X\overline Y$$이고 자기상관의 변환은 $$\lvert H\rvert^2$$이다.

앞 글에서 구한 평균 스펙트럼은 $$M(f)=H(f)e^{-i\pi f\Delta}\cos(\pi f\Delta)$$였다. Parseval 정리와 코사인 제곱 공식을 적용하면

$$
\begin{aligned}
E_m&=\int_{\mathbb R}\lvert H(f)\rvert^2\cos^2(\pi f\Delta)\,df\\
&=\frac{E_h}{2}+\frac12\int_{\mathbb R}\lvert H(f)\rvert^2\cos(2\pi f\Delta)\,df\\
&=\frac{E_h+C(\Delta)}2.
\end{aligned}
$$

마지막 적분은 자기상관의 역변환에서 실수부만 쓴 것이다. 사인 항은 홀함수여서 적분이 0이다. 시간 영역에서 계산한 겹침이 주파수 영역에서는 위상차를 반영하는 항으로 나타났다.

두 번째 반응을 정확히 앞으로 당기면 평균은 다시 $$h(t)$$가 된다. 정렬 전후에 개별 트라이얼의 에너지는 같다. 이 계산은 전체 실수축에서 잡음 없이 모양이 같은 두 반응을 가정한다. 실제 EEG에서 평균 파형이 작아졌다는 관측만으로 개별 반응의 세기나 지연을 결정할 수 없다.

---

## Day 20. 푸리에 변환으로 ODE와 PDE 풀기

### 1. 공간을 변환할 때 달라지는 상수

이제 공간 각파수 $$k$$를 사용한다. 시간 주파수 $$f$$와 달리 지수에 $$2\pi$$를 붙이지 않으므로 역변환에 계수가 생긴다.

$$
\widehat u(k)=\int_{\mathbb R}u(x)e^{-ikx}\,dx,\qquad
u(x)=\frac1{2\pi}\int_{\mathbb R}\widehat u(k)e^{ikx}\,dk.
$$

무한대에서 경계항이 사라지면 부분적분으로 $$\widehat{u_x}=ik\widehat u$$, $$\widehat{u_{xx}}=-k^2\widehat u$$를 얻는다. Parseval 정리도 $$\lVert u\rVert_2^2=(2\pi)^{-1}\int\lvert\widehat u(k)\rvert^2\,dk$$로 바뀐다.

### 2. 상수계수 ODE에서 그린 함수 구하기

전체 실수선에서 $$-y''+a^2y=g$$, $$a>0$$이고 양쪽 무한대에서 사라지는 해를 찾자. 공간 변환을 취하면

$$
(k^2+a^2)\widehat y=\widehat g,\qquad
\widehat G(k)=\frac1{k^2+a^2}.
$$

역변환은 양쪽에서 감쇠하는 지수함수를 직접 변환해 확인할 수 있다.

$$
\int_{\mathbb R}e^{-a\lvert x\rvert}e^{-ikx}\,dx
=\frac1{a-ik}+\frac1{a+ik}=\frac{2a}{a^2+k^2}.
$$

따라서 $$G(x)=e^{-a\lvert x\rvert}/(2a)$$이고 해는 $$y=G*g$$이다. 원점에서 $$G'(0^+)-G'(0^-)=-1/2-1/2=-1$$이므로 $$-G''$$에 단위 델타가 생긴다.

여기서 $$a=0$$으로 두면 $$k=0$$에서 나눗셈이 막힌다. 실제로 $$-y''=g$$에서 양쪽 끝의 기울기가 0이라면 $$\int g\,dx=-[y']_{-\infty}^{\infty}=0$$이어야 한다. 단일 델타 입력은 이 조건을 어긴다. 기본해 $$-\lvert x\rvert/2$$는 존재하지만 무한대에서 감쇠하지 않는다.

### 3. 열은 퍼지고 파동은 이동한다

전체 실수선에서 $$u_t=Du_{xx}$$, $$D>0$$, $$u(x,0)=g(x)$$라 하자. 공간만 변환하면 시간 초기조건을 그대로 적용할 수 있다.

$$
\partial_t\widehat u=-Dk^2\widehat u
\quad\Longrightarrow\quad
\widehat u(k,t)=e^{-Dk^2t}\widehat g(k).
$$

역변환을 위해 $$I(x)=\int_{\mathbb R}e^{-bk^2}e^{ikx}\,dk$$, $$b>0$$로 둔다. $$k e^{-bk^2}=-(e^{-bk^2})'/(2b)$$를 이용해 부분적분하면

$$
I'(x)=-\frac{i}{2b}\int_{\mathbb R}(e^{-bk^2})'e^{ikx}\,dk
=-\frac{x}{2b}I(x).
$$

$$I(0)=\sqrt{\pi/b}$$이므로 $$I(x)=\sqrt{\pi/b}\,e^{-x^2/(4b)}$$이다. $$b=Dt$$를 대입하고 역변환 계수를 곱하면

$$
K_t(x)=\frac{e^{-x^2/(4Dt)}}{\sqrt{4\pi Dt}},\qquad
u(x,t)=\int_{\mathbb R}K_t(x-\xi)g(\xi)\,d\xi.
$$

반면 $$u_{tt}=c^2u_{xx}$$에 같은 초기변위와 초기속도 0을 주면 $$\widehat u_{tt}+c^2k^2\widehat u=0$$이다. 해의 코사인을 두 복소지수로 나누면

$$
\widehat u=\widehat g\cos(ckt)
=\frac{e^{-ikct}+e^{ikct}}2\widehat g
\quad\Longrightarrow\quad
u(x,t)=\frac{g(x-ct)+g(x+ct)}2.
$$

열 방정식에서 파수가 두 배가 되면 감쇠율이 네 배가 된다. 무감쇠 파동에서는 진동수가 두 배가 되고, 원래 파형의 절반씩이 좌우로 이동한다.

### 4. 무한 수상돌기에서 확산과 누설 분리하기

균질한 무한 수동 케이블에서 외부 입력이 끊긴 뒤의 전압 편차를 생각하자. $$D>0$$, $$\lambda\ge0$$이고, 초기분포는 폭 $$s_0>0$$, 공간 적분 $$A>0$$인 Gaussian이다.

$$
v_t=Dv_{xx}-\lambda v,\qquad
v(x,0)=\frac{A}{\sqrt{2\pi}s_0}e^{-x^2/(2s_0^2)}.
$$

앞의 Gaussian 적분에 $$b=1/(2s_0^2)$$를 적용하면 $$V(k,0)=Ae^{-s_0^2k^2/2}$$이다. 이제 파수별 ODE를 푼다.

$$
\begin{aligned}
V_t&=-(Dk^2+\lambda)V,\\
V(k,t)&=Ae^{-s_0^2k^2/2}e^{-(Dk^2+\lambda)t}\\
&=Ae^{-\lambda t}e^{-(s_0^2+2Dt)k^2/2}.
\end{aligned}
$$

초기 Gaussian과 비교하면 분산에 $$2Dt$$가 더해졌다. 같은 변환 쌍을 거꾸로 쓰면

$$
s(t)=\sqrt{s_0^2+2Dt},\qquad
v(x,t)=\frac{Ae^{-\lambda t}}{\sqrt{2\pi}s(t)}
e^{-x^2/(2s(t)^2)}.
$$

$$t=0$$에서 원래 폭과 높이를 회복한다. 공간 적분은 $$k=0$$에서, 최대 전압은 $$x=0$$에서 읽는다.

$$
M(t)=V(0,t)=Ae^{-\lambda t},\qquad
\frac{v(0,t)}{v(0,0)}=e^{-\lambda t}\frac{s_0}{s(t)}.
$$

원래 식을 적분해도 $$v_x=-xv/s(t)^2$$가 양쪽 무한대에서 0이므로 $$M'=D[v_x]_{-\infty}^{\infty}-\lambda M=-\lambda M$$이다.

### 5. 최대 전압이 35.4% 남았을 때

$$t_*=s_0^2/(2D)$$이면 분산이 두 배가 되어 폭은 $$\sqrt2 s_0$$가 된다.

| 조건 | 초기 대비 공간 적분 | 초기 대비 중심 전압 |
|---|---|---|
| 확산만 있을 때 | 100% | $$1/\sqrt2\approx70.7\%$$ |
| $$\lambda t_*=\ln2$$일 때 | 50% | $$1/(2\sqrt2)\approx35.4\%$$ |

잉크 한 방울이 넓게 퍼지면 전체 양이 같아도 가운데 색은 옅어진다. 이 케이블에서도 전압이 주변으로 퍼지는 것만으로 중심값이 낮아진다. 한 시점의 최대 전압만 보면 얼마나 퍼졌는지 알 수 없으므로 누설의 기여를 따로 정하기 어렵다. 공간 폭과 적분을 함께 보면 두 효과를 구분할 수 있다.

여기서 공간 적분의 단위는 전압×길이다. 전하량을 계산하려면 단위 길이당 막 정전용량 같은 물리량이 추가로 필요하다. 이 모형이 나타내는 것은 수상돌기의 막전압 분포이며 두피 EEG 전위와는 구별된다.

---

## Day 19–20 핵심 정리

- 두 반응을 평균한 파형의 제곱 노름에는 개별 에너지와 두 반응의 내적이 함께 들어간다.
- 전체 실수선의 상수계수 문제에서는 공간 변환으로 파수마다 독립적인 방정식을 얻는다. 고정된 끝점이 있다면 경계조건에 맞는 고유함수를 먼저 선택해야 한다.
- 케이블에서 확산은 공간적 폭을 키우고 누설은 공간 적분을 줄인다. 중심 전압에는 두 효과가 모두 나타난다.

## 참고 문헌

- [Brad Osgood, Stanford EE261 — The Fourier Transform and its Applications](https://see.stanford.edu/Course/EE261)
- [W. Gerstner et al., Neuronal Dynamics — Spatial Structure: The Dendritic Tree](https://neuronaldynamics.epfl.ch/online/Ch3.S2.html)
