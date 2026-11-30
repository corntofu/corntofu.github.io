---
layout: post
title: "수리통계학 4장 - 기초 통계적 추론 (Some Elementary Statistical Inferences)"
date: 2026-11-30 22:14:00 +0900
description: "표본과 통계량, 신뢰구간, 순서통계량, 가설검정, 카이제곱 검정, Monte Carlo"
tags: [math, statistics, mathematical-statistics]
categories: [mathematics]
toc:
  sidebar: left
---

# 4. Some Elementary Statistical Inferences

확률론에서는 분포를 알 때 관측값의 성질을 연구한다. 통계학에서는 반대로 관측값으로부터 미지의 분포 혹은 모수를 추론한다. 이 장의 세 가지 질문은 무엇으로 추정할 것인가, 추정의 불확실성을 어떻게 표현할 것인가, 가설과 데이터가 얼마나 양립하는가이다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 225–319와 개인 학습 노트를 바탕으로 재구성하였다. 교재의 모든 주요 절을 요약하되 예제와 증명은 독립적으로 서술한다.

---

## 4.1. Sampling and Statistics

분포의 형태 자체가 미지인 경우와 분포족은 알려져 있지만 모수 $$\theta\in\Omega$$가 미지인 경우를 구분한다. 후자의 모수적 통계학에서는 $$f(x;\theta)$$ 또는 $$p(x;\theta)$$로 모델을 표현한다.

**Definition.** 동일한 분포를 따르며 서로 독립인 확률변수 $$X_1,\ldots,X_n$$을 크기 $$n$$의 random sample이라 한다. 결합 밀도 또는 질량함수는

$$
f_\theta(\mathbf x)=\prod_{i=1}^n f(x_i;\theta).
$$

**Statistic.** 통계량 $$T=T(X_1,\ldots,X_n)$$은 미지의 모수를 직접 사용하지 않는 표본의 함수이다. 관측 전에는 확률변수이고 관측 후에는 구체적인 수치가 된다.

### 4.1.1. Point Estimators

$$T$$를 모수 $$\theta$$의 점추정량으로 사용한다고 하자. 모든 $$\theta\in\Omega$$에 대하여 $$E_\theta[T]=\theta$$이면 불편추정량(unbiased estimator)이다.

표본평균과 표본분산을 생각해 보자.

$$
\bar X=\frac1n\sum_{i=1}^nX_i,\qquad
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\bar X)^2.
$$

모평균이 $$\mu$$, 모분산이 $$\sigma^2<\infty$$이면 독립성에 의해

$$
E[\bar X]=\mu,\qquad \operatorname{Var}(\bar X)=\frac{\sigma^2}{n}.
$$

또한

$$
\sum_i(X_i-\bar X)^2
=\sum_i(X_i-\mu)^2-n(\bar X-\mu)^2
$$

이므로 기댓값은 $$(n-1)\sigma^2$$이다. 따라서 $$E[S^2]=\sigma^2$$이다. 분모가 $$n$$인 분산 추정량의 기댓값은 $$(n-1)\sigma^2/n$$이다(교재 p. 229의 오기는 공식 정오표에서 수정되었다). 따라서 편향이 있지만, 뒤에서 볼 것처럼 일치추정량일 수 있다.

---


### 4.1.2. Histogram Estimates of PMFs and PDFs

이산형에서는 $$\hat p(x)=n^{-1}\sum_i\mathbf1_{\{X_i=x\}}$$로 질량함수를 추정한다. 연속형에서 구간 $$B_j$$의 폭이 $$h_j$$이고 도수가 $$N_j$$이면 히스토그램 밀도는 $$\hat f(x)=N_j/(nh_j)$$이다. 막대의 넓이 합은 1이다. 구간을 지나치게 좁히면 분산이 커지고 넓히면 세부 구조가 사라진다.

---

## 4.2. Confidence Intervals (신뢰구간)

**Definition.** 통계량 $$L(\mathbf X),U(\mathbf X)$$가

$$
P_\theta(L(\mathbf X)\leq\theta\leq U(\mathbf X))=1-\alpha
$$

를 만족하면 정확한 신뢰수준 $$1-\alpha$$의 신뢰구간이라고 한다. 이산 모형 등에서는 포함 확률이 적어도 $$1-\alpha$$인 구간도 사용한다.

여기서 확률의 대상은 고정된 모수 자체가 아니라 표본에 따라 달라지는 구간이다. 95% 신뢰구간이란 같은 절차로 반복하여 구간을 구성하면 그중 95%가 참모수를 포함한다는 뜻이다.

### Pivot과 평균의 신뢰구간

$$X_i\sim N(\mu,\sigma^2)$$이고 $$\sigma$$가 알려져 있으면

$$
Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1).
$$

$$z_p=\Phi^{-1}(p)$$라 정의하면

$$
P\left(-z_{1-\alpha/2}\leq Z\leq z_{1-\alpha/2}\right)=1-\alpha.
$$

부등식을 $$\mu$$에 대해 풀면

$$
\boxed{\bar X\pm z_{1-\alpha/2}\frac{\sigma}{\sqrt n}}
$$

을 얻는다. 예를 들어 $$n=100,\bar x=10,\sigma=2$$이면 95% 구간은 $$10\pm1.96(0.2)=[9.608,10.392]$$이다.

정규모집단에서 분산이 미지라면

$$
T=\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1},\qquad
\bar X\pm t_{n-1,1-\alpha/2}\frac{S}{\sqrt n}.
$$

정규모집단이 아니더라도 유한한 양의 분산을 가진 iid 표본이면 중심극한정리로 표본평균의 표준화가 점근적으로 표준정규분포에 수렴한다. 이때 위의 정규 근사 구간은 일반적으로 유한 표본에서 정확하지 않다.

---


### 4.2.1. Confidence Intervals for Difference in Means

독립 정규 표본에서 공통 분산을 가정하면 $$S_p^2=[(n_1-1)S_1^2+(n_2-1)S_2^2]/(n_1+n_2-2)$$이고 평균차 신뢰구간은

$$
\bar X-\bar Y\pm t_{n_1+n_2-2,1-\alpha/2} S_p\sqrt{1/n_1+1/n_2}.
$$

등분산을 가정하지 않을 때에는 Welch 근사를 사용할 수 있다. ### 4.2.2. Confidence Interval for Difference in Proportions

독립 이항 표본의 비율차는 큰 표본에서

$$
\hat p_1-\hat p_2\pm z_{1-\alpha/2}
\sqrt{\frac{\hat p_1(1-\hat p_1)}{n_1}+\frac{\hat p_2(1-\hat p_2)}{n_2}}.
$$

## 4.3. Confidence Intervals for Parameters of Discrete Distributions

이산분포의 경우 꼬리확률을 역으로 풀어 정확한 또는 보수적인 구간을 구성한다. 예를 들어 $$Y\sim\operatorname{Bin}(n,p)$$이고 관측값이 $$y$$라면 Clopper–Pearson 구간은 $$P_{p_L}(Y\ge y)=\alpha/2$$, $$P_{p_U}(Y\le y)=\alpha/2$$의 해로 정한다(경계 $$y=0,n$$에서는 각각 0, 1을 사용). Poisson 합 $$Y\sim\operatorname{Pois}(n\lambda)$$에 대해서는

$$
\left[\frac{\chi^2_{2y,\alpha/2}}{2n},\frac{\chi^2_{2(y+1),1-\alpha/2}}{2n}\right]
$$

이고 $$y=0$$이면 하한은 0이다. 여기서 카이제곱 첨자는 자유도와 하측 분위수이다.

---

## 4.4. Order Statistics (순서통계량)

표본을 오름차순으로 정렬한 $$X_{(1)}\leq\cdots\leq X_{(n)}$$을 순서통계량이라 한다. 연속분포에서는 동점이 발생할 확률이 0이다.

**Theorem.** 공통 밀도 $$f$$와 지지집합 $$(a,b)$$를 가진 연속 iid 표본에 대해

$$
g(y_1,\ldots,y_n)=
\begin{cases}
n!\prod_{i=1}^n f(y_i),&a<y_1<\cdots<y_n<b,\\
0,&\text{otherwise}.
\end{cases}
$$

**Proof.** 정렬된 한 점에 대응하는 원래 표본은 $$n!$$개의 순열이다. 각 순열은 절댓값이 1인 Jacobian을 가지며, iid이므로 결합밀도는 순열에 따라 달라지지 않는다. 따라서 모든 경우의 밀도를 합하면 위의 식을 얻는다.

$$k$$번째 순서통계량의 주변밀도는

$$
f_{X_{(k)}}(y)=
\frac{n!}{(k-1)!(n-k)!}
F(y)^{k-1}[1-F(y)]^{n-k}f(y).
$$

이는 $$k-1$$개가 $$y$$보다 작고, 하나가 $$[y,y+dy]$$에 있으며, 나머지가 $$y$$보다 큰 경우의 수를 센 결과이다.

특히 최댓값 $$M=X_{(n)}$$은

$$
P(M\leq y)=F(y)^n.
$$

예를 들어 $$X_i\sim U(0,\theta)$$이면 $$0<y<\theta$$에서 $$f_M(y)=ny^{n-1}/\theta^n$$이고 $$E[M]=n\theta/(n+1)$$이다. 이 결과는 Chapter 7의 충분통계량 및 MVUE에서 다시 등장한다.

### 4.4.1. Quantiles

$$p\in(0,1)$$에 대해 $$\xi_p=F^{-1}(p)=\inf\{x:F(x)\geq p\}$$를 $$p$$-분위수라 한다. $$p=0.5$$이면 중앙값이다. 일반화된 역함수를 사용하면 CDF가 엄격히 증가하지 않아도 정의할 수 있다.

---


### 4.4.2. Confidence Intervals for Quantiles

연속 CDF에서 $$F(\xi_p)=p$$이고 $$B=\#\{X_i<\xi_p\}\sim\operatorname{Bin}(n,p)$$이다. 그러므로

$$
P(X_{(r)}<\xi_p<X_{(s)})=P(r\le B\le s-1).
$$

이항확률로 $$r,s$$를 고르면 모집단 밀도의 형태를 몰라도 분위수의 신뢰구간을 구성할 수 있다.

---

## 4.5. Introduction to Hypothesis Testing

모수공간을 서로 겹치지 않는 $$\Omega_0,\Omega_1$$로 나누고

$$
H_0:\theta\in\Omega_0,\qquad H_1:\theta\in\Omega_1
$$

을 각각 귀무가설과 대립가설이라 한다. 관측값이 기각역 $$C$$에 속하면 $$H_0$$를 기각한다.

| 결정 | 귀무가설이 참 | 대립가설이 참 |
| --- | --- | --- |
| 귀무가설 기각 | Type I error | 올바른 결정 |
| 귀무가설 기각 실패 | 올바른 결정 | Type II error |

검정의 크기(size)와 검정력 함수(power function)는

$$
\alpha=\sup_{\theta\in\Omega_0}P_\theta(\mathbf X\in C),\qquad
\pi(\theta)=P_\theta(\mathbf X\in C).
$$

대립가설 아래의 제2종 오류 확률은 $$\beta(\theta)=1-\pi(\theta)$$이다. 유의수준을 제한하면서 검정력을 높이는 것이 검정 설계의 목표이다.

**Example.** 두 조건에서 동일한 대상의 측정값을 짝지어 $$D_i=X_i-Y_i$$를 만든다. 차이가 정규분포를 따르는 독립 표본이라고 가정하면

$$
H_0:\mu_D=0,\qquad H_1:\mu_D\ne0,\qquad
T=\frac{\bar D}{S_D/\sqrt n}.
$$

귀무가설 아래 $$T\sim t_{n-1}$$이므로 $$\lvert T\rvert>t_{n-1,1-\alpha/2}$$일 때 기각한다.

---

## 4.6. Additional Comments About Statistical Tests

### 4.6.1. Observed Significance Level, p-value

p-value는 귀무가설 아래에서 관측된 검정통계량과 같거나 더 극단적인 결과를 얻을 확률이다(극단성은 대립가설에 따라 정한다).

위의 양측 t 검정에서 관측값이 $$t_{\rm obs}$$이면

$$
p=2[1-F_{t_{n-1}}(\lvert t_{\rm obs}\rvert)].
$$

상측 단측 검정이면 $$p=1-F_{t_{n-1}}(t_{\rm obs})$$이다. $$p\leq\alpha$$이면 해당 유의수준에서 기각한다. p-value는 귀무가설이 참일 확률이 아니다. 기각 실패 또한 귀무가설을 증명하지 않는다.

이산 검정에서는 정확한 크기 $$\alpha$$를 맞추기 위해 경계에서 무작위화할 수 있지만, 동일 데이터에 대해 동일 결론을 원하는 실무에서는 보수적인 비무작위 검정을 흔히 사용한다.

---

## 4.7. Chi-Square Tests

독립인 표준정규변수 $$Z_1,\ldots,Z_\nu$$의 제곱합

$$
Q=\sum_{i=1}^\nu Z_i^2\sim\chi^2_\nu
$$

이 카이제곱분포의 정의이다. 정규변수의 결합밀도 자체가 카이제곱분포인 것은 아니다.

### 4.7.1. Pearson 적합도 검정

$$k$$개 범주에 대한 관측도수를 $$O_i$$, 귀무가설의 확률을 $$p_i>0$$, 기대도수를 $$E_i=np_i$$라 하자. Pearson 통계량은

$$
Q=\sum_{i=1}^k\frac{(O_i-E_i)^2}{E_i}.
$$

확률들이 사전에 지정되고 $$n\to\infty$$이면 $$Q\overset D\longrightarrow\chi^2_{k-1}$$이다. 자유도가 하나 줄어드는 이유는 $$\sum_i O_i=n$$이라는 제약 때문이다. 모수를 자료로부터 적절히 추정하는 정칙 모형에서는 추정한 독립 모수의 수만큼 자유도가 더 줄어든다.

두 범주일 때 $$O_1\sim\operatorname{Bin}(n,p)$$이고 $$O_2=n-O_1$$이므로

$$
Q=\frac{(O_1-np)^2}{np}+\frac{(O_2-n(1-p))^2}{n(1-p)}
=\left(\frac{O_1-np}{\sqrt{np(1-p)}}\right)^2.
$$

CLT에 의해 괄호 안은 표준정규분포로, 제곱은 자유도 1인 카이제곱분포로 수렴한다.

예를 들어 공정한 동전을 100번 던져 앞면 60번, 뒷면 40번이 나오면 $$Q=4$$이고 점근적 p-value는 약 0.0455이다. 기대도수가 너무 작을 때는 카이제곱 근사 대신 정확검정이나 시뮬레이션을 고려한다.

---

### 4.7.2. Independence in Contingency Tables

두 범주형 변수의 분할표에서 관측도수 $$O_{ij}$$와 행·열 합계 $$O_{i\cdot},O_{\cdot j}$$를 생각하자. 독립성 가설 아래의 추정 기대도수는 $$E_{ij}=O_{i\cdot}O_{\cdot j}/n$$이며

$$
Q=\sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}\overset D\longrightarrow \chi^2_{(r-1)(c-1)}
$$

이다. 모든 셀의 참확률이 양수이고 표본 크기가 충분히 크다는 정칙 조건에서 성립한다.

---

## 4.8. The Method of Monte Carlo

### Inverse Transform Sampling

**Theorem.** $$U\sim U(0,1)$$이고 $$F$$가 CDF이면 일반화된 역함수 $$X=F^{-1}(U)$$는 CDF $$F$$를 갖는다.

**Proof.**

$$
P(X\leq x)=P(F^{-1}(U)\leq x)=P(U\leq F(x))=F(x).
$$

예를 들어 지수분포 $$F(x)=1-e^{-\lambda x}$$를 역으로 풀면

$$
X=-\frac{\log(1-U)}{\lambda}
$$

이다. 균등난수만으로 원하는 분포에서 표본을 얻을 수 있다.

### Monte Carlo Integration

$$X_i$$가 iid이고 $$E[\lvert h(X)\rvert]<\infty$$이면 대수의 법칙에 의해

$$
\hat I_n=\frac1n\sum_{i=1}^n h(X_i)\longrightarrow E[h(X)].
$$

유한분산에서는 표준오차가 $$\sqrt{\operatorname{Var}(h(X))/n}$$이므로 오차는 대략 $$n^{-1/2}$$의 속도로 감소한다. 표준오차를 절반으로 줄이려면 표본을 네 배로 늘려야 한다.

아래 코드는 $$\int_0^1 e^{-x^2}\,dx$$를 추정하는 예제이다.

~~~python
import numpy as np

rng = np.random.default_rng(42)
x = rng.uniform(0, 1, size=100_000)
y = np.exp(-x**2)
estimate = y.mean()
se = y.std(ddof=1) / np.sqrt(len(y))
print(estimate, (estimate - 1.96 * se, estimate + 1.96 * se))
~~~

---


### 4.8.1. Accept–Reject Generation

목표밀도 $$f$$와 쉽게 생성 가능한 제안밀도 $$g$$에 대해 $$f(x)\le Mg(x)$$인 상수 $$M$$을 찾는다. $$Y\sim g$$와 독립인 $$U\sim U(0,1)$$를 생성해 $$U\le f(Y)/(Mg(Y))$$일 때만 채택한다. 채택 확률은 $$1/M$$이고 채택된 값의 밀도는 $$f$$이다.

## 4.9. Bootstrap Procedures

경험분포에서 원래 표본과 동일한 크기의 표본을 복원추출하여 통계량 $$T_b^*$$를 계산한다. 이 과정을 $$B$$번 반복한다. Percentile bootstrap 구간은 $$T_b^*$$의 경험적 $$\alpha/2,1-\alpha/2$$ 분위수이다. Bootstrap 검정은 귀무가설을 만족하도록 재표집 분포를 구성한 뒤 관측된 통계량 이상으로 극단적인 반복값의 비율로 p-value를 근사한다. 원자료를 그대로 재표집한다고 항상 올바른 귀무분포를 얻는 것은 아니다.

## 4.10. Tolerance Limits for Distributions

신뢰구간은 모수, 허용구간(tolerance interval)은 모집단 분포의 일정 비율을 포함하는 것이 목표이다. 연속분포에서 $$F(X_{(s)})-F(X_{(r)})\sim\operatorname{Beta}(s-r,n+1-s+r)$$이다. 따라서 목표 포함비율 $$p$$와 신뢰수준 $$1-\alpha$$에 대해 $$P(F(X_{(s)})-F(X_{(r)})\ge p)\ge1-\alpha$$가 되게 순서통계량을 선택한다. 두 구간의 확률적 의미는 서로 다르다.

---

## Summary

표본은 분포에 대한 정보를 제공하고 통계량은 이를 요약한다. 신뢰구간은 반복 표집에 따른 불확실성을, 가설검정은 가설 아래에서 데이터의 극단성을 정량화한다. 이 절차들의 큰 표본 근사를 이해하려면 확률수렴과 분포수렴을 구분해야 한다.

[이전: Chapter 3]({{ '/blog/2026/mathematical-statistics-chapter-3/' | relative_url }}) · 다음 글: [Chapter 5 — Consistency and Limiting Distributions]({{ '/blog/2026/mathematical-statistics-chapter-5/' | relative_url }}).

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 225–319. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
