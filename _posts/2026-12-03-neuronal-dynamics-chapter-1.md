---
layout: post
math: true
title: "Neuronal Dynamics Chapter 1 — 뉴런과 수학"
date: 2026-12-03 00:01:00 +0900
description: "시냅스 입력이 스파이크로 바뀌는 과정을 RC 회로의 미분방정식으로 유도하고, 그린 함수와 푸리에 해석으로 연결한다."
tags: computational-neuroscience
categories: Computational Neuroscience
---

뉴런에 같은 전하를 두 번 넣어도, 두 입력이 얼마나 가까이 들어오는지에 따라 발화 여부가 달라진다. 첫 입력이 남긴 전압이 두 번째 입력이 올 때까지 얼마나 남아 있는가? 이 질문을 **누설 적분–발화 모델(leaky integrate-and-fire, LIF)**로 풀어 본다. [Gerstner, Kistler, Naud, Paninski, *Neuronal Dynamics*, Chapter 1](https://neuronaldynamics.epfl.ch/online/Ch1.html)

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

전하 $$q$$가 시각 $$t_0$$에 순간적으로 들어오면 전류는 $$q\delta(t-t_0)$$로 나타낼 수 있다. 막 방정식을 $$t_0$$ 직전부터 직후까지 적분하면, 적분 구간이 줄어들 때 누설 전류의 기여는 0으로 가고 전압은 $$q/C$$만큼 뛴다. 이후에는 이 편차가 지수적으로 감쇠한다.

따라서 수동 막의 **그린 함수**는 단위 전하의 임펄스에 대한 전압 반응이다. $$H(t)$$를 헤비사이드 계단 함수라고 하면

$$
\kappa(t)=\frac{1}{C}e^{-t/\tau_m}H(t).
$$

$t<0$이면 $\kappa(t)=0$이므로 현재 전압에는 이미 도착한 입력만 기여한다. $$v(t)=u(t)-u_{\rm rest}$$로 놓고 적분인자 $$e^{t/\tau_m}$$를 곱하면, 초기 시각 $$t_0$$부터 리셋이 없는 구간에서

$$
v(t)=e^{-(t-t_0)/\tau_m}v(t_0)
+\int_{t_0}^{t}\kappa(t-s)I(s)\,ds.
$$

첫 항은 초기 전압의 잔여분이고, 적분은 시각 $$s$$의 입력이 현재 $$t$$에 남긴 전압을 더한 것이다. 과거의 초기조건 항이 사라지는 설정에서는 $$v=\kappa*I$$가 된다. 리셋도 전압을 $$u_r-\vartheta$$만큼 순간적으로 바꾸므로, 발화 시각마다 전하 $$C(u_r-\vartheta)$$를 주입하는 효과로 표현할 수 있다. 초기조건의 영향을 무시할 수 있을 때는 입력 전류의 응답 $\kappa*I$에 리셋의 응답 $\eta*S$를 더하면 된다. 여기서 $\eta(t)=(u_r-\vartheta)e^{-t/\tau_m}H(t)$다. [교재 §1.3.2, §1.3.4–1.3.5](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html)

### 입력 사이의 간격이 발화를 결정하는 예

휴지 상태에서 각각 $$8\,\mathrm{mV}$$를 올리는 두 순간 입력을 생각하자. 역치는 휴지막전위보다 $$12\,\mathrm{mV}$$ 높고, 두 입력의 간격은 $$\Delta$$다. 두 번째 입력 직후 전압의 상승분은 $$8(1+e^{-\Delta/\tau_m})\,\mathrm{mV}$$이므로

$$
8(1+e^{-\Delta/\tau_m})\ge12
\quad\Longleftrightarrow\quad
\Delta\le\tau_m\log 2.
$$

예를 들어 $$\tau_m=10\,\mathrm{ms}$$라면 두 입력이 약 $$6.93\,\mathrm{ms}$$ 안에 도착해야 발화한다. 이 계산은 순간 입력이 역치를 넘겨도 발화하는 LIF 규칙을 사용한다.

### 푸리에 영역에서는 저역통과 필터

$e^{-i\omega t}$를 쓰는 푸리에 변환에서, 리셋을 제외한 수동 막 방정식의 미분은 $i\omega$의 곱으로 바뀐다. 양끝에서 $v(t)\to 0$인 신호라면 부분적분의 경계항 $[v(t)e^{-i\omega t}]_{-\infty}^{\infty}$이 사라지기 때문이다. 같은 결과를 그린 함수의 푸리에 변환으로 얻을 수 있다.

$$
\widehat v(\omega)=\widehat\kappa(\omega)\widehat I(\omega),
\qquad
\widehat\kappa(\omega)=\frac{R}{1+i\omega\tau_m}.
$$

사인파 전류에 대한 정상상태 전압의 진폭은 전류 진폭에 $$R/\sqrt{1+(\omega\tau_m)^2}$$를 곱한 값이다. 양의 주파수에서 전압의 위상은 전류보다 $$\arctan(\omega\tau_m)$$만큼 늦다. 전류가 빠르게 진동할수록 막전위의 진폭은 작아진다. [교재 §1.3.6](https://neuronaldynamics.epfl.ch/online/Ch1.S3.html)

## 4. 기본 LIF의 한계와 발화 시각 예측

| 현상 | 기본 LIF에서 빠지는 변수 또는 작용 |
| --- | --- |
| 발화 빈도 적응, 버스팅, 억제 후 반동 발화 | 여러 스파이크에 걸쳐 누적되는 적응이나 억제 해제 뒤의 반동을 설명하려면 막전위 외의 느린 상태나 스파이크 이력이 필요하다. |
| 역전 전위와 션팅 억제 | 유입 방향을 양수로 잡으면 시냅스 전류는 $$g_{\rm syn}(t)(E_{\rm syn}-u)$$다. $$u=E_{\rm syn}$$에서 전류는 0이지만, 전도도 증가는 다른 입력에 대한 전압 반응을 약화할 수 있다. |
| 발화 직후의 입력 반응 | 발화에 관여한 이온 통로가 한동안 열려 있으면 같은 시냅스 입력도 더 작은 반응을 일으킬 수 있다. |
| 수상돌기의 공간 구조 | 같은 입력도 시냅스 위치에 따라 세포체에서 다르게 관측되고, 같은 가지에 가까운 시각에 들어온 입력끼리는 비선형적으로 상호작용할 수 있다. |

대표적인 확장은 발화할 때 역치를 $$\Delta\vartheta$$만큼 높이고, 발화 사이에는 역치가 기준값 $$\vartheta_0$$으로 서서히 돌아오게 하는 것이다. 발화가 잇따르면 역치가 높아져 다음 스파이크까지 더 긴 시간이 걸릴 수 있다. 실제 뉴런의 발화 시각을 얼마나 잘 예측하는지는 전류와 전압 기록 일부로 파라미터를 맞춘 뒤, 적합에 사용하지 않은 전류 구간에서 예측 시각과 관측 시각을 비교해 평가한다. [교재 §1.4](https://neuronaldynamics.epfl.ch/online/Ch1.S4.html) · [§1.5](https://neuronaldynamics.epfl.ch/online/Ch1.S5.html) · [§1.6](https://neuronaldynamics.epfl.ch/online/Ch1.S6.html)
