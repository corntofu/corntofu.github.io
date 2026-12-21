---
layout: post
math: true
title: "공학수학 24일 학습 — Day 13–14: 함수 공간과 직교성, Sturm–Liouville 고유값 문제"
date: 2026-12-20 08:00:00 +0900
description: "피타고라스 항등식으로 직교투영의 최소오차 조건을 유도하고, 수상돌기 전압 분포를 코사인으로 근사한다. Sturm–Liouville 문제의 가중 직교성을 증명하고 수동 부하가 영모드에 미치는 영향을 계산한다."
tags: math ODE linear-algebra engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 11–12]({% post_url 2026-12-18-engineering-math-day-11-12 %})에서는 신경막의 상태를 전압과 게이트 활성도 두 값으로 나타냈다. 이번에는 긴 수상돌기의 왼쪽 절반에만 전압 변화가 생겼다고 하자. 위치마다 전압이 다르므로 한 시점의 상태를 기록하려면 함수 하나가 필요하다.

**평균 전압과 코사인 하나만으로 이 분포를 얼마나 잘 표현할 수 있을까?** 또 수상돌기 한쪽 끝을 외부 부하에 연결해도 같은 코사인을 쓸 수 있을까?

- **Day 13** — 함수 사이의 거리를 정의하고, 주어진 함수들로 가장 가까운 근사를 만드는 계수를 구한다.
- **Day 14** — 미분방정식과 경계조건에서 직교함수들이 어떻게 나오는지 살펴본다.

---

## Day 13. 함수 공간과 직교성

### 1. 벡터의 내적에서 함수의 내적으로

구간 $$[a,b]$$를 폭 $$\Delta x$$인 작은 구간으로 나누어 두 함수의 값을 같은 위치에서 측정하자. 각 측정값의 곱에 구간 폭을 곱해 더하면 리만합이 된다. 연속함수라면 측정 간격을 줄일 때

$$
\sum_{j=1}^n f(x_j)g(x_j)\Delta x
\longrightarrow \int_a^b f(x)g(x)\,dx.
$$

구간 폭을 곱하는 이유는 상수 함수 $$f=g=1$$을 생각하면 분명하다. 단순히 더하면 표본 수 $$n$$이 나오고, 폭을 반영하면 표본 수에 관계없이 구간 길이 $$b-a$$가 나온다.

실수값 제곱적분 가능 함수의 공간 $$L^2([a,b])$$에서는 다음 내적과 노름을 쓴다.

$$
\langle f,g\rangle=\int_a^b f(x)g(x)\,dx,\qquad
\|f\|^2=\int_a^b f(x)^2\,dx.
$$

한 점에서만 값이 다른 두 함수의 거리도 이 정의에서는 0이다. 그래서 이 공간에서는 거의 모든 점에서 같은 함수를 같은 원소로 취급한다.

예를 들어 $$[0,1]$$에서 $$1$$과 $$x$$는 선형독립이지만 내적이 $$1/2$$이다. 두 함수 사이의 각도를 계산하면

$$
\cos\theta=\frac{\int_0^1x\,dx}{\sqrt{\int_0^1 1\,dx}\sqrt{\int_0^1x^2\,dx}}
=\frac{1/2}{1/\sqrt3}=\frac{\sqrt3}{2}.
$$

각도는 30도다. 같은 두 함수를 $$[-1,1]$$에서 보면 홀함수의 적분이 0이 되어 서로 직교한다.

### 2. 직교와 정규직교 사이의 한 단계

서로 다른 함수의 내적이 모두 0이면 **직교**, 여기에 각 함수의 노름이 1이라는 조건까지 만족하면 **정규직교**라고 한다.

$$[-1,1]$$에서 $$1,x,x^2$$를 순서대로 직교화해 보자. $$x^2$$는 $$x$$와 이미 직교하지만 $$\langle x^2,1\rangle=2/3$$이다. 상수 성분을 얼마나 빼야 할까?

$$
0=\langle x^2-c,1\rangle=\frac23-2c
\quad\Longrightarrow\quad c=\frac13.
$$

$$x^2-1/3$$은 여전히 짝함수이므로 $$x$$와의 직교성도 유지된다. 세 함수의 제곱 노름은 차례로

$$
2,\qquad \frac23,\qquad
\int_{-1}^1\left(x^2-\frac13\right)^2dx
=\frac25-\frac49+\frac29=\frac8{45}.
$$

각 함수를 자신의 노름으로 나누면 정규직교 함수 세 개를 얻는다.

$$
e_0=\frac1{\sqrt2},\qquad
e_1=\sqrt{\frac32}x,\qquad
e_2=\sqrt{\frac58}(3x^2-1).
$$

이처럼 앞에서 구한 방향의 성분을 빼고 남은 함수를 정규화하는 과정이 그람–슈미트 직교화다.

### 3. 왜 잔차가 직교할 때 오차가 가장 작을까?

유한차원 부분공간 $$V$$ 안에서 $$f$$에 가장 가까운 함수 $$p$$를 찾고 싶다. 잔차 $$r=f-p$$가 $$V$$의 모든 함수에 직교한다고 가정하자. 다른 후보 $$q\in V$$를 고르면 $$p-q$$도 $$V$$에 속한다. 따라서

$$
\begin{aligned}
\|f-q\|^2
&=\|r+(p-q)\|^2\\
&=\|r\|^2+2\langle r,p-q\rangle+\|p-q\|^2\\
&=\boxed{\|f-p\|^2+\|p-q\|^2}.
\end{aligned}
$$

후보를 $$p$$에서 $$q$$로 바꾸면 제곱오차가 정확히 $$\|p-q\|^2$$만큼 늘어난다. 따라서 $$p$$가 유일한 최적 근사다.

반대 방향도 확인해 보자. $$p$$가 최적이라면 임의의 $$v\in V$$ 방향으로 조금 움직여도 오차를 줄일 수 없어야 한다.

$$
E(\varepsilon)=\|r-\varepsilon v\|^2
=\|r\|^2-2\varepsilon\langle r,v\rangle+\varepsilon^2\|v\|^2.
$$

최솟값이 $$\varepsilon=0$$에서 나오므로 $$E'(0)=-2\langle r,v\rangle=0$$이다. 어떤 방향을 택해도 성립하므로 잔차는 부분공간 전체와 직교한다.

### 4. 직교기저에서는 계수를 하나씩 구할 수 있다

$$p=\sum_k c_k\phi_k$$로 놓고 각 기저함수와 잔차의 내적을 0으로 맞추면

$$
\langle f,\phi_j\rangle
=\sum_k c_k\langle\phi_k,\phi_j\rangle.
$$

기저가 직교하면 우변에는 $$k=j$$인 항 하나만 남는다.

$$
\boxed{c_j=\frac{\langle f,\phi_j\rangle}{\|\phi_j\|^2}}.
$$

정규직교기저에서는 분모까지 1이 된다. 기저가 직교하지 않으면 $$G_{jk}=\langle\phi_j,\phi_k\rangle$$를 원소로 갖는 그람 행렬을 만들어 연립방정식을 풀면 된다.

예를 들어 $$[0,1]$$에서 $$x^2$$를 $$cx$$로 근사하면 $$c=(1/4)/(1/3)=3/4$$이다. 잔차를 직접 확인하면

$$
\int_0^1\left(x^2-\frac34x\right)x\,dx
=\frac14-\frac34\cdot\frac13=0.
$$

피타고라스 항등식으로 구한 최소 제곱오차는 $$1/5-(3/4)^2/3=1/80$$이다.

### 5. 수상돌기 전압 분포를 두 함수로 근사하기

길이 $$L$$인 수상돌기의 양 끝이 막혀 있고, 왼쪽 절반의 전압만 휴지막전위에서 한 단위 올라갔다고 하자.

$$
f(x)=
\begin{cases}
1,&0\le x<L/2,\\
0,&L/2\le x\le L.
\end{cases}
\qquad
p(x)=a_0+a_1\cos\frac{\pi x}{L}.
$$

$$\phi_0=1,\ \phi_1=\cos(\pi x/L)$$는 양 끝에서 미분값이 0이다. 두 함수의 내적과 제곱 노름을 구하면

$$
\langle\phi_0,\phi_1\rangle=\frac L\pi[\sin(\pi x/L)]_0^L=0,\qquad
\|\phi_0\|^2=L,\qquad \|\phi_1\|^2=\frac L2.
$$

마지막 적분에는 $$\cos^2\theta=(1+\cos2\theta)/2$$를 썼다. 초기 전압이 왼쪽 절반에서만 1이므로 투영계수의 분자는 그 구간에서 적분한다.

$$
\begin{aligned}
a_0&=\frac1L\int_0^{L/2}1\,dx=\frac12,\\
a_1&=\frac2L\int_0^{L/2}\cos\frac{\pi x}{L}\,dx
=\frac2\pi[\sin(\pi x/L)]_0^{L/2}=\frac2\pi.
\end{aligned}
$$

따라서 최적 근사는

$$
\boxed{p(x)=\frac12+\frac2\pi\cos\frac{\pi x}{L}}.
$$

잔차 $$r=f-p$$를 두 방향에서 검산해 보자.

$$
\begin{aligned}
\langle r,1\rangle&=\frac L2-\frac12L-\frac2\pi\cdot0=0,\\
\langle r,\phi_1\rangle&=\frac L\pi-\frac12\cdot0-\frac2\pi\frac L2=0.
\end{aligned}
$$

그런데 왼쪽 끝에서 근삿값은 약 1.137이고 오른쪽 끝에서는 약 −0.137이다. 구간 전체의 제곱오차를 최소화해도 각 점에서 원래 값의 범위를 벗어날 수 있다.

### 6. 첫 코사인이 설명하는 81.1%의 분모

평균을 빼면 $$f_c=f-1/2$$는 왼쪽에서 $$1/2$$, 오른쪽에서 $$-1/2$$이다. 양쪽 모두 제곱하면 $$1/4$$이므로

$$
\|f_c\|^2=\frac L4,\qquad
\left\|\frac2\pi\phi_1\right\|^2=\frac4{\pi^2}\frac L2=\frac{2L}{\pi^2}.
$$

따라서 첫 코사인 성분의 비율은

$$
\boxed{\frac{\|(2/\pi)\phi_1\|^2}{\|f-1/2\|^2}
=\frac{2L/\pi^2}{L/4}=\frac8{\pi^2}\approx81.1\%}.
$$

피타고라스 항등식에 따라 잔차의 제곱 노름은 $$L/4-2L/\pi^2$$이고 같은 분모에서 약 18.9%다. 이 비율은 **평균을 제거한 초기 전압 분포의 공간적 변화를 제곱 노름으로 측정한 값**이다. 전압의 공간 평균이나 막의 물리적 에너지는 이 계산에 포함하지 않았다.

---

## Day 14. Sturm–Liouville 고유값 문제

### 1. 왜 내적에 가중함수가 들어갈까?

정칙 Sturm–Liouville 문제의 표준형은

$$
\boxed{\mathcal L X=-(pX')'+qX=\lambda wX}.
$$

유한 구간에서 실수 계수 $$p,p',q,w$$가 연속이고 $$p,w>0$$이며 자기수반 경계조건이 주어졌다고 하자. 이 식과 경계조건을 만족하는 영함수 이외의 해가 있을 때 그 $$\lambda$$를 고유값이라 한다.

예를 들어 $$1\le x\le2$$에서 $$x^2X''+2xX'+\lambda x^2X=0$$을 곱의 미분법으로 묶으면

$$
-(x^2X')'=\lambda x^2X.
$$

따라서 $$p=x^2,\ q=0,\ w=x^2$$이고 고유함수를 비교할 때 쓰는 내적은 $$\int_1^2x^2fg\,dx$$이다. 왼쪽 끝을 0으로 옮기면 $$p(0)=w(0)=0$$이 되어 위 정칙성 가정을 벗어난다.

가중치가 바뀌면 직교하는 방향도 달라진다. $$[0,1]$$에서 $$w=1+x$$일 때 $$1$$과 $$x-c$$가 직교하려면

$$
0=\int_0^1(1+x)(x-c)\,dx=\frac56-\frac32c
\quad\Longrightarrow\quad c=\frac59.
$$

같은 두 함수의 가중치 없는 내적은 $$1/2-5/9=-1/18$$이다.

### 2. 부분적분하면 경계조건의 역할이 보인다

$$\mathcal L$$을 두 함수에 각각 적용해 빼면 $$q$$가 들어간 항이 상쇄된다. 이어서 부분적분하면 내부의 $$pu'v'$$ 항도 사라진다.

$$
\begin{aligned}
\int_a^b(u\mathcal L v-v\mathcal L u)\,dx
&=\int_a^b[-u(pv')'+v(pu')']\,dx\\
&=[-upv'+vpu']_a^b+\int_a^b p(u'v'-v'u')\,dx\\
&=[p(vu'-uv')]_a^b.
\end{aligned}
$$

각 끝점에서 두 함수가 같은 동차 경계조건을 만족할 때 이 항을 살펴보자.

- **디리클레 조건**에서는 $$u=v=0$$이므로 두 곱이 모두 사라진다.
- **노이만 조건**에서는 $$u'=v'=0$$이므로 역시 0이다.
- **로빈 조건**에서는 $$u'=-\alpha u,\ v'=-\alpha v$$이므로 $$vu'-uv'=-\alpha vu+\alpha uv=0$$이다.

반대로 $$[0,1]$$에서 경계조건 없이 $$\mathcal L=-d^2/dx^2,\ u=1,\ v=x^2$$를 넣으면 왼쪽 적분은 $$-2$$다. 같은 미분식이라도 허용할 함수의 경계조건에 따라 결과가 달라진다.

### 3. 서로 다른 고유값의 가중 직교성

두 고유함수의 방정식에 상대방을 곱해 빼면 가중함수의 출처가 드러난다.

$$
\begin{aligned}
\mathcal L X_m&=\lambda_m wX_m,\qquad
\mathcal L X_n=\lambda_n wX_n,\\
(\lambda_m-\lambda_n)\int_a^b wX_mX_n\,dx
&=\int_a^b(X_n\mathcal L X_m-X_m\mathcal L X_n)\,dx\\
&=[p(X_mX_n'-X_nX_m')]_a^b=0.
\end{aligned}
$$

따라서 $$\lambda_m\ne\lambda_n$$이면

$$
\boxed{\langle X_m,X_n\rangle_w=\int_a^b wX_mX_n\,dx=0}.
$$

[Day 9–10]({% post_url 2026-12-16-engineering-math-day-9-10 %})의 고유벡터로 돌아가 보면, 실대칭 행렬에서는 $$\langle A\mathbf u,\mathbf v\rangle=\langle\mathbf u,A\mathbf v\rangle$$가 성립한다. 여기서는 $$\mathcal A=w^{-1}\mathcal L$$에 대해 부분적분과 경계조건이 같은 역할을 한다.

$$
\langle u,\mathcal A v\rangle_w
=\int_a^b u\mathcal L v\,dx
=\int_a^b v\mathcal L u\,dx
=\langle\mathcal A u,v\rangle_w.
$$

이제 Day 13의 투영 공식에 이 내적을 넣으면 $$c_n=\int_a^b wfX_n\,dx/\int_a^b wX_n^2\,dx$$가 된다. 유한 개의 직교함수로 최적 근사를 구하는 데는 직교성으로 충분하다. 항을 계속 추가할 때 모든 함수에 대해 오차가 0으로 가는지는 완비성에 관한 문제다.

### 4. 경계조건이 영모드를 결정한다

$$-X''=\lambda X$$를 $$[0,L]$$에서 풀어 보자. 각 끝에서 $$X=0$$ 또는 $$X'=0$$을 요구하면 부분적분으로

$$
\lambda\int_0^L X^2dx=[-XX']_0^L+\int_0^L(X')^2dx
=\int_0^L(X')^2dx\ge0.
$$

따라서 음의 고유값은 없다. 등호가 성립하려면 $$X'=0$$이어야 하므로 **0이 아닌 상수 함수가 두 경계조건을 모두 만족하는지** 확인하면 영모드의 존재를 알 수 있다.

양의 고유값은 $$\lambda=k^2$$로 놓고 $$X=A\cos(kx)+B\sin(kx)$$를 대입한다. 왼쪽에서 $$X(0)=0$$이면 사인만 남고, $$X'(0)=0$$이면 코사인만 남는다. 오른쪽 조건이 허용하는 $$k$$는 다음과 같다.

| 왼쪽과 오른쪽 경계조건 | 고유함수 | 고유값 | 첨자 시작 |
|---|---|---|---|
| 양 끝 함수값 0 | $$\sin(n\pi x/L)$$ | $$(n\pi/L)^2$$ | $$n=1$$ |
| 양 끝 미분값 0 | $$\cos(n\pi x/L)$$ | $$(n\pi/L)^2$$ | $$n=0$$ |
| 왼쪽 함수값 0, 오른쪽 미분값 0 | $$\sin((n+1/2)\pi x/L)$$ | $$((n+1/2)\pi/L)^2$$ | $$n=0$$ |

마지막 행은 첨자가 0부터 시작해도 첫 고유값은 $$\pi^2/(4L^2)$$이다. 영모드라는 이름은 고유값이 0일 때 쓴다.

양 끝이 막힌 수상돌기에서는 둘째 행의 첫 두 함수가 $$1$$과 $$\cos(\pi x/L)$$이다. 앞에서 직접 적분해 확인한 직교성이 서로 다른 고유값 $$0,\pi^2/L^2$$에서도 따라온다.

### 5. 한쪽 끝에 수동 부하를 연결하면?

왼쪽은 그대로 막고 오른쪽에는 전압에 비례해 전류가 빠져나가는 수동 부하를 연결하자. 이때 공간 문제를 다음처럼 놓는다.

$$
-X''=\lambda X,\qquad X'(0)=0,\qquad X'(L)+\alpha X(L)=0,\quad \alpha>0.
$$

양변에 $$X$$를 곱해 적분할 때 오른쪽 끝에서의 부호를 따라가 보자.

$$
\begin{aligned}
[-XX']_0^L
&=-X(L)X'(L)+X(0)X'(0)\\
&=-X(L)[-\alpha X(L)]=+\alpha X(L)^2,\\
\lambda\int_0^L X^2dx
&=\int_0^L(X')^2dx+\alpha X(L)^2.
\end{aligned}
$$

우변이 0이면 $$X$$가 상수이면서 $$X(L)=0$$이어야 하므로 영함수만 남는다. 모든 비자명한 고유함수에서 **$$\lambda>0$$**이다. 앞 절에서 두 함수의 경계항이 상쇄된 것과 달리, 여기서는 한 함수에 대한 부분적분에서 부하의 기여가 양수로 남는다.

이제 $$\lambda=k^2,\ k>0$$으로 두면 왼쪽 조건에서 $$X=A\cos(kx)$$를 얻는다. 오른쪽 조건은

$$
-k\sin(kL)+\alpha\cos(kL)=0.
$$

$$\cos(kL)=0$$이라면 첫 항이 0이 될 수 없으므로 코사인으로 나누어도 해를 잃지 않는다.

$$
\boxed{k\tan(kL)=\alpha}.
$$

### 6. 첫 번째 근인지 어떻게 확인할까?

정규화한 길이 $$L=\pi/4$$와 $$\alpha=1$$을 택하면 $$F(k)=k\tan(\pi k/4)$$에 대해 $$F(1)=1$$이다. 더 작은 양의 근이 없는지 확인하려면 탄젠트의 첫 점근선 $$k=2$$ 앞을 살펴보면 된다.

$$
F'(k)=\tan\frac{\pi k}{4}+\frac{\pi k}{4}\sec^2\frac{\pi k}{4}>0
\qquad(0<k<2).
$$

이 구간에서 $$F$$는 0에서 양의 무한대까지 엄격히 증가한다. 따라서 $$k=1$$은 첫 양의 근이고, 앞에서 0과 음의 고유값도 배제했으므로 가장 작은 고유값은 $$\lambda_1=1$$이다.

첫 고유함수 $$X_1=\cos x$$를 대입하면 $$-X_1''=X_1$$이고

$$
X_1'(0)=0,\qquad
X_1'(\pi/4)+X_1(\pi/4)=-\frac{\sqrt2}2+\frac{\sqrt2}2=0.
$$

양 끝이 막혔을 때 가장 낮은 모드는 공간 전체에서 일정했다. 부하를 연결한 뒤에는 첫 모드부터 막힌 끝에서 부하 쪽으로 갈수록 값이 작아진다.

---

## Day 13–14 핵심 정리

- **직교투영**에서 잔차는 근사에 사용한 부분공간 전체에 직교한다. 다른 후보로 바꾸면 두 후보 사이의 거리 제곱만큼 제곱오차가 늘어난다.
- **가중 직교성**은 두 고유값 방정식을 결합하고 부분적분할 때 나타난다. 경계항이 사라지면 서로 다른 고유값의 고유함수는 가중 내적에서 직교한다.
- **수상돌기 경계조건**은 근사에 쓸 공간 모드를 정한다. 양 끝을 막으면 상수 모드가 허용되고 한쪽에 양의 수동 부하를 연결하면 가장 작은 고유값도 양수가 된다.

초기 전압 분포를 공간 모드로 분해했으니, 다음에는 각 모드의 계수가 시간에 따라 얼마나 빠르게 변하는지 살펴본다.

## 참고 문헌

- [MIT OpenCourseWare, 18.06 Linear Algebra — Projection Matrices and Least Squares](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-16-projection-matrices-and-least-squares/)
- [J. Lebl, Notes on Diffy Qs — Sturm–Liouville problems](https://www.jirka.org/diffyqs/html/slproblems_section.html)
- [W. Gerstner et al., Neuronal Dynamics, Chapter 3 — Dendrites and Synapses](https://neuronaldynamics.epfl.ch/online/Ch3.html)
