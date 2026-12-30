---
layout: post
math: true
title: "Nonlinear Dynamics and Chaos Chapter 3 — 분기와 안정성의 변화"
date: 2026-12-13 13:40:00 +0900
description: "Saddle-node, transcritical, pitchfork의 표준형을 유도하고, 회전하는 고리의 구슬과 곤충 개체군에서 임계점·이력 현상·특이 섭동을 분석한다."
tags: [math, nonlinear-dynamics, differential-equations, bifurcation]
categories: [mathematics]
toc:
  sidebar: left
---

[Chapter 2: 직선 위의 흐름]({% post_url 2026-12-06-strogatz-nonlinear-dynamics-chapter-2 %})에서는 주어진 벡터장 $$\dot x=f(x)$$의 평형점과 흐름을 읽었다. 이번에는 매개변수 $$r$$을 움직여 보자. 평형점이 생기거나 사라지고, 안정성이 바뀌고, 때로는 매개변수를 원래 값으로 돌려도 상태가 돌아오지 않는다. 이러한 **동역학의 질적인 구조 변화**가 분기(bifurcation)다.

이 글은 Steven H. Strogatz, _Nonlinear Dynamics and Chaos_ (2nd ed.), Chapter 3, §§3.0–3.7 (인쇄본 45–79쪽)의 학습 노트다. 뒤의 신경 동역학 연결은 교재 본문의 직접적인 내용과 구별하여 설명한다.

## 3.0. 분기란 무엇인가?

$$\dot x=f(x,r)$$에서 $$x$$는 상태, $$r$$은 제어 매개변수다. 평형점은 $$f(x^*,r)=0$$의 해이며, $$\eta=x-x^*$$로 놓고 선형화하면

$$
\dot\eta=f_x(x^*,r)\eta+O(\eta^2),\qquad \eta(t)\simeq \eta(0)e^{\lambda t},\quad \lambda=f_x(x^*,r).
$$

$$\lambda<0$$이면 국소 점근안정, $$\lambda>0$$이면 불안정이다. $$\lambda=0$$일 때는 선형화만으로 판단할 수 없다. 특히 1차원 평형점 분기의 후보는

$$
\boxed{f(x_c,r_c)=0,\qquad f_x(x_c,r_c)=0}
$$

으로 찾는다. 다만 두 조건은 **필요한 후보 조건**일 뿐 충분조건은 아니다. $$f_r,f_{xx},f_{xr}$$ 같은 고차·혼합 미분과 구조적 제약까지 조사해야 한다.

## 3.1. Saddle-node bifurcation — 평형점의 생성과 소멸

대표적인 표준형(normal form)은

$$
\boxed{\dot x=r+x^2}.
$$

$$r<0$$일 때 $$x^*_{\pm}=\pm\sqrt{-r}$$이고, $$f_x=2x$$이므로 음의 가지는 안정, 양의 가지는 불안정이다. $$r=0$$에서 두 가지가 $$x=0$$에 합쳐진다. 이때 $$\dot x=x^2$$이므로 왼쪽에서 접근하고 오른쪽에서 이탈하는 반안정점이다. $$r>0$$이면 평형점이 없다. 반대로 $$\dot x=r-x^2$$에서는 $$r>0$$에 두 평형점이 생기고, $$x^*=+\sqrt r$$가 안정이다.

분기 다이어그램에서는 매개변수 $$r$$을 가로축, 평형점 $$x^*(r)$$을 세로축에 놓고, **안정 가지는 실선, 불안정 가지는 점선**으로 구분한다. 곡선이 접히는 모양 때문에 fold 또는 turning-point bifurcation이라고도 한다.

### 일반적인 saddle-node가 포물선처럼 보이는 이유

분기점 $$(x_c,r_c)$$ 근처에서 $$u=x-x_c,\ \mu=r-r_c$$를 두면 Taylor 전개는

$$
\dot u=f(x_c,r_c)+f_xu+f_r\mu+\frac12 f_{xx}u^2+f_{xr}u\mu+\cdots.
$$

분기점에서 $$f=f_x=0$$이고 $$f_r\neq0,\ f_{xx}\neq0$$이면 주도항은

$$
\boxed{\dot u\approx a\mu+bu^2,\qquad a=f_r,\ b=\tfrac12 f_{xx}}.
$$

변수·시간·매개변수의 적절한 재척도로 $$\dot X=R\pm X^2$$가 된다. 즉 구체적인 비선형 함수가 달라도 **분기점 근처의 국소 동역학은 동일한 표준형**으로 정리된다.

### 예제 3.1.2 — 명시적으로 풀 수 없는 고정점

$$\dot x=r-x-e^{-x}$$에서 saddle-node 조건을 직접 계산한다.

$$
f_x=-1+e^{-x}=0\Longrightarrow x_c=0,\qquad f(0,r_c)=r_c-1=0\Longrightarrow r_c=1.
$$

$$e^{-x}=1-x+\tfrac{x^2}{2}+O(x^3)$$이므로

$$
\dot x=(r-1)-\frac{x^2}{2}+O(x^3).
$$

따라서 $$r=1$$ 근처에서 saddle-node 표준형이 나타난다. 고정점을 폐형식으로 구할 필요가 없다.

## 3.2. Transcritical bifurcation — 안정성의 교환

$$x=0$$이 매개변수와 무관하게 늘 평형점인 생태학적 성장 모델을 생각하자. 이때 평형점이 사라지지 않고 안정성을 교환할 수 있다. 표준형은

$$
\boxed{\dot x=rx-x^2=x(r-x)}.
$$

평형점은 $$x^*=0,r$$이다. $$f_x=r-2x$$이므로

| 조건 | $$x^*=0$$ | $$x^*=r$$ |
| :--- | :--- | :--- |
| $$r<0$$ | 안정 | 불안정 |
| $$r=0$$ | 하나의 반안정점 | 두 가지가 일치 |
| $$r>0$$ | 불안정 | 안정 |

이다. Saddle-node에서는 두 평형점이 생성·소멸하지만 transcritical에서는 두 가지가 교차하면서 안정성이 바뀐다. 핵심 구조적 제약은 $$f(0,r)=0$$이 모든 $$r$$에서 성립한다는 것이다.

### 예제 3.2.1 — 두 매개변수에서의 분기 곡선

$$
\dot x=x(1-x^2)-a(1-e^{-bx}).
$$

$$x\approx0$$에서 $$1-e^{-bx}=bx-\tfrac12b^2x^2+O(x^3)$$이므로

$$
\dot x=(1-ab)x+\frac{ab^2}{2}x^2+O(x^3).
$$

따라서 $$ab=1$$이 분기 곡선이고, 다른 작은 평형점은

$$
\boxed{x^*\approx\frac{2(ab-1)}{ab^2}}
$$

이다. 여기서는 $$a,b$$가 비퇴화 조건을 만족하고 $$ab$$가 1에 가까워야 근사가 유효하다.

## 3.3. Laser threshold — 발진 임계점

광자 수 $$n(t)$$는 유도 방출로 증가하고 손실로 감소한다. 교재의 단순화된 포화 관계 $$N=N_0-Bn$$와 광자 수 방정식 $$\dot n=GnN-kn$$을 결합하면

$$
\boxed{\dot n=(GN_0-k)n-BGn^2}.
$$

평형점은 $$n^*=0$$과 $$n^*=(GN_0-k)/(BG)$$이며, $$n\ge0$$만 물리적으로 허용된다. 임계 펌프 세기는

$$
\boxed{N_{0,c}=\frac{k}{G}}.
$$

$$N_0<N_{0,c}$$에서는 $$n=0$$이 안정이고, 임계값을 넘으면 양의 광자 수를 갖는 안정 평형점이 나타난다. 이는 transcritical의 안정성 교환으로 표현된다. 실제 레이저의 자발 방출과 여기 원자의 시간 동역학은 이 간략한 모델에 포함되지 않는다.

## 3.4. Pitchfork bifurcation — 대칭성 깨짐

시스템이 $$x\mapsto-x$$에 대해 대칭이면 벡터장은 $$f(-x,r)=-f(x,r)$$를 만족한다. Taylor 전개에 짝수차 항이 없는 이유다.

$$
f(x,r)=a_1(r)x+a_3(r)x^3+a_5(r)x^5+\cdots.
$$

### Supercritical pitchfork

$$
\boxed{\dot x=rx-x^3=x(r-x^2)}.
$$

$$r<0$$에서는 안정 원점 하나만 있다. $$r>0$$에서 원점이 불안정해지고 두 안정점 $$x^*=\pm\sqrt r$$가 연속적으로 생긴다. 실제로 $$f_x=r-3x^2$$이며 $$f_x(\pm\sqrt r)=-2r<0$$이다. 평형점 진폭은 $$\lvert x^*\rvert\sim r^{1/2}$$로 증가한다.

분기점에서는 $$\dot x=-x^3$$이며, 변수분리로 정확히 풀면

$$
x(t)=\frac{x_0}{\sqrt{1+2x_0^2t}},\qquad |x(t)|\sim t^{-1/2}.
$$

평소의 지수적 이완 대신 대수적 이완이 나타나는 **critical slowing down**이다. 안정점의 선형 특성 시간 $$\tau=1/\lvert \lambda\rvert$$는 $$\lambda\to0$$에서 커진다.

Potential $$V$$를 $$\dot x=-V'(x)$$로 정의하면

$$
V(x)=-\frac r2x^2+\frac14x^4,\qquad \dot V=-(V')^2\le0.
$$

$$r<0$$에는 하나의 우물이, $$r>0$$에는 두 개의 우물이 생긴다. 두 우물은 두 안정 평형점에 대응한다.

### 예제 3.4.1 — $$\tanh$$ 피드백과 신경망

$$
\dot x=-x+C\tanh x.
$$

$$\tanh x=x-x^3/3+O(x^5)$$이므로

$$
\dot x=(C-1)x-\frac C3 x^3+O(x^5).
$$

임계값은 $$C_c=1$$이다. $$C>1$$이면 원점이 불안정해지고 양쪽에 안정 평형점이 생긴다. 분기점 근처에서는

$$
\boxed{x^*\approx\pm\sqrt{\frac{3(C-1)}{C}}}.
$$

교점 $$x=C\tanh x$$를 직접 수치적으로 풀 수도 있지만, $$C=x/\tanh x$$로 매개변수를 먼저 표현하면 분기 곡선을 쉽게 그릴 수 있다. 이 유형의 비선형 피드백은 단순한 recurrent neural network와 자기화 모델에서도 나타난다.

### Subcritical pitchfork와 이력 현상

$$
\boxed{\dot x=rx+x^3}
$$

에서는 $$r<0$$일 때 나타나는 비영 평형점 $$\pm\sqrt{-r}$$가 불안정하다. 삼차항이 상태를 바깥으로 밀어내므로 물리계의 큰 진폭 안정 상태까지 표현하려면 안정화하는 고차항을 추가할 수 있다.

$$
\boxed{\dot x=rx+x^3-x^5}.
$$

$$x\ne0$$에서 $$y=x^2$$로 치환하면 $$y^2-y-r=0$$이어서

$$
x^*=\pm\sqrt{\frac{1\pm\sqrt{1+4r}}{2}}
$$

중 실수인 해가 존재한다. 판별식이 0이 되는 $$r_s=-1/4$$에서 saddle-node가 추가로 일어난다. $$-1/4<r<0$$에서는 원점과 두 큰 진폭 안정점이 공존한다. $$r$$을 증가시킬 때는 $$r=0$$에서 원점이 안정성을 잃고, 반대로 감소시킬 때는 $$r=-1/4$$까지 큰 진폭 가지가 남는다. 이렇게 되돌아오는 임계값이 다른 것이 **hysteresis**다.

## 3.5. Overdamped bead on a rotating hoop — 차원 축소의 정당화

반지름 $$a$$의 원형 고리가 일정한 각속도 $$\omega$$로 회전한다. 질량 $$m$$인 구슬의 아래쪽 수직 방향으로부터 각도를 $$\phi$$라 하고, 접선 방향의 점성 마찰을 $$-b\dot\phi$$로 두면

$$
ma\ddot\phi=-b\dot\phi-mg\sin\phi+ma\omega^2\sin\phi\cos\phi.
$$

감쇠가 강한 경우 관성항을 무시해 1계 방정식을 얻고 싶다. 우선 $$\gamma=a\omega^2/g$$라 정의하면

$$
\boxed{\dot\phi=\frac{mg}{b}\sin\phi(\gamma\cos\phi-1)}.
$$

$$\phi^*=0,\pi$$는 항상 평형점이고, $$\gamma>1$$에서는 추가로

$$
\phi^*=\pm\cos^{-1}(1/\gamma)
$$

가 나타난다. $$\phi=0,\ \gamma=1$$ 근처의 전개는

$$
\sin\phi(\gamma\cos\phi-1)=(\gamma-1)\phi-\frac{4\gamma-1}{6}\phi^3+O(\phi^5).
$$

따라서 임계점 근처에서는 $$\dot\phi\propto(\gamma-1)\phi-\tfrac12\phi^3$$로, 좌우 대칭적인 supercritical pitchfork다.

### 왜 단순히 관성항을 버려서는 안 되는가?

시간 척도 $$T=b/(mg)$$를 잡고 $$\tau=t/T$$로 무차원화한다. 그러면

$$
\boxed{\varepsilon\frac{d^2\phi}{d\tau^2}=-\frac{d\phi}{d\tau}+\sin\phi(\gamma\cos\phi-1)},\quad \varepsilon=\frac{m^2ga}{b^2}.
$$

따라서 단순한 '감쇠 계수가 크다' 대신 $$\varepsilon\ll1$$이라는 무차원 조건이 정확한 기준이다. $$\varepsilon=0$$을 대입하면 2계가 1계로 바뀌어 초기각속도 조건을 더 이상 지정할 수 없다. 이것은 **singular perturbation(특이 섭동)** 이다.

$$v=d\phi/d\tau$$를 도입하면

$$
\phi'=v,\qquad \varepsilon v'=-v+F(\phi),\qquad F(\phi)=\sin\phi(\gamma\cos\phi-1).
$$

작은 $$\varepsilon$$에서 $$v$$는 빠르게 $$v\approx F(\phi)$$ 근처로 접근하고, 그다음 $$\phi$$가 느리게 이동한다. 빠른 시간 척도와 느린 시간 척도는 각각

$$
T_{\mathrm{fast}}=\frac{ma}{b},\qquad T_{\mathrm{slow}}=\frac b{mg},\qquad \frac{T_{\mathrm{fast}}}{T_{\mathrm{slow}}}=\varepsilon
$$

이다. $$v=F(\phi)$$는 $$\varepsilon=0$$에서의 임계 곡선이며, 유한한 작은 $$\varepsilon$$에서 정확한 불변 곡선과 일반적으로 같지는 않다. 저차원화는 초기의 빠른 이완 후 유효한 근사다.

## 3.6. Imperfect bifurcations and catastrophes

완벽한 좌우 대칭은 작은 편향 $$h$$가 있어도 유지될까? Pitchfork에 상수항을 추가하자.

$$
\boxed{\dot x=h+rx-x^3}.
$$

$$h=0$$일 때는 대칭적인 pitchfork이나 $$h\ne0$$에서는 한쪽 방향이 선호된다. saddle-node 조건 $$f=0,\ f_x=0$$을 연립하면

$$
r=3x_c^2,\qquad h=-2x_c^3,\qquad \boxed{27h^2=4r^3}.
$$

이는 $$(r,h)$$ 매개변수 평면에서 뾰족한 **cusp(첨점)** 경계를 만든다. $$r>0$$에서 $$\lvert h\rvert<2(r/3)^{3/2}$$이면 세 평형점(안정 2, 불안정 1)이 존재하고, 그 바깥에는 한 평형점이 존재한다. 경계에는 단순근과 중근이 있다.

첨점에서는 $$f=f_x=f_{xx}=0$$이고, 현재 모델의 경우 $$(x,r,h)=(0,0,0)$$이다. 두 매개변수 $$r,h$$를 동시에 맞추어야 하므로 **codimension-2** 현상이다. 평형 곡면 $$h=x^3-rx$$의 접힌 부분을 따라 움직이면, 매개변수 변화는 연속적이어도 안정점이 사라지는 순간 상태는 다른 가지로 갑자기 이동한다. 이것이 catastrophe 이론에서 다루는 기본적인 불연속 전이다.

## 3.7. Insect outbreak — 곤충 개체수의 폭발

Spruce budworm의 개체군을 $$N(t)$$라 하자. 로지스틱 성장에 포식자의 포화된 포식률을 더하면

$$
\boxed{\dot N=RN\left(1-\frac NK\right)-\frac{BN^2}{A^2+N^2}}.
$$

$$R$$은 성장률, $$K$$는 환경 수용력, $$B$$는 포식률의 최대 크기, $$A$$는 포식률이 절반에 도달하는 개체수다. $$N\ll A$$에서는 포식률이 작지만 $$N\gg A$$에서는 포화되어 개체수 증가를 충분히 억제하지 못할 수 있다.

$$x=N/A,\ \tau=Bt/A,\ r=RA/B,\ k=K/A$$로 무차원화하면

$$
\boxed{\frac{dx}{d\tau}=rx\left(1-\frac xk\right)-\frac{x^2}{1+x^2}}.
$$

$$x=0$$ 외의 평형점은

$$
\boxed{r\left(1-\frac xk\right)=\frac{x}{1+x^2}}
$$

을 만족한다. 왼쪽 직선과 오른쪽 곡선이 세 번 교차하면 낮은 안정 개체수 $$a$$, 불안정 임계치 $$b$$, 높은 안정 개체수 $$c$$가 나타난다. 초기 개체수가 $$b$$를 넘으면 높은 상태로 가고, $$a$$와 $$b$$가 saddle-node로 충돌하여 사라지면 느린 환경 변화만으로도 outbreak가 일어난다.

### 분기 곡선 유도

두 그래프의 접선 조건을 함께 쓰면

$$
r\left(1-\frac{x}{k}\right)=\frac{x}{1+x^2},\qquad -\frac rk=\frac{1-x^2}{(1+x^2)^2}.
$$

두 식에서 $$r,k$$를 소거·정리하면

$$
\boxed{r(x)=\frac{2x^3}{(1+x^2)^2},\qquad k(x)=\frac{2x^3}{x^2-1}},\quad x>1.
$$

여기서 $$dk/dx=2x^2(x^2-3)/(x^2-1)^2$$이므로 두 fold 경계가 만나는 cusp는

$$
\boxed{x_c=\sqrt3,\qquad k_c=3\sqrt3,\qquad r_c=\frac{3\sqrt3}{8}}.
$$

이다. 자연 생태계의 급격한 상태 변화도 앞 절에서 본 cusp 구조로 설명할 수 있다.

## 분기 다이어그램과 개체군 모델 탐색

다음 탐색기에서 saddle-node, transcritical, supercritical/subcritical pitchfork의 벡터장과 안정성을 비교하고, budworm 모델의 직선·포식 곡선 교점 개수를 바꿔 볼 수 있다.

<div class="strogatz-bifurcation-lab" data-bifurcation-lab>
  <label for="bif-model">표준형</label>
  <select id="bif-model" data-model>
    <option value="saddle">Saddle-node: x′ = r − x²</option>
    <option value="transcritical">Transcritical: x′ = rx − x²</option>
    <option value="super">Supercritical pitchfork: x′ = rx − x³</option>
    <option value="sub">Subcritical pitchfork: x′ = rx + x³ − x⁵</option>
  </select>
  <label for="bif-parameter">매개변수 r <output data-r>0.00</output></label>
  <input id="bif-parameter" type="range" min="-1" max="1.3" value="0" step="0.01" data-slider>
  <figure><canvas data-plot width="680" height="330" role="img" aria-label="벡터장 및 고정점 그래프"></canvas><figcaption>녹색: 안정 고정점 · 붉은 테두리: 불안정 · 주황색: 비쌍곡적 고정점</figcaption></figure>
  <p data-status aria-live="polite"></p>
  <hr>
  <h3>Budworm: 성장 곡선과 포식 곡선</h3>
  <label for="budworm-r">성장률 r <output data-br>0.40</output></label>
  <input id="budworm-r" type="range" min="0.1" max="0.8" value="0.4" step="0.01" data-bud-r>
  <label for="budworm-k">환경 수용력 k <output data-bk>15.0</output></label>
  <input id="budworm-k" type="range" min="2" max="30" value="15" step="0.5" data-bud-k>
  <figure><canvas data-budworm-plot width="680" height="310" role="img" aria-label="Budworm 평형점 교점 그래프"></canvas><figcaption>성장률 직선과 포식 곡선의 교점으로 고정점을 읽는다.</figcaption></figure>
  <p data-bud-status aria-live="polite"></p>
  <noscript>시각화에는 JavaScript가 필요하다.</noscript>
</div>
<link rel="stylesheet" href="{{ '/assets/css/strogatz-bifurcations.css' | relative_url }}">
<script defer src="{{ '/assets/js/strogatz-bifurcations.js' | relative_url }}"></script>

## 분기 판정 요약

| 형태 | 표준형 | 특징 |
| :--- | :--- | :--- |
| Saddle-node | $$\dot x=r+x^2$$ | 안정·불안정 고정점 한 쌍의 생성과 소멸 |
| Transcritical | $$\dot x=rx-x^2$$ | 보존되는 고정점과 다른 가지의 안정성 교환 |
| Supercritical pitchfork | $$\dot x=rx-x^3$$ | 연속적으로 생성되는 대칭 안정 가지 |
| Subcritical pitchfork | $$\dot x=rx+x^3$$ | 원점 부근의 불안정한 대칭 가지 |
| Imperfect pitchfork / cusp | $$\dot x=h+rx-x^3$$ | 두 매개변수와 다중 안정성·점프 |

실제 문제에서는 먼저 $$f(x^*,r)=0$$으로 평형점을 찾고 $$f_x$$의 부호를 조사한다. $$f_x=0$$인 지점에서 Taylor 전개하여 비퇴화 조건과 대칭성을 확인하고, 안정·불안정 가지를 구별해 분기 다이어그램을 그린다.

## 계산신경과학으로 연결

이 단락은 교재의 직접적인 요약이 아니라 일반적인 모델에 대한 확장 설명이다.

**Quadratic integrate-and-fire(QIF).** $$\dot v=v^2+I$$는 saddle-node 표준형이다. $$I<0$$에는 안정 휴지점과 불안정 임계점이 있고, $$I>0$$에는 두 평형점이 소멸한다. 발화를 반복적으로 묘사하려면 별도의 발화/reset 규칙이 필요하다.

**비선형 신경망 피드백.** $$\dot x=-x+C\tanh x$$에서 $$C=1$$의 pitchfork는 하나의 안정 활동 상태가 두 안정 상태로 나뉘는 단순한 예다. 집단 상태의 attractor와 다중 안정성을 이해하는 출발점이 된다.

**시간 척도 분리.** 빠른 막전위와 느린 회복 변수는 $$\dot v=F(v,w),\ \dot w=\varepsilon G(v,w)$$처럼 모델링할 수 있다. 회전 고리 모델에서 배운 특이 섭동의 논리가 발화·bursting 동역학 분석으로 이어진다. 실제 neural manifold와 slow manifold는 동일한 개념은 아니지만, 고차원에서 저차원 구조로 접근한다는 질문을 공유한다.

**분기점의 저차원화.** 고차원 시스템 $$\dot{\mathbf x}=F(\mathbf x,\mu)$$에서 한 고윳값만 0에 가까워지고 나머지의 실수부가 충분히 음수라면, 적절한 조건 아래 중요한 국소 동역학을 $$\dot z=a\mu+bz^2+\cdots$$ 같은 1차원 표준형으로 축소할 수 있다. 이를 엄밀하게 다루는 이론이 중심 다양체 이론(center manifold theory)이다.

## 확인 문제

<details markdown="1"><summary>1. $$\dot x=r-x^2$$의 두 고정점 중 안정점은?</summary>

$$r>0$$에서 $$x^*=\pm\sqrt r$$이고 $$f_x=-2x$$이므로 $$+\sqrt r$$가 안정이다.

</details>

<details markdown="1"><summary>2. $$\dot x=rx-x^3$$에서 $$r=0$$일 때 왜 원점이 안정한가?</summary>

$$f_x(0,0)=0$$이므로 선형화는 결정적이지 않다. 하지만 $$\dot x=-x^3$$은 $$x>0$$에서 왼쪽, $$x<0$$에서 오른쪽으로 향한다. 해 $$x(t)=x_0/\sqrt{1+2x_0^2t}$$도 원점으로 수렴한다.

</details>

<details markdown="1"><summary>3. $$\dot x=rx+x^3-x^5$$에서 두 상태가 공존하는 구간은?</summary>

$$-1/4<r<0$$에서 안정 원점과 두 큰 진폭 안정점이 동시에 존재한다. 이력 현상의 원인이 된다.

</details>

<details markdown="1"><summary>4. 왜 $$\varepsilon\phi''=-\phi'+F(\phi)$$에서 $$\varepsilon=0$$은 특이 극한인가?</summary>

2계에서 1계로 방정식 차수가 낮아져 초기속도를 독립적으로 맞출 수 없다. 초기의 빠른 이완이 남는 초기조건의 효과를 처리한다.

</details>

<details markdown="1"><summary>5. Cusp 경계 $$27h^2=4r^3$$은 어떻게 구하는가?</summary>

$$f=h+rx-x^3=0$$과 $$f_x=r-3x^2=0$$을 연립하여 $$r=3x^2,h=-2x^3$$을 얻고 $$x$$를 소거한다.

</details>

## 참고 자료

- Steven H. Strogatz, _Nonlinear Dynamics and Chaos_, 2nd ed., CRC Press (2018), Chapter 3, “Bifurcations,” pp. 45–79; exercises pp. 80–94.
- [MIT OpenCourseWare — Nonlinear Dynamics: Chaos (Fall 2022)](https://ocw.mit.edu/courses/12-006j-nonlinear-dynamics-chaos-fall-2022/).
- [Chapter 2 — Flows on the Line]({% post_url 2026-12-06-strogatz-nonlinear-dynamics-chapter-2 %}).
