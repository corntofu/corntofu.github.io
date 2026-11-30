---
layout: post
title: "수리통계학 11장 - 베이즈 통계학 (Bayesian Statistics)"
date: 2026-11-30 22:09:00 +0900
description: "사전분포와 사후분포, Bayes 추정과 검정, 공액사전분포, Gibbs Sampling, 계층적 Bayes와 Empirical Bayes"
tags: [math, statistics, mathematical-statistics, bayesian-inference]
categories: [mathematics]
toc:
  sidebar: left
---

# 11. Bayesian Statistics

[Chapter 7]({{ '/blog/2026/mathematical-statistics-chapter-7/' | relative_url }})에서는 추정량의 기댓값과 분산을 고정된 모수 아래에서 연구했다. Bayesian 통계학에서는 모수에 대한 불확실성도 확률분포로 표현하고, 관측자료를 이용해 그 분포를 갱신한다. 베이즈 정리는 이러한 갱신의 규칙이다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 655–685의 11.1–11.4절을 바탕으로 재구성하였다. 교재의 Gamma 분포는 shape–scale 표기이지만 이 글에서는 계산의 편의를 위해 shape–rate 표기를 명시적으로 사용한다.

---

## 11.1. Bayesian Procedures

### 11.1.1. Prior and Posterior Distributions

관측자료 $$\mathbf x=(x_1,\ldots,x_n)$$와 모수 $$\theta$$를 생각하자. 모수를 나타내는 확률변수 $$\Theta$$의 사전밀도(prior density)를 $$\pi(\theta)$$라고 하고 조건부 관측밀도를 $$f(\mathbf x\mid\theta)$$라고 하자.

결합밀도는 $$f(\mathbf x\mid\theta)\pi(\theta)$$이고, 관측자료의 주변밀도는

$$
m(\mathbf x)=\int_\Omega f(\mathbf x\mid u)\pi(u)\,du.
$$

따라서 Bayes 정리에 의해

$$
\boxed{
\pi(\theta\mid\mathbf x)
=\frac{f(\mathbf x\mid\theta)\pi(\theta)}
{\int_\Omega f(\mathbf x\mid u)\pi(u)\,du}
\propto L(\theta;\mathbf x)\pi(\theta).
}
$$

분자는 사전정보와 자료가 제공하는 우도의 결합이고, 분모는 정규화 상수인 marginal likelihood(evidence)이다. 이산 모수에서는 적분 대신 합을 사용한다.

빈도주의에서는 모수가 고정되어 있고 자료가 확률변수인 반면, Bayesian 분석에서는 관측된 자료를 조건으로 모수에 대한 불확실성을 확률분포로 기술한다.

**Connection to sufficiency.** $$L(\theta;\mathbf x)=g_\theta(T(\mathbf x))h(\mathbf x)$$로 인수분해되면 모수와 무관한 $$h$$가 정규화 과정에서 소거된다. 따라서

$$
\pi(\theta\mid\mathbf x)\propto g_\theta(T(\mathbf x))\pi(\theta).
$$

즉 충분통계량을 사용해도 사후분포에 필요한 모수 정보가 손실되지 않는다.

### 11.1.2. Bayesian Point Estimation

사후분포 전체가 아니라 하나의 결정값 $$a=\delta(\mathbf x)$$를 선택해야 한다고 하자. 손실함수 $$\mathcal L(\theta,a)$$에 대하여 Bayes 추정량은 사후기대손실을 최소화한다.

$$
\delta^*(\mathbf x)\in\operatorname*{argmin}_a
E[\mathcal L(\Theta,a)\mid\mathbf X=\mathbf x].
$$

제곱오차에서는

$$
E[(\Theta-a)^2\mid\mathbf x]
=\operatorname{Var}(\Theta\mid\mathbf x)
+(E[\Theta\mid\mathbf x]-a)^2.
$$

따라서 사후평균이 최적이다. 절대오차에서는 사후중앙값이 최적이다. 이산 모수의 0–1 손실에서는 사후확률이 최대인 값이 최적이다. 연속 모수의 MAP 추정량은 사후밀도를 최대화하며 작은 근방에 대한 0–1 손실의 극한과 연결할 수 있지만 일반적인 점 단위 0–1 손실과 동일하지는 않다.

**Example 1: Beta–Bernoulli.**

$$
X_i\mid p\overset{\rm iid}{\sim}\operatorname{Bernoulli}(p),
\qquad p\sim\operatorname{Beta}(a,b).
$$

$$S=\sum_i x_i$$라 놓으면

$$
\pi(p\mid\mathbf x)\propto
p^S(1-p)^{n-S}p^{a-1}(1-p)^{b-1}
$$

이므로

$$
p\mid\mathbf x\sim\operatorname{Beta}(a+S,b+n-S).
$$

제곱오차 아래의 Bayes 추정치는

$$
\hat p_B=\frac{a+S}{a+b+n}
=\frac{a+b}{a+b+n}\frac a{a+b}
+\frac n{a+b+n}\bar x.
$$

사전평균과 MLE의 가중평균이다. 예를 들어 $$a=b=2$$, $$n=10$$, $$S=8$$이면 사후분포는 $$\operatorname{Beta}(10,4)$$이고 사후평균은 $$10/14$$이다. MLE 0.8이 사전평균 0.5 방향으로 수축한다.

**Example 2: Gamma–Poisson.** 이 글에서 $$\operatorname{Gamma}(a,b)$$는 shape $$a$$, rate $$b$$로 정의하여 밀도가 $$b^a\theta^{a-1}e^{-b\theta}/\Gamma(a)$$이다. 교재의 scale 모수는 $$1/b$$와 같다.

$$
X_i\mid\lambda\overset{\rm iid}{\sim}\operatorname{Pois}(\lambda),
\quad \lambda\sim\operatorname{Gamma}(a,b).
$$

우도에 사전밀도를 곱하면

$$
\lambda\mid\mathbf x\sim\operatorname{Gamma}(a+\sum_i x_i,b+n).
$$

제곱오차 아래 Bayes 추정량은 $$(a+\sum_i X_i)/(b+n)$$이다.

**Example 3: Normal–Normal.** 분산 $$\sigma^2$$가 알려진 정규모형에서

$$
X_i\mid\mu\overset{\rm iid}{\sim}N(\mu,\sigma^2),
\qquad \mu\sim N(\mu_0,\tau^2).
$$

로그 사후밀도의 모수 관련 항은

$$
-\frac{n(\mu-\bar x)^2}{2\sigma^2}
-\frac{(\mu-\mu_0)^2}{2\tau^2}.
$$

완전제곱을 만들면 $$\mu\mid\mathbf x\sim N(m_n,v_n)$$이며

$$
v_n=\left(\frac n{\sigma^2}+\frac1{\tau^2}\right)^{-1},
\qquad
m_n=v_n\left(\frac{n\bar x}{\sigma^2}+\frac{\mu_0}{\tau^2}\right).
$$

정밀도(precision)는 분산의 역수이며, 사후정밀도는 사전정밀도와 자료의 정밀도의 합이다. 표본이 늘면 자료 쪽 가중치가 증가한다.

### 11.1.3. Bayesian Interval Estimation

사후분포에 대해

$$
P(a(\mathbf x)\le\Theta\le b(\mathbf x)\mid\mathbf x)=1-\alpha
$$

를 만족하는 구간을 credible interval이라 한다. 등꼬리 구간은 사후 CDF의 $$\alpha/2,1-\alpha/2$$ 분위수를 사용한다. 정규 사후분포에서는

$$
m_n\pm z_{1-\alpha/2}\sqrt{v_n}.
$$

Chapter 4의 신뢰구간과 수치가 같을 수도 있지만 해석은 다르다. 신뢰구간은 반복표집에서 고정된 참모수를 포함하는 빈도를 의미하고, credible interval은 주어진 자료와 모형 아래의 사후확률을 의미한다.

### 11.1.4. Bayesian Testing Procedures

서로 배반이고 전체 모수공간을 분할하는 두 가설 $$H_0:\theta\in\Omega_0$$, $$H_1:\theta\in\Omega_1$$에 대해

$$
P(H_j\mid\mathbf x)=\int_{\Omega_j}\pi(\theta\mid\mathbf x)\,d\theta.
$$

잘못된 결정을 내릴 때의 비용이 동일하면 사후확률이 더 큰 가설을 선택한다. 비용이 다르면 위험함수를 비교해야 한다. 예를 들어 제1종 오류 비용 $$c_{10}$$, 제2종 오류 비용 $$c_{01}$$이라면 $$H_1$$을 선택하는 조건은

$$
c_{10}P(H_0\mid\mathbf x)<c_{01}P(H_1\mid\mathbf x).
$$

사전 가설확률이 모두 양수이고 각 가설 아래 적절히 정규화된 조건부 사전분포가 존재할 때

$$
\frac{P(H_1\mid\mathbf x)}{P(H_0\mid\mathbf x)}
=\underbrace{\frac{m_1(\mathbf x)}{m_0(\mathbf x)}}_{\text{Bayes factor}}
\frac{P(H_1)}{P(H_0)}.
$$

연속 사전분포에서는 점 귀무가설 $$\theta=\theta_0$$의 사전확률이 0이므로 이를 양의 사후확률을 가진 가설로 검정하려면 점 질량을 포함하는 별도의 사전모형이 필요하다. p-value와 사후 가설확률은 다른 개념이다.

### 11.1.5. Bayesian Sequential Procedures

두 자료 묶음 $$D_1,D_2$$가 모수를 조건으로 독립이면

$$
\pi(\theta\mid D_1,D_2)
\propto L_2(\theta)\pi(\theta\mid D_1)
\propto L_2(\theta)L_1(\theta)\pi(\theta).
$$

첫 번째 자료의 사후분포를 두 번째 자료의 사전분포로 사용할 수 있다. 조건부 독립이 아니라면 두 번째 우도를 $$p(D_2\mid D_1,\theta)$$로 사용한다. 자료를 중복하여 업데이트하면 안 된다.

---

## 11.2. More Bayesian Terminology and Ideas

### 11.2.1. Predictive Distributions and Conjugate Priors

사전예측분포는 관측 전에 자료가 어떻게 분포할지 나타낸다.

$$
p(\mathbf x)=\int p(\mathbf x\mid\theta)\pi(\theta)\,d\theta.
$$

새로운 관측값 $$X_{\rm new}$$가 모수 아래 기존 자료와 조건부 독립이면 사후예측분포는

$$
p(x_{\rm new}\mid\mathbf x)
=\int p(x_{\rm new}\mid\theta)\pi(\theta\mid\mathbf x)\,d\theta.
$$

Beta–Bernoulli에서 다음 관측값의 성공확률은 사후평균 $$(a+S)/(a+b+n)$$이다. 사후예측은 모수 자체의 불확실성과 새로운 자료의 표본변동을 함께 반영한다.

사전분포족과 사후분포족이 동일한 형태를 갖는 경우 공액사전분포(conjugate prior)라고 한다.

| Likelihood | Conjugate prior | Posterior family |
| --- | --- | --- |
| Bernoulli/Binomial | Beta | Beta |
| Poisson | Gamma | Gamma |
| Normal mean, known variance | Normal | Normal |
| Normal mean and precision | Normal–Gamma | Normal–Gamma |

공액성은 계산상의 편의를 주지만 사전분포를 결정하는 유일한 기준은 아니다.

### 11.2.2. Improper and Noninformative Priors

적분이 유한하지 않은 비음수 함수도 사전밀도에 비례하는 함수로 사용하기도 한다. 예를 들어 $$\pi(\mu)\propto1$$ on $$\mathbb R$$은 정규화할 수 없으므로 improper prior이다. 사후분포가 유효하려면

$$
0<\int L(\theta;\mathbf x)\pi(\theta)\,d\theta<\infty
$$

여야 한다. Improper prior 자체는 확률분포가 아니며 사후분포의 적절성은 별도로 확인해야 한다.

균등한 사전밀도는 비선형 재매개변수화에 따라 균등하지 않으므로 비정보적이라는 개념은 매개변수화와 무관하게 자명하지 않다. Fisher information을 이용한 Jeffreys prior는 일변수 정칙모형에서

$$
\pi_J(\theta)\propto\sqrt{I(\theta)}
$$

이다. 예를 들어 Bernoulli의 정보량 $$I(p)=1/[p(1-p)]$$에서 $$\operatorname{Beta}(1/2,1/2)$$ 사전분포를 얻는다. Jeffreys prior 역시 항상 proper하지는 않다.

### 11.2.3. Normal Model with Unknown Variance

$$X_i\mid\mu,v\sim N(\mu,v)$$이고 $$\pi(\mu,v)\propto1/v$$를 사용하자. 표본분산 $$S^2$$의 분모를 $$n-1$$로 정의하면

$$
\pi(\mu,v\mid\mathbf x)\propto
v^{-n/2-1}\exp\left[-\frac{(n-1)s^2+n(\mu-\bar x)^2}{2v}\right].
$$

$$v$$를 적분하면

$$
\pi(\mu\mid\mathbf x)\propto
[(n-1)s^2+n(\mu-\bar x)^2]^{-n/2}.
$$

따라서 $$n>1,s^2>0$$일 때

$$
\frac{\mu-\bar x}{s/\sqrt n}\mid\mathbf x\sim t_{n-1}.
$$

$$n>2$$이면 사후평균이 존재한다. 제곱오차에 대한 유한한 사후위험을 위해서는 $$n>3$$이 필요하며, 이 경우 $$\bar x$$가 제곱오차 Bayes 추정치이다. 등꼬리 사후구간은 빈도주의 t 신뢰구간과 동일한 수치를 갖는다. 다만 확률적 해석은 여전히 다르다.

### 11.2.4. Normal–Gamma Prior and Highest Density Regions

정밀도 $$\lambda=1/v$$에 대해 $$\lambda\sim\operatorname{Gamma}(a_0,b_0)$$, $$\mu\mid\lambda\sim N(m_0,1/(\kappa_0\lambda))$$를 사용하면 사후분포도 Normal–Gamma 형태이다.

$$
\begin{aligned}
\kappa_n&=\kappa_0+n,\\
m_n&=(\kappa_0m_0+n\bar x)/\kappa_n,\\
a_n&=a_0+n/2,\\
b_n&=b_0+\tfrac12\sum_i(x_i-\bar x)^2
+\frac{\kappa_0n}{2\kappa_n}(\bar x-m_0)^2.
\end{aligned}
$$

$$\lambda\mid\mathbf x\sim\operatorname{Gamma}(a_n,b_n)$$이며 $$\mu\mid\lambda,\mathbf x\sim N(m_n,1/(\kappa_n\lambda))$$이다. $$\lambda$$를 적분하면 $$\mu$$의 주변 사후분포는 자유도 $$2a_n$$, 위치 $$m_n$$, scale $$\sqrt{b_n/(a_n\kappa_n)}$$의 Student t 분포이다.

Highest density region(HDR)은 사후밀도가 일정 임계값 이상인 점들의 집합으로, 목표 사후확률을 갖도록 임계값을 정한다. 대칭 단봉 분포에서는 등꼬리 구간과 일치하지만 비대칭 또는 다봉 분포에서는 달라질 수 있다.

---

## 11.3. Gibbs Sampler

복잡한 사후분포는 정규화 상수와 기댓값을 닫힌 형태로 계산하기 어려울 수 있다. 이때 수치적분이나 Monte Carlo 방법을 사용한다.

### 11.3.1. Monte Carlo Integration

사전분포에서 iid $$\theta_1,\ldots,\theta_M$$을 생성하고 $$w_i=L(\theta_i;\mathbf x)$$라 하면

$$
E[g(\Theta)\mid\mathbf x]
=\frac{E_\pi[g(\Theta)L(\Theta;\mathbf x)]}
{E_\pi[L(\Theta;\mathbf x)]}
\approx\frac{\sum_iw_i g(\theta_i)}{\sum_iw_i}.
$$

이는 self-normalized importance sampling의 한 예이다. 관련 적분이 유한하고 분모가 양수이면 대수의 법칙으로 일관성을 얻는다. 하지만 사전분포와 사후분포가 크게 다르면 대부분의 가중치가 작아져 추정 효율이 낮아진다.

### 11.3.2. Conditional Simulation

결합밀도 $$f(x,y)=f(x\mid y)f_Y(y)$$가 있다고 하자. 먼저 $$Y\sim f_Y$$를 생성하고 이어서 $$X\sim f(\cdot\mid Y)$$를 생성하면 얻어진 $$X$$의 주변밀도는

$$
f_X(x)=\int f(x\mid y)f_Y(y)\,dy.
$$

이는 전체확률법칙의 직접적인 결과이다. 주변분포를 직접 생성하기 어렵더라도 조건부분포를 사용할 수 있다는 점이 Gibbs sampler의 출발점이다.

### 11.3.3. Gibbs Sampling Algorithm

목표 결합분포가 $$\pi(u,v\mid\mathbf x)$$이고 두 full conditional에서 난수를 생성할 수 있다고 하자.

1. 초기값 $$v^{(0)}$$를 선택한다.
2. $$u^{(t+1)}\sim\pi(u\mid v^{(t)},\mathbf x)$$를 생성한다.
3. $$v^{(t+1)}\sim\pi(v\mid u^{(t+1)},\mathbf x)$$를 생성한다.
4. 위 두 단계를 반복한다.

각 조건부 업데이트는 목표 결합분포를 불변분포로 보존한다. 예를 들어 이전 상태가 목표분포를 따르면 첫 업데이트 후의 결합밀도도

$$
\pi(v\mid\mathbf x)\pi(u\mid v,\mathbf x)=\pi(u,v\mid\mathbf x)
$$

이다. 두 번째 업데이트에서도 동일하다. 적절한 기약성, 재귀성 등의 ergodicity 조건에서 초기값의 영향이 사라지며 표본평균은 목표 사후기댓값으로 수렴한다.

$$
\hat I=\frac1{M-B}\sum_{t=B+1}^M g(u^{(t)},v^{(t)}).
$$

여기서 $$B$$는 초기 burn-in 길이이다. Gibbs 표본은 iid가 아니라 Markov chain이므로 단순 iid 표준오차 공식은 일반적으로 맞지 않는다. 자기상관, 유효표본크기(ESS), 여러 체인의 수렴진단을 고려해야 한다. 조건부분포에서 표본을 생성할 수 있다는 사실만으로 모든 초기점에서 수렴한다는 보장은 없다.

---

## 11.4. Modern Bayesian Methods

### Hierarchical Bayes

사전분포의 모수도 불확실하다면 hyperparameter를 확률변수로 둘 수 있다.

$$
X\mid\Theta=\theta\sim f(x\mid\theta),\quad
\Theta\mid\Gamma=\gamma\sim h(\theta\mid\gamma),\quad
\Gamma\sim\psi(\gamma).
$$

결합 사후분포는

$$
\pi(\theta,\gamma\mid x)\propto
f(x\mid\theta)h(\theta\mid\gamma)\psi(\gamma).
$$

관심 모수의 주변 사후분포는 hyperparameter를 적분하여 얻는다.

$$
\pi(\theta\mid x)=\int\pi(\theta,\gamma\mid x)\,d\gamma.
$$

적분이 어렵다면 Gibbs sampling으로 $$\theta,\gamma$$의 full conditional을 반복 갱신한다.

**Example: Hierarchical normal model.** $$\bar X\mid\theta\sim N(\theta,s^2)$$이고 $$s^2=\sigma^2/n$$은 알려져 있다고 하자. $$\theta\mid\lambda\sim N(0,1/\lambda)$$, $$\lambda\sim\operatorname{Gamma}(a,b)$$로 놓으면

$$
\theta\mid\lambda,\bar x\sim N\left(
\frac{\bar x/s^2}{1/s^2+\lambda},
\frac1{1/s^2+\lambda}
\right),
$$

$$
\lambda\mid\theta,\bar x\sim\operatorname{Gamma}
(a+1/2,b+\theta^2/2).
$$

각 분포의 표본 생성만으로 결합 사후분포를 근사할 수 있다. 다음 Python 코드는 독립적으로 구성한 예시이다. NumPy의 Gamma 난수 생성기는 rate가 아닌 scale을 받으므로 역수를 전달한다.

~~~python
import numpy as np

rng = np.random.default_rng(42)
xbar, s2 = 2.0, 0.25
a, b = 2.0, 1.0
lam = 1.0
draws = []

for t in range(12_000):
    v = 1.0 / (1.0 / s2 + lam)
    theta = rng.normal(v * xbar / s2, np.sqrt(v))
    lam = rng.gamma(a + 0.5, scale=1.0 / (b + theta**2 / 2))
    if t >= 2_000:
        draws.append(theta)

draws = np.asarray(draws)
print(draws.mean(), np.quantile(draws, [0.025, 0.975]))
~~~

실제 분석에서는 단일 체인의 결과만으로 수렴을 판정하지 않는다.

### 11.4.1. Empirical Bayes

Empirical Bayes에서는 hyperparameter $$\gamma$$에 별도의 사전분포를 부여하기보다 자료의 주변우도를 최대화하여 추정한다.

$$
m(x\mid\gamma)=\int f(x\mid\theta)h(\theta\mid\gamma)\,d\theta,
\quad
\hat\gamma\in\operatorname*{argmax}_\gamma m(x\mid\gamma).
$$

이후 $$\pi(\theta\mid x,\hat\gamma)$$를 사후분포처럼 사용한다. 계층적 Bayes가 hyperparameter의 불확실성까지 적분하는 것과 달리 plug-in 방식이다.

**Example.** $$X_i\mid\lambda\sim\operatorname{Pois}(\lambda)$$, $$\lambda\mid b\sim\operatorname{Gamma}(1,1/b)$$라고 하자. 여기서 $$b>0$$는 사전분포의 scale이다. $$S=\sum_i x_i$$일 때

$$
m(\mathbf x\mid b)=
\frac{\Gamma(S+1)b^S}{(1+nb)^{S+1}\prod_i x_i!}.
$$

$$S>0$$이면 로그를 미분하여 $$\hat b=S/n=\bar x$$를 얻는다. $$S=0$$이면 양의 scale 공간에서는 최대값이 경계 $$b\downarrow0$$에서 접근된다.

$$
\lambda\mid\mathbf x,\hat b\sim
\operatorname{Gamma}(S+1,n+1/\hat b).
$$

사후평균은 $$(S+1)/(n+1/\hat b)=\bar x$$이다. 이 특정 예제에서는 Empirical Bayes 점추정치가 MLE와 일치하지만 일반적으로 그렇지는 않다. 여러 집단이 hyperparameter를 공유하는 모형에서는 집단 간 정보를 공유하는 수축추정이 가능하다. Hyperparameter 추정의 불확실성을 무시하면 구간의 불확실성을 과소평가할 수 있다.

---

## Summary

Bayesian inference의 공통 구조는 사전분포와 우도를 결합하여 사후분포를 얻고, 그 분포를 이용하여 점추정, 구간추정, 가설검정 및 예측을 수행하는 것이다. 공액사전분포는 해석적 계산을 가능하게 하고, Gibbs sampling은 복잡한 분포의 수치적 추론을 가능하게 한다. 계층적 Bayes는 사전분포 자체의 불확실성을 모형화하며 Empirical Bayes는 자료로 그 모수를 추정한다.

빈도주의와 Bayesian 통계학은 같은 likelihood를 사용하더라도 확률과 위험의 해석이 다르다. 두 관점의 관계를 이해하는 것이 통계적 추론의 중요한 부분이다.

[이전 학습 노트: Chapter 9]({{ '/blog/2026/mathematical-statistics-chapter-9/' | relative_url }}) · [처음: Chapter 3]({{ '/blog/2026/mathematical-statistics-chapter-3/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 655–685. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
