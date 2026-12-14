---
layout: post
math: true
title: "공학수학 24일 학습 — Day 7–8: 합성곱과 다차원 그린 함수"
date: 2026-12-14 08:00:00 +0900
description: "시간 불변성에서 합성곱을 유도하고 수동 신경막의 이산 응답을 계산한다. 구면과 원의 플럭스로 다차원 기본해를 정규화하고 영상법과 EEG 전류 쌍극자에 적용한다."
tags: math ODE PDE green-functions engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 5–6]({% post_url 2026-12-12-engineering-math-day-5-6 %})에서는 단위 임펄스에 대한 응답을 구한 뒤 이를 중첩해 미분방정식을 풀었다. 그런데 매번 입력 시각을 바꿔 가며 같은 방정식을 다시 풀어야 할까?

**입력과 관측을 함께 옮겼을 때 응답이 그대로라면 한 번 구한 답을 옮겨 쓸 수 있다.** 시간축에서 이 성질을 살펴본 뒤 공간에서 경계가 어떤 차이를 만드는지 확인해 보자.

- **Day 7** — 시간 불변성, 인과적 합성곱, 라플라스 변환, 이동평균 필터와 수동 신경막
- **Day 8** — 다차원 델타, 자유공간 기본해, 영상법과 EEG 전류 쌍극자

---

## Day 7. 합성곱과 그린 함수

### 1. 두 시간 변수가 하나로 줄어드는 조건

초기 상태가 0인 선형계의 입력–출력 연산자를 $$S$$라 하자. 원점의 단위 임펄스에 대한 응답을 $$h(t)=S[\delta](t)$$라고 쓰면, 시각 $$\tau$$에 가한 임펄스의 응답은 $$G(t,\tau)=S[\delta(\cdot-\tau)](t)$$이다.

시간 불변성이란 입력을 늦춘 만큼 출력도 늦어지는 성질이다. 초기조건까지 포함해 허용되는 이동에 대해 이 성질을 적용하면

$$
S[f(\cdot-\tau)](t)=(Sf)(t-\tau)
\quad\Longrightarrow\quad G(t,\tau)=h(t-\tau).
$$

입력을 임펄스의 중첩으로 분해하고 선형성을 쓰면 합성곱이 나온다.

$$
\begin{aligned}
f(t)&=\int_{\mathbb R}f(\tau)\delta(t-\tau)\,d\tau,\\
y(t)&=\int_{\mathbb R}G(t,\tau)f(\tau)\,d\tau
=\int_{\mathbb R}h(t-\tau)f(\tau)\,d\tau=(h*f)(t).
\end{aligned}
$$

선형성만 가정하면 어떻게 될까? $$y'+ty=\delta(t-\tau)$$에서 충격 전 응답을 0으로 두면, 충격 직후에는 점프 조건에 의해 $$y(\tau^+)=1$$이다. 이후에는 $$y'/y=-t$$이므로

$$
G(t,\tau)=\exp\left(-\int_\tau^t s\,ds\right)H(t-\tau)
=e^{-(t^2-\tau^2)/2}H(t-\tau).
$$

여기서 $$H$$는 단위 계단 함수다. 한 단위 시간 뒤의 값이 $$G(1,0)=e^{-1/2}$$, $$G(2,1)=e^{-3/2}$$로 다르다. 계수에 절대 시각이 들어가므로 임펄스를 언제 넣었는지가 중요하다.

### 2. 적분구간은 두 함수가 겹치는 곳이다

인과적 계에서는 $$h(t-\tau)=0$$인 구간이 $$\tau>t$$이다. 입력도 시각 0부터 시작하면 $$t\ge0$$에서

$$
y(t)=\int_0^t h(t-\tau)f(\tau)\,d\tau.
$$

하한 0은 입력의 시작 시각에서, 상한 $$t$$는 인과성에서 왔다. 과거부터 계속된 입력을 다룰 때는 이 구분이 필요하다.

예를 들어 $$f(t)=H(t)-H(t-2)$$, $$h(t)=H(t)-H(t-1)$$이라 하자. 두 펄스의 높이가 1이므로 적분값은 다음 두 구간의 교집합 길이다.

$$
0\le\tau\le2,\qquad 0\le t-\tau\le1
\quad\Longrightarrow\quad
\max(0,t-1)\le\tau\le\min(2,t).
$$

$$
y(t)=
\begin{cases}
t,&0\le t<1,\\
1,&1\le t\le2,\\
3-t,&2<t\le3,\\
0,&\text{otherwise}.
\end{cases}
$$

$$1\le t\le2$$에서는 짧은 펄스 전체가 긴 펄스 안에 들어가므로 꼭대기가 평평하다. 사다리꼴의 면적은 $$1/2+1+1/2=2$$로 두 입력 면적의 곱 $$2\cdot1$$과 일치한다.

### 3. 라플라스 변환에서 합성곱이 곱이 되는 이유

인과적 함수의 변환을 각각 $$\widehat h(s),F(s)$$라 하자. 절대수렴하는 영역에서 $$r=t-\tau$$로 치환하면 삼각형 영역 $$0\le\tau\le t$$가 제1사분면 $$r,\tau\ge0$$으로 바뀐다.

$$
\begin{aligned}
\mathcal L\{h*f\}
&=\int_0^\infty e^{-st}\int_0^t h(t-\tau)f(\tau)\,d\tau\,dt\\
&=\int_0^\infty\int_0^\infty e^{-sr}h(r)e^{-s\tau}f(\tau)\,dr\,d\tau\\
&=\widehat h(s)F(s).
\end{aligned}
$$

이 항등식에서 초기값은 등장하지 않는다. 초기값은 미분방정식을 변환할 때 나타난다. 예를 들어 $$y'+2y=H(t)$$, $$y(0^-)=3$$이면

$$
(s+2)Y-3=\frac1s,\qquad
Y=\frac3{s+2}+\frac1{s(s+2)}.
$$

두 번째 항을 부분분수로 분해해 역변환하면

$$
y(t)=3e^{-2t}+\frac12(1-e^{-2t}),\qquad t\ge0.
$$

전달함수 $$1/(s+2)$$와 입력 변환의 곱은 두 번째 항을 준다. 첫 항을 생략하면 $$y(0^+)=3$$을 만족시킬 수 없다.

### 4. 신호처리 예제 — 이동평균은 어떤 진동을 지울까?

폭 $$T$$인 펄스의 높이를 $$1/T$$로 맞추면 상수 신호를 보존하는 평균 필터가 된다. 충분히 오래 지속된 $$f(t)=\cos(\omega t)$$를 넣어 보자.

$$
\begin{aligned}
y(t)&=\frac1T\int_{t-T}^t\cos(\omega\tau)\,d\tau\\
&=\frac{\sin(\omega t)-\sin(\omega(t-T))}{\omega T}\\
&=\frac{\sin(\omega T/2)}{\omega T/2}\cos\bigl(\omega(t-T/2)\bigr).
\end{aligned}
$$

주기가 $$T$$이면 창 안에 정확히 한 주기가 들어가 출력이 0이다. 주기가 $$2T$$이면 진폭이 $$2/\pi$$배가 되고 위상은 $$T/2$$만큼의 지연에 해당한다. $$\omega\to0$$일 때 진폭 계수가 1로 가는 것도 확인할 수 있다.

### 5. 수동 신경막 — 같은 전하를 넣어도 전압이 다르다

휴지막전위로부터의 편차를 $$v$$라 두면 수동막은 다음 방정식을 따른다.

$$
C\dot v+\frac vR=I(t),\qquad \tau_m=RC,\qquad v(0^-)=0.
$$

총전하 $$Q>0$$를 시각 0에 한꺼번에 넣으면 방정식을 충격 양쪽에서 적분해 $$C[v(0^+)-v(0^-)]=Q$$를 얻는다. 이후 자유 감쇠하므로 $$z=\Delta/\tau_m$$라 쓰면

$$
v_{\rm impulse}(\Delta)=\frac QC e^{-z}.
$$

같은 전하를 구간 전체에 걸쳐 일정한 전류 $$Q/\Delta$$로 넣으면 시각 $$s$$에 들어온 전하는 $$\Delta-s$$ 동안만 감쇠한다.

$$
v_{\rm uniform}(\Delta)=\frac Q{C\Delta}\int_0^\Delta e^{-(\Delta-s)/\tau_m}\,ds
=\frac QC\frac{1-e^{-z}}z.
$$

$$e^{-r}$$가 감소하므로 구간 평균 $$z^{-1}\int_0^z e^{-r}\,dr$$는 끝값 $$e^{-z}$$보다 크다. 한 시정수 동안 넣었다면 구간 끝에 남는 전압은 각각 $$Q/C$$의 약 36.8%와 63.2%다.

### 6. 연속시간 응답에서 이산 합성곱으로

구간 $$[k\Delta,(k+1)\Delta)$$마다 전류를 $$I_k$$로 유지하고 $$v_k=v(k\Delta)$$, $$a=e^{-\Delta/\tau_m}$$로 놓자. 구간 시작 전압의 감쇠분과 새 입력의 기여를 더하면

$$
\begin{aligned}
v_{k+1}&=av_k+R(1-a)I_k,\\
v_2&=a^2v_0+R(1-a)(aI_0+I_1),\\
v_n&=a^nv_0+R(1-a)\sum_{k=0}^{n-1}a^{n-1-k}I_k.
\end{aligned}
$$

마지막 합에서 가장 최근 전류는 가중치 $$R(1-a)$$를 받고, 한 구간씩 거슬러 갈 때마다 가중치가 $$a$$배가 된다. 구간별 상수 입력을 정확히 적분한 결과다. $$v_0=0$$이고 모든 전류가 $$I$$이면 기하급수의 합으로 $$v_n=RI(1-a^n)$$을 얻어 정상상태 $$RI$$도 확인할 수 있다.

---

## Day 8. 다차원 그린 함수

### 1. 다차원 델타와 점원의 세기

직교좌표에서 다차원 델타는 각 좌표의 델타를 곱해 쓸 수 있다. 점원 $$\boldsymbol\xi$$가 영역 $$D$$의 내부에 있으면

$$
\delta^{(n)}(\mathbf x-\boldsymbol\xi)=\prod_{j=1}^n\delta(x_j-\xi_j),
\qquad
\int_D\phi(\mathbf x)\delta^{(n)}(\mathbf x-\boldsymbol\xi)\,d^nx=\phi(\boldsymbol\xi).
$$

예를 들어 $$\phi(x,y)=x^2+3y$$에 대해 $$\delta(x-1)\delta(y+2)$$는 $$\phi(1,-2)=-5$$를 골라낸다. 점원이 영역 밖에 있으면 적분은 0이다. 좌표의 배율까지 바꾸면 어떻게 될까?

$$
\int_{\mathbb R^2}\phi(x,y)\delta(2x-2)\delta(3y+6)\,dx\,dy
=\frac16\phi(1,-2)=-\frac56.
$$

$$u=2x-2,\ v=3y+6$$로 치환할 때 $$dx\,dy=du\,dv/6$$이 되기 때문이다. 점원의 위치와 총세기는 별도로 확인해야 한다.

### 2. 3차원 자유공간에서 왜 4π가 나타날까?

원점에 단위 점원이 있고 $$-\Delta G=\delta^{(3)}(\mathbf x)$$라고 하자. 여기서 $$\Delta$$는 라플라스 연산자다. $$r=\lVert \mathbf x\rVert >0$$에서 구대칭을 이용하면

$$
\Delta G=\frac1{r^2}\frac d{dr}(r^2G')=0
\quad\Longrightarrow\quad G=\frac Ar+B.
$$

무한대에서 0으로 가려면 $$B=0$$이다. 남은 계수는 원점을 감싼 반지름 $$\varepsilon$$인 공에 방정식을 적분해 정한다.

$$
1=-\int_{\partial B_\varepsilon}\nabla G\cdot\mathbf n\,dS
=-\left(-\frac A{\varepsilon^2}\right)4\pi\varepsilon^2=4\pi A.
$$

$$
\boxed{G_3(r)=\frac1{4\pi r}}
$$

바깥쪽으로 갈수록 함수값이 작아지므로 $$\nabla G$$의 바깥쪽 플럭스는 $$-1$$이고 $$-\nabla G$$의 플럭스는 $$+1$$이다. 구면적이 네 배가 되면 플럭스 밀도는 1/4이 되어 총세기가 보존된다.

### 3. 2차원에서는 왜 로그가 나타날까?

평면에서는 같은 플럭스가 길이 $$2\pi r$$인 원둘레에 분포한다. 따라서

$$
-2\pi rG'(r)=1,\qquad G'(r)=-\frac1{2\pi r}.
$$

기준 원 $$r=L$$에서 $$G(L)=0$$을 택해 적분하면

$$
G_2(r)=-\frac1{2\pi}\int_L^r\frac{ds}{s}
=\boxed{\frac1{2\pi}\log\frac Lr}.
$$

기준 길이 $$L$$을 바꾸면 상수만 달라진다. 단일 점원에서는 $$r\to\infty$$일 때 로그가 음의 무한대로 발산하므로 무한대에서 0이 되는 기준을 잡을 수 없다.

반면 세기가 $$+1,-1$$인 점원까지의 거리를 $$r_+,r_-$$라 하면 합성 전위는

$$
\frac1{2\pi}\left(\log\frac L{r_+}-\log\frac L{r_-}\right)
=\frac1{2\pi}\log\frac{r_-}{r_+}.
$$

멀리서 보면 거리 비가 1에 가까워져 전위가 0으로 간다. 두 점원이 만드는 공통 성분의 상쇄는 뒤의 EEG 예제에도 등장한다.

### 4. 공간 합성곱과 고정된 경계

전 공간에서 점원과 관측점을 같은 벡터만큼 옮겨도 응답이 같다고 하자. $$\mathbf a=-\boldsymbol\xi$$를 택하면

$$
\begin{aligned}
G(\mathbf x+\mathbf a,\boldsymbol\xi+\mathbf a)&=G(\mathbf x,\boldsymbol\xi),\\
G(\mathbf x,\boldsymbol\xi)&=G(\mathbf x-\boldsymbol\xi,\mathbf0)=g(\mathbf x-\boldsymbol\xi).
\end{aligned}
$$

따라서 해는 $$u(\mathbf x)=\int g(\mathbf x-\boldsymbol\xi)f(\boldsymbol\xi)\,d^n\xi=(g*f)(\mathbf x)$$이다. 역으로 하나의 합성곱 커널로 모든 점원에 응답할 수 있다면 두 위치를 함께 옮겨도 차이가 같아 응답이 보존된다.

Day 6에서 다룬 단위 구간의 양 끝 고정 문제로 시험해 보자. $$-u''=f$$, $$u(0)=u(1)=0$$이면

$$
G(x,\xi)=\min(x,\xi)[1-\max(x,\xi)].
$$

점원과 관측점 사이 거리가 0인 경우에도 $$G(1/4,1/4)=3/16$$, $$G(1/2,1/2)=1/4$$이다. 점원을 옮기면 양 끝까지의 거리도 달라지므로 두 위치를 각각 알아야 한다.

### 5. 반공간의 영상법 — 경계조건이 부호를 정한다

$$z>0$$에서 실제 점원을 $$\boldsymbol\xi=(0,0,a)$$, 영상점을 $$\boldsymbol\xi^*=(0,0,-a)$$에 두자. $$a>0$$이고

$$
g_+=\frac1{4\pi|\mathbf x-\boldsymbol\xi|},\qquad
g_-=\frac1{4\pi|\mathbf x-\boldsymbol\xi^*|}.
$$

영상점은 영역 밖에 있으므로 내부에서 $$\Delta g_-=0$$이다. 이 항을 더하거나 빼도 실제 점원을 감싼 작은 구의 총플럭스는 1이다.

**Dirichlet 경계조건**에서는 평면 위 두 거리가 모두 $$s=\sqrt{x^2+y^2+a^2}$$이므로 반대 부호의 영상을 둔다.

$$
G_D=g_+-g_-,\qquad G_D|_{z=0}=\frac1{4\pi s}-\frac1{4\pi s}=0.
$$

**Neumann 경계조건**에서는 미분값을 비교한다. 실제 점원 항을 미분하면 $$\partial_zg_+=-(z-a)/(4\pi\lVert \mathbf x-\boldsymbol\xi\rVert ^3)$$이다. 영상항은 $$a$$의 부호를 바꿔 얻는다.

$$
\left.\partial_zg_+\right|_0=\frac a{4\pi s^3},\qquad
\left.\partial_zg_-\right|_0=-\frac a{4\pi s^3}.
$$

따라서 $$G_N=g_++g_-$$로 두면 바깥쪽 법선미분 $$\partial_nG_N=-\partial_zG_N=0$$이다. 두 커널 모두 무한대에서 감쇠한다. 평면을 따라 두 점을 함께 옮기면 응답이 보존되지만 높이를 함께 바꾸면 영상점까지의 거리가 변한다.

### 6. EEG 전류 쌍극자 — 두 점원의 원거리 전위

준정적 전도 모형에서 전류 밀도 $$\mathbf J=-\sigma\nabla V$$, 단위 부피당 공급 전류 $$q=\nabla\cdot\mathbf J$$로 두자. 무한하고 균질한 등방 매질에서는 전도도 $$\sigma>0$$가 상수이므로

$$
-\nabla\cdot(\sigma\nabla V)=q
\quad\Longrightarrow\quad -\Delta V=q/\sigma.
$$

중심 $$\mathbf c$$에서 $$+\mathbf d/2$$ 위치에 공급원 $$+I$$, $$-\mathbf d/2$$ 위치에 흡수원 $$-I$$를 둔다. $$\mathbf R=\mathbf x-\mathbf c$$, $$R=\lVert \mathbf R\rVert $$라 하면 두 기본해를 합친 정확한 전위는

$$
V(\mathbf x)=\frac I{4\pi\sigma}
\left(\frac1{|\mathbf R-\mathbf d/2|}-\frac1{|\mathbf R+\mathbf d/2|}\right).
$$

$$R\gg\lVert \mathbf d\rVert $$에서 $$F(\mathbf R)=1/R$$를 중심 주위로 전개한다. $$\nabla F=-\mathbf R/R^3$$이므로

$$
\begin{aligned}
F(\mathbf R-\mathbf d/2)&=\frac1R+\frac{\mathbf d\cdot\mathbf R}{2R^3}+\cdots,\\
F(\mathbf R+\mathbf d/2)&=\frac1R-\frac{\mathbf d\cdot\mathbf R}{2R^3}+\cdots.
\end{aligned}
$$

두 식을 빼면 $$1/R$$ 항과 모든 짝수차 항이 상쇄된다. 흡수원에서 공급원으로 향하는 쌍극자 모멘트를 $$\mathbf p=I\mathbf d$$로 정의하면

$$
\boxed{V_{\rm dip}(\mathbf R)=
\frac{\mathbf p\cdot\mathbf R}{4\pi\sigma R^3}
=\frac{|\mathbf p|\cos\theta}{4\pi\sigma R^2}}.
$$

같은 방향에서 거리를 두 배로 늘리면 분자는 두 배, 분모는 여덟 배가 되어 선도항은 **원래의 1/4**이 된다. 수직 이등분면에서는 두 점원까지의 거리가 같으므로 정확한 식에서도 전위가 0이다.

**원거리 근사의 오차도 계산해 보자.** 공급원 쪽 축에서 반간격을 $$a=\lVert \mathbf d\rVert /2$$라 두고 공통 상수를 생략하면

$$
\frac1{R-a}-\frac1{R+a}
=\frac{2a}{R^2-a^2}
=\frac{2a}{R^2}\left(1+\frac{a^2}{R^2}+\cdots\right).
$$

$$R>a$$에서 선도항만 쓸 때 참값 기준 상대오차는 $$1-(R^2-a^2)/R^2=a^2/R^2$$이다. 예를 들어 $$R=5a$$이면 4%다.

### 7. 실제 머리에서 공간 합성곱이 어려운 이유

머리에서는 뇌척수액, 두개골, 두피 등 조직에 따라 전도도가 달라지고 경계 위치가 고정되어 있다. 전류원과 관측점을 같은 거리만큼 옮겨도 각 조직을 지나는 전류의 분포가 달라질 수 있다.

절연 외부 경계를 가정하면 전체 공급 전류가 0이어야 하며, 전위에는 상수의 자유도가 남아 기준 전위를 정해야 한다. 이 조건을 반영한 그린 함수로 점원 쌍의 전위를 쓰면

$$
V(\mathbf x)=I\left[G(\mathbf x,\mathbf c+\mathbf d/2)
-G(\mathbf x,\mathbf c-\mathbf d/2)\right].
$$

공간적으로 분포한 전류원의 경우에도 $$V(\mathbf x)=\int_\Omega G(\mathbf x,\boldsymbol\xi)q(\boldsymbol\xi)\,d^3\xi$$로 중첩할 수 있다. 다만 위치에 따른 전도도와 경계가 평행이동 불변성을 깨므로 일반적으로 이 적분을 공간 합성곱으로 줄일 수 없다.

---

## Day 7–8 핵심 정리

- **선형성**은 점원 응답을 중첩할 수 있게 한다. **평행이동 불변성**은 한 점원에서 구한 응답을 다른 위치로 옮겨 쓸 수 있게 한다.
- **인과성**은 관측 시각 이후의 입력을 제외한다. 적분의 하한은 입력의 과거 이력에 따라 정한다.
- **점원 정규화**는 점원을 감싼 면을 지나는 총플럭스로 확인한다. 같은 단위 플럭스가 3차원에서는 구면에, 2차원에서는 원둘레에 분포해 각각 역거리와 로그가 나온다.
- **쌍극자**에서는 두 점원의 역거리 항이 상쇄된다. 남는 선도항은 방향에 따라 부호가 바뀌며 거리 제곱에 반비례한다.

## 참고 문헌

- [W. Gerstner et al., *Neuronal Dynamics*, Chapter 1](https://neuronaldynamics.epfl.ch/online/Ch1.html)
- [L. C. Evans, *Partial Differential Equations*, §2.2, Laplace’s Equation](https://doi.org/10.1090/gsm/019)
- [H. Hallez et al., Review on solving the forward problem in EEG source analysis](https://doi.org/10.1186/1743-0003-4-46)
