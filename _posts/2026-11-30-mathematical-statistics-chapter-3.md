---
layout: post
title: "수리통계학 3장 - 주요 확률분포 (Some Special Distributions)"
date: 2026-11-30 22:15:00 +0900
description: "이항·음이항·다항·초기하·포아송·감마·카이제곱·베타·정규·t·F 분포, 다변량 정규분포와 혼합분포"
tags: [math, statistics, mathematical-statistics]
categories: [mathematics]
toc:
  sidebar: left
---

# 3. Some Special Distributions

확률분포는 무작위 현상을 수학적 모형으로 표현하는 언어이다. 이번 장에서는 각 분포가 어떤 실험에서 등장하는지, 적률생성함수(MGF)로 평균과 분산을 어떻게 유도하는지, 분포 사이에 어떤 관계가 있는지를 정리한다. 특히 정규분포에서 카이제곱·t·F 분포가 유도되는 과정은 이후 신뢰구간과 가설검정, ANOVA의 기반이 된다.

이 글은 Hogg, McKean & Craig, *Introduction to Mathematical Statistics*, 8th ed. (Pearson, 2019), pp. 155–224의 3.1–3.7절을 바탕으로 재구성한 학습 노트이다. 감마분포는 교재와 동일하게 shape–scale 표기를 사용한다.

---

## 3.1. The Binomial and Related Distributions

### Bernoulli and Binomial Distributions

성공확률이 $$p$$인 Bernoulli 실험을 $$X\in\{0,1\}$$로 표현하면

$$
P(X=x)=p^x(1-p)^{1-x},\quad E[X]=p,\quad
\operatorname{Var}(X)=p(1-p).
$$

독립인 Bernoulli 시행 $$n$$회의 성공 횟수 $$Y=\sum_{i=1}^n X_i$$는 이항분포를 따른다.

$$
P(Y=y)=\binom ny p^y(1-p)^{n-y},\quad y=0,\ldots,n.
$$

성공 위치를 선택하는 방법이 $$\binom ny$$가지이므로 위 식이 성립한다. 이항정리에 의해 확률의 합은 1이다. MGF는

$$
M_Y(t)=(1-p+pe^t)^n.
$$

독립성에 의해 각 Bernoulli의 MGF를 곱한 결과이다. 따라서

$$
E[Y]=np,\qquad \operatorname{Var}(Y)=np(1-p).
$$

같은 $$p$$를 가진 독립 이항변수의 합은 시행 횟수의 합을 모수로 하는 이항분포이다. 성공확률이 서로 다르면 일반적으로 이항분포가 아니다.

### 3.1.1. Negative Binomial and Geometric Distributions

이항분포는 시행 횟수가 고정되어 있다. 음이항분포는 성공 횟수 $$r$$를 고정하고 $$r$$번째 성공 이전의 실패 횟수 $$Y$$를 센다.

$$
P(Y=y)=\binom{y+r-1}{r-1}p^r(1-p)^y,\quad y=0,1,\ldots
$$

마지막 시행이 성공이어야 하므로 앞의 $$y+r-1$$회 중 성공 위치 $$r-1$$개를 선택한다. MGF와 적률은

$$
M_Y(t)=\left[\frac{p}{1-(1-p)e^t}\right]^r,\quad t<-\log(1-p),
$$

$$
E[Y]=\frac{r(1-p)}p,\qquad \operatorname{Var}(Y)=\frac{r(1-p)}{p^2}.
$$

$$r=1$$이면 기하분포로, 첫 성공 전 실패 횟수를 나타낸다.

$$
P(Y=y)=p(1-p)^y.
$$

총 시행 횟수를 세는 다른 관례에서는 $$Y+r$$를 사용한다. 기하분포는 $$P(Y\ge s+t\mid Y\ge s)=P(Y\ge t)$$인 무기억성을 갖는다.

### 3.1.2. Multinomial Distribution

각 시행의 결과가 $$k$$개 범주 중 하나이고 범주 확률이 $$p_1,\ldots,p_k$$일 때, 독립 $$n$$회 시행의 범주별 도수 벡터는 다항분포이다.

$$
P(X_1=x_1,\ldots,X_k=x_k)
=\frac{n!}{\prod_j x_j!}\prod_j p_j^{x_j},
\quad \sum_j x_j=n,\quad x_j\ge0.
$$

$$\sum_j p_j=1$$이며 마지막 도수는 나머지 도수로 결정된다. 공동 MGF는

$$
M_{\mathbf X}(\mathbf t)=\left(\sum_jp_je^{t_j}\right)^n.
$$

각 주변분포는 $$X_j\sim\operatorname{Bin}(n,p_j)$$이며

$$
E[X_j]=np_j,\quad
\operatorname{Var}(X_j)=np_j(1-p_j),\quad
\operatorname{Cov}(X_i,X_j)=-np_ip_j\ (i\ne j).
$$

한 시행이 동시에 두 범주에 속할 수 없고 총 도수가 고정되어 있기 때문에 범주별 도수는 일반적으로 독립이 아니다. 이 성질은 Chapter 4의 카이제곱 적합도 검정에서 중요하다.

### 3.1.3. Hypergeometric Distribution

크기 $$N$$인 유한 모집단에 성공 대상이 $$K$$개 있고, $$n$$개를 비복원추출한다면 성공 횟수 $$X$$의 분포는

$$
P(X=x)=\frac{\binom Kx\binom{N-K}{n-x}}{\binom Nn},
\quad \max(0,n-N+K)\le x\le\min(n,K).
$$

$$p=K/N$$이라 하면 $$N>1$$에서

$$
E[X]=np,\qquad
\operatorname{Var}(X)=np(1-p)\frac{N-n}{N-1}.
$$

마지막 항은 유한모집단 보정(finite population correction)이다. 비복원추출에서는 성공 여부가 서로 음의 상관을 가지므로 이항분포보다 분산이 작다. $$n$$이 고정되고 $$N\to\infty,\ K/N\to p$$이면 이항분포로 수렴한다.

---

## 3.2. The Poisson Distribution

단위 시간이나 공간에서 발생한 사건 수를 나타내는 대표적인 분포이다.

$$
P(X=x)=e^{-\lambda}\frac{\lambda^x}{x!},\quad x=0,1,\ldots,\quad \lambda>0.
$$

지수함수의 급수 전개로 확률의 합이 1임을 확인할 수 있다.

$$
M_X(t)=\exp[\lambda(e^t-1)],\quad
E[X]=\operatorname{Var}(X)=\lambda.
$$

독립인 $$X_i\sim\operatorname{Pois}(\lambda_i)$$에 대해

$$
\sum_iX_i\sim\operatorname{Pois}\left(\sum_i\lambda_i\right).
$$

이는 MGF의 곱으로 바로 증명된다. 또한 독립 Poisson 변수 $$X,Y$$의 합이 $$m$$으로 주어지면

$$
X\mid(X+Y=m)\sim\operatorname{Bin}\left(m,\frac{\lambda_X}{\lambda_X+\lambda_Y}\right).
$$

### Poisson Approximation and Process

$$X_n\sim\operatorname{Bin}(n,\lambda/n)$$이면 고정된 $$x$$에 대해

$$
\binom nx(\lambda/n)^x(1-\lambda/n)^{n-x}
\longrightarrow e^{-\lambda}\frac{\lambda^x}{x!}.
$$

즉 많은 독립 시행에서 개별 성공이 드물고 기대 성공 수가 일정할 때 Poisson 근사가 가능하다. MGF를 이용한 극한 증명은 Chapter 5에서도 다룬다.

일정한 발생률 $$\lambda$$의 동질 Poisson 과정에서 길이 $$t$$인 구간의 사건 수는 $$N(t)\sim\operatorname{Pois}(\lambda t)$$이다. 독립·정상 증분 가정이 핵심이다. 첫 사건까지의 대기시간 $$T$$는

$$
P(T>t)=P(N(t)=0)=e^{-\lambda t}.
$$

따라서 지수분포가 된다. 실제 신경 스파이크를 Poisson 과정으로 모델링할 수 있지만 불응기나 시간에 따라 변하는 발화율은 별도의 모형을 필요로 한다(응용 관점의 보충 설명).

---

## 3.3. The Gamma, Chi-Square, and Beta Distributions

감마함수는

$$
\Gamma(a)=\int_0^\infty u^{a-1}e^{-u}\,du,\quad a>0.
$$

부분적분으로 $$\Gamma(a+1)=a\Gamma(a)$$, 양의 정수 $$n$$에 대해 $$\Gamma(n)=(n-1)!$$이다.

$$X\sim\operatorname{Gamma}(a,b)$$에서 $$a$$는 shape, $$b$$는 scale이다.

$$
f_X(x)=\frac{x^{a-1}e^{-x/b}}{\Gamma(a)b^a},\quad x>0.
$$

치환 $$u=x/b$$로 정규화를 확인한다. 같은 방법으로 MGF는

$$
\begin{aligned}
M_X(t)&=\frac1{\Gamma(a)b^a}\int_0^\infty x^{a-1}e^{-(1/b-t)x}\,dx\\
&=(1-bt)^{-a},\quad t<1/b.
\end{aligned}
$$

따라서 $$E[X]=ab$$, $$\operatorname{Var}(X)=ab^2$$이다. 같은 scale을 가진 독립 감마변수의 합은 shape들의 합을 모수로 하는 감마분포이다.

> Chapter 11에서는 shape–rate 표기를 사용한다. 그 장의 rate는 여기서 사용하는 scale의 역수이다.

### Exponential Distribution and Hazard Function

$$a=1$$이면 지수분포이다. rate $$\lambda=1/b$$로 표현하면

$$
f(t)=\lambda e^{-\lambda t},\quad
S(t)=P(T>t)=e^{-\lambda t},\quad t\ge0.
$$

무기억성 $$P(T>s+t\mid T>s)=P(T>t)$$을 갖는다. 독립 지수 대기시간 $$r$$개의 합은 $$\operatorname{Gamma}(r,1/\lambda)$$이고, Poisson 과정에서 $$r$$번째 사건까지의 대기시간을 나타낸다.

연속 수명분포의 위험률(hazard rate)은

$$
h(t)=\frac{f(t)}{S(t)}=-\frac{d}{dt}\log S(t),
\qquad
S(t)=\exp\left(-\int_0^t h(u)\,du\right).
$$

지수분포는 위험률이 일정한 경우이다.

### 3.3.1. The Chi-Square Distribution

자유도 $$r>0$$의 카이제곱분포는 $$\operatorname{Gamma}(r/2,2)$$의 특수한 경우이다.

$$
f(x)=\frac{x^{r/2-1}e^{-x/2}}{2^{r/2}\Gamma(r/2)},\quad x>0.
$$

$$
M_X(t)=(1-2t)^{-r/2},\quad E[X]=r,\quad
\operatorname{Var}(X)=2r.
$$

$$k>-r/2$$이면

$$
E[X^k]=2^k\frac{\Gamma(r/2+k)}{\Gamma(r/2)}.
$$

독립 카이제곱변수의 합에서는 자유도가 더해진다. 특히 정수 $$r$$에 대해 독립 표준정규변수의 제곱합 $$\sum_{i=1}^r Z_i^2$$이 $$\chi_r^2$$를 따르는 것은 정규모형에서 분산을 추론하는 기본 정리이다.

### 3.3.2. The Beta Distribution

$$X\sim\operatorname{Beta}(a,b)$$이면

$$
f(x)=\frac{x^{a-1}(1-x)^{b-1}}{B(a,b)},\quad 0<x<1,
\qquad B(a,b)=\frac{\Gamma(a)\Gamma(b)}{\Gamma(a+b)}.
$$

$$
E[X]=\frac a{a+b},\qquad
\operatorname{Var}(X)=\frac{ab}{(a+b)^2(a+b+1)}.
$$

**Gamma–Beta relationship.** 독립인 $$U\sim\operatorname{Gamma}(a,c)$$, $$V\sim\operatorname{Gamma}(b,c)$$에서

$$
R=\frac U{U+V},\qquad S=U+V.
$$

역변환 $$U=RS,V=(1-R)S$$의 Jacobian 절댓값은 $$S$$이다. 결합밀도에 대입하면

$$
f_{R,S}(r,s)=
\frac{r^{a-1}(1-r)^{b-1}}{B(a,b)}
\frac{s^{a+b-1}e^{-s/c}}{\Gamma(a+b)c^{a+b}}.
$$

따라서 $$R\sim\operatorname{Beta}(a,b)$$와 $$S\sim\operatorname{Gamma}(a+b,c)$$는 독립이다. 베타분포는 비율을 표현하기에 적합하며 Chapter 11에서 Bernoulli 모수의 공액사전분포로 등장한다.

---

## 3.4. The Normal Distribution

정규분포 $$X\sim N(\mu,\sigma^2)$$의 밀도는

$$
f(x)=\frac1{\sqrt{2\pi}\sigma}
\exp\left[-\frac{(x-\mu)^2}{2\sigma^2}\right].
$$

$$\sigma>0$$이다. 표준화 $$Z=(X-\mu)/\sigma$$에 의해 $$Z\sim N(0,1)$$이고 $$P(X\le x)=\Phi((x-\mu)/\sigma)$$이다.

MGF는 지수부의 완전제곱을 이용해 얻는다.

$$
tx-\frac{(x-\mu)^2}{2\sigma^2}
=-\frac{(x-\mu-\sigma^2t)^2}{2\sigma^2}+\mu t+\frac{\sigma^2t^2}2.
$$

따라서

$$
M_X(t)=e^{\mu t+\sigma^2t^2/2}.
$$

독립인 $$X_i\sim N(\mu_i,\sigma_i^2)$$의 선형결합은

$$
\sum_i a_i X_i\sim N\left(\sum_i a_i\mu_i,\sum_i a_i^2\sigma_i^2\right).
$$

특히 iid 정규표본의 평균은 정확하게 $$N(\mu,\sigma^2/n)$$이다. 이는 비정규 모집단에서의 중심극한정리와 달리 근사가 아니다.

### Normal and Chi-Square

$$Z\sim N(0,1)$$이면

$$
M_{Z^2}(t)=\frac1{\sqrt{2\pi}}\int_{\mathbb R}e^{-(1-2t)z^2/2}\,dz=(1-2t)^{-1/2}.
$$

그러므로 $$Z^2\sim\chi^2_1$$이고 독립인 표준정규변수 $$r$$개의 제곱합은 $$\chi^2_r$$이다.

### 3.4.1. Contaminated Normals

이상치가 일부 섞인 정규모형의 예로

$$
f(x)=(1-\epsilon)\phi_{\mu,\sigma^2}(x)+\epsilon\phi_{\mu,\tau^2}(x),
\quad \tau>\sigma,\quad 0<\epsilon<1
$$

를 생각한다. 평균은 $$\mu$$이지만 분산은 $$(1-\epsilon)\sigma^2+\epsilon\tau^2$$이다. 드물게 발생하는 큰 관측값도 표본평균이나 분산의 성질에 영향을 준다. 이것이 강건통계학에서 오염모형을 연구하는 동기이다.

---

## 3.5. The Multivariate Normal Distribution

### 3.5.1. Bivariate Normal Distribution

평균 $$\mu_X,\mu_Y$$, 표준편차 $$\sigma_X,\sigma_Y$$, 상관계수 $$\lvert\rho\rvert<1$$를 갖는 이변량 정규분포의 밀도는, $$u=(x-\mu_X)/\sigma_X,\ v=(y-\mu_Y)/\sigma_Y$$에 대해

$$
f(x,y)=\frac{1}{2\pi\sigma_X\sigma_Y\sqrt{1-\rho^2}}
\exp\left[-\frac{u^2-2\rho uv+v^2}{2(1-\rho^2)}\right].
$$

조건부분포는

$$
Y\mid X=x\sim N\left(
\mu_Y+\rho\frac{\sigma_Y}{\sigma_X}(x-\mu_X),
\sigma_Y^2(1-\rho^2)\right).
$$

$$\rho=0$$이면 밀도가 주변밀도의 곱으로 분해되므로 독립이다. 무상관이 독립을 함의한다는 성질은 공동정규성 아래에서 성립하며 일반 분포에는 적용할 수 없다.

### 3.5.2. Multivariate Normal Distribution, General Case

평균벡터 $$\boldsymbol\mu\in\mathbb R^d$$, 양의 정부호 공분산행렬 $$\Sigma$$를 갖는 정규벡터의 밀도는

$$
f(\mathbf x)=\frac{\exp[-\tfrac12(\mathbf x-\boldsymbol\mu)^\top
\Sigma^{-1}(\mathbf x-\boldsymbol\mu)]}
{(2\pi)^{d/2}|\Sigma|^{1/2}}.
$$

$$
M_{\mathbf X}(\mathbf t)=\exp\left(\mathbf t^\top\boldsymbol\mu+
\frac12\mathbf t^\top\Sigma\mathbf t\right).
$$

선형변환 $$\mathbf Y=A\mathbf X+\mathbf b$$는 정규벡터이며

$$
\mathbf Y\sim N(A\boldsymbol\mu+\mathbf b,A\Sigma A^\top).
$$

공분산이 특이해도 정규벡터로 정의할 수 있지만 일반적인 전차원 밀도는 존재하지 않을 수 있다.

정규벡터를 두 블록으로 분할하자.

$$
\boldsymbol\mu=\begin{pmatrix}\mu_1\\\mu_2\end{pmatrix},\quad
\Sigma=\begin{pmatrix}\Sigma_{11}&\Sigma_{12}\\
\Sigma_{21}&\Sigma_{22}\end{pmatrix}.
$$

$$\Sigma_{22}$$가 가역이면

$$
\mathbf X_1\mid\mathbf X_2=\mathbf x_2\sim
N\left(\mu_1+\Sigma_{12}\Sigma_{22}^{-1}(\mathbf x_2-\mu_2),
\Sigma_{11}-\Sigma_{12}\Sigma_{22}^{-1}\Sigma_{21}\right).
$$

**Proof sketch.** $$W=\mathbf X_1-\Sigma_{12}\Sigma_{22}^{-1}\mathbf X_2$$로 놓으면 $$W,\mathbf X_2$$는 공동정규이고 교차공분산이 0이므로 독립이다. $$W$$의 평균과 공분산을 계산하고 조건부로 상수인 항을 더하면 된다. 조건부 공분산은 Schur complement이다.

### 3.5.3. Applications

스펙트럼 분해 $$\Sigma=U\Lambda U^\top$$를 사용하면

$$
Z=\Lambda^{-1/2}U^\top(\mathbf X-\boldsymbol\mu)\sim N_d(0,I).
$$

이는 whitening이며, 변환된 성분은 독립 표준정규이다. 따라서

$$
(\mathbf X-\boldsymbol\mu)^\top\Sigma^{-1}(\mathbf X-\boldsymbol\mu)
=\|Z\|^2\sim\chi^2_d.
$$

또한 iid 정규표본의 표본평균과 평균을 제거한 잔차는 서로 독립이다. 정규벡터의 직교변환으로 평균 방향과 잔차 방향을 분리하면 이 사실을 알 수 있다. 다음 절에서 이를 이용한다.

---

## 3.6. t- and F-Distributions

### 3.6.1. The t-Distribution

서로 독립인 $$Z\sim N(0,1)$$, $$U\sim\chi^2_r$$에 대해

$$
T=\frac{Z}{\sqrt{U/r}}\sim t_r.
$$

변수변환으로 구한 밀도는

$$
f_T(t)=\frac{\Gamma((r+1)/2)}{\sqrt{r\pi}\Gamma(r/2)}
\left(1+\frac{t^2}{r}\right)^{-(r+1)/2}.
$$

표준정규와 달리 분모 역시 확률변수이므로 꼬리가 두껍다. $$r>1$$이면 평균 0, $$r>2$$이면 분산 $$r/(r-2)$$이다. $$r\to\infty$$이면 표준정규로 분포수렴한다.

### 3.6.2. The F-Distribution

독립인 $$U\sim\chi^2_r,V\sim\chi^2_s$$에 대해

$$
F=\frac{U/r}{V/s}\sim F_{r,s}.
$$

$$
f_F(x)=\frac{\Gamma((r+s)/2)}{\Gamma(r/2)\Gamma(s/2)}
\left(\frac rs\right)^{r/2}x^{r/2-1}
\left(1+\frac rs x\right)^{-(r+s)/2},\quad x>0.
$$

$$s>2$$일 때 $$E[F]=s/(s-2)$$이고, $$1/F\sim F_{s,r}$$이다. 또한 $$T\sim t_r$$이면 $$T^2\sim F_{1,r}$$이다. 분산의 비율 및 회귀모형의 제곱합 비교에 사용된다.

### 3.6.3. Student's Theorem

**Theorem.** $$X_1,\ldots,X_n\overset{\rm iid}{\sim}N(\mu,\sigma^2)$$이고 $$n\ge2$$라 하자.

$$
\bar X=\frac1n\sum_i X_i,\qquad S^2=\frac1{n-1}\sum_i(X_i-\bar X)^2.
$$

그러면

$$
\bar X\sim N(\mu,\sigma^2/n),\quad
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2_{n-1},\quad
\bar X\perp S^2.
$$

**Proof.** 표준화한 표본벡터 $$Z=(\mathbf X-\mu\mathbf1)/\sigma$$는 $$N_n(0,I)$$이다. 첫 행이 $$\mathbf1^\top/\sqrt n$$인 직교행렬 $$Q$$로 변환한 $$Y=QZ$$ 역시 독립 표준정규 성분을 갖는다.

$$
Y_1=\sqrt n(\bar X-\mu)/\sigma,\qquad
\sum_{j=2}^nY_j^2=\frac{\sum_i(X_i-\bar X)^2}{\sigma^2}.
$$

두 항은 서로 다른 독립 정규성분에 의존한다. 따라서 두 번째 항은 자유도 $$n-1$$의 카이제곱분포이고 첫 항과 독립이다. t분포 정의를 적용하면

$$
\boxed{\frac{\bar X-\mu}{S/\sqrt n}\sim t_{n-1}.}
$$

분산을 모르는 정규모집단의 평균에 대한 정확한 신뢰구간과 검정은 이 정리에 근거한다. 자유도 하나가 줄어드는 것은 평균을 추정하면서 잔차의 합이 0이라는 제약이 생기기 때문이다.

---

## 3.7. Mixture Distributions

잠재 범주 $$C$$가 $$P(C=j)=p_j$$를 따르고 $$X\mid C=j$$의 밀도가 $$f_j$$라면 주변밀도는

$$
f(x)=\sum_{j=1}^k p_j f_j(x),\qquad \sum_jp_j=1.
$$

CDF도 $$F(x)=\sum_jp_jF_j(x)$$이다. 각 성분의 평균과 분산을 $$\mu_j,\sigma_j^2$$라 하면 전체기댓값과 전체분산 법칙에 의해

$$
\mu=E[X]=\sum_jp_j\mu_j,
$$

$$
\operatorname{Var}(X)=\sum_jp_j\sigma_j^2+
\sum_jp_j(\mu_j-\mu)^2.
$$

첫 항은 성분 내부의 변동, 두 번째 항은 성분 평균 사이의 변동이다. 혼합분포는 매 관측마다 하나의 성분을 선택하는 모형이지 여러 확률변수의 가중합이 아니다.

### Continuous Mixtures: Poisson–Gamma

$$X\mid\Theta=\theta\sim\operatorname{Pois}(\theta)$$이고 $$\Theta\sim\operatorname{Gamma}(a,b)$$ (scale $$b$$)이면

$$
\begin{aligned}
P(X=x)&=\int_0^\infty
\frac{e^{-\theta}\theta^x}{x!}
\frac{\theta^{a-1}e^{-\theta/b}}{\Gamma(a)b^a}\,d\theta\\
&=\frac{\Gamma(a+x)}{\Gamma(a)x!}
\frac{b^x}{(1+b)^{a+x}}.
\end{aligned}
$$

$$a=r$$이 양의 정수이고 $$p=1/(1+b)$$이면 3.1.1절의 음이항분포와 동일하다. 전체분산 법칙으로

$$
E[X]=ab,\qquad \operatorname{Var}(X)=ab+ab^2.
$$

Poisson 분포와 달리 분산이 평균보다 커진다(overdispersion). 같은 평균이라도 발생률의 이질성이 추가 변동을 만들 수 있다.

### Normal–Gamma Mixture

$$X\mid\Theta=\theta\sim N(0,1/\theta)$$이고 $$\Theta\sim\operatorname{Gamma}(a,b)$$라 하면 정밀도에 대한 혼합을 통해

$$
f_X(x)=\frac{\Gamma(a+1/2)\sqrt b}{\Gamma(a)\sqrt{2\pi}}
(1+bx^2/2)^{-(a+1/2)}.
$$

즉 $$\sqrt{ab}\,X\sim t_{2a}$$이다. 정규분포의 정밀도에 불확실성을 도입하면 꼬리가 더 두꺼운 분포를 얻을 수 있다는 예이다.

혼합모형의 성분이 관측되지 않을 때 최대우도추정에 EM 알고리즘을 적용할 수 있다. 이는 Chapter 6에서 다루는 내용이다.

---

## Summary

| Distribution | Random quantity | Mean | Variance |
| --- | --- | --- | --- |
| Bernoulli | Single binary outcome | $$p$$ | $$p(1-p)$$ |
| Binomial | Successes in fixed trials | $$np$$ | $$np(1-p)$$ |
| Negative binomial | Failures before r successes | $$r(1-p)/p$$ | $$r(1-p)/p^2$$ |
| Poisson | Event count | $$\lambda$$ | $$\lambda$$ |
| Gamma (scale b) | Positive waiting time | $$ab$$ | $$ab^2$$ |
| Chi-square | Squared normal components | $$r$$ | $$2r$$ |
| Beta | Proportion | $$a/(a+b)$$ | $$ab/[(a+b)^2(a+b+1)]$$ |
| Normal | Continuous measurement | $$\mu$$ | $$\sigma^2$$ |
| Student t | Standardized normal with estimated variance | 0 (r > 1) | $$r/(r-2)$$ (r > 2) |

분포 사이의 관계를 기억하면 추론 공식을 개별적으로 외울 필요가 줄어든다. Bernoulli의 합은 이항, 희귀사건 극한은 Poisson, Poisson 과정의 대기시간은 지수·감마분포이다. 정규변수의 제곱합은 카이제곱이고 독립 정규 및 카이제곱의 비율은 t와 F분포를 만든다. 다음 장에서는 이러한 분포를 이용해 표본으로부터 모수를 추론한다.

[다음: Chapter 4 — Some Elementary Statistical Inferences]({{ '/blog/2026/mathematical-statistics-chapter-4/' | relative_url }})

## References

- R. V. Hogg, J. W. McKean, A. T. Craig, *Introduction to Mathematical Statistics*, 8th ed., Pearson, 2019, pp. 155–224. [Publisher](https://www.pearson.com/en-us/subject-catalog/p/introduction-to-mathematical-statistics/P200000006211/9780134686998).
- [Chapter 3 study guide, East Tennessee State University](https://faculty.etsu.edu/gardnerr/4047/notes-Hogg-McKean-Craig/StudyGuide3.pdf).
