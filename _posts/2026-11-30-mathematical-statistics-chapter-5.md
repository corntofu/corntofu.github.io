---
layout: post
title: "수리통계학 5장 - 일치성과 극한분포 (Consistency and Limiting Distributions)"
date: 2026-11-30 22:13:00 +0900
description: "확률수렴, 약한 대수의 법칙, 분포수렴, 확률적 차수, 적률생성함수와 중심극한정리"
tags: [math, statistics, mathematical-statistics]
categories: [mathematics]
toc:
  sidebar: left
---

# 5. Consistency and Limiting Distributions

[Chapter 4]({{ '/blog/2026/mathematical-statistics-chapter-4/' | relative_url }})에서 추정량과 검정통계량은 표본에 의존하는 확률변수라는 사실을 보았다. 이제 표본의 크기 자체를 증가시켜 보자. 추정량이 참값을 향해 가는 것과 그 추정량의 오차 분포가 특정 분포에 가까워지는 것은 다른 종류의 수렴이다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 321–353와 개인 학습 노트를 바탕으로 재구성하였다. 교재의 모든 주요 절을 요약하되 예제와 증명은 독립적으로 서술한다.

---

## 5.1. Convergence in Probability (확률수렴)

**Definition.** 같은 확률공간 위의 확률변수열 $$X_n$$과 확률변수 $$X$$에 대해 모든 $$\epsilon>0$$에서

$$
\lim_{n\to\infty}P(\lvert X_n-X\rvert\geq\epsilon)=0
$$

이면 $$X_n\overset P\longrightarrow X$$라 한다. 수렴하는 것은 각각의 값이 아니라 오차가 임의의 허용 범위를 넘을 확률이다.

예를 들어 $$X_n\sim N(0,1/n)$$이면 Chebyshev 부등식에 의해 $$P(\lvert X_n\rvert\geq\epsilon)\leq 1/(n\epsilon^2)$$이므로 $$X_n\overset P\longrightarrow0$$이다.

### 5.1.1. Weak Law of Large Numbers

**Theorem.** $$X_i$$가 iid이고 $$E[X_i]=\mu$$, $$\operatorname{Var}(X_i)=\sigma^2<\infty$$이면

$$
\bar X_n=\frac1n\sum_{i=1}^nX_i\overset P\longrightarrow\mu.
$$

**Proof.** 독립성에 의해 $$E[\bar X_n]=\mu$$, $$\operatorname{Var}(\bar X_n)=\sigma^2/n$$이다. 따라서

$$
P(\lvert\bar X_n-\mu\rvert\geq\epsilon)
\leq\frac{\operatorname{Var}(\bar X_n)}{\epsilon^2}
=\frac{\sigma^2}{n\epsilon^2}\longrightarrow0.
$$

이것이 유한분산을 가정한 약한 대수의 법칙(WLLN)이다. 더 일반적으로 iid와 유한한 절대 1차 적률만으로도 WLLN이 성립하지만 위 증명은 유한분산을 사용한다.

### 5.1.2. Consistent Estimator

모수 $$\theta$$를 추정하는 통계량열 $$T_n$$이

$$
T_n\overset P\longrightarrow\theta
$$

를 모든 모수값에서 만족하면 일치추정량(consistent estimator)이라 한다.

불편성은 유한 표본에서 기댓값에 관한 조건이지만 일치성은 표본 크기가 무한히 증가할 때의 조건이다. 둘은 서로를 함의하지 않는다.

**Example.** 분모가 $$n$$인 표본분산을

$$
V_n=\frac1n\sum_{i=1}^n(X_i-\bar X_n)^2
=\frac1n\sum_{i=1}^nX_i^2-\bar X_n^2
$$

라 하자. $$E[V_n]=(n-1)\sigma^2/n$$으로 편향되어 있지만, 유한한 2차 적률을 가정하면 WLLN과 연속사상정리에 의해

$$
V_n\overset P\longrightarrow E[X^2]-\mu^2=\sigma^2.
$$

반대로 비퇴화 모집단에서 $$T_n=X_1$$은 모평균에 대한 불편추정량이지만 표본 크기가 증가해도 동일한 확률변수이므로 일치추정량이 아니다.

---

## 5.2. Convergence in Distribution (분포수렴)

**Definition.** $$F_n,F$$를 각각 $$X_n,X$$의 CDF라 하자. $$F$$의 모든 연속점 $$x$$에서

$$
\lim_{n\to\infty}F_n(x)=F(x)
$$

이면 $$X_n\overset D\longrightarrow X$$라 한다. 확률수렴과 달리 동일한 확률공간에 정의되어 있을 필요가 없다.

**Example.** $$X_n=2+1/n$$은 확률 1로 정해진 값이다. 그 CDF는 $$F_n(x)=\mathbf 1_{\{x\geq2+1/n\}}$$이다. 극한 CDF $$F(x)=\mathbf 1_{\{x\geq2\}}$$의 불연속점 $$x=2$$에서는 $$F_n(2)=0\ne F(2)=1$$이지만, 그 외 모든 연속점에서 수렴한다. 따라서 $$X_n\overset D\longrightarrow2$$이다.

PMF가 각 점에서 수렴하거나 CDF가 모든 점에서 수렴해야 한다는 조건은 필요하지 않다.

### 확률수렴과 분포수렴의 관계

**Theorem.**

$$
X_n\overset P\longrightarrow X
\quad\Longrightarrow\quad
X_n\overset D\longrightarrow X.
$$

**Proof.** $$\epsilon>0$$에 대하여

$$
\begin{aligned}
F_n(x)&\leq F(x+\epsilon)+P(\lvert X_n-X\rvert\geq\epsilon),\\
F_n(x)&\geq F(x-\epsilon)-P(\lvert X_n-X\rvert\geq\epsilon).
\end{aligned}
$$

이는 $$\lvert X_n-X\rvert<\epsilon$$인 사건과 그 여사건으로 나누어 얻는다. 따라서

$$
F(x-\epsilon)\leq\liminf_n F_n(x)
\leq\limsup_n F_n(x)\leq F(x+\epsilon).
$$

$$x$$가 $$F$$의 연속점이면 $$\epsilon\downarrow0$$에서 양끝이 $$F(x)$$로 수렴한다.

**역은 일반적으로 거짓이다.** $$X\sim N(0,1)$$이고 $$X_n=-X$$라 하면 모든 $$n$$에서 $$X_n$$과 $$X$$의 분포는 동일하지만 $$P(\lvert X_n-X\rvert>\epsilon)=P(2\lvert X\rvert>\epsilon)>0$$이므로 확률수렴하지 않는다.

단, 극한이 상수 $$c$$일 경우 $$X_n\overset D\longrightarrow c$$이면 $$X_n\overset P\longrightarrow c$$이다. $$c-\epsilon,c+\epsilon$$에서의 CDF 수렴으로 바로 확인할 수 있다.

### 5.2.1. Bounded in Probability and Stochastic Order

모든 $$\epsilon>0$$에 대해 상수 $$B_\epsilon>0$$와 정수 $$N_\epsilon$$가 존재하여

$$
n\geq N_\epsilon\Longrightarrow
P(\lvert X_n\rvert>B_\epsilon)<\epsilon
$$

이면 확률적으로 유계(bounded in probability)라고 한다. 즉 $$X_n=O_p(1)$$이다.

$$X_n\overset D\longrightarrow X$$이면 $$X_n=O_p(1)$$이다. 극한분포의 양쪽 꼬리확률을 작게 하는 연속점들을 잡아 CDF 수렴을 적용하면 된다. 역은 성립하지 않는다. 예를 들어 $$X_n=(-1)^n$$은 유계이지만 단일 분포로 수렴하지 않는다.

양의 결정론적 수열 $$a_n$$에 대해

$$
Y_n=o_p(a_n)\iff Y_n/a_n\overset P\longrightarrow0,
$$

$$
Y_n=O_p(a_n)\iff Y_n/a_n=O_p(1).
$$

비율이 잘 정의되는 경우 확률적 스케일에 대해서도 같은 표기법을 사용할 수 있다.

**Theorem.** $$A_n=o_p(1), B_n=O_p(1)$$이면 $$A_nB_n=o_p(1)$$이다.

**Proof.** 임의의 $$\epsilon,\eta>0$$를 고정하자. 충분히 큰 $$M$$을 골라 큰 $$n$$에서 $$P(\lvert B_n\rvert>M)<\eta/2$$가 되게 한다. 그러면

$$
P(\lvert A_nB_n\rvert>\epsilon)
\leq P(\lvert A_n\rvert>\epsilon/M)+P(\lvert B_n\rvert>M)<\eta
$$

가 충분히 큰 $$n$$에서 성립한다.

따라서 $$X_n=o_p(Y_n)$$이고 $$Y_n=O_p(1)$$이면 (비율이 잘 정의될 때) $$X_n=o_p(1)$$이다.

### Continuous Mapping and Slutsky's Theorem

연속사상정리(continuous mapping theorem)는 연속함수 $$g$$에 대해

$$
X_n\overset P\longrightarrow X\Rightarrow g(X_n)\overset P\longrightarrow g(X),
\qquad
X_n\overset D\longrightarrow X\Rightarrow g(X_n)\overset D\longrightarrow g(X)
$$

를 보장한다. 보다 일반적으로 극한변수가 거의 확실하게 연속점에 속하면 충분하다.

Slutsky 정리는 $$X_n\overset D\longrightarrow X$$, $$Y_n\overset P\longrightarrow c$$이면

$$
X_n+Y_n\overset D\longrightarrow X+c,\qquad
X_nY_n\overset D\longrightarrow cX
$$

이며 $$c\ne0$$이면 $$X_n/Y_n\overset D\longrightarrow X/c$$임을 보장한다. 두 확률변수열이 서로 독립일 필요는 없다. 미지의 분산을 일치추정량으로 대체하여 점근분포를 구할 때 특히 유용하다.

### 5.2.2. Delta Method

$$\sqrt n(T_n-\theta)\overset D\longrightarrow N(0,v)$$이고 $$g$$가 $$\theta$$에서 미분 가능하면 Taylor 전개와 Slutsky 정리에 의해

$$
\sqrt n(g(T_n)-g(\theta))\overset D\longrightarrow N(0,[g'(\theta)]^2v).
$$

예를 들어 Bernoulli 비율의 logit 변환은 $$g'(p)=1/[p(1-p)]$$이므로 점근분산은 $$1/[p(1-p)]$$이다. 도함수가 0이면 일차 근사는 퇴화하므로 고차 전개가 필요할 수 있다.

### 5.2.3. Moment Generating Function Technique (적률생성함수)

$$M_X(t)=E[e^{tX}]$$라 하자. 모든 $$M_{X_n}$$이 0의 공통 열린 근방에서 존재하고, 그 근방에서 극한분포의 MGF $$M_X$$로 점별 수렴하면 $$X_n\overset D\longrightarrow X$$이다.

**Example: Binomial to Poisson.** $$Y_n\sim\operatorname{Bin}(n,\lambda/n)$$이고 $$\lambda>0$$가 고정되어 있다면

$$
M_{Y_n}(t)=\left(1+\frac{\lambda(e^t-1)}n\right)^n
\longrightarrow\exp(\lambda(e^t-1)).
$$

우변은 $$\operatorname{Poisson}(\lambda)$$의 MGF이므로 $$Y_n\overset D\longrightarrow\operatorname{Poisson}(\lambda)$$이다.

MGF는 모든 분포에서 존재하지 않는다. 특성함수 $$\varphi_X(t)=E[e^{itX}]$$는 항상 존재하며, Lévy 연속성 정리를 통해 더 일반적인 분포수렴을 증명할 수 있다.

---

---

## 5.3. Central Limit Theorem (중심극한정리)

**Theorem.** $$X_i$$가 iid이고 $$E[X_i]=\mu$$, $$0<\sigma^2=\operatorname{Var}(X_i)<\infty$$이면

$$
\boxed{
Z_n=\frac{\sum_{i=1}^nX_i-n\mu}{\sigma\sqrt n}
=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}
\overset D\longrightarrow N(0,1).
}
$$

WLLN이 표본평균의 극한값을 알려준다면 CLT는 그 극한값 주변의 오차가 어떤 분포를 갖는지 알려준다.

### 5.3.1. Proof using MGF

0의 근방에서 MGF가 존재한다고 추가로 가정한다. $$W=X-\mu$$의 MGF를 $$m(t)=E[e^{tW}]$$라 두면

$$
m(0)=1,\qquad m'(0)=0,\qquad m''(0)=\sigma^2.
$$

Taylor 전개에 의해

$$
m(t)=1+\frac{\sigma^2t^2}{2}+o(t^2).
$$

독립성에 의해

$$
\begin{aligned}
M_{Z_n}(t)
&=\left[m\left(\frac{t}{\sigma\sqrt n}\right)\right]^n\\
&=\left[1+\frac{t^2}{2n}+o(n^{-1})\right]^n\\
&\longrightarrow e^{t^2/2}.
\end{aligned}
$$

마지막 값은 표준정규분포의 MGF이다. 따라서 분포수렴이 성립한다.

### 5.3.2. Proof with characteristic functions

유한분산만 가정하는 일반적인 경우에는 중심화된 변수의 특성함수를 사용한다. Taylor 전개와 지배수렴에 의해

$$
\varphi_W(t)=1-\frac{\sigma^2t^2}{2}+o(t^2).
$$

그러므로

$$
\varphi_{Z_n}(t)
=\left[1-\frac{t^2}{2n}+o(n^{-1})\right]^n
\longrightarrow e^{-t^2/2}.
$$

이는 표준정규분포의 특성함수이며 0에서 연속이므로 Lévy 연속성 정리에 의해 일반적인 CLT가 성립한다.

### 5.3.3. Applications

CLT로부터 $$\bar X_n=\mu+O_p(n^{-1/2})$$임을 알 수 있다. 유한분산의 iid 표본에서는 $$S_n\overset P\longrightarrow\sigma$$이므로 Slutsky 정리에 의해

$$
\frac{\sqrt n(\bar X_n-\mu)}{S_n}
\overset D\longrightarrow N(0,1).
$$

따라서 모분산을 모를 때도 큰 표본에서는 $$\bar X_n\pm z_{1-\alpha/2}S_n/\sqrt n$$으로 근사 신뢰구간을 구성할 수 있다.

또한 $$X_i\sim\operatorname{Bernoulli}(p)$$이면 $$\hat p=\bar X_n$$에 대해

$$
\sqrt n(\hat p-p)\overset D\longrightarrow N(0,p(1-p)).
$$

$$p$$가 0이나 1에 가깝거나 표본이 작은 경우 정규근사의 정확도가 낮을 수 있음에 유의한다.

---


## 5.4. Extensions to Multivariate Distributions

확률벡터의 확률수렴은 각 성분의 확률수렴과 동치이다. iid $$\mathbf X_i$$의 평균벡터가 $$\boldsymbol\mu$$이고 공분산이 $$\Sigma$$이면

$$
\bar{\mathbf X}_n\overset P\longrightarrow\boldsymbol\mu,\qquad
\sqrt n(\bar{\mathbf X}_n-\boldsymbol\mu)\overset D\longrightarrow N_p(0,\Sigma).
$$

임의의 고정 벡터 $$a$$에 대해 $$a^\top\mathbf X_i$$에 일변량 CLT를 적용하고 Cramér–Wold 정리를 이용하면 다변량 CLT를 얻는다. 성분별 분포수렴만으로 공동 분포수렴을 보장할 수는 없다. 미분 가능한 벡터함수 $$g:\mathbb R^p\to\mathbb R^q$$에 대해 Jacobian $$J_g$$를 사용하면 다변량 delta method는

$$
\sqrt n(g(\bar{\mathbf X}_n)-g(\boldsymbol\mu))
\overset D\longrightarrow N_q(0,J_g\Sigma J_g^\top).
$$

---

## Summary

- 확률수렴은 확률변수 사이의 오차가 작아지는 것을 의미한다.
- 분포수렴은 CDF가 극한 CDF의 연속점에서 수렴하는 것이다.
- WLLN은 일치성을, CLT는 오차의 점근분포를 제공한다.
- 확률적 차수와 Slutsky 정리는 추정량의 점근전개를 다루기 위한 도구이다.

다음 글에서는 이 도구들을 이용하여 최대우도추정량의 일치성과 점근정규성을 설명한다.

[이전: Chapter 4]({{ '/blog/2026/mathematical-statistics-chapter-4/' | relative_url }}) · [다음: Chapter 6]({{ '/blog/2026/mathematical-statistics-chapter-6/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 321–353. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
