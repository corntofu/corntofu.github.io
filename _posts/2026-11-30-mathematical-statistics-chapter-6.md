---
layout: post
title: "수리통계학 6장 - 최대우도법 (Maximum Likelihood Methods)"
date: 2026-11-30 22:12:00 +0900
description: "MLE, 정칙조건, Fisher Information, Cramér–Rao 하한, 점근정규성, 우도비 검정과 다모수 추정"
tags: [math, statistics, mathematical-statistics]
categories: [mathematics]
toc:
  sidebar: left
---

# 6. Maximum Likelihood Methods

[Chapter 5]({{ '/blog/2026/mathematical-statistics-chapter-5/' | relative_url }})에서 확률수렴과 중심극한정리를 살펴보았다. 이번에는 데이터에 가장 잘 부합하는 모수를 찾는 최대우도법과 그 추정량의 통계적 성질을 다룬다. 핵심 연결고리는 로그우도의 미분인 score와 그 분산인 Fisher information이다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 355–411와 개인 학습 노트를 바탕으로 재구성하였다. 교재의 모든 주요 절을 요약하되 예제와 증명은 독립적으로 서술한다.

---

## 6.1. Maximum Likelihood Estimation (MLE)

### 6.1.1. Likelihood and Log-likelihood

iid 표본 $$X_1,\ldots,X_n$$의 공통 밀도가 $$f(x;\theta)$$라고 하자. 관측값을 고정하고 모수의 함수로 바라본 결합밀도를 우도함수(likelihood)라 한다.

$$
L_n(\theta;\mathbf x)=\prod_{i=1}^nf(x_i;\theta),\qquad
\ell_n(\theta)=\log L_n(\theta)=\sum_{i=1}^n\log f(x_i;\theta).
$$

최대우도추정량(maximum likelihood estimator)은

$$
\boxed{\hat\theta_n\in\operatorname*{argmax}_{\theta\in\Omega} L_n(\theta;\mathbf X)}
$$

로 정의한다. 로그함수는 단조증가하므로 로그우도의 최대화와 동치이다. 우도는 모수에 대한 확률밀도가 아니며 모수 전체에 적분했을 때 1이 될 필요가 없다.

내부의 미분 가능한 최대점에서는 score equation $$\ell_n'(\hat\theta_n)=0$$이 성립한다. 그러나 도함수가 0이라는 것은 필요조건일 뿐이다. 경계의 최대점, 복수의 극값, 최대점의 부재도 확인해야 한다.

**Example.** $$X_i\sim\operatorname{Bernoulli}(p)$$라 하자. $$T=\sum_iX_i$$이면

$$
\ell_n(p)=T\log p+(n-T)\log(1-p),\qquad
\ell_n'(p)=\frac{T}{p}-\frac{n-T}{1-p}.
$$

$$0<T<n$$이면 $$\hat p=T/n=\bar X$$이고 두 번째 미분이 음수이므로 최대이다. 모수공간이 닫힌 구간 $$[0,1]$$이면 모든 관측값이 같을 때도 경계에서 동일한 공식이 성립한다.

### 6.1.2. Regularity Conditions

MLE의 좋은 점근적 성질에는 가정이 필요하다. 대표적인 정칙조건은 다음과 같다.

- (R0) 식별 가능성(identifiability): 서로 다른 모수는 서로 다른 분포를 정의한다.
- (R1) 공통 지지집합: 밀도의 지지집합이 모수에 의존하지 않는다.
- (R2) 참모수 $$\theta_0$$가 모수공간의 내부점이다.

이 조건들은 출발점이다. 일반적인 일치성과 점근정규성의 증명에서는 로그우도의 적분 가능성, 연속성, 균등한 수렴, 미분과 적분의 교환, 양의 유한 Fisher information 등의 조건도 적절하게 요구된다.

### 6.1.3. Why the True Parameter Wins

참분포가 $$f(\cdot;\theta_0)$$이고 로그우도비의 절대기댓값이 유한하다고 하자. 고정된 $$\theta\ne\theta_0$$에 대하여 대수의 법칙에 의해

$$
\frac{\ell_n(\theta)-\ell_n(\theta_0)}n
\overset P\longrightarrow
E_{\theta_0}\left[\log\frac{f(X;\theta)}{f(X;\theta_0)}\right].
$$

공통 지지집합과 정규화 조건에 의해

$$
E_{\theta_0}\left[\frac{f(X;\theta)}{f(X;\theta_0)}\right]=1.
$$

로그의 엄격한 오목성과 Jensen 부등식, 식별 가능성으로부터

$$
E_{\theta_0}\left[\log\frac{f(X;\theta)}{f(X;\theta_0)}\right]<\log1=0.
$$

따라서

$$
P_{\theta_0}(L_n(\theta_0)>L_n(\theta))\longrightarrow1.
$$

정보이론적으로 우변의 기댓값은 음의 KL divergence이다.

$$
E_{\theta_0}[\log f(X;\theta)]
=E_{\theta_0}[\log f(X;\theta_0)]
-D_{\mathrm{KL}}(f_{\theta_0}\Vert f_\theta).
$$

즉 참모수는 모집단의 기대 로그우도를 최대화한다. 머신러닝에서 negative log-likelihood를 최소화하는 것도 같은 원리이다.

> **주의:** 고정된 각각의 대안 모수보다 참모수가 우세하다는 사실만으로 전체 모수공간에서의 MLE 일치성이 자동으로 증명되지는 않는다.

### 6.1.4. Consistency and Invariance

정규화한 로그우도가 모집단 목적함수 $$m(\theta)=E_{\theta_0}[\log f(X;\theta)]$$로 균등하게 확률수렴하고, 참모수가 유일하게 잘 분리된 최대점이라고 하자. 예를 들어 compact한 모수공간과 연속인 $$m$$에서 유일한 최대점이면

$$
\hat\theta_n\overset P\longrightarrow\theta_0.
$$

**Proof sketch.** 임의의 $$\epsilon>0$$에 대해 참모수에서 거리 $$\epsilon$$ 이상인 모수들의 모집단 목적값은 최대값보다 어떤 양수만큼 작다. 균등수렴으로 표본 목적함수의 차이가 이 간격의 절반보다 작을 확률이 1로 가므로 최대화점이 그 영역에 있을 확률은 0으로 간다.

또한 최대우도추정은 재매개변수화에 대해 불변이다. $$\eta=g(\theta)$$라 하고 유도된 우도를

$$
L_\eta(\eta)=\sup_{\theta:g(\theta)=\eta}L_n(\theta)
$$

로 정의하면 $$g(\hat\theta_n)$$은 $$\eta$$의 MLE이다. 어떤 $$\eta$$의 우도도 전체 최대우도를 넘을 수 없으며 $$\eta=g(\hat\theta_n)$$에서 그 값에 도달하기 때문이다. $$g$$가 일대일일 필요는 없다.

---

## 6.2. Cramér–Rao Lower Bound (CRLB)

### 6.2.1. Score and Fisher Information

한 관측값의 score function을

$$
s_\theta(X)=\frac{\partial}{\partial\theta}\log f(X;\theta)
$$

라 정의한다. (R3) 두 번의 미분 가능성, (R4) 미분과 적분의 교환이 가능하다는 정칙조건을 추가하자.

밀도함수의 적분은 항상 1이므로

$$
0=\frac{\partial}{\partial\theta}\int f(x;\theta)\,dx
=\int s_\theta(x)f(x;\theta)\,dx
=E_\theta[s_\theta(X)].
$$

이를 다시 미분하면

$$
0=E_\theta[\partial_\theta s_\theta(X)]
+E_\theta[s_\theta(X)^2].
$$

따라서 한 관측값의 Fisher information은

$$
\boxed{
I(\theta)=E_\theta[s_\theta(X)^2]
=\operatorname{Var}_\theta(s_\theta(X))
=-E_\theta[\partial_\theta^2\log f(X;\theta)].
}
$$

Fisher information은 모수가 조금 바뀔 때 로그우도가 얼마나 민감하게 반응하는가를 나타낸다. iid 표본의 전체 score $$U_n=\ell_n'(\theta)=\sum_i s_\theta(X_i)$$는 평균 0이고 분산 $$nI(\theta)$$이므로 정보량은 관측 수에 비례한다.

### 6.2.2. CRLB and its Proof

통계량 $$T$$의 기댓값을 $$k(\theta)=E_\theta[T]$$라 하자. 적절한 정칙조건과 유한분산, $$0<I(\theta)<\infty$$를 가정하면

$$
\boxed{\operatorname{Var}_\theta(T)\geq\frac{[k'(\theta)]^2}{nI(\theta)}.}
$$

특히 불편추정량에서는 $$k(\theta)=\theta$$이므로

$$
\operatorname{Var}_\theta(T)\geq\frac1{nI(\theta)}.
$$

**Proof.** 결합밀도를 미분하면

$$
k'(\theta)
=\int T(\mathbf x)\partial_\theta f_\theta(\mathbf x)\,d\mathbf x
=E_\theta[TU_n].
$$

$$E_\theta[U_n]=0$$이므로 $$k'(\theta)=\operatorname{Cov}_\theta(T,U_n)$$이다. Cauchy–Schwarz 부등식을 적용하면

$$
[k'(\theta)]^2\leq
\operatorname{Var}_\theta(T)\operatorname{Var}_\theta(U_n)
=\operatorname{Var}_\theta(T)nI(\theta).
$$

양변을 $$nI(\theta)$$로 나누면 증명이 끝난다. 등호가 성립하려면 (퇴화한 경우를 제외하고) 중심화된 추정량이 score의 상수배이어야 한다.

### 6.2.3. Efficiency

불편추정량의 분산이 CRLB와 같다면 효율추정량(efficient estimator)이다. 상대적 효율은

$$
\operatorname{eff}_\theta(T)=\frac{1}{nI(\theta)\operatorname{Var}_\theta(T)}\leq1.
$$

**Example: Bernoulli.** $$X\sim\operatorname{Bernoulli}(p)$$이면

$$
s_p(X)=\frac{X-p}{p(1-p)},\qquad I(p)=\frac1{p(1-p)}.
$$

따라서 모든 불편추정량의 분산은 $$p(1-p)/n$$ 이상이고, $$\bar X$$는 이 값에 도달한다.

**Example: Normal.** 분산이 알려진 $$N(\mu,\sigma^2)$$에서는

$$
s_\mu(X)=\frac{X-\mu}{\sigma^2},\qquad I(\mu)=\frac1{\sigma^2}.
$$

표본평균의 분산 $$\sigma^2/n$$은 CRLB와 일치한다.

공통 지지집합 등의 정칙조건이 깨지면 이 공식을 그대로 적용할 수 없다. 예를 들어 $$U(0,\theta)$$에서는 지지집합 자체가 모수에 의존한다.

### 6.2.4. Asymptotic Normality of MLE

일치하는 내부 score equation의 해 $$\hat\theta_n$$를 생각하자. (R5) 로그밀도의 3차 미분에 대한 적분 가능한 지배함수 등의 정칙조건과 양의 유한 Fisher information을 가정하면

$$
\boxed{\sqrt n(\hat\theta_n-\theta_0)\overset D\longrightarrow
N(0,I(\theta_0)^{-1}).}
$$

**Proof.** 평균값정리를 score에 적용하면 참모수와 추정량 사이의 $$\tilde\theta_n$$에 대하여

$$
0=\ell_n'(\hat\theta_n)
=\ell_n'(\theta_0)+(\hat\theta_n-\theta_0)\ell_n''(\tilde\theta_n).
$$

따라서

$$
\sqrt n(\hat\theta_n-\theta_0)=
\frac{n^{-1/2}\ell_n'(\theta_0)}
{-n^{-1}\ell_n''(\tilde\theta_n)}.
$$

분자는 CLT에 의해 $$N(0,I(\theta_0))$$로 분포수렴한다. 분모는 일치성, 대수의 법칙 및 국소적 균등수렴을 보장하는 정칙조건 아래 $$I(\theta_0)$$로 확률수렴한다. Slutsky 정리를 적용하면 결론을 얻는다.

결과적으로 MLE의 정규근사에서의 분산은 $$1/(nI(\theta_0))$$이며 정칙모형에서 점근적으로 효율적이다. 이것은 모든 유한 표본에서 MLE가 불편하거나 CRLB를 달성한다는 뜻은 아니다.

---

## 6.3. Maximum Likelihood Tests

귀무가설 $$H_0:\theta=\theta_0$$와 대립가설 $$H_1:\theta\ne\theta_0$$에 대해 우도비(likelihood ratio)를

$$
\Lambda=\frac{L_n(\theta_0)}{L_n(\hat\theta_n)}\in[0,1]
$$

로 정의한다(분모가 양수라고 가정한다). 일반적인 복합 귀무가설에서는 분자를 제한된 모수공간에서의 최대우도로 바꾼다.

$$
\Lambda=\frac{\sup_{\theta\in\Omega_0}L_n(\theta)}
{\sup_{\theta\in\Omega}L_n(\theta)}.
$$

제약된 모형이 데이터를 자유로운 모형만큼 잘 설명하지 못한다면 우도비가 작아진다. 이를 이용하여 작은 $$\Lambda$$에서 귀무가설을 기각한다.

### 6.3.1. Wilks' Theorem

위의 단일 모수 정칙모형에서 귀무가설이 참이면

$$
\boxed{-2\log\Lambda=2[\ell_n(\hat\theta_n)-\ell_n(\theta_0)]
\overset D\longrightarrow\chi^2_1.}
$$

**Proof.** 내부 최대점 $$\hat\theta_n$$ 주변에서 Taylor 전개하면 $$\ell_n'(\hat\theta_n)=0$$이므로

$$
\ell_n(\theta_0)=\ell_n(\hat\theta_n)
+\frac12(\theta_0-\hat\theta_n)^2\ell_n''(\theta_n^*).
$$

따라서

$$
-2\log\Lambda=
[\sqrt n(\hat\theta_n-\theta_0)]^2
\left[-\frac1n\ell_n''(\theta_n^*)\right].
$$

6.2절의 결과에 의해 첫 번째 항은 $$N(0,I(\theta_0)^{-1})$$의 제곱으로 분포수렴하고 두 번째 항은 $$I(\theta_0)$$로 확률수렴한다. Slutsky 정리를 적용하면 표준정규변수의 제곱, 즉 $$\chi^2_1$$을 얻는다.

일반적인 정칙 중첩모형에서 전체 모수공간의 차원이 $$p$$, 귀무가설의 제한 모수공간의 차원이 $$q$$라면 자유도는 $$p-q$$이다. 경계 모수나 식별 불가능한 모형에서는 Wilks의 근사가 실패할 수 있다.

### 6.3.2. Example: Normal Mean

$$X_i\sim N(\mu,\sigma^2)$$에서 $$\sigma^2$$가 알려져 있고 $$H_0:\mu=\mu_0$$라고 하자. $$\hat\mu=\bar X$$이므로

$$
-2\log\Lambda
=\frac{\sum_i(X_i-\mu_0)^2-\sum_i(X_i-\bar X)^2}{\sigma^2}
=\frac{n(\bar X-\mu_0)^2}{\sigma^2}.
$$

이는 표준정규 검정통계량의 제곱이며 이 예제에서는 유한 표본에서도 정확히 $$\chi^2_1$$을 따른다. 우도비 검정과 양측 z 검정이 동일한 기각역을 갖는다.

---

## 6.4. Multiparameter: Estimation

### 6.4.1. Vector-valued Parameters

이제 $$\theta=(\theta_1,\ldots,\theta_p)^\top\in\Omega\subseteq\mathbb R^p$$라 하자. 내부 최대점은

$$
\nabla_\theta\ell_n(\hat\theta)=\mathbf0
$$

을 만족한다. 이 연립방정식의 해가 실제 최대점인지 확인해야 한다.

**Example.** 정규분포에서 $$\theta=(\mu,v)$$, $$v=\sigma^2>0$$로 두자.

$$
\ell_n(\mu,v)=-\frac n2\log(2\pi v)
-\frac1{2v}\sum_i(X_i-\mu)^2.
$$

$$
\partial_\mu\ell_n=\frac{\sum_i(X_i-\mu)}v,\qquad
\partial_v\ell_n=-\frac n{2v}+\frac{\sum_i(X_i-\mu)^2}{2v^2}.
$$

표본분산이 양수일 때 두 식을 0으로 놓으면

$$
\hat\mu=\bar X,\qquad
\hat v=\frac1n\sum_i(X_i-\bar X)^2,\qquad
\hat\sigma=\sqrt{\hat v}.
$$

분산 MLE는 불편추정량이 아니다. $$E[\hat v]=(n-1)v/n$$이지만 일치추정량이다.

### 6.4.2. Fisher Information Matrix

벡터 score $$s_\theta(X)=\nabla_\theta\log f(X;\theta)$$의 공분산행렬을

$$
I(\theta)=E_\theta[s_\theta(X)s_\theta(X)^\top]
=-E_\theta[\nabla_\theta^2\log f(X;\theta)]
$$

로 정의한다. 성분별로는

$$
I_{jk}(\theta)=E_\theta[s_j(X)s_k(X)]
=-E_\theta[\partial_{\theta_j}\partial_{\theta_k}\log f(X;\theta)].
$$

iid 표본 전체의 정보행렬은 $$nI(\theta)$$이다.

모수벡터의 불편추정량 $$T$$에 대한 다변량 CRLB는 정보행렬이 양의 정부호인 정칙모형에서

$$
\operatorname{Cov}_\theta(T)\succeq\frac1n I(\theta)^{-1}
$$

이다. 여기서 $$\succeq$$는 행렬의 차가 양의 준정부호라는 뜻이다. 특히 $$\operatorname{Var}(T_j)\geq [I^{-1}]_{jj}/n$$이다. 일반적으로 $$[I^{-1}]_{jj}$$와 $$1/I_{jj}$$는 다르므로 nuisance parameter의 효과를 무시할 수 없다.

정규분포 $$\theta=(\mu,v)$$에서 한 관측값의 score는

$$
s_\mu(X)=\frac{X-\mu}{v},\qquad
s_v(X)=-\frac1{2v}+\frac{(X-\mu)^2}{2v^2}.
$$

정규분포의 중심 3차 적률이 0이고 4차 적률이 $$3v^2$$이므로

$$
I(\mu,v)=
\begin{pmatrix}
1/v&0\\
0&1/(2v^2)
\end{pmatrix},
\qquad
I(\mu,v)^{-1}=
\begin{pmatrix}
v&0\\
0&2v^2
\end{pmatrix}.
$$

### 6.4.3. Multivariate Asymptotic Normality

정칙조건 아래 일치하는 MLE는

$$
\sqrt n(\hat\theta_n-\theta_0)
\overset D\longrightarrow N_p(\mathbf0,I(\theta_0)^{-1}).
$$

단일 모수의 증명을 확장하여 다변량 CLT를 score 벡터에 적용하고, 정규화된 Hessian 행렬의 확률수렴과 연속사상정리를 이용하면 얻을 수 있다.

미분 가능한 스칼라 함수 $$g$$에 대해서는 delta method로

$$
\sqrt n(g(\hat\theta_n)-g(\theta_0))
\overset D\longrightarrow
N(0,\nabla g(\theta_0)^\top I(\theta_0)^{-1}\nabla g(\theta_0)).
$$

이 결과는 추정된 모수의 비율이나 변환값의 표준오차를 구할 때 사용된다.

---


## 6.5. Multiparameter Case: Testing

전체 모형의 차원이 $$p$$이고 귀무가설이 $$r$$개의 독립적인 매끄러운 제약을 부과할 때, 정칙조건 아래 LRT는 $$-2\log\Lambda\overset D\longrightarrow\chi^2_r$$이다. 제약 없는 추정량과 제약된 추정량을 각각 구해 로그우도의 차이를 비교한다.

정규모집단에서 평균 $$\mu_0$$를 검정하고 분산은 미지라고 하자. 제한 모형의 잔차제곱합 $$RSS_0=\sum_i(X_i-\mu_0)^2$$와 전체 모형의 $$RSS_1=\sum_i(X_i-\bar X)^2$$에 대해

$$
-2\log\Lambda=n\log(RSS_0/RSS_1)
=n\log(1+T^2/(n-1)),
\quad T=\frac{\bar X-\mu_0}{S/\sqrt n}.
$$

따라서 유한 표본에서 양측 t 검정과 동치이다. 다항분포의 적합도에서는 우도비 통계량 $$G^2=2\sum_j O_j\log(O_j/E_j)$$를 사용하며, 고정된 범주확률에 대한 정칙 근사에서 Pearson 통계량과 같은 $$\chi^2_{k-1}$$ 극한을 갖는다. $$O_j=0$$인 항은 0으로 정의한다.

## 6.6. The EM Algorithm

잠재변수 $$Z$$를 포함하는 완전자료 모형 $$p_\theta(x,z)$$에서 관측 로그우도 $$\ell(\theta)=\log\int p_\theta(x,z)\,dz$$가 직접 최대화하기 어렵다면 EM을 적용한다.

E-step에서는 현재 추정치 $$\theta^{(t)}$$에 대한 조건부분포 $$q_t(z)=p_{\theta^{(t)}}(z\mid x)$$를 사용하여

$$
Q(\theta\mid\theta^{(t)})=E_{q_t}[\log p_\theta(x,Z)]
$$

를 계산한다. M-step에서는 $$\theta^{(t+1)}\in\operatorname*{argmax}_\theta Q(\theta\mid\theta^{(t)})$$를 구한다.

Jensen 부등식으로

$$
\ell(\theta)\ge E_{q_t}[\log p_\theta(x,Z)-\log q_t(Z)]
$$

이고 현재 추정치에서 등호이다. M-step은 우변을 감소시키지 않으므로 관측 로그우도도 감소하지 않는다. 다만 전역최대점 도달이 보장되지는 않는다.

교재에서 다루는 검열자료처럼 일부 관측값이 정확한 값 대신 특정 범위에 있다는 정보만 제공될 때, E-step은 현재 모수 아래 그 미관측 값의 조건부 기댓값을 계산하는 역할을 한다. 추가 예제로 Gaussian mixture에서는 책임도 $$r_{ik}=\pi_k\phi(x_i;\mu_k,\Sigma_k)/\sum_j\pi_j\phi(x_i;\mu_j,\Sigma_j)$$가 E-step이고, M-step은 이 책임도를 가중치로 사용하여 평균, 공분산, 혼합비를 갱신한다.

---

## Summary

최대우도법은 데이터에 대한 우도를 최대화하며 그 모집단 목적함수는 KL divergence의 최소화와 연결된다. Fisher information은 추정의 정밀도를 결정하고 CRLB는 불편추정량의 분산 하한을 제공한다. 정칙조건에서 MLE는 일치성과 점근정규성을 가지며 우도비 검정은 카이제곱 극한분포를 갖는다.

하지만 정칙조건이 만족되지 않는 모형에서도 좋은 추정량을 얻을 방법은 없을까? 다음 장에서는 충분통계량, 완비성, Rao–Blackwell 및 Lehmann–Scheffé 정리를 통해 유한 표본에서 최적의 불편추정량을 구성한다.

[이전: Chapter 5]({{ '/blog/2026/mathematical-statistics-chapter-5/' | relative_url }}) · [다음: Chapter 7]({{ '/blog/2026/mathematical-statistics-chapter-7/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 355–411. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
