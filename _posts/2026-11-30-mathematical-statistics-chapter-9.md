---
layout: post
title: "수리통계학 9장 - 정규 선형모형의 추론 (Inferences About Normal Linear Models)"
date: 2026-11-30 22:14:00 +0900
description: "One-way ANOVA, 비중심분포, 다중비교, Two-way ANOVA, 회귀분석, 상관계수 검정, 이차형식과 Craig 정리"
tags: [math, statistics, mathematical-statistics, linear-algebra]
categories: [mathematics]
toc:
  sidebar: left
---

# 9. Inferences About Normal Linear Models

[Chapter 6]({{ '/blog/2026/mathematical-statistics-chapter-6/' | relative_url }})에서 최대우도법과 우도비 검정을 공부했다. 이번 장에서는 정규분포의 선형모형에 이를 적용한다. 특히 분산분석(ANOVA), 선형회귀, 상관계수 검정의 정확한 유한표본 분포가 어떻게 선형대수에서 나오는지를 살펴본다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 515–567의 9.1–9.9절을 바탕으로 재구성한 학습 노트이다. 예제는 설명을 위해 독립적으로 구성하였다.

---

## 9.1. Introduction

선형모형의 기본 형태는

$$
\mathbf Y=X\boldsymbol\beta+\boldsymbol\epsilon,\qquad
\boldsymbol\epsilon\sim N_n(0,\sigma^2I).
$$

여기서 $$X$$는 고정된 설계행렬이고 $$\boldsymbol\beta$$는 미지의 계수이다. 회귀분석이나 ANOVA는 모두 관측 벡터를 평균모형이 설명하는 성분과 오차 성분으로 나누는 문제이다.

이차형식(quadratic form)은 대칭행렬 $$A$$에 대해

$$
Q(\mathbf Y)=\mathbf Y^\top A\mathbf Y
=\sum_{i,j}a_{ij}Y_iY_j
$$

이다. 예를 들어 중심화 행렬 $$C=I-\mathbf1\mathbf1^\top/n$$에 대해

$$
(n-1)S^2=\mathbf Y^\top C\mathbf Y.
$$

$$C^2=C$$이므로 $$C$$는 직교사영 행렬이다. 정규벡터에 적용한 사영의 제곱노름은 카이제곱분포를 따르고, 서로 직교하는 사영의 결과는 독립이다. 이 사실이 t 검정과 F 검정의 공통 기반이며 9.8–9.9절에서 다시 다룬다.

---

## 9.2. One-Way ANOVA

### 9.2.1. Model and Hypotheses

하나의 요인(factor)이 $$b$$개 수준(level)을 갖고 수준 $$j$$에서 $$n_j$$번 관측했다고 하자.

$$
X_{ij}=\mu_j+\epsilon_{ij},\qquad
\epsilon_{ij}\overset{\rm iid}{\sim}N(0,\sigma^2).
$$

총 표본수 $$N=\sum_j n_j$$, 집단평균 $$\bar X_{\cdot j}$$와 전체평균 $$\bar X_{\cdot\cdot}=\sum_jn_j\bar X_{\cdot j}/N$$을 정의한다. 관심 가설은

$$
H_0:\mu_1=\cdots=\mu_b,\qquad
H_1:\text{at least two means differ}.
$$

### 9.2.2. Decomposition of Sum of Squares

각 관측값에 대해

$$
X_{ij}-\bar X_{\cdot\cdot}
=(X_{ij}-\bar X_{\cdot j})+(\bar X_{\cdot j}-\bar X_{\cdot\cdot})
$$

이고, 집단 내 편차의 합이 0이므로 교차항이 사라진다. 따라서

$$
\begin{aligned}
SS_T&=\sum_{j,i}(X_{ij}-\bar X_{\cdot\cdot})^2,\\
SS_B&=\sum_jn_j(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2,\\
SS_E&=\sum_{j,i}(X_{ij}-\bar X_{\cdot j})^2,\\
SS_T&=SS_B+SS_E.
\end{aligned}
$$

전체 변동을 집단 간 변동(between groups)과 집단 내 변동(within groups)으로 분해한 것이다.

| Source | Degrees of freedom | Mean square |
| --- | ---: | --- |
| Factor | b − 1 | SS_B/(b − 1) |
| Error | N − b | SS_E/(N − b) |
| Total | N − 1 | |

정규성과 독립성, 공통 분산을 가정하고 $$N>b$$이면 $$H_0$$ 아래에서

$$
SS_B/\sigma^2\sim\chi^2_{b-1},\quad
SS_E/\sigma^2\sim\chi^2_{N-b}
$$

이며 두 항은 독립이다. 따라서

$$
\boxed{F=\frac{SS_B/(b-1)}{SS_E/(N-b)}\sim F_{b-1,N-b}\quad(H_0).}
$$

큰 F값에서 귀무가설을 기각한다. 집단 내 변동에 비해 집단 평균들의 차이가 얼마나 큰지를 측정하는 검정이다.

### 9.2.3. Connection to Likelihood Ratio

전체 모형과 귀무가설 모형의 분산 MLE는 각각 $$SS_E/N,SS_T/N$$이다. 이에 따라

$$
\Lambda=(SS_E/SS_T)^{N/2}
=\left(1+\frac{b-1}{N-b}F\right)^{-N/2}.
$$

우도비가 작다는 것은 F값이 크다는 것과 동치이다. F 검정은 이 모형에서 정확한 분포를 사용할 수 있는 우도비 검정이다.

**Example.** 세 집단이 각각 (4,5,6), (6,7,8), (8,9,10)이라고 하자. 집단평균은 5, 7, 9이고 전체평균은 7이다. $$SS_B=24, SS_E=6$$이므로 $$F=(24/2)/(6/6)=12$$이다. 자유도 (2,6)의 F분포에서 상측확률은 0.008이다.

유의한 ANOVA 결과는 모든 쌍이 다르다는 뜻이 아니다. 어느 집단 사이에 차이가 있는지는 9.4절의 다중비교가 필요하다. 또한 실제 분석에서는 잔차의 독립성, 정규성 및 등분산 가정을 점검한다.

---

## 9.3. Noncentral Chi-Square and F-Distributions

독립인 $$Z_i\sim N(m_i,1)$$에 대해

$$
Q=\sum_{i=1}^{d}Z_i^2\sim\chi^2_d(\lambda),
\qquad \lambda=\sum_i m_i^2.
$$

$$\lambda$$는 비중심성 모수(noncentrality parameter)이다. 이 글에서는 교재의 제곱합 기준 비중심성 표기를 사용한다. 문헌에 따라 그 절반을 모수로 사용하는 경우가 있으므로 정의를 확인한다.

정규 MGF의 완전제곱을 이용하면

$$
M_Q(t)=(1-2t)^{-d/2}\exp\left(\frac{\lambda t}{1-2t}\right),\qquad t<1/2.
$$

따라서 $$E[Q]=d+\lambda$$, $$\operatorname{Var}(Q)=2(d+2\lambda)$$이다. $$\lambda=0$$이면 중심 카이제곱분포이다.

$$U\sim\chi^2_{d_1}(\lambda)$$, $$V\sim\chi^2_{d_2}$$가 독립이면

$$
\frac{U/d_1}{V/d_2}\sim F_{d_1,d_2}(\lambda).
$$

One-way ANOVA에서 대립가설 아래의 비중심성은

$$
\lambda=\frac{\sum_j n_j(\mu_j-\mu_w)^2}{\sigma^2},
\qquad \mu_w=\frac{\sum_jn_j\mu_j}{N}.
$$

따라서 유의수준 $$\alpha$$의 임계값 $$c$$에 대한 검정력은

$$
\pi(\boldsymbol\mu)=P(F_{b-1,N-b}(\lambda)>c),
\qquad c=F_{b-1,N-b;1-\alpha}.
$$

평균의 차이가 크거나 분산이 작거나 표본수가 증가하면 비중심성이 커지며, 이것이 검정력 분석의 기반이다.

---

## 9.4. Multiple Comparisons

전체 F 검정의 기각 이후에는 어떤 집단들이 다른지를 알아보고 싶다. 여러 개의 개별 검정을 각각 유의수준 $$\alpha$$로 시행하면 전체 제1종 오류 확률(FWER)이 증가한다.

### 9.4.1. Bonferroni Procedure

$$m$$개의 동시 추론에서 각 실패확률을 $$\alpha/m$$ 이하로 제한하면 합집합 부등식으로

$$
P\left(\bigcup_{j=1}^m E_j\right)\leq
\sum_{j=1}^mP(E_j)\leq\alpha.
$$

검정들이 독립일 필요는 없다. 모든 쌍의 평균차를 비교하면 $$m=b(b-1)/2$$이다. 공통 오차분산 추정치 $$MSE=SS_E/(N-b)$$를 사용한 동시 신뢰구간은

$$
(\bar X_{\cdot j}-\bar X_{\cdot k})
\pm t_{N-b,1-\alpha/(2m)}
\sqrt{MSE(1/n_j+1/n_k)}.
$$

### 9.4.2. Tukey's Multiple Comparison

독립 정규변수 $$Y_1,\ldots,Y_b$$가 공통 평균과 분산을 갖고, 독립인 $$S^2$$가 $$\nu S^2/\sigma^2\sim\chi^2_\nu$$를 만족할 때

$$
Q=\frac{\max_jY_j-\min_jY_j}{S}
$$

는 studentized range 분포를 따른다. 균형설계($$n_j=r$$)에서는 모든 쌍의 평균차에 대해

$$
(\bar X_{\cdot j}-\bar X_{\cdot k})\pm
q_{b,N-b;1-\alpha}\sqrt{MSE/r}
$$

가 동시 신뢰구간이다. 불균형설계에서는 Tukey–Kramer 방식으로 제곱근 항을 $$\sqrt{(MSE/2)(1/n_j+1/n_k)}$$로 대체할 수 있다.

Bonferroni는 일반적인 여러 가설에 적용되고, Tukey는 정규 ANOVA의 모든 평균쌍 비교에 특화되어 있다.

---

## 9.5. Two-Way ANOVA

### 9.5.1. Additive Model

요인 A가 $$a$$개 수준, B가 $$b$$개 수준이고 각 셀에 관측값 하나가 있다고 하자.

$$
X_{ij}=\mu+\alpha_i+\beta_j+\epsilon_{ij},\quad
\sum_i\alpha_i=\sum_j\beta_j=0.
$$

오차는 iid $$N(0,\sigma^2)$$로 가정한다. 행평균, 열평균, 전체평균을 각각 $$\bar X_{i\cdot},\bar X_{\cdot j},\bar X_{\cdot\cdot}$$라 하면

$$
\begin{aligned}
SS_A&=b\sum_i(\bar X_{i\cdot}-\bar X_{\cdot\cdot})^2,\\
SS_B&=a\sum_j(\bar X_{\cdot j}-\bar X_{\cdot\cdot})^2,\\
SS_E&=\sum_{i,j}(X_{ij}-\bar X_{i\cdot}-\bar X_{\cdot j}+\bar X_{\cdot\cdot})^2.
\end{aligned}
$$

전체제곱합은 이들의 합이며 자유도는 각각 $$a-1,b-1,(a-1)(b-1)$$이다. 각 요인의 효과가 없다는 귀무가설을 검정하기 위해

$$
F_A=\frac{SS_A/(a-1)}{SS_E/[(a-1)(b-1)]},\qquad
F_B=\frac{SS_B/(b-1)}{SS_E/[(a-1)(b-1)]}
$$

를 사용한다. 가법모형에서 각 귀무가설 아래 해당 자유도의 F분포를 따른다.

### 9.5.2. Interaction between Factors

한 요인의 효과가 다른 요인의 수준에 따라 달라지는 현상이 상호작용(interaction)이다. 각 셀에 $$r\ge2$$개의 반복 관측이 있는 균형설계에서

$$
X_{ijk}=\mu+\alpha_i+\beta_j+\gamma_{ij}+\epsilon_{ijk},
$$

$$
\sum_i\alpha_i=\sum_j\beta_j=0,\quad
\sum_i\gamma_{ij}=\sum_j\gamma_{ij}=0.
$$

셀평균을 $$\bar X_{ij\cdot}$$라 하면

$$
\begin{aligned}
SS_A&=br\sum_i(\bar X_{i\cdot\cdot}-\bar X_{\cdot\cdot\cdot})^2,\\
SS_B&=ar\sum_j(\bar X_{\cdot j\cdot}-\bar X_{\cdot\cdot\cdot})^2,\\
SS_{AB}&=r\sum_{ij}(\bar X_{ij\cdot}-\bar X_{i\cdot\cdot}
-\bar X_{\cdot j\cdot}+\bar X_{\cdot\cdot\cdot})^2,\\
SS_E&=\sum_{ijk}(X_{ijk}-\bar X_{ij\cdot})^2.
\end{aligned}
$$

자유도는 각각 $$a-1,b-1,(a-1)(b-1),ab(r-1)$$이다. 각 효과의 mean square를 $$MSE$$로 나누어 F 검정한다. 상호작용 검정은 $$H_0:\gamma_{ij}=0$$ for all $$i,j$$에 해당한다.

가령 A의 두 수준에서 B1/B2의 평균이 각각 (2,4), (5,7)이면 B의 효과는 모두 +2이므로 가법적이다. (2,4), (5,10)이면 B의 효과가 +2와 +5로 다르므로 상호작용이 존재한다. 평균 프로파일의 비평행성은 이를 시각적으로 나타낸다.

반복이 없는 설계에서는 상호작용과 오차를 별도로 추정할 수 없다. 불균형설계에서는 위의 단순한 직교분해 공식도 그대로 적용되지 않는다.

---

## 9.6. A Regression Problem

고정된 설명변수 $$x_i$$와 반응변수 $$Y_i$$에 대해

$$
Y_i=\alpha+\beta x_i+\epsilon_i,\qquad
\epsilon_i\overset{\rm iid}{\sim}N(0,\sigma^2).
$$

선형모형이라는 것은 설명변수 자체가 아니라 계수에 대해 선형이라는 의미이다. 예를 들어 $$\alpha+\beta x+\gamma x^2$$도 선형모형이다.

### 9.6.1. Maximum Likelihood Estimates

정규 오차에서는 로그우도가 잔차제곱합에 대해 감소하므로 MLE와 최소제곱추정량이 일치한다.

$$
S_{xx}=\sum_i(x_i-\bar x)^2,\qquad
S_{xy}=\sum_i(x_i-\bar x)(Y_i-\bar Y).
$$

정규방정식을 풀면

$$
\boxed{\hat\beta=S_{xy}/S_{xx},\qquad
\hat\alpha=\bar Y-\hat\beta\bar x.}
$$

$$S_{xx}>0$$이라고 가정한다. 잔차 $$e_i=Y_i-\hat\alpha-\hat\beta x_i$$와 $$RSS=\sum_i e_i^2$$에 대해 분산 MLE는 $$RSS/n$$이며 불편추정량은 $$s^2=RSS/(n-2)$$이다.

$$
\begin{aligned}
\hat\beta&\sim N(\beta,\sigma^2/S_{xx}),\\
\hat\alpha&\sim N(\alpha,\sigma^2(1/n+\bar x^2/S_{xx})),\\
RSS/\sigma^2&\sim\chi^2_{n-2}.
\end{aligned}
$$

두 계수 추정량은 잔차제곱합과 독립이다. 따라서

$$
T=\frac{\hat\beta-\beta_0}{s/\sqrt{S_{xx}}}\sim t_{n-2}
$$

를 사용해 기울기를 검정한다.

새 설명변수 $$x_0$$에서 평균반응의 신뢰구간과 개별 관측값의 예측구간은 각각

$$
\hat y_0\pm t_{n-2,1-\alpha/2}s\sqrt{1/n+(x_0-\bar x)^2/S_{xx}},
$$

$$
\hat y_0\pm t_{n-2,1-\alpha/2}s\sqrt{1+1/n+(x_0-\bar x)^2/S_{xx}}.
$$

예측구간의 추가적인 1은 새 관측값 자체의 오차 때문이다.

### 9.6.2. Geometry of the Least Squares Fit

설계행렬 $$X$$가 full column rank인 $$n\times p$$ 행렬이라면

$$
\hat{\boldsymbol\beta}=(X^\top X)^{-1}X^\top\mathbf Y,
\qquad P=X(X^\top X)^{-1}X^\top.
$$

$$P$$는 $$\operatorname{col}(X)$$ 위로의 직교사영이고 $$I-P$$는 그 직교여공간 위로의 사영이다.

$$
\hat{\mathbf Y}=P\mathbf Y,\qquad
\mathbf e=(I-P)\mathbf Y,\qquad X^\top\mathbf e=0.
$$

$$P(I-P)=0$$이므로 정규모형에서 적합값과 잔차는 독립이며 $$RSS/\sigma^2\sim\chi^2_{n-p}$$이다. 절편이 있는 모형에서는 잔차의 합이 0이고 전체제곱합을 회귀제곱합과 잔차제곱합으로 분해할 수 있다.

결정계수 $$R^2=1-RSS/SS_T$$는 표본 내 변동 중 모형이 설명하는 비율이다. 큰 $$R^2$$가 인과성이나 좋은 외삽 성능을 의미하지는 않는다. 잔차 대 적합값 그래프와 Q–Q plot으로 모형의 가정을 점검한다.

---

## 9.7. A Test of Independence

iid 이변량 정규표본 $$(X_i,Y_i)$$의 모상관계수를 $$\rho$$라 하자. 이변량 정규분포에서만(일반 분포에서는 아님) $$\rho=0$$과 독립이 동치이다.

표본상관계수는

$$
R=\frac{\sum_i(X_i-\bar X)(Y_i-\bar Y)}
{\sqrt{\sum_i(X_i-\bar X)^2\sum_i(Y_i-\bar Y)^2}}.
$$

귀무가설 $$H_0:\rho=0$$ 아래에서 $$n>2$$이면

$$
\boxed{T=R\sqrt{\frac{n-2}{1-R^2}}\sim t_{n-2}.}
$$

이는 $$X_i$$에 조건을 걸면 기울기 0인 정규회귀모형으로 바뀌고, 그 회귀 t 통계량이 위와 같다는 사실로 설명할 수 있다. 우도비 검정 역시 큰 $$\lvert R\rvert$$에서 기각한다.

일반적인 $$\rho$$에 대한 신뢰구간은 Fisher 변환

$$
z=\operatorname{atanh}(R)=\frac12\log\frac{1+R}{1-R}
$$

을 이용한다. 큰 표본에서 $$z$$는 평균 $$\operatorname{atanh}(\rho)$$, 분산 약 $$1/(n-3)$$인 정규분포를 따른다. 따라서

$$
\tanh\left(z\pm z_{1-\alpha/2}/\sqrt{n-3}\right)
$$

로 근사 신뢰구간을 얻는다.

---

## 9.8. The Distributions of Certain Quadratic Forms

### 9.8.1. Expectation and Spectral Decomposition

대칭행렬 $$A$$와 평균 $$\boldsymbol\mu$$, 공분산 $$\Sigma$$를 갖는 벡터 $$\mathbf X$$에 대하여

$$
E[\mathbf X^\top A\mathbf X]
=\operatorname{tr}(A\Sigma)+\boldsymbol\mu^\top A\boldsymbol\mu.
$$

이는 $$\mathbf X^\top A\mathbf X=\operatorname{tr}(A\mathbf X\mathbf X^\top)$$와 $$E[\mathbf X\mathbf X^\top]=\Sigma+\boldsymbol\mu\boldsymbol\mu^\top$$에서 나온다.

특히 $$\mathbf X\sim N_n(0,\sigma^2I)$$이고 $$A=U\operatorname{diag}(\lambda_1,\ldots,\lambda_n)U^\top$$이면 $$\mathbf Z=U^\top\mathbf X/\sigma\sim N_n(0,I)$$이므로

$$
Q=\sigma^{-2}\mathbf X^\top A\mathbf X
=\sum_i\lambda_iZ_i^2,\qquad
M_Q(t)=\prod_i(1-2t\lambda_i)^{-1/2}
$$

이다(MGF가 존재하는 0의 근방). 따라서 모든 고유값이 0 또는 1일 때 $$Q\sim\chi^2_r$$이며 $$r=\operatorname{rank}(A)$$이다.

### 9.8.2. Idempotent Matrices

실대칭행렬에서는 다음 조건이 동치이다.

$$
A^2=A
\quad\Longleftrightarrow\quad
\lambda_i\in\{0,1\}
\quad\Longleftrightarrow\quad
A\text{ is an orthogonal projection}.
$$

그러므로 중심정규벡터의 이차형식이 자유도 $$r$$의 카이제곱분포를 따르는 필요충분조건은 $$A$$가 rank $$r$$인 멱등행렬인 것이다. 필요성은 MGF를 제곱하여 역수를 취하면 다항식 $$\prod_i(1-2t\lambda_i)=(1-2t)^r$$의 근이 일치해야 함으로부터 얻는다.

평균이 0이 아니면 같은 사영에서

$$
\sigma^{-2}\mathbf X^\top A\mathbf X\sim
\chi^2_r(\boldsymbol\mu^\top A\boldsymbol\mu/\sigma^2).
$$

일반적인 정규벡터 $$\mathbf X\sim N_n(\boldsymbol\mu,\Sigma)$$에서 $$\Sigma$$가 양의 정부호라면 whitening을 통해

$$
(\mathbf X-\boldsymbol\mu)^\top\Sigma^{-1}(\mathbf X-\boldsymbol\mu)
\sim\chi^2_n.
$$

이 Mahalanobis 거리의 제곱이 다변량 정규분포의 자연스러운 거리이다.

---

## 9.9. The Independence of Certain Quadratic Forms

### 9.9.1. Craig's Theorem

$$\mathbf X\sim N_n(0,\sigma^2I)$$이고 $$A,B$$가 실대칭행렬이면

$$
\boxed{
\mathbf X^\top A\mathbf X\perp\!\!\!\perp
\mathbf X^\top B\mathbf X
\quad\Longleftrightarrow\quad AB=0.
}
$$

충분성의 핵심은 $$AB=0$$이면 두 행렬의 상공간이 직교한다는 것이다. 각 행렬의 비영 고유벡터들이 생성하는 직교공간에 정규벡터를 사영하면 두 성분은 공동정규이고 공분산이 0이므로 독립이다. 각 이차형식은 해당 성분에만 의존한다.

필요성은 공동 MGF가 곱으로 분해되어야 한다는 조건

$$
\det(I-2tA-2sB)=\det(I-2tA)\det(I-2sB)
$$

을 이용한다. $$A$$를 직교대각화하고 rank만큼의 최고차항 계수를 비교하면 $$B$$의 해당 고유공간 성분이 0이어야 한다. 이로부터 $$AB=0$$을 얻는다. 일반 대칭행렬에 대해 단순히 $$\operatorname{tr}(AB)=0$$이라는 공분산 조건만으로 독립을 증명할 수는 없다.

### 9.9.2. Why ANOVA Works: Orthogonal Projections

전체 평균공간의 사영 $$P_0$$와 전체 집단평균 모형공간의 사영 $$P_1$$을 생각하자. $$\operatorname{im}(P_0)\subseteq\operatorname{im}(P_1)$$이므로

$$
A=P_1-P_0,\qquad B=I-P_1
$$

는 대칭 멱등행렬이며 $$AB=0$$이다. rank는 각각 $$b-1,N-b$$이다. 따라서

$$
SS_B=\mathbf Y^\top A\mathbf Y,\qquad SS_E=\mathbf Y^\top B\mathbf Y
$$

가 독립이고 정규모형에서 각각 중심 또는 비중심 카이제곱분포를 갖는다. 귀무가설 아래에서는 $$A\boldsymbol\mu=0$$이므로 두 분포가 모두 중심 카이제곱이 된다. 이것이 9.2절 F 통계량의 정확한 분포를 만드는 이유이다.

---

## Summary

ANOVA와 회귀분석은 별개의 기법처럼 보이지만 모두 선형모형에서 중첩된 부분공간의 설명력을 비교하는 문제이다. 직교사영이 제곱합을 분해하고, 사영의 rank가 자유도를 결정하며, 정규성에 의해 직교한 성분이 독립이 된다. 따라서 카이제곱분포의 비율인 F분포가 자연스럽게 등장한다.

[이전 학습 노트: Chapter 7]({{ '/blog/2026/mathematical-statistics-chapter-7/' | relative_url }}) · [다음 학습 노트: Chapter 11]({{ '/blog/2026/mathematical-statistics-chapter-11/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 515–567. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211?view=educator).
- [Author's errata](https://cs.wmich.edu/~mckean/hmchomepage/Errata/erratc.pdf).
