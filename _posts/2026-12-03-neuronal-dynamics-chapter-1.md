---
layout: post
math: true
title: "Neuronal Dynamics Chapter 1 — 뉴런과 수학"
date: 2026-12-03 00:01:00 +0900
description: "시냅스 입력이 스파이크로 바뀌는 과정을 RC 회로의 미분방정식으로 유도하고, 그린 함수와 푸리에 해석으로 연결한다."
tags: computational-neuroscience
categories: Computational Neuroscience
---

뉴런에 같은 전하를 두 번 넣어도, 두 입력이 얼마나 가까이 들어오는지에 따라 발화 여부가 달라진다. 첫 입력이 남긴 전압이 두 번째 입력이 올 때까지 얼마나 남아 있는가? 이 질문을 **누설 적분–발화 모델(leaky integrate-and-fire, LIF)**로 풀어 본다. [Gerstner, Kistler, Naud, Paninski, _Neuronal Dynamics_, Chapter 1](https://neuronaldynamics.epfl.ch/online/Ch1.html)

## 1. 스파이크가 다른 뉴런의 막전위를 바꾸는 과정

수상돌기와 세포체는 시냅스 입력을 받고, 축삭은 생성된 활동전위(action potential)를 전달한다. 화학 시냅스에서는 축삭 말단에 도달한 스파이크가 신경전달물질 방출을 유도한다. 전달물질이 수용체에 결합하면 이온 통로의 상태가 바뀌어 후시냅스 전류가 흐르고, 그 결과 막전위가 변한다. 이 전압 변화를 **후시냅스 전위(postsynaptic potential, PSP)**라고 한다.

흥분성 PSP는 보통 막전위를 역치 쪽으로 이동시킨다. 억제성 시냅스는 막전위를 낮추거나, 아래에서 보듯 막전위를 거의 바꾸지 않으면서도 다른 흥분성 입력의 효과를 줄일 수 있다. 하나의 뉴런이 내보낸 스파이크는 발화 시각 $$t^{(f)}$$을 모아 $$S(t)=\sum_f\delta(t-t^{(f)})$$로 쓸 수 있다. 실제 뉴런은 발화 직후 다시 발화할 수 없는 **절대 불응기**와 발화에 더 강한 입력이 필요한 **상대 불응기**를 보인다. [교재 §1.1–1.2](https://neuronaldynamics.epfl.ch/online/Ch1.S1.html) · [막전위와 역치](https://neuronaldynamics.epfl.ch/online/Ch1.S2.html)

[Dayan & Abbott 1장]({% post_url 2026-11-26-dayan-abbott-chapter-1 %})에서는 관측된 스파이크열에서 발화율이나 자극에 대한 선택성을 추정했다. 여기서는 입력 전류 $$I(t)$$와 초기 막전위로부터 스파이크 시각을 구한다.

## 2. 병렬 RC 회로에서 LIF 유도하기

막전위 $$u(t)$$는 세포 안쪽 전위에서 바깥쪽 전위를 뺀 값이다. 세포막은 전하를 저장하는 커패시터 $$C$$와 전하가 새어 나갈 수 있는 저항 $$R$$으로 근사한다. 저항을 지나는 전류는 휴지막전위 $$u_{\rm rest}$$를 기준으로 정해진다. 유입 전류를 양수로 잡고 전류 보존 법칙을 적용하면

$$
I(t)=C\frac{du}{dt}+\frac{u-u_{\rm rest}}{R}.
$$

양변에 $$R$$을 곱하고 $$\tau_m=RC$$로 두면 발화 사이의 막전위 방정식을 얻는다.

$$
\boxed{\tau_m\frac{du}{dt}=-(u-u_{\rm rest})+RI(t).}
$$

입력이 없으면 $$u-u_{\rm rest}$$는 $$e^{-(t-t_0)/\tau_m}$$에 비례해 줄어든다. 즉, 한 시정수 $$\tau_m$$가 지나면 전압 편차가 처음의 약 37%로 줄어든다. 이 지수 감쇠가 LIF에서 **누설(leak)**의 의미다.

$$u(t)$$가 아래에서 발화 역치 $$\vartheta$$에 닿으면 스파이크 시각을 기록하고 막전위를 $$u_r<\vartheta$$로 리셋한다. 이후 같은 방정식으로 적분을 재개한다. 스파이크 간 전압의 변화는 선형이고, 역치 통과와 리셋을 포함한 모델 전체는 비선형이다. [교재 §1.3.1–1.3.3](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html)

### 일정한 전류에서 발화까지 걸리는 시간

리셋 직후부터 일정한 전류 $$I_0$$를 넣으면, 다음 발화 전까지의 전압은

$$
u(t)=u_\infty+(u_r-u_\infty)e^{-t/\tau_m},
\qquad u_\infty=u_{\rm rest}+RI_0.
$$

$$u_\infty\le\vartheta$$이면 유한한 시간 안에 역치에 닿지 않는다. $$u_\infty>\vartheta$$이면 $$u(T)=\vartheta$$를 풀어 아래 식을 얻는다.

$$
T=\tau_m\log\!\left(\frac{u_\infty-u_r}{u_\infty-\vartheta}\right).
$$

별도의 불응 시간을 두지 않은 기본 모델의 정상 발화율은 $$1/T$$다. $$u_\infty$$가 역치 바로 위에 있으면 로그의 분모가 작아지므로 발화 간격이 길어진다.

## 3. 한 번의 입력으로 전체 전압 반응을 구하기

휴지막전위를 기준으로 전압 편차를 $$v(t)=u(t)-u_{\rm rest}$$라 두자. 이 절에서는 먼저 발화와 리셋을 적용하기 전의 수동 막 반응을 구한다. 막 방정식은 $$C\,dv/dt+v/R=I(t)$$다.

### 순간 입력과 그린 함수

**그린 함수** $$\kappa(t-s)$$는 시각 $$s$$에 넣은 단위 전하가 시각 $$t$$에 남기는 전압이다. 전하가 $$q$$라면 그 입력이 만드는 전압 변화는 $$q\kappa(t-s)$$다. 이 식을 얻기 위해, 같은 초기조건에서 전하 $$q$$를 추가했을 때와 추가하지 않았을 때의 전압 차이를 $$w(t)$$라 두자. 두 막 방정식을 빼면 공통 입력이 상쇄되어

$$
C\frac{dw}{dt}+\frac{w}{R}=q\delta(t-s),
\qquad w(t)=0\quad (t<s).
$$

우변의 임펄스를 시간에 대해 적분하면 총전하 $$q$$가 나온다. 위 식을 입력 시각 전후의 짧은 구간에서 적분하면

$$
\begin{aligned}
C\bigl[w(s+\varepsilon)-w(s-\varepsilon)\bigr]
+\frac{1}{R}\int_{s-\varepsilon}^{s+\varepsilon}w(t)\,dt
&=q\int_{s-\varepsilon}^{s+\varepsilon}\delta(t-s)\,dt\\
&=q.
\end{aligned}
$$

$$w$$가 유한하므로 $$\varepsilon\to0^+$$에서 누설항의 적분은 0으로 간다. 입력 직전에는 $$w(s^-)=0$$이므로 $$C[w(s^+)-w(s^-)]=q$$에서 $$w(s^+)=q/C$$를 얻는다.

$$t>s$$에는 임펄스가 끝난 뒤이므로 $$dw/dt+w/\tau_m=0$$이다. 적분인자 $$e^{(t-s)/\tau_m}$$를 곱하면

$$
\frac{d}{dt}\bigl[e^{(t-s)/\tau_m}w(t)\bigr]=0.
$$

따라서 대괄호 안의 값은 입력 직후의 $$w(s^+)=q/C$$와 같다. 입력이 아직 도착하지 않은 구간까지 헤비사이드 계단 함수 $$H$$로 묶으면

$$
w(t)=\frac{q}{C}e^{-(t-s)/\tau_m}H(t-s)
    =q\kappa(t-s),
\qquad
\boxed{\kappa(\Delta)=\frac{1}{C}e^{-\Delta/\tau_m}H(\Delta),\quad \Delta=t-s.}
$$

계수 $$1/C$$는 전하를 전압으로 바꾸며, 단위는 $$\mathrm{V}/\mathrm{C}$$다. 지수항은 경과 시간 $$\Delta$$ 뒤에 남은 전압의 비율을 나타낸다. 아래의 리셋에서도 같은 $$\kappa$$에 발화 시각의 음의 전하 $$C(u_r-\vartheta)$$를 곱한다.

### 연속 입력을 컨볼루션으로 더하기

짧은 시간 $$ds$$ 동안 들어온 전하를 $$I(s)\,ds$$로 보면, 이 전하가 시각 $$t$$에 남기는 전압은 $$\kappa(t-s)I(s)\,ds$$다. 수동 막 방정식은 선형이므로 각 순간의 반응을 더할 수 있다. 초기 시각 $$t_0$$의 전압 편차까지 포함하면, 리셋이 없는 구간에서

$$
v(t)=e^{-(t-t_0)/\tau_m}v(t_0)
+\int_{t_0}^{t}\kappa(t-s)I(s)\,ds.
$$

첫 항은 초기 전압의 잔여분이고, 두 번째 항은 과거 입력의 반응을 더한 컨볼루션이다. 같은 식은 $$dv/dt+v/\tau_m=I(t)/C$$에 적분인자 $$e^{t/\tau_m}$$를 곱해 좌변을 $$d(e^{t/\tau_m}v)/dt$$로 묶은 뒤 적분해도 얻을 수 있다.

### 리셋도 순간적인 전압 변화로 더하기

발화 시각을 $$t_f=t^{(f)}$$로 줄여 쓰자. 전압이 연속적으로 역치에 닿으면 발화 직전과 리셋 직후의 막전위는 각각 $$u(t_f^-)=\vartheta$$, $$u(t_f^+)=u_r$$다. $$v=u-u_{\rm rest}$$이므로 두 전압의 점프 크기는 같다.

$$
\Delta v_f=v(t_f^+)-v(t_f^-)
=(u_r-u_{\rm rest})-(\vartheta-u_{\rm rest})
=u_r-\vartheta.
$$

**리셋을 전류 임펄스로 쓰기.** 막 방정식의 우변에 리셋 전류 $$I_r(t)$$를 더하자. 먼저 한 번의 리셋만 고려해 $$I_r(t)=q_f\delta(t-t_f)$$로 두고, $$t_f$$ 전후의 짧은 구간에서 양변을 적분한다.

$$
\begin{aligned}
C\frac{dv}{dt}+\frac{v}{R}&=I(t)+q_f\delta(t-t_f),\\
C\bigl[v(t_f+\varepsilon)-v(t_f-\varepsilon)\bigr]
+\frac{1}{R}\int_{t_f-\varepsilon}^{t_f+\varepsilon}v(s)\,ds
&=\int_{t_f-\varepsilon}^{t_f+\varepsilon}I(s)\,ds+q_f.
\end{aligned}
$$

발화 시각 근처에서 $$v$$와 외부 전류 $$I$$가 유한하면 $$\varepsilon\to0^+$$에서 두 적분항은 0으로 간다. 델타의 적분은 구간 안에 $$t_f$$가 있으므로 1이다. 따라서

$$
C\bigl[v(t_f^+)-v(t_f^-)\bigr]=q_f
\quad\Longrightarrow\quad
q_f=C(u_r-\vartheta)<0.
$$

즉, 리셋은 커패시터에서 $$C(\vartheta-u_r)$$만큼의 전하를 빼는 효과를 낸다. 모든 발화에서 같은 전압 강하가 일어나면 $$S(t)=\sum_f\delta(t-t_f)$$를 써서 $$I_r(t)=C(u_r-\vartheta)S(t)$$로 묶을 수 있다.

**리셋 한 번이 남기는 전압.** 앞에서 구한 그린 함수 $$\kappa(t)=C^{-1}e^{-t/\tau_m}H(t)$$에 리셋 전류를 넣으면, 시각 $$t_f$$의 리셋이 시각 $$t$$에 만드는 전압 보정은

$$
\begin{aligned}
\int_{-\infty}^{\infty}\kappa(t-s)\,q_f\delta(s-t_f)\,ds
&=q_f\kappa(t-t_f)\\
&=C(u_r-\vartheta)\frac{1}{C}
  e^{-(t-t_f)/\tau_m}H(t-t_f)\\
&=(u_r-\vartheta)e^{-(t-t_f)/\tau_m}H(t-t_f).
\end{aligned}
$$

이 항은 발화 전에는 0이고, 발화 직후에는 $$u_r-\vartheta$$만큼 전압을 낮춘다. 이후에는 전압 보정의 크기가 시정수 $$\tau_m$$에 따라 감소한다.

**여러 번의 리셋을 더하기.** 초기 시각 $$t_0$$를 발화 시각과 겹치지 않게 잡으면, 외부 입력과 각 리셋의 기여를 합한 전압 편차는

$$
\begin{aligned}
v(t)
&= e^{-(t-t_0)/\tau_m}v(t_0)
 +\frac{1}{C}\int_{t_0}^{t} e^{-(t-s)/\tau_m}I(s)\,ds\\
&\quad +(u_r-\vartheta)
  \sum_{t_0<t_f<t}e^{-(t-t_f)/\tau_m}.
\end{aligned}
$$

합에서 $$t_f<t$$로 두면 발화 시각의 값은 리셋 직전 전압이고, 우극한 $$v(t_f^+)$$에는 그 발화의 리셋이 포함된다. 입력과 발화 이력을 아주 먼 과거부터 포함해 초기조건 항을 생략하면, $$H(0)=0$$으로 두고 같은 식을 다음과 같이 쓸 수 있다.

$$
\begin{aligned}
v(t)&=(\kappa\ast I)(t)+(\eta\ast S)(t),\\
\eta(t)&=(u_r-\vartheta)e^{-t/\tau_m}H(t),\\
(\eta\ast S)(t)&=\sum_f\eta(t-t_f).
\end{aligned}
$$

각 $$t_f$$는 리셋 직전의 전압이 역치에 닿는 시각이므로 $$S$$는 입력 $$I$$에 따라 달라진다.

순간 입력이 전압을 역치 위로 바로 올리는 경우에는 $$u_{\rm after}$$를 입력이 반영된 직후이자 리셋 직전의 전압으로 둔다. 이때 $$q_f=C(u_r-u_{\rm after})$$이며, 위의 리셋 합에서 각 발화의 계수 $$u_r-\vartheta$$를 해당 발화의 $$u_r-u_{\rm after}$$로 바꾼다.

[교재 §1.3.2, §1.3.4–1.3.5](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html)

### 입력 사이의 간격이 발화를 결정하는 예

휴지 상태에서 각각 $$8\,\mathrm{mV}$$를 올리는 두 순간 입력을 생각하자. 역치는 휴지막전위보다 $$12\,\mathrm{mV}$$ 높고, 두 입력의 간격은 $$\Delta$$다. 첫 입력만으로는 발화하지 않는다. 두 번째 입력이 도착할 때 첫 입력이 남긴 $$8e^{-\Delta/\tau_m}\,\mathrm{mV}$$에 새로 들어온 $$8\,\mathrm{mV}$$를 더해, 리셋 직전의 전압이 역치에 도달했는지 판단한다.

$$
8(1+e^{-\Delta/\tau_m})\ge12
\quad\Longleftrightarrow\quad
\Delta\le\tau_m\log 2.
$$

예를 들어 $$\tau_m=10\,\mathrm{ms}$$라면 두 입력이 약 $$6.93\,\mathrm{ms}$$ 안에 도착해야 발화한다. 이 계산은 순간 입력이 역치를 넘겨도 발화하는 LIF 규칙을 사용한다.

### 푸리에 영역에서는 저역통과 필터

**$$\widehat v(\omega)$$는 $$v(t)$$의 푸리에 변환이다.** 이 절에서 기호 위의 모자(hat)는 시간에 따라 변하는 함수를 각주파수 $$\omega$$에 대한 함수로 바꿨다는 뜻이다. $$i^2=-1$$이고, $$\omega$$의 단위는 $$\mathrm{rad/s}$$다. 이 글에서 쓰는 변환의 정의는

$$
\widehat v(\omega)=\mathcal{F}[v](\omega)
=\int_{-\infty}^{\infty}v(t)e^{-i\omega t}\,dt.
$$

고정된 $$\omega$$에서 복소 지수와 곱한 뒤 적분하면, 그 주파수에 대한 복소 계수를 얻는다. $$\lvert\widehat v(\omega)\rvert$$는 그 계수의 크기이고, $$\arg\widehat v(\omega)$$는 계수가 0이 아닐 때의 위상이다. $$\widehat I(\omega)$$와 $$\widehat\kappa(\omega)$$도 각각 전류와 그린 함수에 같은 변환을 적용한 것이다.

수동 막 방정식 $$\tau_m v'(t)+v(t)=RI(t)$$를 푸리에 변환해 보자. 미분항에 부분적분을 적용하면 $$d(e^{-i\omega t})/dt=-i\omega e^{-i\omega t}$$에서 나온 부호와 부분적분의 부호가 상쇄되어 $$+i\omega$$가 남는다. 적분이 수렴하고 양끝에서 $$v(t)\to0$$이면 $$\lvert e^{-i\omega t}\rvert=1$$이므로 경계항도 0이 된다.

$$
\widehat{v'}(\omega)
=\left[v(t)e^{-i\omega t}\right]_{-\infty}^{\infty}+i\omega\widehat v(\omega)
=i\omega\widehat v(\omega).
$$

따라서 변환된 막 방정식은 $$(1+i\omega\tau_m)\widehat v(\omega)=R\widehat I(\omega)$$다. 이를 풀면 입력의 각 주파수 성분에 곱해지는 **전달함수** $$\widehat\kappa(\omega)$$를 얻는다.

$$
\widehat v(\omega)=\widehat\kappa(\omega)\widehat I(\omega),
\qquad
\widehat\kappa(\omega)=\frac{R}{1+i\omega\tau_m}.
$$

시간 영역에서의 컨볼루션은 주파수 영역에서의 곱셈에 대응한다. 실제로 그린 함수에 푸리에 변환의 정의를 적용하면 같은 전달함수가 나온다.

$$
\widehat\kappa(\omega)
=\frac{1}{C}\int_0^\infty e^{-(1/\tau_m+i\omega)t}\,dt
=\frac{\tau_m/C}{1+i\omega\tau_m}
=\frac{R}{1+i\omega\tau_m}.
$$

예를 들어 전류 $$I_0\cos(\omega t)$$의 정상상태 반응은, 같은 주파수의 복소 입력 $$I_0e^{i\omega t}$$에 전달함수를 곱한 뒤 실수부를 취해 구할 수 있다.

$$
v_{\rm ss}(t)=\frac{RI_0}{\sqrt{1+(\omega\tau_m)^2}}
\cos\!\left(\omega t-\arctan(\omega\tau_m)\right).
$$

$$\omega\tau_m\ll1$$이면 전압 진폭은 $$RI_0$$에 가깝고 위상 지연은 작다. $$\omega\tau_m=1$$이면 진폭은 $$RI_0/\sqrt{2}$$이고 위상은 $$45^\circ$$ 늦다. 전류가 더 빠르게 진동하면 막이 충분히 충전되기 전에 전류의 방향이 바뀌어 전압 진폭이 더 작아진다. 이런 주파수 응답을 **저역통과**라고 한다. [교재 §1.3.6](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html)

## 4. 기본 LIF의 한계와 발화 시각 예측

| 현상                                      | 기본 LIF에서 빠지는 변수 또는 작용                                                                                                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 발화 빈도 적응, 버스팅, 억제 후 반동 발화 | 여러 스파이크에 걸쳐 누적되는 적응이나 억제 해제 뒤의 반동을 설명하려면 막전위 외의 느린 상태나 스파이크 이력이 필요하다.                                                     |
| 역전 전위와 션팅 억제                     | 유입 방향을 양수로 잡으면 시냅스 전류는 $$g_{\rm syn}(t)(E_{\rm syn}-u)$$다. $$u=E_{\rm syn}$$에서 전류는 0이지만, 전도도 증가는 다른 입력에 대한 전압 반응을 약화할 수 있다. |
| 발화 직후의 입력 반응                     | 발화에 관여한 이온 통로가 한동안 열려 있으면 같은 시냅스 입력도 더 작은 반응을 일으킬 수 있다.                                                                                |
| 수상돌기의 공간 구조                      | 같은 입력도 시냅스 위치에 따라 세포체에서 다르게 관측되고, 같은 가지에 가까운 시각에 들어온 입력끼리는 비선형적으로 상호작용할 수 있다.                                       |

대표적인 확장은 발화할 때 역치를 $$\Delta\vartheta$$만큼 높이고, 발화 사이에는 역치가 기준값 $$\vartheta_0$$으로 서서히 돌아오게 하는 것이다. 발화가 잇따르면 역치가 높아져 다음 스파이크까지 더 긴 시간이 걸릴 수 있다. 실제 뉴런의 발화 시각을 얼마나 잘 예측하는지는 전류와 전압 기록 일부로 파라미터를 맞춘 뒤, 적합에 사용하지 않은 전류 구간에서 예측 시각과 관측 시각을 비교해 평가한다. [교재 §1.4](https://neuronaldynamics.epfl.ch/online/Ch1.S4.html) · [§1.5](https://neuronaldynamics.epfl.ch/online/Ch1.S5.html) · [§1.6](https://neuronaldynamics.epfl.ch/online/Ch1.S6.html)
