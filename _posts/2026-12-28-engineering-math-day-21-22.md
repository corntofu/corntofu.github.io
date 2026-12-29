---
layout: post
math: true
title: "공학수학 24일 학습 — Day 21–22: 복소미분과 코시–리만 방정식, 복소적분과 코시 적분공식"
date: 2026-12-28 08:00:00 +0900
description: "수동막의 복소 임피던스와 크기 제곱에 코시–리만 방정식을 적용한다. 같은 RC 응답을 표본화하고, 역 Z-변환에서 적분경로에 따라 서로 다른 수열이 복원되는 이유를 계산한다."
tags: math complex-analysis signal-processing engineering-mathematics computational-neuroscience
categories: Mathematics
---

[Day 19–20]({% post_url 2026-12-26-engineering-math-day-19-20 %})에서 신호의 에너지를 계산할 때는 주파수 응답의 크기 제곱을 썼다. 수동막의 임피던스 $$Z(i\omega)$$와 그 크기 제곱 $$\lvert Z(i\omega)\rvert^2$$은 모두 주파수에 따라 매끄럽게 변한다. **주파수를 복소평면으로 확장해도 둘 다 미분할 수 있을까?**

- **Day 21** — 복소미분의 조건을 유도하고 수동막의 임피던스와 크기 제곱에 각각 적용한다.
- **Day 22** — 같은 막의 전압이 절반씩 줄어들도록 표본화한 뒤, 복소적분으로 충격 전후의 표본을 복원한다.

---

## Day 21. 복소미분과 코시–리만 방정식

### 1. 실수축과 허수축에서 같은 도함수를 얻으려면?

복소미분의 정의에서 $$h$$는 복소수이다. 따라서 다음 극한은 어느 경로로 접근해도 같아야 한다.

$$
f'(z)=\lim_{h\to0}\frac{f(z+h)-f(z)}{h}.
$$

$$f(z)=z^2$$이면 차분몫은 $$2z+h$$이므로 항상 $$2z$$로 수렴한다. 반면 $$f(z)=\overline z$$이면 차분몫은 $$\overline h/h$$이다. 실수 $$r$$에 대해 $$h=r$$이면 1, $$h=ir$$이면 $$-1$$이다. 복소켤레는 실수평면에서 매끄러운 반사이지만 어느 점에서도 복소미분할 수 없다.

이제 $$z=x+iy$$, $$f(z)=u(x,y)+iv(x,y)$$로 놓고 두 방향에서 차분몫을 계산한다.

$$
\begin{aligned}
h=\Delta x&\quad\Longrightarrow\quad f'(z)=u_x+iv_x,\\
h=i\Delta y&\quad\Longrightarrow\quad f'(z)=\frac{u_y+iv_y}{i}=v_y-iu_y.
\end{aligned}
$$

실수부와 허수부가 각각 같아야 하므로 **코시–리만 방정식**을 얻는다.

$$
\boxed{u_x=v_y,\qquad u_y=-v_x}
$$

이 조건을 만족하는 야코비안은 $$p=u_x$$, $$q=v_x$$로 쓸 때 다음 모양이다.

$$
J_f=\begin{pmatrix}p&-q\\q&p\end{pmatrix}.
$$

이 행렬을 작은 변위에 곱하는 연산은 복소수 $$p+iq$$를 곱하는 것과 같다. 도함수가 0이 아닌 점에서 국소적인 확대율과 회전각은 각각 $$\lvert f'(z)\rvert$$와 $$\arg f'(z)$$이다.

### 2. 두 방향에서 일치해도 대각선에서 달라질 수 있다

원점에서 0이고 나머지 점에서 다음 값을 갖는 실수값 함수를 생각하자.

$$
f(x+iy)=\frac{x^2y}{x^2+y^2}.
$$

$$\lvert f\rvert\le\lvert y\rvert$$이므로 원점에서 연속이다. 두 좌표축 위에서는 함수가 항상 0이고 허수부도 0이다. 따라서 원점에서 네 편도함수가 모두 0이어서 코시–리만 방정식이 성립한다.

하지만 실수축에서 차분몫이 0인 것과 달리 대각선 $$h=t(1+i)$$에서는

$$
\frac{f(t+it)-f(0)}{t+it}
=\frac{t^3/(2t^2)}{t(1+i)}
=\frac{1-i}{4}.
$$

어디에서 문제가 생겼을까? 원점 밖에서 실수부를 미분하면

$$
u_y=\frac{x^2(x^2-y^2)}{(x^2+y^2)^2}.
$$

$$x\ne0$$이면 $$u_y(x,0)=1$$인데 $$u_y(0,0)=0$$이므로 편도함수가 원점에서 불연속이다.

한 점의 근방에서 1계 편도함수가 존재하고 그 점에서 연속이라면 실수변수의 1차 근사를 쓸 수 있다. 여기에 코시–리만 방정식을 적용하면

$$
\begin{aligned}
\Delta f&=(u_x+iv_x)\Delta x+(u_y+iv_y)\Delta y+o(\lvert h\rvert)\\
&=(u_x+iv_x)(\Delta x+i\Delta y)+o(\lvert h\rvert).
\end{aligned}
$$

이제 $$h=\Delta x+i\Delta y$$로 나누면 모든 방향에서 $$u_x+iv_x$$로 수렴한다. 이것이 연속 편도함수와 코시–리만 방정식을 함께 확인하는 이유다.

### 3. 한 점의 미분 가능성에서 조화함수까지

$$f(z)=\lvert z\rvert^2$$은 원점에서 차분몫이 $$\overline h\to0$$이므로 $$f'(0)=0$$이다. 그러나 $$u=x^2+y^2$$, $$v=0$$에 코시–리만 방정식을 적용하면 $$2x=2y=0$$이 필요하다. 원점에서만 미분할 수 있어 정칙인 열린 영역은 없다. 한 점에서 정칙이라고 하려면 그 점의 열린 근방 전체에서 복소미분할 수 있어야 한다.

정칙함수의 실수부와 허수부는 [Day 16]({% post_url 2026-12-22-engineering-math-day-15-16 %})의 라플라스 방정식과도 연결된다. 2계 편도함수가 연속일 때 코시–리만 방정식을 미분하면

$$
\Delta u=v_{yx}-v_{xy}=0,\qquad
\Delta v=-u_{yx}+u_{xy}=0.
$$

거꾸로 $$u=x^2-y^2+2x$$에서 시작해 보자. $$\Delta u=2-2=0$$이다. 조화켤레를 구하려면 $$v_y=u_x=2x+2$$를 적분한다.

$$
v=(2x+2)y+\phi(x),\qquad
v_x=2y+\phi'(x)=-u_y=2y.
$$

따라서 $$\phi$$는 실수 상수 $$K$$이고 $$f(z)=z^2+2z+iK$$이다. 실제로 $$f'(z)=2z+2=u_x+iv_x$$가 된다.

### 4. 병렬 RC 수동막의 임피던스에 직접 적용하기

막전압의 안정전위에 대한 편차를 $$v_m$$이라 하자. 저항과 커패시터가 병렬이면 두 가지에 같은 전압이 걸리고 전류가 더해진다. $$R,C>0$$, $$v_m(0^-)=0$$에서

$$
C v_m'+\frac{v_m}{R}=i_{\mathrm{in}}
\quad\Longrightarrow\quad
I_{\mathrm{in}}(s)=\left(sC+\frac1R\right)V_m(s).
$$

두 가지의 어드미턴스 $$1/R$$와 $$sC$$는 모두 지멘스 단위다. 실제로 $$\mathrm{F}/\mathrm{s}=\mathrm{A}/\mathrm{V}=\mathrm{S}$$이다. 합의 역수를 취하면

$$
Z(s)=\frac{V_m(s)}{I_{\mathrm{in}}(s)}
=\frac{R}{1+\tau s},\qquad \tau=RC.
$$

무차원 변수 $$z=\tau s=x+iy$$를 도입하고 $$a=1+x$$, $$b=y$$, $$D=a^2+b^2$$로 놓는다. 분모의 켤레를 곱해 실수부와 허수부를 분리한다.

$$
F(z)=\frac{Z(s)}R=\frac1{a+ib}=\frac aD-i\frac bD=u+iv.
$$

$$D_x=2a$$, $$D_y=2b$$이므로 몫의 미분법을 적용하면

$$
\begin{aligned}
u_x&=\frac{D-2a^2}{D^2}=\frac{b^2-a^2}{D^2},&
u_y&=-\frac{2ab}{D^2},\\
v_x&=\frac{2ab}{D^2},&
v_y&=\frac{-D+2b^2}{D^2}=\frac{b^2-a^2}{D^2}.
\end{aligned}
$$

$$z\ne-1$$에서 네 편도함수가 연속이고 $$u_x=v_y$$, $$u_y=-v_x$$이다. 이 영역에서 정칙이며 도함수는

$$
F'(z)=\frac{b^2-a^2+2iab}{D^2}
=-\frac{(a-ib)^2}{D^2}=-\frac1{(1+z)^2}.
$$

그런데 크기 제곱 $$g(z)=\lvert F(z)\rvert^2=1/D$$의 허수부는 항상 0이다. 코시–리만 방정식이 성립하려면 실수부의 두 편도함수도 모두 0이어야 한다.

$$
\nabla g=-\frac{2}{D^2}(a,b).
$$

두 성분이 동시에 0이 될 수 있는 $$a=b=0$$에서는 함수가 정의되지 않는다. 따라서 **크기 제곱은 정의역의 어느 점에서도 복소미분 가능하지 않다.**

### 5. 라플라스 적분이 수렴하는 곳과 유리식이 정의되는 곳

수동막의 인과적 임펄스 응답은 $$h(t)=e^{-t/\tau}H(t)/C$$이다. $$H$$는 단위계단이다. 라플라스 적분을 직접 계산하면

$$
Z(s)=\frac1C\int_0^\infty e^{-(s+1/\tau)t}\,dt
=\frac{R}{1+\tau s},\qquad \operatorname{Re}(s)>-\frac1\tau.
$$

이 부등식이 적분의 수렴영역(ROC)이다. 유리식은 $$s=-1/\tau$$만 제외하고 정칙이므로 적분으로 정의한 함수를 더 넓은 영역으로 해석적 연장한다. 예를 들어 $$s=-2/\tau$$를 대입하면 유리식은 $$-R$$을 주지만 적분에는 $$e^{t/\tau}$$가 나타나 발산한다.

허수축은 수렴영역에 포함된다. 따라서 시간 주파수 $$f$$를 Hz로 쓸 때 임펄스 응답의 푸리에 변환은 $$Z(i2\pi f)$$이다.

$$
Z(0)=R,\qquad Z(i/\tau)=\frac R{1+i}=\frac R2(1-i).
$$

차단주파수 $$f_c=1/(2\pi\tau)$$에서 크기는 $$R/\sqrt2$$, 위상은 $$-45^\circ$$이다. 전류가 $$I_0\cos(t/\tau)$$이면 정상상태에서 측정할 전압은

$$
v_m(t)=\frac{RI_0}{\sqrt2}\cos\left(\frac t\tau-\frac\pi4\right).
$$

허수부는 위상 관계를 계산하는 데 쓰인다. 실제 막전압은 실수다. 허수축에서 관찰한 매끄러운 곡선만으로는 복소평면의 다른 방향에서도 차분몫이 일치하는지 알 수 없다.

---

## Day 22. 복소적분과 코시 적분공식

### 1. 시작점과 끝점이 같아도 경로가 달라지면?

곡선을 $$z=z(t)$$로 매개화하면 $$dz=z'(t)\,dt$$이다. $$1$$에서 $$i$$까지 $$\overline z$$를 적분해 보자. 직선에서는 $$z=1-t+it$$이고, 단위원의 원호에서는 $$z=e^{it}$$이다.

$$
\begin{aligned}
\int_{\text{직선}}\overline z\,dz
&=\int_0^1(1-t-it)(-1+i)\,dt
=\int_0^1(-1+2t+i)\,dt=i,\\
\int_{\text{원호}}\overline z\,dz
&=\int_0^{\pi/2}e^{-it}ie^{it}\,dt=\frac{\pi i}{2}.
\end{aligned}
$$

방향을 바꾸면 적분의 부호도 바뀐다. 한편 영역 전체에 원시함수 $$P'=f$$가 존재하면 연쇄법칙에 의해

$$
\int_C f(z)\,dz=\int_\alpha^\beta\frac{d}{dt}P(z(t))\,dt
=P(z(\beta))-P(z(\alpha)).
$$

이때는 끝점만으로 값이 정해지고 모든 폐곡선의 적분은 0이다. 예를 들어 $$z^2$$을 위 두 경로로 적분하면 모두 $$(i^3-1)/3=(-1-i)/3$$이다.

### 2. 원점에 구멍이 있으면 어떤 항이 남을까?

코시 적분정리에 따르면 단순 폐곡선과 그 내부를 포함하는 열린 영역에서 $$f$$가 정칙이면 $$\oint_C f(z)\,dz=0$$이다. 경로 위만 확인하면 안 되는 이유는 $$1/z$$에서 드러난다.

양의 방향 원 $$z=re^{it}$$에서 정수 $$m$$에 대해 계산하면

$$
\oint_{\lvert z\rvert=r}z^m\,dz
=ir^{m+1}\int_0^{2\pi}e^{i(m+1)t}\,dt
=\begin{cases}
2\pi i & m=-1,\\
0 & m\ne-1.
\end{cases}
$$

$$m\ne-1$$이면 한 바퀴 동안 복소지수의 기여가 상쇄된다. $$m=-1$$이면 $$dz$$에서 나온 $$e^{it}$$와 상쇄되어 적분 안에 1만 남는다. 원점이 원 안에 있을 때 $$1/z$$의 적분은 $$2\pi i$$이지만, 원점을 포함하지 않는 $$\lvert z-2\rvert=1$$에서는 0이다.

### 3. 경계에서 내부 함수값과 도함수 읽기

$$f$$가 양의 방향의 단순 폐곡선 $$C$$와 내부를 포함하는 근방에서 정칙이고 $$p$$가 내부에 있다고 하자. $$p$$ 둘레의 작은 원을 제외하면 $$f(z)/(z-p)$$는 두 경계 사이에서 정칙이다. 코시 적분정리를 적용하고 두 원의 방향을 모두 반시계로 쓰면

$$
\oint_C\frac{f(z)}{z-p}\,dz
=\oint_{\lvert z-p\rvert=\epsilon}\frac{f(z)}{z-p}\,dz
=i\int_0^{2\pi}f(p+\epsilon e^{it})\,dt.
$$

$$\epsilon\to0^+$$로 보내면 우변은 $$2\pi i f(p)$$가 된다. 이 식을 내부 점 $$p$$에 대해 반복 미분하면 고계도함수 공식까지 얻는다.

$$
\boxed{f^{(n)}(p)=\frac{n!}{2\pi i}
\oint_C\frac{f(z)}{(z-p)^{n+1}}\,dz},\qquad n=0,1,2,\ldots
$$

가령 $$\lvert z\rvert=2$$에서 $$\cos z/z^3$$을 적분하면 분모의 지수 3에 대응하는 도함수는 2계다.

$$
\oint_{\lvert z\rvert=2}\frac{\cos z}{z^3}\,dz
=\frac{2\pi i}{2!}(-\cos 0)=-\pi i.
$$

### 4. RC 응답이 절반씩 줄어들도록 표본화하기

Day 21의 임펄스 응답에서 충격 직후의 값 $$1/C$$로 나눠 $$x[0]=1$$로 정규화한다. 표본 간격을 $$\Delta=\tau\ln2$$로 잡으면 한 표본 동안의 감쇠 비율은 $$a=e^{-\Delta/\tau}=1/2$$이다. 여기부터는 Z-변환의 복소변수를 $$w$$로 쓴다.

$$
x[n]=\begin{cases}a^n&n\ge0,\\0&n<0,\end{cases}
\qquad
X(w)=\sum_{n=0}^{\infty}\left(\frac aw\right)^n
=\frac{w}{w-a},\qquad \lvert w\rvert>a.
$$

역 Z-변환에서 왜 $$w^{n-1}$$을 곱할까? 반지름 $$r>a$$인 원 위에서는 각 항의 크기가 $$(a/r)^m$$이므로 급수가 균등수렴한다. 따라서 항별적분이 가능하다.

$$
\begin{aligned}
\frac1{2\pi i}\oint_{\lvert w\rvert=r}X(w)w^{n-1}\,dw
&=\sum_{m=0}^{\infty}a^m\frac1{2\pi i}
\oint_{\lvert w\rvert=r}w^{n-m-1}\,dw.
\end{aligned}
$$

앞에서 계산한 원 적분에 의해 $$n-m-1=-1$$, 즉 $$m=n$$인 항만 남는다. $$n<0$$이면 해당 항이 없으므로 결과는 0이다. 이렇게 인과적 수열의 각 표본이 복원된다.

### 5. 같은 유리식인데 적분경로를 줄이면 왜 값이 달라질까?

먼저 $$n=1$$이면 피적분함수는 $$w/(w-a)$$이다. 단위원에는 $$a=1/2$$가 들어 있으므로 코시 적분공식에서 분자 $$f(w)=w$$를 평가하면 $$f(a)=1/2$$이다. 반지름 $$1/4$$인 원에서는 피적분함수가 내부까지 정칙이어서 적분이 0이다.

작은 원은 원래 RC 수열의 수렴영역 밖에 있다. 여기서 수렴하는 등비급수는 따로 있다.

$$
X(w)=-\frac{w/a}{1-w/a}
=-\sum_{k=1}^{\infty}\left(\frac wa\right)^k,\qquad \lvert w\rvert<a.
$$

양측 Z-변환 $$X(w)=\sum_n x[n]w^{-n}$$과 비교하면 $$x[-k]=-a^{-k}$$이다. 따라서 $$x[-1]=-2$$, $$x[-2]=-4$$이며 $$n\ge0$$이면 0인 왼쪽 수열을 얻는다.

이번에는 $$n=-1$$로 두고 직접 확인해 보자.

$$
X(w)w^{-2}=\frac1{w(w-a)}
=-\frac1a\frac1w+\frac1a\frac1{w-a}.
$$

작은 원에는 원점만 들어가므로 정규화한 적분값은 $$-1/a=-2$$이다. 단위원에는 두 점이 모두 들어 있어 $$-1/a+1/a=0$$이다.

| 적분경로 | 복원한 $$x[-1]$$ | 복원한 $$x[1]$$ | 해당 수열 |
|---|---:|---:|---|
| 단위원 | 0 | 1/2 | 충격 이후 감쇠하는 RC 표본 |
| 반지름 1/4 | −2 | 0 | 음의 인덱스에만 값이 있는 왼쪽 수열 |

반지름 $$1/2$$인 원은 $$w=a$$를 통과하므로 통상적인 역변환 경로로 쓸 수 없다. 왼쪽 수열은 충격 전부터 반응하는 수학적 예이며 이 수동막의 물리적 응답을 나타내지 않는다.

인과적 수열은 단위원이 수렴영역에 포함되므로 $$X(e^{i\Omega})=1/(1-\tfrac12 e^{-i\Omega})$$가 DTFT이다. 반면 왼쪽 수열은 $$\lvert x[-k]\rvert=2^k$$여서 단위원에서 급수의 항이 0으로 가지 않는다. 같은 유리식에 $$w=e^{i\Omega}$$를 대입해 유한한 값을 얻어도 왼쪽 수열의 DTFT로 해석할 수 없다.

---

## Day 21–22 핵심 정리

연속시간 지수 모드 $$e^{st}$$를 간격 $$\Delta$$로 표본화하면 $$e^{sn\Delta}=(e^{s\Delta})^n$$이다. 수동막의 감쇠 모드가 두 복소평면에서 어떻게 이어지는지 한 줄로 쓸 수 있다.

$$
s=-\frac1\tau
\quad\xrightarrow{\ w=e^{s\Delta},\ \Delta=\tau\ln2\ }\quad
w=\frac12.
$$

- **복소미분** — 한 축에서의 매끄러움만으로는 모든 방향의 차분몫을 알 수 없다.
- **복소적분** — 원 위에서 거듭제곱을 적분하면 지수가 $$-1$$인 항만 남는다. 이 성질로 표본 하나를 골라낼 수 있다.
- **수렴영역** — 라플라스 적분이나 Z-변환 급수가 수렴하는 범위를 확인해야 유리식이 어느 신호를 나타내는지 판단할 수 있다.

## 참고 문헌

- [MIT OpenCourseWare, 18.04 — Complex Variables with Applications, Topics 2–4](https://ocw.mit.edu/courses/18-04-complex-variables-with-applications-spring-2018/pages/lecture-notes/)
- [MIT OpenCourseWare, Signals and Systems — Lecture 22, The z-Transform](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/resources/lecture-22-the-z-transform/)
