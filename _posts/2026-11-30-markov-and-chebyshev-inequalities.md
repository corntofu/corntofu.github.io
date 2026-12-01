---
layout: post
title: "마르코프 부등식과 체비쇼프 부등식 (Markov and Chebyshev Inequalities)"
date: 2026-11-30 22:16:00 +0900
description: "기댓값과 분산만으로 꼬리확률을 제한하는 원리, 지시함수를 이용한 증명, 등호 조건, 약한 대수의 법칙 및 Chernoff bound와의 관계"
tags: [math, probability, statistics, mathematical-statistics]
categories: [mathematics]
math: true
toc:
  sidebar: left
---

# Markov and Chebyshev Inequalities

확률변수의 분포를 정확히 알지 못하더라도 기댓값이나 분산을 알고 있다면 극단적인 사건의 확률을 제한할 수 있다. 마르코프 부등식(Markov's inequality)과 체비쇼프 부등식(Chebyshev's inequality)은 이러한 distribution-free tail bound의 가장 기본적인 예이다.

두 부등식의 공통 원리는 사건의 지시함수(indicator function)를 적절한 비음수 확률변수로 위에서 제한한 후 기댓값을 취하는 것이다. 이 관점에서 약한 대수의 법칙까지 유도해 보자.

---

## 1. Indicator Function and Probability

확률공간 $$(\Omega,\mathcal F,P)$$의 사건 $$A\in\mathcal F$$에 대해

$$
\mathbf 1_A(\omega)=
\begin{cases}
1,&\omega\in A,\\
0,&\omega\notin A
\end{cases}
$$

라고 정의하면

$$
E[\mathbf 1_A]=P(A).
$$

따라서 어떤 비음수 확률변수 $$Y$$가 모든 결과에서 (또는 거의 확실하게) $$\mathbf 1_A\le Y$$를 만족한다면 기댓값의 단조성으로

$$
P(A)\le E[Y]
$$

를 얻는다. 확률에 관한 문제를 적절한 함수의 기댓값에 관한 문제로 변환하는 것이다.

---

## 2. Markov's Inequality

**Theorem.** $$X\ge0$$ almost surely이고 $$E[X]<\infty$$라고 하자. 모든 $$a>0$$에 대해

$$
\boxed{P(X\ge a)\le\frac{E[X]}a.}
$$

### 2.1. Proof

모든 결과에 대해

$$
X\ge a\mathbf1_{\{X\ge a\}}
$$

이다. 실제로 $$X\ge a$$이면 우변은 $$a$$이고, 그렇지 않으면 우변은 0이다. 양변에 기댓값을 취하면

$$
E[X]\ge aE[\mathbf1_{\{X\ge a\}}]=aP(X\ge a).
$$

$$a>0$$이므로 양변을 $$a$$로 나누면 증명이 끝난다.

### 2.2. Interpretation and Sharpness

기댓값은 큰 값이 등장할 수 있는 확률에 일종의 예산을 부과한다. 예를 들어 확률변수가 100 이상인 사건은 그 자체만으로 전체 기댓값에 최소한 $$100P(X\ge100)$$을 기여한다.

$$E[X]=10$$인 비음수 확률변수라면 $$P(X\ge100)\le0.1$$이다. 이는 실제 확률이 10%라는 뜻이 아니라 10%를 넘을 수 없다는 의미이다.

$$0\le m\le a$$일 때 다음 두 점 분포를 생각하자.

$$
P(X=a)=\frac ma,\qquad P(X=0)=1-\frac ma.
$$

그러면 $$E[X]=m$$이고 $$P(X\ge a)=m/a$$이다. 즉 평균과 비음수 조건만 주어지면 이 상한은 일반적으로 개선할 수 없다. 정확히는 $$\min\{1,E[X]/a\}$$가 자연스러운 상한이다.

$$P(X\ge a)=E[X]/a$$가 성립할 필요충분조건은 $$X\in\{0,a\}$$ almost surely이다. 이는 증명에서 사용한 비음수 차 $$X-a\mathbf1_{\{X\ge a\}}$$의 기댓값이 0일 조건으로 확인할 수 있다.

### 2.3. Generalized Markov Inequality

실수값 확률변수 $$X$$에 대해 $$\lvert X\rvert^p$$는 비음수이다. $$p>0$$이고 $$E[\lvert X\rvert^p]<\infty$$라면

$$
\boxed{P(|X|\ge a)\le\frac{E[|X|^p]}{a^p}.}
$$

보다 일반적으로 비음수 비감소함수 $$g$$와 $$g(a)>0$$에 대해

$$
P(X\ge a)\le \frac{E[g(X)]}{g(a)}
$$

이다(해당 기댓값이 존재한다고 가정한다). $$g$$가 엄격히 증가할 필요는 없다. 이 함수의 선택이 체비쇼프 부등식과 지수적 꼬리 상한의 차이를 만든다.

---

## 3. Chebyshev's Inequality

**Theorem.** $$E[X]=\mu$$이고 $$\operatorname{Var}(X)=\sigma^2<\infty$$라면 모든 $$\epsilon>0$$에 대해

$$
\boxed{P(|X-\mu|\ge\epsilon)\le\frac{\sigma^2}{\epsilon^2}.}
$$

### 3.1. Proof

$$Y=(X-\mu)^2$$는 항상 비음수이며 $$E[Y]=\sigma^2$$이다. 마르코프 부등식을 $$Y$$와 임계값 $$\epsilon^2$$에 적용한다.

$$
\begin{aligned}
P(|X-\mu|\ge\epsilon)
&=P((X-\mu)^2\ge\epsilon^2)\\
&\le\frac{E[(X-\mu)^2]}{\epsilon^2}\\
&=\frac{\sigma^2}{\epsilon^2}.
\end{aligned}
$$

결국 체비쇼프 부등식은 중심화한 확률변수의 제곱에 대한 마르코프 부등식이다. 정규성, 대칭성, 독립성은 이 정리 자체의 가정이 아니다.

### 3.2. Standard Deviation Form

$$\sigma>0$$이고 $$k>0$$에 대해 $$\epsilon=k\sigma$$를 대입하면

$$
P(|X-\mu|\ge k\sigma)\le\frac1{k^2},
\qquad P(|X-\mu|<k\sigma)\ge1-\frac1{k^2}.
$$

| Distance | Maximum outside probability | Minimum inside probability |
| --- | ---: | ---: |
| 2 standard deviations | 25% | 75% |
| 3 standard deviations | 11.11% | 88.89% |
| 4 standard deviations | 6.25% | 93.75% |

정규분포의 68–95–99.7 규칙과 달리 이 상한은 유한분산을 가진 모든 분포에 적용할 수 있다. 그 일반성 때문에 특정 분포에 대해서는 상당히 느슨할 수 있다.

예를 들어 $$X\sim N(0,1)$$에서 $$P(\lvert X\rvert\ge3)\approx0.00270$$이지만 체비쇼프 부등식의 상한은 $$1/9\approx0.1111$$이다.

### 3.3. Equality Case

$$k\ge1$$이고 $$\sigma>0$$라고 하자. 다음 분포에서는

$$
P(X=\mu-k\sigma)=P(X=\mu+k\sigma)=\frac1{2k^2},
\qquad P(X=\mu)=1-\frac1{k^2}.
$$

직접 계산하면 평균은 $$\mu$$, 분산은 $$\sigma^2$$이며

$$
P(|X-\mu|\ge k\sigma)=\frac1{k^2}.
$$

따라서 평균과 분산 외에 아무런 정보를 가정하지 않을 때 이 상한은 실제로 달성된다. 반대로 등호가 성립하면 마르코프 부등식의 등호 조건에 따라 $$X-\mu$$는 거의 확실하게 $$0,\pm k\sigma$$ 중 하나이고, 평균과 분산 조건이 위 확률을 결정한다.

---

## 4. Weak Law of Large Numbers (WLLN)

$$X_1,\ldots,X_n$$이 iid이고 공통 평균과 분산이 각각 $$\mu,\sigma^2<\infty$$라고 하자.

$$
\bar X_n=\frac1n\sum_{i=1}^nX_i.
$$

기댓값의 선형성에 의해

$$
E[\bar X_n]=\mu.
$$

독립성으로 교차 공분산이 0이므로

$$
\operatorname{Var}(\bar X_n)
=\frac1{n^2}\sum_{i=1}^n\operatorname{Var}(X_i)
=\frac{\sigma^2}{n}.
$$

체비쇼프 부등식에 의해 임의의 $$\epsilon>0$$에 대해

$$
\boxed{
P(|\bar X_n-\mu|\ge\epsilon)
\le\frac{\sigma^2}{n\epsilon^2}
\longrightarrow0.
}
$$

따라서 $$\bar X_n\overset P\longrightarrow\mu$$이다. 표본평균이 모집단 평균의 일치추정량이라는 사실도 동시에 얻는다. 이 증명은 유한분산과 독립성(사실 쌍별 무상관이면 충분)을 사용한다. iid의 약한 대수의 법칙은 더 일반적으로 유한한 절대 1차 적률만으로도 성립하지만, 그 경우 이 유한분산 증명을 그대로 적용할 수 없다.

### 4.1. Sample Size Guarantee

오차가 $$\epsilon$$ 이상일 확률을 $$\delta$$ 이하로 제한하려면

$$
n\ge\frac{\sigma^2}{\delta\epsilon^2}
$$

이면 충분하다. 이는 필요한 표본 수의 보수적인 충분조건이지 정확한 최소 표본 수는 아니다.

Bernoulli 표본에서는 $$\sigma^2=p(1-p)\le1/4$$이므로

$$
P(|\hat p-p|\ge\epsilon)\le\frac1{4n\epsilon^2}.
$$

예를 들어 오차 0.05, 실패확률 0.05를 목표로 하면 $$n\ge2000$$이면 이 부등식만으로 보장할 수 있다. 실제로 더 적은 표본으로도 목표를 달성할 수 있지만, 그것은 더 강한 분포 정보나 꼬리 상한이 필요하다.

자세한 수렴 개념은 [수리통계학 5장 — Consistency and Limiting Distributions]({{ '/blog/2026/mathematical-statistics-chapter-5/' | relative_url }})을 참고한다.

---

## 5. Further Extensions

### 5.1. Cantelli's Inequality (One-sided Chebyshev)

체비쇼프 부등식은 양쪽 꼬리를 함께 제한한다. 한쪽 꼬리만 필요할 경우 $$Y=X-\mu$$, $$a>0$$, $$t\ge0$$에 대해

$$
P(Y\ge a)\le P((Y+t)^2\ge(a+t)^2)
\le\frac{\sigma^2+t^2}{(a+t)^2}.
$$

우변을 최소화하는 $$t=\sigma^2/a$$를 대입하면

$$
\boxed{P(X-\mu\ge a)\le\frac{\sigma^2}{\sigma^2+a^2}.}
$$

왼쪽 꼬리에도 $$-Y$$를 사용해 같은 결과를 얻는다. 분산만 사용하는 양측 체비쇼프 상한보다 한쪽 꼬리에서 더 강하다.

### 5.2. Chernoff Bound (Exponential Markov)

적률생성함수 $$M_X(t)=E[e^{tX}]$$가 어떤 $$t>0$$에서 유한하다면 마르코프 부등식으로

$$
P(X\ge a)
=P(e^{tX}\ge e^{ta})
\le e^{-ta}M_X(t).
$$

따라서

$$
P(X\ge a)\le
\inf_{t>0:\ M_X(t)<\infty}e^{-ta}M_X(t).
$$

예를 들어 $$Z\sim N(0,1)$$에서 $$M_Z(t)=e^{t^2/2}$$이므로 $$a>0$$에 대해 $$t=a$$를 선택하면

$$
P(Z\ge a)\le e^{-a^2/2},\qquad
P(|Z|\ge a)\le2e^{-a^2/2}.
$$

이는 지수적 꼬리 상한의 예이다. 하지만 유한분산만으로 MGF의 존재가 보장되지는 않는다. 각 부등식은 사용 가능한 적률과 분포 가정에 맞추어 선택해야 한다.

---

## Summary

| Inequality | Required information | Bound |
| --- | --- | --- |
| Markov | Nonnegative X, finite mean | $$P(X\ge a)\le E[X]/a$$ |
| Chebyshev | Finite variance | $$P(\lvert X-\mu\rvert\ge a)\le\sigma^2/a^2$$ |
| Cantelli | Finite variance, one-sided event | $$P(X-\mu\ge a)\le\sigma^2/(\sigma^2+a^2)$$ |
| Chernoff | Finite exponential moment | $$P(X\ge a)\le e^{-ta}M_X(t)$$ |

핵심은 꼬리 사건의 지시함수를 비음수 함수로 상계한 뒤 기댓값을 취하는 것이다. 마르코프에서 제곱함수를 선택하면 체비쇼프, 지수함수를 선택하면 Chernoff 방식이 나온다. 분포의 적은 정보만으로 보편적인 보장을 얻는 대신 상한이 느슨할 수 있다는 점을 기억하자.

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, Section 1.10 and Chapter 5.
- [Stanford — The Markov and Chebyshev Inequalities](https://theory.stanford.edu/~blynn/pr/markov.html)
- [University of Washington — Expectation and Basic Asymptotic Theories](https://faculty.washington.edu/yenchic/20A_stat512/Lec3_Expectation.html)
- [Carnegie Mellon University — Deviation Bounds I](https://www.stat.cmu.edu/~cshalizi/sml/21/lectures/05/lecture-05.html)
