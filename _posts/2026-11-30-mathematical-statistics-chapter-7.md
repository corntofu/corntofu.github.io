---
layout: post
title: "수리통계학 7장 - 충분성 (Sufficiency)"
date: 2026-11-30 22:11:00 +0900
description: "MVUE, 손실과 위험, 충분통계량, 인수분해 정리, Rao–Blackwell, 완비성, Lehmann–Scheffé, 지수족"
tags: [math, statistics, mathematical-statistics]
categories: [mathematics]
toc:
  sidebar: left
---

# 7. Sufficiency

[Chapter 6]({{ '/blog/2026/mathematical-statistics-chapter-6/' | relative_url }})에서는 최대우도추정과 Fisher information으로 추정량의 점근적 성질을 분석하였다. 이번 장의 목표는 유한 표본에서도 최적의 불편추정량을 구하는 것이다.

이를 위해 관측값을 모수에 관한 정보를 잃지 않고 압축할 수 있는지, 그 압축을 통해 추정량을 개선할 수 있는지, 최적 추정량이 유일한지를 차례로 연구한다. 이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 413–467와 개인 학습 노트를 바탕으로 재구성하였다. 교재의 모든 주요 절을 요약하되 예제와 증명은 독립적으로 서술한다.

---

## 7.1. Measures of Quality of Estimators

### 7.1.1. Minimum Variance Unbiased Estimator

모든 $$\theta\in\Omega$$에 대해 $$E_\theta[T]=\theta$$이고 다른 임의의 유한분산 불편추정량 $$U$$에 대하여

$$
\operatorname{Var}_\theta(T)\leq\operatorname{Var}_\theta(U)
$$

가 모든 모수값에서 성립하면 $$T$$를 uniformly minimum variance unbiased estimator(UMVUE, 흔히 MVUE)라고 한다.

예를 들어 분산 $$\sigma^2$$가 알려진 정규모집단에서 9개의 관측값을 얻었다면 $$X_1$$과 $$\bar X$$는 모두 모평균의 불편추정량이지만 분산은 각각 $$\sigma^2,\sigma^2/9$$이다. 두 추정량만 비교해서는 전체 불편추정량에 대한 최적성을 주장할 수 없다. 다만 이 예제의 표본평균은 CRLB에 도달하므로 실제로 UMVUE이다.

### 7.1.2. Loss and Risk

관측값으로부터 결정을 내리는 함수 $$\delta(\mathbf X)$$를 decision rule이라 하자. 결정과 참모수의 차이에 대한 비용을 loss function $$\mathcal L(\theta,\delta)$$로 표현하며, 그 기댓값을 risk라 한다.

$$
R(\theta,\delta)=E_\theta[\mathcal L(\theta,\delta(\mathbf X))].
$$

제곱오차 손실에서는 위험함수가 평균제곱오차(MSE)가 된다.

$$
\begin{aligned}
R(\theta,T)&=E_\theta[(T-\theta)^2]\\
&=\operatorname{Var}_\theta(T)+(E_\theta[T]-\theta)^2.
\end{aligned}
$$

불편추정량에 한해서 MSE의 최소화는 분산의 최소화와 동일하다. 그러나 편향을 허용하면 분산을 크게 줄여 더 작은 MSE를 얻을 수 있다.

**Example.** $$X_i\sim N(\theta,1)$$이고 $$n=25$$라고 하자. 두 결정규칙 $$\delta_1=\bar X$$와 $$\delta_2=0$$에 대해

$$
R(\theta,\delta_1)=\frac1{25},\qquad R(\theta,\delta_2)=\theta^2.
$$

$$\lvert\theta\rvert<0.2$$이면 상수 추정량의 MSE가 더 작지만, 모수가 커질수록 위험이 크게 증가한다. 즉 모든 모수값에서 MSE를 동시에 최소화하는 결정규칙이 반드시 존재하는 것은 아니다.

### 7.1.3. Minimax Principle

최악의 모수값에서의 위험을 최소화하는 결정규칙을 minimax rule이라 한다.

$$
\delta^*\in\operatorname*{argmin}_\delta
\sup_{\theta\in\Omega}R(\theta,\delta).
$$

이는 평균적인 위험을 최소화하는 Bayes rule과 구별된다. Bayes rule에서는 사전분포를 통해 모수값별 위험을 평균한다. MLE 또한 별개의 원리로, 관측된 데이터의 우도를 최대화하는 것이지 일반적으로 모든 모수값에서 위험을 최소화하는 것은 아니다.

---

## 7.2. A Sufficient Statistic for a Parameter

### 7.2.1. Definition of Sufficiency

통계량 $$T=T(\mathbf X)$$가 주어졌을 때 표본 전체의 조건부분포가 미지의 모수 $$\theta$$에 의존하지 않으면 $$T$$를 $$\theta$$에 대한 충분통계량(sufficient statistic)이라 한다.

이산 모형에서 양의 확률을 갖는 표본 $$\mathbf x$$에 대해

$$
P_\theta(\mathbf X=\mathbf x\mid T=t)
=\frac{P_\theta(\mathbf X=\mathbf x)}{P_\theta(T=t)},
\qquad t=T(\mathbf x).
$$

우변이 모수에 의존하지 않는다면 충분성이 성립한다. 연속형에서는 조건부분포를 통해 정의하는 것이 일반적이다. 충분통계량은 모수에 관한 정보를 보존하는 데이터 요약이지만 원래 데이터 전체를 복원할 필요는 없다.

### 7.2.2. Neyman–Fisher Factorization Theorem

공통 지배측도에 대한 결합밀도 $$f_\theta(\mathbf x)$$를 가지는 모형에서 $$T$$가 충분통계량일 필요충분조건은 비음수 함수 $$g_\theta,h$$가 존재하여

$$
\boxed{f_\theta(\mathbf x)=g_\theta(T(\mathbf x))h(\mathbf x)}
$$

로 인수분해되는 것이다. 여기서 $$h$$는 모수에 의존하지 않는다.

이산형에서 증명의 핵심은 동일한 통계량 값을 갖는 표본들의 확률을 합하는 것이다.

$$
P_\theta(T=t)=g_\theta(t)\sum_{\mathbf x:T(\mathbf x)=t}h(\mathbf x).
$$

따라서 조건부 확률을 계산할 때 $$g_\theta(t)$$가 소거된다. 역으로 조건부분포가 모수와 무관하다면 결합분포를 통계량의 주변분포와 모수에 무관한 조건부분포의 곱으로 쓸 수 있다. 연속형의 일반적인 인수분해 정리는 지배측도에 대한 밀도와 조건부분포를 사용한다.

**Example 1: Bernoulli.** $$X_i\sim\operatorname{Bernoulli}(p)$$이면

$$
L(p;\mathbf x)=p^{\sum_i x_i}(1-p)^{n-\sum_i x_i}.
$$

따라서 $$T=\sum_iX_i$$가 충분통계량이다. 같은 성공 횟수를 가진 데이터들은 성공의 순서가 다르더라도 $$p$$에 관한 동일한 우도 정보를 제공한다.

**Example 2: Uniform.** $$X_i\sim U(0,\theta)$$이면

$$
L(\theta;\mathbf x)
=\theta^{-n}\mathbf 1_{\{x_{(n)}<\theta\}}\mathbf 1_{\{x_{(1)}>0\}}.
$$

따라서 $$M=X_{(n)}$$이 충분통계량이다. 지지집합이 모수에 따라 변하더라도 인수분해 정리를 적용할 수 있다.

**Example 3: Poisson.** $$X_i\sim\operatorname{Poisson}(\lambda)$$이면

$$
L(\lambda;\mathbf x)=e^{-n\lambda}\lambda^{\sum_i x_i}
\prod_i\frac1{x_i!}.
$$

역시 표본합이 충분통계량이다.

---

## 7.3. Properties of Sufficient Statistics

### 7.3.1. Rao–Blackwell Theorem

$$T$$가 충분통계량이고 $$U$$가 유한분산을 갖는 $$\theta$$의 불편추정량이라고 하자. 새로운 추정량을

$$
U^*=E_\theta[U\mid T]
$$

로 정의한다. 충분성 덕분에 모수에 의존하지 않는 조건부기댓값의 버전을 선택할 수 있으므로 $$U^*$$는 통계량이다.

**Theorem.** $$U^*$$는 불편추정량이며

$$
\boxed{\operatorname{Var}_\theta(U^*)\leq\operatorname{Var}_\theta(U).}
$$

**Proof.** 반복기댓값 법칙에 의해

$$
E_\theta[U^*]=E_\theta[E_\theta[U\mid T]]=E_\theta[U]=\theta.
$$

전체분산 법칙에 의해

$$
\operatorname{Var}_\theta(U)=
E_\theta[\operatorname{Var}_\theta(U\mid T)]
+\operatorname{Var}_\theta(E_\theta[U\mid T]).
$$

첫 번째 항은 비음수이므로 결론이 성립한다. 등호는 $$U=E[U\mid T]$$가 거의 확실하게 성립할 때 얻어진다.

Rao–Blackwellization의 핵심은 충분통계량을 고정한 상태에서 남아 있는 모수와 무관한 변동을 평균하여 제거하는 것이다. 다만 개선된 추정량이 충분통계량의 함수라는 사실이 그 추정량 자체의 충분성을 자동으로 보장하지는 않는다.

**Example.** $$X_i\sim\operatorname{Bernoulli}(p)$$라 하자. $$U=X_1$$은 불편추정량이고 $$T=\sum_iX_i$$는 충분통계량이다. 교환가능성에 의해

$$
E[X_i\mid T]=\frac Tn,\qquad U^*=\frac Tn=\bar X.
$$

따라서

$$
\operatorname{Var}(U^*)=\frac{p(1-p)}n
\leq p(1-p)=\operatorname{Var}(U).
$$

### 7.3.2. Sufficiency and MLE

우도의 인수분해가 $$L(\theta;\mathbf x)=g_\theta(T(\mathbf x))h(\mathbf x)$$이고 $$h(\mathbf x)>0$$이면

$$
\operatorname*{argmax}_{\theta}L(\theta;\mathbf x)
=\operatorname*{argmax}_{\theta}g_\theta(T(\mathbf x)).
$$

따라서 유일한 MLE가 존재하면 충분통계량의 함수로 나타낼 수 있다. 최대화점이 여러 개라면 최대화점의 집합이 충분통계량에 의해 결정되며 적절한 선택 규칙이 필요하다.

---

## 7.4. Completeness and Uniqueness

### 7.4.1. Complete Statistic

통계량 $$T$$의 분포족이 완비(complete)라는 것은 모든 적분 가능한 함수 $$g$$에 대해

$$
E_\theta[g(T)]=0\quad\text{for every }\theta\in\Omega
$$

이면

$$
P_\theta(g(T)=0)=1\quad\text{for every }\theta\in\Omega
$$

임을 뜻한다. 서로 다른 두 함수가 모든 모수값에서 동일한 기댓값을 가진다면 그 함수들은 거의 확실하게 같아야 한다는 의미이다.

충분성과 완비성은 서로 다른 조건이다. 충분성은 모수에 대한 정보 보존이고, 완비성은 모든 모수값에서 기댓값이 0인 비자명한 함수가 존재하지 않는다는 성질이다.

### 7.4.2. Example: Completeness of Poisson Sum

$$X_i\sim\operatorname{Poisson}(\theta)$$, $$\theta>0$$이면 $$T=\sum_iX_i\sim\operatorname{Poisson}(n\theta)$$이다. 모든 $$\theta>0$$에서 $$E_\theta[g(T)]=0$$이라고 하자.

$$
0=e^{-n\theta}\sum_{t=0}^{\infty}g(t)\frac{(n\theta)^t}{t!}.
$$

$$z=n\theta$$라 놓고 양변에 $$e^z$$를 곱하면

$$
\sum_{t=0}^{\infty}\frac{g(t)}{t!}z^t=0
\qquad(z>0).
$$

절대 적분 가능성과 멱급수의 유일성에 의해 모든 계수 $$g(t)/t!$$가 0이다. 따라서 $$T$$는 완비하다. 7.2절에서 충분성도 보였으므로 완비충분통계량이다.

### 7.4.3. Lehmann–Scheffé Theorem

**Theorem.** $$T$$가 완비충분통계량이고 $$h(T)$$가 모수의 함수 $$\tau(\theta)$$에 대한 유한분산 불편추정량이면 $$h(T)$$는 거의 확실한 동일성을 기준으로 유일한 UMVUE이다.

**Proof.** 임의의 유한분산 불편추정량 $$U$$를 선택한다. Rao–Blackwell 정리에 의해 $$U^*=E[U\mid T]$$도 불편이고 분산은 증가하지 않는다.

$$
E_\theta[U^*-h(T)]=0\quad\text{for every }\theta.
$$

두 추정량의 차는 $$T$$의 함수이므로 완비성에 의해 $$U^*=h(T)$$가 거의 확실하게 성립한다. 따라서 모든 $$U$$에 대해

$$
\operatorname{Var}_\theta(h(T))\leq\operatorname{Var}_\theta(U).
$$

또 다른 UMVUE가 존재하면 Rao–Blackwell의 등호 조건에 의해 충분통계량의 함수와 거의 확실하게 동일하며, 완비성에 의해 결국 $$h(T)$$와 같다.

### 7.4.4. Example: Uniform Distribution

$$X_i\sim U(0,\theta)$$에서 $$M=\max_iX_i$$는 충분통계량이며

$$
f_M(m;\theta)=\frac{nm^{n-1}}{\theta^n}\mathbf 1_{\{0<m<\theta\}}.
$$

모든 $$\theta>0$$에서 $$E_\theta[g(M)]=0$$이라고 하면

$$
\int_0^\theta g(m)m^{n-1}\,dm=0.
$$

양변을 $$\theta$$로 미분하면 거의 모든 $$\theta>0$$에서 $$g(\theta)\theta^{n-1}=0$$이다. 따라서 $$g(M)=0$$이 거의 확실하게 성립하며 $$M$$은 완비충분통계량이다.

또한

$$
E_\theta[M]=\frac{n}{n+1}\theta.
$$

그러므로 Lehmann–Scheffé 정리에 의해

$$
\boxed{\hat\theta_{\rm UMVUE}=\frac{n+1}{n}M.}
$$

끝점까지 포함하는 밀도 버전에서는 MLE인 $$M$$이 편향되어 있지만 위와 같이 보정할 수 있다. 엄격한 부등식 $$x_{(n)}<\theta$$를 쓰는 밀도 버전에서는 우도의 상한이 $$\theta\downarrow M$$에서 접근되며 최대점은 존재하지 않는다. 이처럼 연속형 밀도의 끝점 관례에 주의해야 한다. 분산을 계산하면 $$\operatorname{Var}(\hat\theta_{\rm UMVUE})=\theta^2/[n(n+2)]$$이다. 공통 지지집합을 요구하는 정칙 MLE 이론과는 달리 이 접근은 유한 표본에서 직접 최적성을 보장한다.

---

## 7.5. The Exponential Class of Distributions

### 7.5.1. Exponential Family

일변수 지수족을 원본 노트의 표기로 표현하면

$$
f(x;\theta)=\exp[p(\theta)K(x)+H(x)+q(\theta)]
$$

이다. 지지집합은 모수와 무관하다고 가정한다. 보다 일반적인 자연모수 표기는

$$
f(x;\eta)=h(x)\exp[\eta K(x)-A(\eta)]
$$

이다. 여기서 $$\eta=p(\theta)$$, $$h(x)=e^{H(x)}$$이며 정규화 조건에 의해

$$
A(\eta)=\log\int h(x)e^{\eta K(x)}\,dx.
$$

이산분포에서는 적분을 합으로 대체한다. 지수족은 지수분포 하나를 의미하는 것이 아니다. Bernoulli, Poisson, 정규분포, 지수분포 등 다양한 분포가 포함된다.

iid 표본의 결합밀도는

$$
L(\eta;\mathbf x)
=\left(\prod_i h(x_i)\right)
\exp\left[\eta\sum_i K(x_i)-nA(\eta)\right].
$$

따라서 $$T=\sum_iK(X_i)$$가 충분통계량이다. 적절한 지배측도에 대한 통계량의 분포는

$$
f_T(t;\theta)=R(t)\exp[p(\theta)t+nq(\theta)]
$$

형태가 된다. $$R$$과 지지집합은 모수에 의존하지 않는다.

### 7.5.2. Moments and Log-partition Function

정규화 함수의 미분을 적분 안으로 옮길 수 있는 자연모수공간 내부에서는

$$
A'(\eta)=E_\eta[K(X)],\qquad
A''(\eta)=\operatorname{Var}_\eta(K(X)).
$$

**Proof.** $$A(\eta)=\log Z(\eta)$$로 놓으면 $$A'=Z'/Z=E[K(X)]$$이고, 다시 미분하면 $$A''=Z''/Z-(Z'/Z)^2=E[K(X)^2]-E[K(X)]^2$$이다.

따라서 iid 표본합의 평균과 분산은

$$
E_\eta[T]=nA'(\eta),\qquad
\operatorname{Var}_\eta(T)=nA''(\eta).
$$

원본의 매개변수 $$\theta$$를 사용하면 $$q(\theta)=-A(p(\theta))$$이므로 $$p'(\theta)\ne0$$에서

$$
E_\theta[T]=-n\frac{q'(\theta)}{p'(\theta)},
$$

$$
\operatorname{Var}_\theta(T)
=n\frac{p''(\theta)q'(\theta)-q''(\theta)p'(\theta)}
{[p'(\theta)]^3}.
$$

이는 노트의 공식을 정규화 함수의 미분으로 설명한 것이다.

**Example.** $$X\sim N(0,\theta)$$, $$\theta>0$$이면

$$
f(x;\theta)=\exp\left[-\frac{x^2}{2\theta}
-\frac12\log(2\pi\theta)\right].
$$

따라서 $$K(x)=x^2$$이고 $$T=\sum_iX_i^2$$가 충분통계량이다. $$E[T]=n\theta$$, $$\operatorname{Var}(T)=2n\theta^2$$이다.

### 7.5.3. Completeness of Full Exponential Families

자연모수공간이 충분통계량 차원과 같은 차원의 비어 있지 않은 열린 집합을 포함하는 full exponential family에서는 자연충분통계량이 완비하다.

증명의 핵심은 $$E_\eta[g(T)]=0$$을 지수족의 밀도에 대입하면 적절한 유한 부호측도의 Laplace transform이 열린 영역에서 0이 된다는 것이다. 변환의 유일성에 의해 그 측도가 0이므로 $$g(T)=0$$이 거의 확실하게 성립한다. 다변량의 경우에도 같은 원리를 적용한다.

모든 지수족이 완비하다는 의미는 아니다. 자연모수가 더 높은 차원의 공간 안에서 곡선이나 곡면에 제한되는 curved exponential family에서는 위 조건을 그대로 사용할 수 없다.

정규분포 $$N(0,\theta)$$ 예제에서는 자연모수 $$-1/(2\theta)$$가 열린 구간 $$(-\infty,0)$$을 움직이므로 $$T$$가 완비충분통계량이고 $$T/n$$은 $$\theta$$의 유일한 UMVUE이다.

---

## 7.6. Functions of a Parameter

추정의 대상은 모수 자체가 아니라 $$\tau(\theta)$$라는 함수일 수 있다. MLE의 불변성과 달리 불편추정량에는 일반적인 비선형 변환 불변성이 없다.

$$
E[T]=\theta\quad\not\Rightarrow\quad E[g(T)]=g(\theta).
$$

하지만 완비충분통계량의 함수 중 불편한 것을 찾으면 Lehmann–Scheffé 정리를 적용할 수 있다.

### Example: Bernoulli Variance

$$X_i\sim\operatorname{Bernoulli}(p)$$이고 $$T=\sum_iX_i\sim\operatorname{Bin}(n,p)$$라 하자. 자연모수 $$\log(p/(1-p))$$가 실수 전체를 움직이므로 $$T$$는 완비충분통계량이다. 따라서 $$\hat p=T/n$$은 $$p$$의 UMVUE이다.

이제 $$\tau(p)=p(1-p)$$를 추정하고 싶다. $$n>1$$이라고 하자.

$$
E[T]=np,\qquad E[T^2]=np(1-p)+n^2p^2.
$$

따라서

$$
\begin{aligned}
E\left[\frac Tn\left(1-\frac Tn\right)\right]
&=\frac{E[T]}n-\frac{E[T^2]}{n^2}\\
&=p-p^2-\frac{p(1-p)}n\\
&=\frac{n-1}{n}p(1-p).
\end{aligned}
$$

편향을 보정하면

$$
\boxed{\widehat{\tau}=\frac n{n-1}\hat p(1-\hat p)
=\frac{T(n-T)}{n(n-1)}.}
$$

이는 완비충분통계량의 불편한 함수이므로 $$p(1-p)$$의 유일한 UMVUE이다. $$\operatorname{Var}(\hat p)=p(1-p)/n$$의 UMVUE는

$$
\frac{\widehat{\tau}}n=\frac{\hat p(1-\hat p)}{n-1}
$$

이다.

### Factorial Moments

같은 모형에서 $$p^k$$를 추정하려면 이항분포의 계승적률을 사용할 수 있다.

$$
E[T(T-1)\cdots(T-k+1)]
=n(n-1)\cdots(n-k+1)p^k.
$$

따라서 $$1\leq k\leq n$$에서

$$
\frac{T(T-1)\cdots(T-k+1)}
{n(n-1)\cdots(n-k+1)}
$$

은 $$p^k$$의 불편추정량이고 동시에 UMVUE이다. 이를 활용하여 모수의 다항식에 대한 추정량을 구성할 수 있다.

---


### 7.6.1. Bootstrap Standard Errors

통계량 $$T$$의 분산을 해석적으로 구하기 어려울 때 원표본에서 복원추출한 $$B$$개의 크기 $$n$$ 표본으로 $$T_1^*,\ldots,T_B^*$$를 계산한다. Bootstrap 표준오차 추정치는

$$
\widehat{\operatorname{se}}_{\rm boot}(T)
=\sqrt{\frac1{B-1}\sum_{b=1}^B(T_b^*-\bar T^*)^2}.
$$

이는 경험분포를 모집단 분포의 대용으로 사용하는 근사이며, 경계나 비정칙 통계량에서는 일관되지 않을 수도 있다.

---

## 7.7. The Case of Several Parameters

모수와 충분통계량을 각각 벡터

$$
\theta=(\theta_1,\ldots,\theta_p)^\top,\qquad
T=(T_1,\ldots,T_m)^\top
$$

로 확장하자. 충분성은 각 성분이 따로 충분하다는 뜻이 아니라 전체 벡터에 대한 조건부 표본분포가 모든 모수에 무관하다는 뜻이다. 인수분해 정리 또한

$$
f_\theta(\mathbf x)=g_\theta(T_1(\mathbf x),\ldots,T_m(\mathbf x))h(\mathbf x)
$$

로 동일하게 확장된다.

### 7.7.1. Example: Normal Distribution with Unknown Mean and Variance

$$X_i\sim N(\mu,\sigma^2)$$에서 두 모수가 모두 미지라 하자.

$$
L(\mu,\sigma^2;\mathbf x)
=(2\pi\sigma^2)^{-n/2}
\exp\left[-\frac{\sum_i x_i^2-2\mu\sum_i x_i+n\mu^2}{2\sigma^2}\right].
$$

따라서

$$
T=\left(\sum_iX_i,\sum_iX_i^2\right)
$$

가 공동충분통계량이다. $$n\geq2$$이면 $$T$$와 $$(\bar X,S^2)$$ 사이에 일대일 변환이 있으므로 후자도 충분하다.

자연모수는

$$
\eta_1=\frac{\mu}{\sigma^2},\qquad
\eta_2=-\frac1{2\sigma^2}.
$$

자연모수공간 $$\mathbb R\times(-\infty,0)$$은 2차원 열린 집합이므로 이 모형은 full exponential family이고 $$T$$는 완비충분통계량이다.

결과적으로

$$
\bar X=\frac1n\sum_iX_i,\qquad
S^2=\frac1{n-1}\left(\sum_i X_i^2-n\bar X^2\right)
$$

는 각각 $$\mu$$와 $$\sigma^2$$에 대한 UMVUE이다. MLE의 분산 추정량과 달리 $$S^2$$는 분모가 $$n-1$$이기 때문에 불편하다.

---


## 7.8. Minimal Sufficiency and Ancillary Statistics

최소충분통계량은 다른 모든 충분통계량의 함수로 표현되는 충분통계량이다. 지배모형에서 두 표본 $$x,y$$의 우도가 모수 전체에서 비례하는 것과 $$T(x)=T(y)$$가 동치라면 $$T$$는 최소충분통계량이다(영인 우도도 일관되게 처리한다).

보조통계량(ancillary statistic)은 그 분포가 모수에 의존하지 않는 통계량이다. 위치모형 $$X_i=\theta+W_i$$에서 범위 $$X_{(n)}-X_{(1)}$$는 위치모수와 무관하다. 예를 들어 $$U(\theta-1,\theta+1)$$ 표본에서 최소값과 최대값의 쌍은 최소충분통계량이고 범위는 그 함수인 비퇴화 보조통계량이다. 따라서 이 최소충분통계량은 완비하지 않다.

## 7.9. Sufficiency, Completeness, and Independence

**Basu's theorem.** 완비충분통계량 $$T$$와 보조통계량 $$A$$는 독립이다. 임의의 가측집합 $$B$$에 대하여 충분성에 의해 $$g_B(T)=P_\theta(A\in B\mid T)$$는 모수에 무관한 함수로 선택할 수 있다. 보조성에 의해 $$E_\theta[g_B(T)]=P_\theta(A\in B)=c_B$$는 상수이다. 완비성을 적용하면 $$g_B(T)=c_B$$가 거의 확실하게 성립하므로 독립이다.

분산이 알려진 정규모집단에서 $$\bar X$$는 평균에 대한 완비충분통계량이며 $$S^2$$의 분포는 평균에 의존하지 않는다. 따라서 Basu 정리로 표본평균과 표본분산의 독립성을 다시 얻을 수 있다.

---

## Summary

좋은 불편추정량을 구성하는 일반적인 순서는 다음과 같다.

1. 인수분해 정리를 사용하여 충분통계량 $$T$$를 찾는다.
2. 기존 불편추정량을 Rao–Blackwellization으로 개선하거나 직접 $$T$$의 불편한 함수를 구한다.
3. $$T$$의 완비성을 증명한다. 지수족의 자연모수공간 조건을 활용할 수 있다.
4. Lehmann–Scheffé 정리로 유일한 UMVUE임을 보인다.

CRLB는 정칙모형에서 분산의 하한을 제시한다. Rao–Blackwell과 Lehmann–Scheffé 정리는 충분성 및 완비성을 이용해 실제로 최적의 불편추정량을 구성한다. 어떤 UMVUE는 CRLB에 도달하지 않을 수도 있으며, 정칙조건이 깨지는 균등분포 예제처럼 CRLB 자체를 직접 적용할 수 없는 경우도 있다.

Chapter 4에서 시작한 통계적 추론의 기본 문제는 Chapter 5의 점근이론, Chapter 6의 우도 기반 추정, Chapter 7의 충분성과 유한 표본 최적성으로 이어진다.

[이전: Chapter 6]({{ '/blog/2026/mathematical-statistics-chapter-6/' | relative_url }}) · [다음 학습 노트: Chapter 9]({{ '/blog/2026/mathematical-statistics-chapter-9/' | relative_url }}) · [처음: Chapter 3]({{ '/blog/2026/mathematical-statistics-chapter-3/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 413–467. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
