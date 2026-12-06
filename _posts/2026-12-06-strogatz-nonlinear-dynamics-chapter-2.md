---
layout: post
math: true
title: "Nonlinear Dynamics and Chaos Chapter 2 — 직선 위의 흐름"
date: 2026-12-06 12:00:00 +0900
description: "위상선에서 고정점과 안정성을 읽고, 로지스틱 성장과 이중 우물을 탐색한다. 오일러 방법과 RK4의 수치해를 직접 비교한다."
tags: [math, nonlinear-dynamics, differential-equations]
categories: [mathematics]
toc:
  sidebar: left
---

같은 미분방정식에서 시작점만 바꿨는데 한 해는 왼쪽으로, 다른 해는 오른쪽으로 움직인다. 어느 쪽으로 가는지 알려면 먼저 우변을 그려 보면 된다. Strogatz의 Chapter 2는 **속도 함수 하나에서 이동 방향, 평형, 장기 거동을 읽는 법**을 다룬다.

<link rel="stylesheet" href="{{ '/assets/css/strogatz-flows.css' | relative_url }}">
<script defer src="{{ '/assets/js/strogatz-flows.js' | relative_url }}"></script>

## 위상선 탐색기

아래 위상선의 점은 상태의 현재 위치다. 방정식을 고른 다음 초기값을 움직여 보자. 위상선의 화살표와 오른쪽 시간 궤적이 어떻게 연결되는지 확인할 수 있다.

<div class="strogatz-lab" data-flow-lab lang="ko">
  <div class="strogatz-lab__controls">
    <div class="strogatz-lab__head">
      <div class="strogatz-lab__buttons" data-models role="group" aria-label="미분방정식 선택">
        <button type="button" data-model="sine" aria-pressed="true">사인</button>
        <button type="button" data-model="logistic" aria-pressed="false">로지스틱</button>
        <button type="button" data-model="well" aria-pressed="false">이중 우물</button>
        <button type="button" data-model="square" aria-pressed="false">반안정</button>
      </div>
      <div class="strogatz-lab__eq">
        <span data-equation="sine">\(\dot{x}=\sin x\)</span>
        <span data-equation="logistic" hidden>\(\dot{x}=x(1-x),\quad x\ge 0\)</span>
        <span data-equation="well" hidden>\(\dot{x}=x-x^3\)</span>
        <span data-equation="square" hidden>\(\dot{x}=x^2\)</span>
      </div>
    </div>
    <div class="strogatz-lab__sliders">
      <div class="strogatz-lab__range">
        <label for="strogatz-initial">초기값 \(x_0\)</label>
        <input id="strogatz-initial" type="range" min="-6.65" max="6.65" step="0.001" value="0.785">
        <output data-initial-value for="strogatz-initial">0.785</output>
      </div>
      <div class="strogatz-lab__range">
        <label for="strogatz-time">시간 \(t\)</label>
        <input id="strogatz-time" type="range" min="0" max="8" step="0.001" value="0">
        <output data-time-value for="strogatz-time">0.00</output>
      </div>
    </div>
    <div class="strogatz-lab__transport">
      <button type="button" data-play>재생</button>
      <button type="button" data-reset>초기화</button>
      <span data-flow-status role="status">오른쪽의 안정점을 향한다.</span>
    </div>
  </div>
  <div class="strogatz-lab__plots">
    <figure class="strogatz-lab__plot">
      <figcaption><strong>속도 그래프와 위상선</strong><span data-phase-label>\(f(x)\) 대 \(x\)</span><span data-potential-label hidden>\(V(x)\) 대 \(x\)</span></figcaption>
      <canvas data-phase-chart role="img" aria-label="속도 함수와 위상선의 이동 방향, 고정점, 현재 위치"></canvas>
      <div class="strogatz-lab__view" data-potential-option hidden>
        <label><input type="checkbox" data-potential> 퍼텐셜 그래프로 보기</label>
      </div>
    </figure>
    <figure class="strogatz-lab__plot">
      <figcaption><strong>시간 궤적</strong><span>\(x(t)\) 대 \(t\)</span></figcaption>
      <canvas data-trajectory-chart role="img" aria-label="초기값에서 출발한 시간 궤적과 현재 위치"></canvas>
    </figure>
  </div>
  <div class="strogatz-lab__footer">
    <div class="strogatz-lab__legend">
      <span><i class="strogatz-lab__stable" aria-hidden="true"></i>안정점</span>
      <span><i class="strogatz-lab__unstable" aria-hidden="true"></i>불안정점</span>
      <span><i class="strogatz-lab__half" aria-hidden="true"></i>반안정점</span>
      <span><i class="strogatz-lab__current" aria-hidden="true"></i>현재 위치</span>
    </div>
    <div class="strogatz-lab__readout">\(x(t)\) <output data-state-value for="strogatz-initial strogatz-time">0.785</output></div>
  </div>
  <noscript>인터랙티브 그래프를 사용하려면 JavaScript를 활성화하세요.</noscript>
</div>

그래프를 눌러서도 초기값을 바꿀 수 있다. 고정점 가까이를 누르면 시작점이 해당 고정점에 맞춰진다.

## 2.0–2.2. 흐름과 고정점

상태가 실수 하나인 자율계에서는 현재 위치만으로 순간 속도가 결정된다.

$$
\dot{x}=f(x),\qquad x(0)=x_0.
$$

$$f(x)$$를 그려 가로축과 만나는 점부터 찾는다. 이 교점은 $$f(x^*)=0$$을 만족하는 **고정점**이다. 해가 유일하면 거기서 시작한 상태는 그대로 머문다. 나머지 구간마다 $$f(x)>0$$이면 오른쪽, $$f(x)<0$$이면 왼쪽으로 화살표를 그린다. 이렇게 만든 **위상선**에서 어느 쪽으로 움직이는지와 어디에 접근하는지를 읽을 수 있다.

| 고정점 왼쪽 / 오른쪽에서의 부호  | 분류            | 양쪽에서의 움직임                   |
| -------------------------------- | --------------- | ----------------------------------- |
| $$+$$ / $$-$$                    | 점근적으로 안정 | 양쪽에서 가까워진다                 |
| $$-$$ / $$+$$                    | 불안정          | 양쪽에서 멀어진다                   |
| $$+$$ / $$+$$ 또는 $$-$$ / $$-$$ | 반안정          | 한쪽에서 접근하고 한쪽에서 멀어진다 |

예를 들어 $$\dot{x}=x^2-1$$에서는 $$x^*=-1$$이 안정, $$x^*=1$$이 불안정이다. $$x_0<1$$에서 출발하면 $$-1$$에 접근한다. $$x_0>1$$이면 오른쪽으로 멀어진다. 국소 안정성은 충분히 작은 교란 후의 거동을 말하며, **흡인 영역**은 같은 안정점에 수렴하는 초기값들을 모은 집합이다.

탐색기에서 사인 모델을 보자. $$x_0=\pi/4$$부터 $$\pi$$로 향하는 동안 다음 식의 부호가 $$x=\pi/2$$에서 바뀐다.

$$
\ddot{x}=f'(x)\dot{x}=f'(x)f(x)=\cos x\sin x.
$$

따라서 속도는 처음에 증가했다가 감소하고, 시간 궤적에는 변곡점이 생긴다. 사인 모델의 고정점은 $$x^*=k\pi$$이며, 홀수 $$k$$에서는 안정이고 짝수 $$k$$에서는 불안정이다.

## 2.3. 로지스틱 성장

개체수가 늘수록 자원이 제한된다고 보자. 개체당 성장률이 개체수 $$N$$에 따라 선형으로 감소한다고 두면 로지스틱 방정식을 얻는다. $$r>0$$은 저밀도에서의 개체당 성장률, $$K>0$$는 환경수용력이다.

$$
\frac{\dot N}{N}=r\left(1-\frac{N}{K}\right)\quad(N>0),\qquad
\dot N=rN\left(1-\frac{N}{K}\right).
$$

$$N=0$$은 평형이고, 양의 초기 개체수는 모두 $$K$$로 단조롭게 접근한다. $$0<N_0<K/2$$라면 성장 속도가 $$N=K/2$$까지 증가하고 이후 감소하므로, 시간 궤적이 S자 모양을 이룬다. $$K/2<N_0<K$$라면 처음부터 성장 속도가 감소한다. $$N_0>K$$에서는 개체수가 줄어든다.

탐색기에서는 $$x=N/K$$, $$s=rt$$로 두어 $$\mathrm{d}x/\mathrm{d}s=x(1-x)$$로 그렸다. 탐색기 시간축은 이 무차원 시간이다. 초기값을 $$0.1$$, $$0.75$$, $$1.5$$로 바꾸어 비교해 보자.

## 2.4. 선형 안정성 분석

평형에서 벗어난 양을 $$\eta(t)=x(t)-x^*$$로 둔다. $$f$$가 충분히 매끄러우면 $$f(x^*)=0$$이므로 다음과 같이 전개된다.

$$
\begin{aligned}
\dot{\eta}
  &= f(x^*+\eta)
   = f'(x^*)\eta+\mathcal O(\eta^2),\\
\eta(t)&\approx \eta(0)e^{f'(x^*)t}.
\end{aligned}
$$

$$f'(x^*)<0$$이면 작은 교란이 감쇠하고, $$f'(x^*)>0$$이면 커진다. $$f'(x^*)\ne0$$일 때 특성 시간은 $$1/\lvert f'(x^*)\rvert$$이다. 로지스틱 모델의 우변을 미분하면 $$f'(0)=r$$, $$f'(K)=-r$$이므로 두 고정점 모두 특성 시간이 $$1/r$$이다.

$$f'(x^*)=0$$인 경우에는 우변의 부호를 직접 본다. $$\dot{x}=-x^3$$, $$\dot{x}=x^3$$, $$\dot{x}=x^2$$는 원점 기울기가 모두 0이면서 각각 안정, 불안정, 반안정을 보인다.

**요약.** 고정점 $$x^*$$에서 $$\lambda=f'(x^*)<0$$이면 왼쪽에서는 속도가 양수, 오른쪽에서는 음수라 양쪽에서 평형으로 향한다. 선형화에서 특성 시간 $$1/\lvert\lambda\rvert$$이 지나면 편차의 크기는 $$1/e$$배가 된다. $$\lambda=0$$이면 양쪽에서 $$f(x)$$의 부호를 본다. 예를 들어 $$\dot{x}=-x^3$$의 해는 $$x(t)=x_0/\sqrt{1+2x_0^2t}$$이므로, $$x_0\ne0$$일 때 큰 $t$에서 편차의 크기가 $t^{-1/2}$에 비례해 감소한다.

## 2.5. 존재와 유일성

초기값을 포함하는 열린 구간에서 $$f$$와 $$f'$$가 연속이면 초기 시각을 포함하는 어떤 시간 구간에서 해가 존재하고 유일하다. 이 조건 아래 고정점에 도달한 궤적은 그 고정점에 머무는 해와 같아야 한다. 따라서 고정점 밖에서 출발한 궤적은 유한 시간에 고정점을 만나거나 가로지를 수 없다.

두 예제로 정리의 범위를 확인할 수 있다.

- **유일성 실패.** $$\dot{x}=x^{1/3}$$, $$x(0)=0$$에서는 원점에 계속 머무는 해가 있다. 임의의 시각 $$a\ge0$$까지 기다린 뒤 $$x(t)=[2(t-a)/3]^{3/2}$$로 움직이는 해도 있다. 우변은 원점에서 연속이지만 도함수 조건을 만족하지 않는다.
- **유한 시간 발산.** $$\dot{x}=1+x^2$$, $$x(0)=0$$의 해 $$x(t)=\tan t$$는 최대 존재 구간 $$(-\pi/2,\pi/2)$$의 오른쪽 끝에서 발산한다. 우변과 도함수는 실수 전체에서 연속이며, 정리는 초기 시각 근처의 존재를 보장한다.

## 2.6. 직선 위에서 진동이 불가능한 이유

고정점을 포함하지 않는 구간에서는 연속인 $$f$$의 부호가 일정하다. 해가 유일하면 다른 구간으로 넘어가기 위해 고정점을 통과할 수도 없다. 그래서 비상수 해는 자신의 존재 구간에서 한 방향으로만 움직인다. 실수 직선 위의 1차원 자율계에서는 비상수 주기해나 평형을 반복해서 넘나드는 진동이 생기지 않는다.

## 2.7. 퍼텐셜과 이중 우물

우변의 음의 원시함수를 퍼텐셜 $$V$$로 두자. 궤적을 따라 $$V$$의 변화를 계산하면 다음과 같다.

$$
V(x)=-\int_{x_{\mathrm{ref}}}^{x} f(s)\,\mathrm ds+C,\qquad
\frac{\mathrm d}{\mathrm dt}V(x(t))
  =V'(x)\dot{x}=-[f(x)]^2\le 0.
$$

움직이는 동안 상태는 퍼텐셜이 낮은 곳으로 향한다. 주변에 다른 임계점이 없는 극소점은 안정점, 극대점은 불안정점에 해당한다. 예를 들어 $$\dot{x}=x-x^3$$에서는

$$
V(x)=\frac{x^4}{4}-\frac{x^2}{2}
$$

이고, $$-1$$과 $$1$$에 우물 바닥이 있으며 $$0$$에 봉우리가 있다. 초기값이 음수면 $$-1$$, 양수면 $$1$$로 향한다. 탐색기에서 **이중 우물**을 고르고 **퍼텐셜 그래프로 보기**를 켜면, 두 흡인 영역을 나누는 원점과 각 우물로 내려가는 모습을 볼 수 있다.

## 2.8. 오일러 방법과 수치해

오일러 방법은 지금 위치에서의 속도를 한 스텝 동안 유지한다고 가정한다. 개선 오일러는 시작점과 예측한 끝점에서의 속도를 평균하고, 4차 룽게–쿠타(RK4)는 한 스텝에서 네 번 평가한 속도를 가중 평균한다.

$$
x_{n+1}=x_n+h f(x_n),\qquad t_n=nh.
$$

<div class="strogatz-lab" data-numeric-lab lang="ko">
  <div class="strogatz-lab__controls">
    <div class="strogatz-lab__head">
      <strong>수치 적분 비교</strong>
      <span class="strogatz-lab__eq">\(\dot{x}=-x,\quad x(0)=1\)</span>
    </div>
    <div class="strogatz-lab__range strogatz-lab__step">
      <label for="strogatz-step">스텝 크기 \(h\)</label>
      <input id="strogatz-step" type="range" min="0.05" max="2.4" step="0.05" value="0.5">
      <output data-step-value for="strogatz-step">0.50</output>
    </div>
    <div class="strogatz-lab__legend" role="group" aria-label="그래프에 표시할 수치해">
      <label><input type="checkbox" data-method="euler" checked> <i class="strogatz-lab__euler" aria-hidden="true"></i> 오일러</label>
      <label><input type="checkbox" data-method="heun"> <i class="strogatz-lab__heun" aria-hidden="true"></i> 개선 오일러</label>
      <label><input type="checkbox" data-method="rk4" checked> <i class="strogatz-lab__rk4" aria-hidden="true"></i> RK4</label>
      <span><i class="strogatz-lab__exact" aria-hidden="true"></i> 정확해 \(e^{-t}\)</span>
    </div>
  </div>
  <figure class="strogatz-lab__plot strogatz-lab__numeric-plot">
    <figcaption><strong>같은 초기값에서 출발한 해</strong><span>\(x(t)\) 대 \(t\)</span></figcaption>
    <canvas data-numeric-chart role="img" aria-label="정확해와 선택한 수치 적분 결과의 비교"></canvas>
  </figure>
  <div class="strogatz-lab__footer strogatz-lab__numeric-footer">
    <span data-numeric-status role="status">오일러 수치해가 양수에서 단조롭게 감소한다.</span>
    <span>격자점 최대 절대 오차 <output data-errors for="strogatz-step"></output></span>
  </div>
  <noscript>인터랙티브 그래프를 사용하려면 JavaScript를 활성화하세요.</noscript>
</div>

이 예제에서 오일러 갱신은 $$x_{n+1}=(1-h)x_n$$이다. $$1<h<2$$에서는 부호를 번갈아 바꾸며 감쇠하고, $$h=2$$에서는 크기가 그대로이며, $$h>2$$에서는 크기까지 커진다. 정확해 $$e^{-t}$$는 항상 양수이므로, 그래프에서 평형을 통과하는 현상은 스텝 크기 때문에 생긴 **수치 효과**다.

<details markdown="1">
<summary>개선 오일러와 RK4 갱신식</summary>

$$
\begin{aligned}
\widetilde{x}&=x_n+h f(x_n),\\
x_{n+1}&=x_n+\frac{h}{2}\left[f(x_n)+f(\widetilde{x})\right].
\end{aligned}
$$

$$
\begin{aligned}
k_1&=f(x_n), & k_2&=f(x_n+hk_1/2),\\
k_3&=f(x_n+hk_2/2), & k_4&=f(x_n+hk_3),\\
x_{n+1}&=x_n+\frac{h}{6}(k_1+2k_2+2k_3+k_4).
\end{aligned}
$$

충분히 매끄러운 문제에서 고정된 시간 구간의 전역 오차는 오일러가 $$\mathcal O(h)$$, 개선 오일러가 $$\mathcal O(h^2)$$, RK4가 $$\mathcal O(h^4)$$다.

</details>

**요약.** RK4는 시작점, 두 번 예측한 중간점, 예측한 끝점에서 속도를 구해 $$1:2:2:1$$로 평균한다. 위 예제에서 $$h=0.5$$로 한 번 갱신한 값은 오일러 $$0.500000$$, 개선 오일러 $$0.625000$$, RK4 $$0.606771$$이며, 정확해는 $$e^{-0.5}\approx0.606531$$이다.

고정점 근처의 선형화 $$\dot{\eta}=\lambda\eta$$에서 정확해는 한 스텝마다 편차에 $$e^z$$를 곱한다. 여기서 $$z=h\lambda$$이다. 오일러의 배율은 $$1+z$$이고 RK4의 배율은 다음과 같다.

$$
R(z)=1+z+\frac{z^2}{2}+\frac{z^3}{6}+\frac{z^4}{24}.
$$

실수 $$\lambda<0$$일 때 수치 교란이 줄어들려면 배율의 절댓값이 $$1$$보다 작아야 한다. 오일러에서는 $$0<h\lvert\lambda\rvert<2$$, RK4에서는 $$0<h\lvert\lambda\rvert<2.785293\ldots$$가 그 조건이다.

## 확인 문제

<details markdown="1">
<summary>반안정 모델에서 왼쪽과 오른쪽으로 같은 거리만큼 벗어나면?</summary>

$$\dot{x}=x^2$$의 해는 $$x(t)=x_0/(1-x_0t)$$다. $$x_0=-1$$에서는 원점으로 접근하고, $$x_0=1$$에서는 $$t=1$$에 유한 시간 발산한다.

</details>

<details markdown="1">
<summary>이중 우물의 봉우리에서 정확히 출발하면?</summary>

우변이 0이고 해가 유일하므로 $$x(t)=0$$이다. 아주 작은 양의 교란을 주면 오른쪽 우물로, 음의 교란을 주면 왼쪽 우물로 향한다.

</details>

**교재** Steven H. Strogatz, _Nonlinear Dynamics and Chaos_, Chapter 2 “Flows on the Line”, §§2.0–2.8, 인쇄본 15–35쪽. 연습문제는 36–44쪽.
