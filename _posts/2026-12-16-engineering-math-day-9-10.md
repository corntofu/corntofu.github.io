---
layout: post
math: true
title: "공학수학 24일 학습 — Day 9–10: 선형 ODE 시스템, 고유값과 행렬 지수"
date: 2026-12-16 08:00:00 +0900
description: "상태벡터로 결합계를 세우고 고유값과 행렬 지수로 시간 응답을 구한다. 중근에서 나타나는 일시적 증가와 단일 게이트 신경막의 임펄스 응답을 직접 유도한다."
tags: math ODE linear-algebra engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 7–8]({% post_url 2026-12-14-engineering-math-day-7-8 %})에서 수동 신경막에 전하를 한꺼번에 넣으면 전압이 순간적으로 뛰고 지수적으로 감쇠했다. 이번에는 전압에 따라 열리고 닫히는 이온 채널을 하나 더해 보자. **전압이 뛰는 순간 게이트도 함께 뛸까? 게이트가 뒤늦게 움직이면 전압은 어떻게 달라질까?**

- **Day 9** — 전압과 게이트를 하나의 상태벡터로 묶고, 평형점 주변에서 선형 시스템을 구한다.
- **Day 10** — 고유값과 행렬 지수로 각 상태의 시간 변화를 계산하고, 전압에 가한 임펄스가 게이트에 전달되는 과정을 추적한다.

---

## Day 9. 선형 ODE 시스템

### 1. 현재 상태를 알려면 몇 개의 값이 필요할까?

진동하는 물체가 같은 위치를 지날 때도 진행 방향에 따라 잠시 뒤의 위치가 달라진다. 다음 방정식에서는 현재 위치와 속도를 함께 주면 가속도까지 결정된다.

$$
2u''+6u'+8u=4\cos t,\qquad u(0)=3,\quad u'(0)=-1.
$$

최고차 미분항을 정리하면 $$u''=-4u-3u'+2\cos t$$이다. $$x_1=u,\ x_2=u'$$로 두면 두 상태의 변화율을 현재 상태와 입력만으로 쓸 수 있다.

$$
\begin{aligned}
x_1'&=x_2,\\
x_2'&=-4x_1-3x_2+2\cos t.
\end{aligned}
$$

$$
\mathbf x'=
\begin{pmatrix}0&1\\-4&-3\end{pmatrix}\mathbf x+
\begin{pmatrix}0\\2\cos t\end{pmatrix},
\qquad
\mathbf x(0)=\begin{pmatrix}3\\-1\end{pmatrix}.
$$

첫 행은 속도의 정의이고 둘째 행은 운동방정식이다. 초기 가속도는 $$-4(3)-3(-1)+2=-7$$이다. 원래 식에서도 $$2(-7)+6(-1)+8(3)=4$$가 된다.

일반적으로 최고차 미분항을 풀어 쓸 수 있는 $$n$$계 ODE에서는 $$u,u',\ldots,u^{(n-1)}$$을 차례로 상태에 넣는다. 처음 $$n-1$$개 행은 다음 상태를 읽어 오고 마지막 행에 원래 미분방정식이 들어간다.

### 2. 초기조건과 입력을 함께 중첩하기

두 실험이 같은 계수행렬을 갖고 $$\mathbf x_j'=A\mathbf x_j+\mathbf b_j(t)$$를 만족한다고 하자. $$\mathbf z=c_1\mathbf x_1+c_2\mathbf x_2$$를 미분하면

$$
\begin{aligned}
\mathbf z'&=A\mathbf z+c_1\mathbf b_1+c_2\mathbf b_2,\\
\mathbf z(0)&=c_1\mathbf x_1(0)+c_2\mathbf x_2(0).
\end{aligned}
$$

같은 입력을 받은 두 해를 더하면 입력도 두 배가 된다. 반대로 두 해의 차이를 취하면 입력이 사라진다. 실험에서 동일한 자극을 가하고 초기 상태만 바꿨을 때 두 기록의 차이는 동차방정식을 따른다.

이 성질을 이용하면 초기값 문제를 두 번의 간단한 실험으로 나눌 수 있다.

$$
\begin{aligned}
\mathbf x_h'&=A\mathbf x_h, &\mathbf x_h(0)&=\mathbf x_0,\\
\mathbf x_f'&=A\mathbf x_f+\mathbf b(t), &\mathbf x_f(0)&=\mathbf0.
\end{aligned}
$$

두 식을 더하면 $$\mathbf x=\mathbf x_h+\mathbf x_f$$가 원래 방정식과 초기조건을 동시에 만족한다.

### 3. 결합계에서 독립적으로 변하는 양 찾기

두 구획 사이에 물질이 이동한다고 하자. 한쪽에서 빠진 만큼 다른 쪽에 들어가므로 두 식을 더해 보는 것이 자연스럽다.

$$
\begin{pmatrix}x'\\y'\end{pmatrix}
=\begin{pmatrix}-2&2\\2&-2\end{pmatrix}
\begin{pmatrix}x\\y\end{pmatrix},
\qquad x(0)=6,\quad y(0)=2.
$$

총량 $$s=x+y$$와 차이 $$d=x-y$$를 미분하면

$$
\begin{aligned}
s'&=(-2x+2y)+(2x-2y)=0,\\
d'&=(-2x+2y)-(2x-2y)=-4d.
\end{aligned}
$$

초기값이 $$s(0)=8,\ d(0)=4$$이므로 $$s=8,\ d=4e^{-4t}$$이다. 원래 변수로 돌아가면

$$
x=\frac{s+d}{2}=4+2e^{-4t},\qquad
y=\frac{s-d}{2}=4-2e^{-4t}.
$$

벡터로 다시 쓰면 두 구획에 공통으로 남는 부분과 서로 반대 방향으로 변하는 부분이 드러난다.

$$
\begin{pmatrix}x\\y\end{pmatrix}
=4\begin{pmatrix}1\\1\end{pmatrix}
+2e^{-4t}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

계수행렬을 첫 벡터에 곱하면 영벡터가 되고, 둘째 벡터에 곱하면 원래 벡터의 $$-4$$배가 된다. 합과 차를 선택해서 찾은 두 방향이 바로 고유벡터다.

### 4. 단일 게이트 신경막의 선형화

전압 $$v$$와 게이트 활성도 $$n$$의 상호작용을 보기 위해 다음과 같이 정규화한 단일 게이트 모형을 사용한다.

$$
v'=I-v-2n(v+1),\qquad
n'=S(v)-n,\qquad S(v)=\frac1{1+e^{-4v}}.
$$

$$I=1$$에서 $$v=0,\ n=1/2$$를 넣으면 전압 변화율은 $$1-2(1/2)=0$$이고 게이트 변화율도 $$S(0)-1/2=0$$이다. 이 평형에서 얼마나 벗어났는지 측정하기 위해 $$w=n-1/2,\ I=1+i(t)$$로 둔다.

$$
\begin{aligned}
v'&=1+i-v-(1+2w)(v+1)\\
&=-2v-2w+i-2vw,\\
w'&=S(v)-1/2-w.
\end{aligned}
$$

[Day 3–4]({% post_url 2026-12-06-engineering-math-day-3-4 %})의 테일러 전개를 적용한다. $$S'(v)=4e^{-4v}/(1+e^{-4v})^2$$이므로 $$S'(0)=1$$이다. 따라서 $$S(v)=1/2+v+O(v^2)$$이고 전압 식의 $$vw$$도 이차항이다. 작은 편차에 대해 일차항까지 남기면

$$
\boxed{
\begin{pmatrix}v'\\w'\end{pmatrix}
=\underbrace{\begin{pmatrix}-2&-2\\1&-1\end{pmatrix}}_{A}
\begin{pmatrix}v\\w\end{pmatrix}
+\underbrace{\begin{pmatrix}1\\0\end{pmatrix}}_{B}i(t)
}
$$

전압이 올라가면 $$w'$$가 커진다. 이렇게 증가한 $$w$$는 다시 $$-2w$$를 통해 전압 상승을 억제한다.

### 5. 전압을 고정할 때와 자유롭게 둘 때

전압을 $$v=0$$으로 고정하면 원래 게이트 식에서 정확히 $$w'=-w$$가 되어 $$w(t)=w(0)e^{-t}$$이다. 전압을 유지하는 데 필요한 전류는 $$0=I-2n$$에서 $$I(t)=2n(t)$$로 결정된다.

반면 기준 전류 $$I=1$$만 유지하고 $$v(0)=0,\ w(0)=0.1$$에서 시작하면 $$v'(0)=-0.2,\ w'(0)=-0.1$$이다. 두 실험에서 처음 게이트의 변화율은 같지만, 자유롭게 둔 전압이 내려가기 시작하면 게이트의 목표 활성도도 바뀐다.

이제 평형에서 전류 임펄스 $$i(t)=q\delta(t)$$를 가해 보자. [Day 5–6]({% post_url 2026-12-12-engineering-math-day-5-6 %})처럼 충격 양쪽에서 원래 두 방정식을 적분한다. 상태가 유한하면 일반항의 적분은 구간 폭과 함께 0으로 간다.

$$
\begin{aligned}
v(0^+)-v(0^-)
&=\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}
[1-v-2n(v+1)]\,dt+q=q,\\
n(0^+)-n(0^-)
&=\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}
[S(v)-n]\,dt=0.
\end{aligned}
$$

**전압만 $$q$$만큼 뛰고 게이트는 연속이다.** 충격 직후 상태가 $$(q,0)^T$$로 결정되었으므로 이제 외부입력이 없는 시스템을 풀면 된다.

---

## Day 10. 고유값과 행렬 지수

### 1. 고유벡터 방향에서는 왜 지수함수가 나올까?

상수행렬 $$A$$에 대해 $$\mathbf x=e^{\lambda t}\mathbf v$$를 대입하면

$$
\lambda e^{\lambda t}\mathbf v=e^{\lambda t}A\mathbf v
\quad\Longrightarrow\quad
A\mathbf v=\lambda\mathbf v.
$$

영벡터가 아닌 해를 얻으려면 $$\det(\lambda I-A)=0$$이어야 한다. 예를 들어

$$
A=\begin{pmatrix}-2&1\\1&-2\end{pmatrix},\qquad
p(\lambda)=(\lambda+2)^2-1=(\lambda+1)(\lambda+3).
$$

$$\lambda=-1$$이면 $$-v_1+v_2=0$$이고 $$\lambda=-3$$이면 $$v_1+v_2=0$$이다. 따라서 초기값을 다음처럼 분해할 수 있다.

$$
\begin{pmatrix}3\\1\end{pmatrix}
=2\begin{pmatrix}1\\1\end{pmatrix}+\begin{pmatrix}1\\-1\end{pmatrix}.
$$

각 방향에 해당하는 지수함수를 붙이면

$$
\mathbf x(t)=2e^{-t}\begin{pmatrix}1\\1\end{pmatrix}
+e^{-3t}\begin{pmatrix}1\\-1\end{pmatrix}.
$$

두 상태의 차이는 $$2e^{-3t}$$로 사라지고 평균은 $$2e^{-t}$$로 더 천천히 감소한다. 앞의 물질 이동 예제와 비교하면 이번에는 공통 성분도 감쇠한다.

### 2. 행렬 지수의 정의와 검산

스칼라 지수함수의 멱급수를 정사각행렬로 확장한다.

$$
e^{At}=\sum_{k=0}^{\infty}\frac{A^kt^k}{k!}
=I+At+\frac{A^2t^2}{2!}+\cdots.
$$

이 급수는 모든 유한한 시간 구간에서 항별 미분할 수 있다. 상수항은 $$I$$이고 미분하면

$$
\frac d{dt}e^{At}
=\sum_{k=1}^{\infty}\frac{A^kt^{k-1}}{(k-1)!}
=A\sum_{j=0}^{\infty}\frac{A^jt^j}{j!}=Ae^{At}.
$$

따라서 $$\mathbf x(t)=e^{At}\mathbf x_0$$는 $$\mathbf x'=A\mathbf x$$와 $$\mathbf x(0)=I\mathbf x_0$$를 모두 만족한다. 이 증명은 고유벡터가 몇 개 존재하는지에 관계없이 성립한다.

### 3. 대각화로 행렬 지수 계산하기

독립인 고유벡터를 열로 모아 가역행렬 $$P$$를 만들면 $$AP=PD$$이다. $$A=PDP^{-1}$$을 거듭 곱할 때 가운데 $$P^{-1}P$$가 소거되므로 $$A^k=PD^kP^{-1}$$이다. 멱급수에 대입하면

$$
\boxed{e^{At}=P\left(\sum_{k=0}^{\infty}\frac{D^kt^k}{k!}\right)P^{-1}=Pe^{Dt}P^{-1}}.
$$

예를 들어 다음 삼각행렬의 고유값은 1과 3이다. 각 고유공간에서 $$(1,0)^T,\ (1,1)^T$$를 택한다.

$$
A=\begin{pmatrix}1&2\\0&3\end{pmatrix},\quad
P=\begin{pmatrix}1&1\\0&1\end{pmatrix},\quad
P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}.
$$

$$
e^{At}=P\begin{pmatrix}e^t&0\\0&e^{3t}\end{pmatrix}P^{-1}
=\begin{pmatrix}e^t&e^{3t}-e^t\\0&e^{3t}\end{pmatrix}.
$$

오른쪽 위 성분은 $$t=0$$에서 0이고 그 미분값은 $$3-1=2$$이다. 각각 $$e^{A0}=I$$와 $$\left.\frac d{dt}e^{At}\right\rvert_{t=0}=A$$의 해당 성분과 일치한다.

### 4. 중근인데 고유벡터가 하나뿐이라면?

$$
A=\begin{pmatrix}-a&b\\0&-a\end{pmatrix},\qquad a,b>0.
$$

특성다항식은 $$(\lambda+a)^2$$이다. 그런데 $$(A+aI)\mathbf v=0$$을 풀면 $$bv_2=0$$이므로 고유공간은 $$(1,0)^T$$가 생성하는 직선이다. 대수적 중복도는 2, 기하적 중복도는 1이어서 대각화할 수 없다. 반면 $$b=0$$이면 같은 중근이어도 모든 방향이 고유벡터 방향이다.

여기서 $$N=A+aI$$의 작용을 두 번 따라가 보자.

$$
N=\begin{pmatrix}0&b\\0&0\end{pmatrix},\qquad
\begin{pmatrix}x\\y\end{pmatrix}
\xrightarrow{N}\begin{pmatrix}by\\0\end{pmatrix}
\xrightarrow{N}\begin{pmatrix}0\\0\end{pmatrix}.
$$

모든 벡터에서 결과가 0이므로 $$N^2=0$$이다. 이런 행렬을 멱영행렬이라고 한다. $$-aI$$와 $$N$$은 서로 교환하므로 지수함수를 분리할 수 있고, $$N$$의 급수는 일차항에서 끝난다.

$$
\boxed{
e^{At}=e^{-atI}e^{tN}
=e^{-at}(I+tN)
=e^{-at}\begin{pmatrix}1&bt\\0&1\end{pmatrix}
}
$$

초기조건 $$(0,1)^T$$를 곱하면 $$x_1=bt e^{-at},\ x_2=e^{-at}$$이다. 첫 상태를 미분해 정점을 찾으면

$$
x_1'=be^{-at}(1-at),\qquad
t_{\rm peak}=\frac1a,\qquad x_{1,\max}=\frac{b}{ae}.
$$

초기에는 $$x_1'(0)=b>0$$이다. 두 번째 상태에서 들어오는 $$bx_2$$가 첫 상태를 키우다가 $$t=1/a$$에서 자체 감쇠 $$ax_1$$와 같아진다. 이후에는 감쇠가 더 커져 $$x_1$$도 0으로 간다. 예를 들어 $$a=1,\ b=4$$이면 첫 상태는 0에서 출발해 $$t=1$$에 약 1.47까지 오른다.

[Day 1–2]({% post_url 2026-11-24-engineering-math-day-1-2 %})의 중근 해와도 연결된다. 첫 식 $$x_1'+ax_1=bx_2$$의 양변에 $$d/dt+a$$를 적용하면 우변은 $$b(x_2'+ax_2)=0$$이다. 따라서 $$x_1''+2ax_1'+a^2x_1=0$$이고 그 해에 같은 $$te^{-at}$$가 등장한다.

### 5. 복소 고유값에서 실수해 꺼내기

실수행렬의 고유값이 $$\alpha+i\beta$$이고 고유벡터가 $$\mathbf p+i\mathbf q$$이면 오일러 공식으로

$$
e^{(\alpha+i\beta)t}(\mathbf p+i\mathbf q)
=e^{\alpha t}\big[
(\mathbf p\cos\beta t-\mathbf q\sin\beta t)
+i(\mathbf p\sin\beta t+\mathbf q\cos\beta t)
\big].
$$

계수행렬이 실수이므로 양변의 실수부와 허수부가 각각 원래 시스템을 만족한다. 예를 들어

$$
A=\begin{pmatrix}-1&-2\\2&-1\end{pmatrix},\qquad
p(\lambda)=(\lambda+1)^2+4.
$$

$$\lambda=-1+2i$$에서 $$-2iv_1-2v_2=0$$이므로 고유벡터로 $$(1,-i)^T$$를 택한다. 복소해의 실수부를 취하면 초기값 $$(1,0)^T$$에 대한 해가 나온다.

$$
\mathbf x(t)=e^{-t}\begin{pmatrix}\cos 2t\\\sin 2t\end{pmatrix}.
$$

삼각함수 부분의 주기는 $$\pi$$이고 벡터의 길이는 $$e^{-t}$$이다. 한 주기가 지나면 방향은 같아지지만 크기는 처음의 $$e^{-\pi}$$배다.

### 6. 전압이 뛴 뒤 게이트가 움직이는 시간

Day 9의 신경막으로 돌아가자. 충격 이후 선형화한 시스템의 행렬과 특성다항식은

$$
A=\begin{pmatrix}-2&-2\\1&-1\end{pmatrix},\qquad
p(\lambda)=(\lambda+2)(\lambda+1)+2=\lambda^2+3\lambda+4.
$$

고유값은 $$-3/2\pm i\sqrt7/2$$이다. 이번에는 첫 열만 필요하므로 게이트 방정식 $$w'=v-w$$를 이용해 $$v=w'+w$$를 대입한다.

$$
w''+w'=v'=-2(w'+w)-2w
\quad\Longrightarrow\quad w''+3w'+4w=0.
$$

충격 직후 $$w(0^+)=0,\ w'(0^+)=v(0^+)-w(0^+)=q$$이다. $$\omega=\sqrt7/2$$라 놓으면 실수해 $$e^{-3t/2}(C\cos\omega t+D\sin\omega t)$$에서 $$C=0,\ D=q/\omega$$를 얻는다.

$$
\boxed{
\begin{aligned}
w(t)&=\frac{q}{\omega}e^{-3t/2}\sin\omega t,\\
v(t)&=w'+w
=q e^{-3t/2}\left(\cos\omega t-\frac1{2\omega}\sin\omega t\right).
\end{aligned}}
$$

$$q>0$$일 때 게이트의 첫 정점은 $$w'=0$$에서 찾는다. $$\tan(\omega t)=2\omega/3$$이므로

$$
t_{\rm peak}=\frac2{\sqrt7}\arctan\frac{\sqrt7}{3}\approx0.546.
$$

전압은 충격 순간 뛰고 게이트는 약 0.546 시간 단위 뒤에 첫 정점에 도달한다. 이때 $$w'=v-w=0$$이므로 두 편차가 같아진다. 점프 조건은 원래 모형에서도 성립하며, 정점 시간은 작은 입력에 대한 선형화 모형의 예측이다.

### 7. 다시 합성곱으로

위에서 구한 두 응답을 한 열로 묶고 $$q=1$$로 두면 $$t>0$$에서 $$e^{At}B$$가 된다. 입력이 여러 시각에 걸쳐 들어오면 각 시각의 응답을 더한다.

$$
\boxed{
\mathbf x(t)=e^{At}\mathbf x_0+
\int_0^t e^{A(t-\tau)}B\,i(\tau)\,d\tau
}
$$

상수행렬 $$A,B$$와 연속 입력을 가정하고 우변을 미분해 보자. 적분 상한에서 $$e^{A0}Bi(t)=Bi(t)$$가 생기고, 나머지 항에서는 $$A$$가 공통으로 나온다.

$$
\mathbf x'(t)=Bi(t)+A\left[e^{At}\mathbf x_0+
\int_0^t e^{A(t-\tau)}Bi(\tau)\,d\tau\right]
=Bi(t)+A\mathbf x(t).
$$

시각 0에서는 적분이 사라져 초기조건도 복원된다. 수동막에서 하나였던 임펄스 응답이 이제 전압과 게이트에 각각 하나씩 생겼다.

---

## Day 9–10 핵심 정리

- **상태벡터**에는 현재 입력과 함께 변화율을 결정하는 변수들을 담는다. 진동계에서는 위치와 속도, 단일 게이트 모형에서는 전압과 게이트 활성도가 그 예다.
- **고유벡터** 방향의 성분은 $$e^{\lambda t}$$에 따라 변한다. 독립인 고유벡터가 충분하면 초기값을 이 방향들로 분해해 풀 수 있다.
- **행렬 지수**는 대각화가 어려워도 멱급수로 정의된다. $$N^2=0$$인 결합에서는 $$te^{-at}$$가 나타나 일시적으로 증가하는 상태를 설명한다.
- **임펄스 응답** $$e^{At}B$$의 각 행은 같은 입력이 서로 다른 상태에 어떻게 전달되는지 보여 준다.

## 참고 문헌

- [MIT OpenCourseWare, 18.06 Linear Algebra — Differential Equations and exp(At)](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/resources/lecture-23-differential-equations-and-exp-at/)
- [W. Gerstner et al., *Neuronal Dynamics*, Chapter 2 — Ion Channels and the Hodgkin–Huxley Model](https://neuronaldynamics.epfl.ch/online/Ch2.html)
