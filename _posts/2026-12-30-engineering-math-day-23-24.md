---
layout: post
math: true
title: "공학수학 24일 학습 — Day 23–24: 로랑 급수와 유수, 유수적분과 전 범위 통합 복습"
date: 2026-12-30 08:00:00 +0900
description: "시냅스와 막의 시간상수가 같을 때 전압에 t가 곱해지는 이유를 이중극점과 합성곱으로 설명한다. 유수적분으로 자기상관을 구하고, 수동 케이블의 순간 입력 문제로 24일 과정을 마무리한다."
tags: math complex-analysis fourier-analysis engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 21–22]({% post_url 2026-12-28-engineering-math-day-21-22 %})에서는 수동막에 순간적으로 전하를 주입했다. 이번에는 같은 전하를 지수적으로 감소하는 전류로 나누어 넣어 보자. **시냅스 전류와 막의 시간상수가 같으면 왜 전압이 $$te^{-t/\tau}$$ 모양으로 오르다가 내려갈까?**

- **Day 23** — 로랑 급수에서 한 계수를 골라내는 방법을 배우고, 두 극점이 겹칠 때 전압의 정점이 언제 나타나는지 계산한다.
- **Day 24** — 유수로 수동막의 자기상관을 구한다. 마지막으로 수상돌기에 순간 입력을 주고 공간 모드부터 원래 방정식의 검산까지 연결한다.

---

## Day 23. 로랑 급수와 유수

### 1. 폐곡선적분은 어떤 계수를 읽을까?

테일러 급수에는 전개 중심 $$p$$에 대한 음의 거듭제곱이 없다. 반면 $$r<\lvert z-p\rvert<R$$에서 정칙인 함수는 이 환형 영역에서 다음과 같이 **로랑 급수**로 전개된다.

$$
f(z)=\sum_{n=-\infty}^{\infty}c_n(z-p)^n.
$$

양변에 $$(z-p)^{-m-1}$$을 곱하고 $$r<\rho<R$$인 원을 반시계 방향으로 돈다. 이 원 위에서는 급수가 균등수렴하므로 항별로 적분할 수 있다. 앞 글에서 구한 거듭제곱 적분을 적용하면

$$
\frac1{2\pi i}\oint_{\lvert z-p\rvert=\rho}
\frac{f(z)}{(z-p)^{m+1}}\,dz
=\sum_n c_n\frac1{2\pi i}\oint (z-p)^{n-m-1}\,dz=c_m.
$$

지수가 $$-1$$일 때만 적분이 살아남기 때문이다. 특히 고립특이점 $$p$$의 충분히 작은 뚫린 근방에서 $$m=-1$$로 놓으면 분모가 사라진다.

$$
\operatorname{Res}(f,p)=c_{-1}
=\frac1{2\pi i}\oint_{\lvert z-p\rvert=\rho} f(z)\,dz.
$$

이 계수가 **유수**다. 음의 거듭제곱을 모두 모은 주부를 보면 특이점의 종류도 구분할 수 있다.

| 원점 근처의 전개 | 특이점 | 유수 |
|---|---|---|
| $$\sin z/z=1-z^2/6+\cdots$$ | 제거가능, 원점 값을 1로 정의 | 0 |
| $$1/z^3$$ | 3차 극점 | 0 |
| $$e^z/z^2=z^{-2}+z^{-1}+1/2+\cdots$$ | 2차 극점 | 1 |
| $$e^{1/z}=1+z^{-1}+z^{-2}/2!+\cdots$$ | 본질적 특이점 | 1 |

주부가 없으면 제거가능하고, 음의 거듭제곱이 유한 개면 가장 낮은 지수가 극점의 차수를 정한다. 무한히 많으면 본질적 특이점이다. 표의 처음 두 줄처럼 유수가 같아도 특이점의 종류는 다를 수 있다.

### 2. 같은 함수인데 원의 반지름에 따라 적분값이 달라진다

원점 중심으로 다음 함수를 전개해 보자.

$$
f(z)=\frac1{(z-1)(z-3)}=-\frac1{2(z-1)}+\frac1{2(z-3)}.
$$

등비급수의 공비 크기를 1보다 작게 만들려면 $$\lvert z\rvert<p$$일 때는 $$z/p$$를, $$\lvert z\rvert>p$$일 때는 $$p/z$$를 쓴다. 여기서 $$p=1,3$$이다. 예를 들어 두 극점 사이에서는

$$
\begin{aligned}
-\frac1{2(z-1)}&=-\frac1{2z}\sum_{n=0}^{\infty}z^{-n},\\
\frac1{2(z-3)}&=-\frac16\sum_{n=0}^{\infty}(z/3)^n.
\end{aligned}
$$

첫 번째 항에서만 $$z^{-1}$$이 나온다. 원을 더 키워 두 극점을 모두 포함하면 두 번째 항도 $$1/(2z)+3/(2z^2)+\cdots$$로 전개되어 앞의 $$-1/(2z)$$와 상쇄된다.

| 전개 영역 | 해당 급수의 $$c_{-1}$$ | 반시계 원 적분 |
|---|---:|---:|
| $$\lvert z\rvert<1$$ | 0 | 0 |
| $$1<\lvert z\rvert<3$$ | $$-1/2$$ | $$-\pi i$$ |
| $$\lvert z\rvert>3$$ | 0 | 0 |

원점 자체에서는 $$f(0)=1/3$$이고 정칙이다. 중간 영역의 계수 $$-1/2$$는 원 안에 들어온 $$z=1$$의 유수다. 일반적으로 양의 방향 단순 폐곡선 안에서 각 특이점 주위에 작은 원을 도려내고 코시 적분정리를 적용하면 바깥 경로의 적분은 작은 원들의 반시계 적분 합과 같다.

$$
\boxed{\oint_C f(z)\,dz=2\pi i\sum_{p\text{ inside }C}\operatorname{Res}(f,p)}
$$

경로 위에는 특이점이 없어야 하고 내부에서는 유한 개의 고립특이점을 제외하고 정칙이어야 한다.

### 3. 고계 극점에서는 무엇을 미분할까?

$$f(z)=\phi(z)/(z-p)^m$$에서 $$\phi$$는 $$p$$ 근방에서 정칙이고 $$\phi(p)\ne0$$이라고 하자. 분자를 테일러 전개하면

$$
f(z)=\sum_{j=0}^{\infty}\frac{\phi^{(j)}(p)}{j!}(z-p)^{j-m}.
$$

$$j-m=-1$$인 항을 골라내면

$$
\boxed{\operatorname{Res}(f,p)=\frac{\phi^{(m-1)}(p)}{(m-1)!}}.
$$

단순극점이면 $$\phi(p)$$를 읽고, 2차 극점이면 분모의 해당 인자를 제거한 뒤 남은 함수 전체를 한 번 미분한다. 예를 들어 $$f(z)=e^z/[(z-1)^2(z+2)]$$에서는

$$
\operatorname{Res}(f,1)
=\left[\frac{e^z}{z+2}-\frac{e^z}{(z+2)^2}\right]_{z=1}
=\frac{2e}{9}.
$$

### 4. 시냅스와 막의 시간상수가 겹치면

안정전위에 대한 전압 편차를 $$v$$라 두고 발화나 리셋이 없는 선형 수동막을 생각하자. $$a=1/\tau_s$$, $$b=1/\tau_m$$이고 $$a,b,C,q>0$$이다. 전압과 무관하게 정해진 전류를 주입한다.

$$
Cv'+Cbv=qa e^{-at}H(t),\qquad v(0^-)=0.
$$

여기서 $$H$$는 단위계단이다. 전체 주입 전하는 $$\int_0^\infty qa e^{-at}\,dt=q$$이다. 유한한 $$a$$에서 처음 $$\epsilon$$초 동안 들어오는 전하는 $$q(1-e^{-a\epsilon})\to0$$이므로 $$v(0^+)=0$$이다.

라플라스 변환을 취하면 $$C(s+b)V=qa/(s+a)$$이다. 시냅스 전류와 막에서 각각 하나의 극점이 생긴다.

$$
V(s)=\frac{qa/C}{(s+a)(s+b)},\qquad
\operatorname{Re}(s)>-\min(a,b).
$$

$$a\ne b$$이면 부분분수로 나눠 $$v(t)=qa(e^{-at}-e^{-bt})/[C(b-a)]$$를 얻는다. 그런데 $$a=b=1/\tau$$로 두면 이 식은 $$0/0$$이 된다. 변환식으로 돌아가 $$u=s+a$$로 놓으면 $$V=(qa/C)u^{-2}$$이다. **이중극점에서 $$V$$ 자체의 유수는 0이다.** 시간응답을 구할 때 쓰는 적분에는 지수인자가 하나 더 있다.

$$
\begin{aligned}
e^{st}V(s)
&=\frac{qa}{C}e^{-at}\frac{e^{ut}}{u^2}\\
&=\frac{qa}{C}e^{-at}
\left(\frac1{u^2}+\frac t u+\frac{t^2}{2}+\cdots\right).
\end{aligned}
$$

이제 유수는 $$(qa/C)te^{-at}$$이다. [Day 7–8]({% post_url 2026-12-14-engineering-math-day-7-8 %})의 합성곱으로 같은 결과를 직접 확인할 수 있다. 전류가 들어온 시각을 $$\xi$$라 하면 두 지수의 곱에서 $$\xi$$가 사라진다.

$$
v(t)=\frac{qa}{C}\int_0^t e^{-a(t-\xi)}e^{-a\xi}\,d\xi
=\frac{qa}{C}e^{-at}\int_0^t1\,d\xi
=\frac qC\frac t\tau e^{-t/\tau}.
$$

복소평면에서는 $$e^{st}$$를 미분할 때, 시간 영역에서는 적분구간의 길이를 구할 때 같은 $$t$$가 생겼다. 미분하면 $$v'=(qa/C)(1-at)e^{-at}$$이므로 $$Cv'+Cav=qa e^{-at}$$가 성립한다. 기울기가 양수에서 음수로 바뀌는 시각은 $$t=1/a=\tau$$이다.

| 총 전하가 $$q$$인 입력 | 충격 직후 전압 편차 | 최대 전압 편차 | 최대 시각 |
|---|---:|---:|---:|
| $$q\delta(t)$$ | $$q/C$$ | $$q/C$$ | $$0^+$$ |
| $$qa e^{-at}H(t)$$, $$a=b$$ | 0 | $$q/(eC)$$ | $$\tau$$ |

전류가 들어오는 동안 막을 통한 누설도 진행된다. 이 조건에서 지수형 입력의 최대 전압은 순간 입력의 약 **36.8%**다. 전압에 따라 시냅스 전류가 달라지는 전도도 모형에는 이 비율을 그대로 적용할 수 없다.

---

## Day 24. 유수적분과 전 범위 통합 복습

### 1. 실수축 적분에서 큰 원호를 버려도 될까?

$$a>0$$일 때 $$1/(x^2+a^2)$$를 실수축에서 적분해 보자. $$-r$$에서 $$r$$까지 진행한 뒤 상반원으로 돌아오면 $$r>a$$에서 내부 극점은 $$ia$$ 하나이고 유수는 $$1/(2ia)$$이다. 원호 길이는 $$\pi r$$이므로

$$
\left\lvert\int_{\Gamma_r}\frac{dz}{z^2+a^2}\right\rvert
\le\frac{\pi r}{r^2-a^2}\longrightarrow0.
$$

따라서 $$\int_{\mathbb R}dx/(x^2+a^2)=2\pi i/(2ia)=\pi/a$$이다. 실수축에서 원시함수 $$a^{-1}\arctan(x/a)$$를 양 끝에 대입해도 같다.

함숫값이 작아져도 원호의 길이는 계속 늘어난다. 예를 들어 $$z/(z^2+1)=1/z-1/[z(z^2+1)]$$에서 두 번째 항의 원호 적분은 0으로 가지만, 첫 항은 $$z=re^{i\theta}$$를 대입하면 $$i\int_0^\pi d\theta=i\pi$$가 남는다.

### 2. 경로에 극점이 있으면 주값을 구분하기

$$f(z)=1/[z(z^2+1)]$$은 실수축 위의 원점에 단순극점이 있다. $$f(x)=1/x-x/(x^2+1)$$이므로 양쪽 이상적분은 각각 발산한다. 원점 양옆을 같은 폭으로 제외하는 코시 주값은 홀대칭 때문에 0이다.

원점을 위쪽 작은 반원으로 우회해 확인해 보자. 실수축을 왼쪽에서 오른쪽으로 따라가므로 작은 반원은 $$\theta=\pi$$에서 0으로 도는 시계 방향이다. $$1/z$$ 항은 $$-i\pi$$를 주고 나머지 항은 0으로 간다. 폐곡선 안에는 $$i$$만 남고 유수는 $$1/[i(2i)]=-1/2$$이다.

$$
\operatorname{PV}\int_{\mathbb R}\frac{dx}{x(x^2+1)}-i\pi
=2\pi i\left(-\frac12\right)
\quad\Longrightarrow\quad \operatorname{PV}=0.
$$

### 3. 수동막의 자기상관을 두 반평면에서 계산하기

이번에는 충격 직후 진폭을 1로 정규화한 $$h(t)=e^{-at}H(t)$$를 사용한다. 여기서는 $$a=1/\tau_m$$이다. 각주파수 $$\omega$$를 쓰므로 정변환의 지수는 $$-i\omega t$$, 역변환 계수는 $$1/(2\pi)$$이다.

$$
\widehat h(\omega)=\int_0^\infty e^{-(a+i\omega)t}\,dt
=\frac1{a+i\omega}.
$$

$$h(u+\ell)$$의 변환은 $$e^{i\omega\ell}\widehat h(\omega)$$이다. [Day 19–20]({% post_url 2026-12-26-engineering-math-day-19-20 %})의 Parseval 내적 관계를 적용하면

$$
R_h(\ell)=\int_{\mathbb R}h(u)h(u+\ell)\,du
=\frac1{2\pi}\int_{\mathbb R}\frac{e^{i\omega\ell}}{a^2+\omega^2}\,d\omega.
$$

복소평면으로 옮기는 대상은 실수축에서 정리한 유리식이다. 복소켤레가 들어가는 $$\lvert\widehat h(z)\rvert^2$$ 자체를 정칙함수로 취급하면 안 된다.

$$
F(z)=\frac{e^{iz\ell}}{(z-ia)(z+ia)},\qquad
\lvert e^{i(x+iy)\ell}\rvert=e^{-y\ell}.
$$

지연의 부호에 맞춰 $$y\ell\ge0$$인 반평면을 고르면 지수인자의 크기는 1 이하이다. 위에서 구한 원호 상한 $$\pi r/(r^2-a^2)$$이 그대로 적용된다.

| 지연 | 경로와 방향 | 내부 유수 | 역변환 결과 |
|---|---|---|---|
| $$\ell>0$$ | 위쪽, 반시계 | $$e^{-a\ell}/(2ia)$$ | $$e^{-a\ell}/(2a)$$ |
| $$\ell<0$$ | 아래쪽, 시계 | $$e^{a\ell}/(-2ia)$$ | $$e^{a\ell}/(2a)$$ |

아래쪽에서는 폐곡선의 방향 때문에 $$-2\pi i$$를 곱한다. $$\ell=0$$이면 첫 절의 적분값 $$\pi/a$$를 $$2\pi$$로 나누면 된다. 시간 영역에서도 두 신호가 겹치는 구간을 직접 적분해 보자.

$$
R_h(\ell)=e^{-a\ell}\int_{\max(0,-\ell)}^\infty e^{-2au}\,du
=\boxed{\frac{e^{-a\lvert\ell\rvert}}{2a}}.
$$

원점 값은 신호 에너지 $$1/(2a)$$이고 자기상관은 짝함수다. 음의 지연에서도 값이 있는 이유는 두 파형이 겹치기 때문이다. 자극 전에 막이 반응했다는 뜻은 아니다.

전체 파형을 $$d$$만큼 늦춰도 변환에 곱해지는 $$e^{-i\omega d}$$의 크기는 1이다. 자기상관만으로는 이 절대 지연을 알 수 없다. 여기서 계산한 양은 결정론적 커널의 자기상관이며 실제 EEG 공분산을 구하려면 입력 통계와 관측 과정도 필요하다.

### 4. 마지막 문제 — 수상돌기 두 모드에 순간 입력을 주면?

길이 $$L$$인 케이블의 양 끝을 막고 초기 전압 편차를 0으로 둔다. $$D,\lambda,T>0$$이고 순간 입력의 계수는 전압 변화량으로 정규화한다.

$$
\begin{aligned}
v_t&=Dv_{xx}-\lambda v+F(x)\delta(t-T),\\
F(x)&=2\cos\frac{\pi x}{L}-\cos\frac{2\pi x}{L},\\
v_x(0,t)&=v_x(L,t)=0,\qquad v(x,0)=0.
\end{aligned}
$$

[Day 13–14]({% post_url 2026-12-20-engineering-math-day-13-14 %})의 Neumann 고유함수는 $$\phi_n=\cos(n\pi x/L)$$이다. $$v=\sum_n A_n(t)\phi_n(x)$$를 대입하고 각 모드에 투영하면

$$
A_n'+\gamma_n A_n=F_n\delta(t-T),\quad
\gamma_n=\lambda+D(n\pi/L)^2,\quad
F_n=\frac{\langle F,\phi_n\rangle}{\lVert\phi_n\rVert^2}.
$$

양의 번호를 가진 코사인의 제곱 노름은 $$L/2$$이다. 첫째 계수는 $$(2L/2-0)/(L/2)=2$$, 둘째는 $$(0-L/2)/(L/2)=-1$$이다. 상수 모드를 포함한 나머지 계수는 모두 0이다.

두 상태의 시스템 행렬은 $$\operatorname{diag}(-\gamma_1,-\gamma_2)$$이다. 두 고유값이 모두 음수이므로 충격 이후에는 두 모드가 모두 감쇠한다. 모드별 시간 그린 함수 $$e^{-\gamma_n t}H(t)$$와 지연된 델타를 합성곱하면

$$
A_n(t)=F_n e^{-\gamma_n(t-T)}H(t-T),\qquad
\widetilde A_n(s)=\frac{F_n e^{-sT}}{s+\gamma_n}.
$$

지연은 두 극점의 위치를 바꾸지 않는다. $$r=t-T$$로 두고 모드를 합치면

$$
\boxed{v(x,t)=H(r)\left[2e^{-\gamma_1r}\phi_1(x)-e^{-\gamma_2r}\phi_2(x)\right]}.
$$

충격 직전에는 0, 직후에는 $$F(x)$$이고 공간 평균은 계속 0이다. $$r>0$$에서 두 진폭의 비는

$$
\frac{\lvert A_2\rvert}{\lvert A_1\rvert}
=\frac12e^{-(\gamma_2-\gamma_1)r}
=\frac12e^{-3D\pi^2r/L^2}.
$$

$$r=L^2\ln2/(D\pi^2)$$가 지나면 비율이 $$1/2$$에서 $$1/16$$으로 줄어든다. 공통 누설률은 이 비에서만 약분된다.

### 5. 델타 입력까지 원래 식에 대입하기

대괄호 안을 $$W(x,r)$$라 두면 $$W(x,0)=F(x)$$이다. 공간 고유함수를 두 번 미분해 대입하면

$$
DW_{xx}-\lambda W
=-2\gamma_1 e^{-\gamma_1r}\phi_1+\gamma_2e^{-\gamma_2r}\phi_2=W_r.
$$

시간 미분에서는 계단함수를 미분한 항까지 포함해야 한다.

$$
\begin{aligned}
v_t&=\delta(r)W(x,0)+H(r)W_r,\\
v_t-Dv_{xx}+\lambda v-F(x)\delta(t-T)
&=\delta(r)[W(x,0)-F(x)]\\
&\quad+H(r)[W_r-DW_{xx}+\lambda W]=0.
\end{aligned}
$$

또한 $$\phi_n'(x)=-(n\pi/L)\sin(n\pi x/L)$$이므로 양 끝에서 $$v_x=0$$이다. $$T>0$$이어서 $$v(x,0)=H(-T)W(x,-T)=0$$이다. 순간 입력이 작용하는 시각까지 포함해 원래 방정식과 초기·경계조건이 모두 맞는다.

---

## 공학수학 24일 학습을 마치며

처음의 질문으로 돌아가면 $$te^{-t/\tau}$$의 $$t$$는 같은 감쇠율이 두 번 작용한 흔적이다. [선형 시스템]({% post_url 2026-12-16-engineering-math-day-9-10 %})에서는 행렬 지수의 $$I+tN$$에, 합성곱에서는 적분구간의 길이에, 복소적분에서는 이중극점에서 $$e^{st}$$를 미분한 결과에 나타났다.

마지막 케이블 문제에서는 공간 모드를 먼저 골라내자 각 모드가 하나의 1차 ODE가 되었다. 새로운 문제를 만났을 때도 **경계조건이 어떤 모드를 허용하는지, 입력이 그중 어느 모드를 움직이는지, 각 모드가 얼마나 오래 남는지** 차례로 물어보면 된다.

## 참고 문헌

- [MIT OpenCourseWare, 18.04 — Complex Variables with Applications, Topics 7–9](https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/lecture-notes/)
- [Brad Osgood, Stanford EE261 — The Fourier Transform and its Applications](https://see.stanford.edu/Course/EE261)
- [W. Gerstner et al., Neuronal Dynamics — Spatial Structure: The Dendritic Tree](https://neuronaldynamics.epfl.ch/online/Ch3.S2.html)
