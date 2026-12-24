(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-tcus-114", name: "臺綜大 114", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "微分", q: R`Let $g(x)$ be the function
$$g(x)=e^{x^{-2}}$$
Compute $g'(1)$ and $g''(1)$.`,
     sol: R`$g'(1)=-2e$，$g''(1)=10e$`,
     exp: R`【想法】用連鎖律微分一次，再用乘法公式微分第二次。
【步驟】1. 指數 $x^{-2}$ 的微分是 $-2x^{-3}$：
$$g'=-2x^{-3}e^{x^{-2}}\ \Rightarrow\ g'(1)=-2e$$
2. 再微分一次：
$$g''=6x^{-4}e^{x^{-2}}+(-2x^{-3})^2e^{x^{-2}}$$
$$=(6x^{-4}+4x^{-6})e^{x^{-2}}$$
代入 $x=1$：$(6+4)e=10e$。
【小心】$e^{x^{-2}}$ 是 $e^{1/x^2}$，不是 $e^{-2x}$。第二次微分是兩項相加，不要只微分其中一個。`},
    {no: "2", ch: "微分的應用", q: R`Find the extreme values of the function
$$f(x)=\frac{x^2-3}{x^3}$$
on the interval $[1,5]$.`,
     sol: R`最大值 $\dfrac29$（$x=3$），最小值 $-2$（$x=1$）`,
     exp: R`【想法】閉區間上的極值，比較微分等於 0 的點和兩個端點。先把分數拆開，微分比較快。
【步驟】1. 拆開再微分：
$$f(x)=\frac1x-\frac3{x^3},\quad f'(x)=-\frac1{x^2}+\frac9{x^4}$$
2. $f'(x)=0$ 時 $x^2=9$，區間裡只有 $x=3$。
3. 比較：
$$f(1)=-2,\quad f(3)=\frac6{27}=\frac29,\quad f(5)=\frac{22}{125}$$
$\frac29\approx0.222$，$\frac{22}{125}=0.176$，所以最大是 $\frac29$，最小是 $-2$。
【小心】$x=-3$ 不在區間裡，不能算進去。兩個端點都要代。`},
    {no: "3", ch: "積分", q: R`Evaluate the following definite integral:
$$\int_0^1xe^{2x}\,dx$$`,
     sol: R`$\dfrac{e^2+1}4$`,
     exp: R`【想法】$x$ 乘上指數函數，用分部積分，讓 $u=x$。
【步驟】1. $u=x$，$dv=e^{2x}\,dx$，$v=\frac12e^{2x}$：
$$\left[\frac x2e^{2x}\right]_0^1-\frac12\int_0^1e^{2x}\,dx$$
2. 算出來：
$$\frac{e^2}2-\frac14(e^2-1)=\frac{e^2+1}4$$
【小心】$e^{2x}$ 積分要除以 2，兩次積分就除以 4。下限 $e^0=1$，不是 0。`},
    {no: "4", ch: "積分", q: R`Evaluate the following definite integral:
$$\int_0^1\frac1{\sqrt{x^2+3}}\,dx$$`,
     sol: R`$\dfrac12\ln3$`,
     exp: R`【想法】根號裡是 $x^2+a^2$，用三角代換 $x=\sqrt3\tan\theta$。
【步驟】1. $dx=\sqrt3\sec^2\theta\,d\theta$，$\sqrt{x^2+3}=\sqrt3\sec\theta$。$x=0$ 時 $\theta=0$，$x=1$ 時 $\tan\theta=\frac1{\sqrt3}$，$\theta=\frac{\pi}6$：
$$\int_0^{\pi/6}\sec\theta\,d\theta=\left[\ln|\sec\theta+\tan\theta|\right]_0^{\pi/6}$$
2. 代入 $\sec\frac{\pi}6=\frac2{\sqrt3}$，$\tan\frac{\pi}6=\frac1{\sqrt3}$：
$$\ln\frac3{\sqrt3}=\ln\sqrt3=\frac12\ln3$$
【小心】換了變數，上下限也換成角度，就不用換回 $x$。也可以記公式 $\int\frac{dx}{\sqrt{x^2+a^2}}=\ln\left(x+\sqrt{x^2+a^2}\right)+C$。`},
    {no: "5", ch: "級數", q: R`Let $f(x)=2x^{-1}$, and $T=\sum_{n=0}^{\infty}a_n(x-2)^n$ the Taylor series of $f(x)$. What is $a_{100}$?`,
     sol: R`$\dfrac1{2^{100}}$`,
     exp: R`【想法】不用微分 100 次，把 $\frac2x$ 改寫成 $x-2$ 的等比級數。
【步驟】1. $x=2+(x-2)$，所以：
$$\frac2x=\frac2{2+(x-2)}=\frac1{1+\frac{x-2}2}$$
2. 用 $\frac1{1+t}=1-t+t^2-\cdots$：
$$\sum_{n=0}^{\infty}\left(-\frac12\right)^n(x-2)^n$$
3. $a_{100}=\left(-\frac12\right)^{100}=\frac1{2^{100}}$。
【小心】展開的中心是 2，所以要湊出 $x-2$，不是 $x$。100 是偶數，結果是正的。`},
    {no: "6", ch: "微分", q: R`Suppose that $x$ and $y$ satisfy the equation
$$y^3-x^2=4$$
Find $dy/dx$ and $d^2y/dx^2$ when $(x,y)=(2,2)$.`,
     sol: R`$\dfrac{dy}{dx}=\dfrac13$，$\dfrac{d^2y}{dx^2}=\dfrac1{18}$`,
     exp: R`【想法】隱微分兩次，每次都代入 $(2,2)$ 的數字，不用先解出 $y$。
【步驟】1. 兩邊對 $x$ 微分：
$$3y^2y'-2x=0$$
代入 $(2,2)$：$12y'=4$，$y'=\frac13$。
2. 再微分一次：
$$6y(y')^2+3y^2y''-2=0$$
代入 $y=2$、$y'=\frac13$：
$$\frac{12}9+12y''=2\ \Rightarrow\ y''=\frac1{18}$$
【小心】微分 $3y^2y'$ 要用乘法公式：$3y^2$ 微分是 $6y\cdot y'$，再乘原來的 $y'$，所以是 $(y')^2$。`},
    {no: "7", ch: "積分的應用", q: R`Find the length $L$ of the space curve given by
$$\begin{aligned}x(t)&=3\cos\left(\sqrt{t+1}\right)\\y(t)&=3\sin\left(\sqrt{t+1}\right)\\z(t)&=4\sqrt{t+1}\end{aligned}$$
for $t=0$ to $1$.`,
     sol: R`$5(\sqrt2-1)$`,
     exp: R`【想法】三個式子都只有 $\sqrt{t+1}$，先換成 $s=\sqrt{t+1}$，曲線就變成很簡單的螺旋線。
【步驟】1. 設 $s=\sqrt{t+1}$，$t=0$ 時 $s=1$，$t=1$ 時 $s=\sqrt2$：
$$(3\cos s,\ 3\sin s,\ 4s)$$
2. 對 $s$ 微分後的長度：
$$\sqrt{9\sin^2s+9\cos^2s+16}=\sqrt{25}=5$$
3. 弧長：
$$L=\int_1^{\sqrt2}5\,ds=5(\sqrt2-1)$$
【小心】弧長和用哪個變數表示無關，所以可以換變數，但上下限要跟著換。原卷的式子少印了左括號。`},
    {no: "8", ch: "多變數微分", q: R`Let
$$f(x,y)=x+\sin(x+2y)$$
Find the unit vector in the direction in which $f$ increases most rapidly at the point $(0,0)$ and give the rate of change of $f$ in that direction.`,
     sol: R`單位向量 $\left(\dfrac1{\sqrt2},\ \dfrac1{\sqrt2}\right)$，變化率 $2\sqrt2$`,
     exp: R`【想法】函數增加最快的方向就是梯度的方向，變化率是梯度的長度。
【步驟】1. 梯度：
$$\nabla f=\left(1+\cos(x+2y),\ 2\cos(x+2y)\right)$$
在 $(0,0)$ 是 $(2,2)$。
2. 長度 $\sqrt{4+4}=2\sqrt2$，這就是變化率。
3. 除以長度得到單位向量：
$$\frac{(2,2)}{2\sqrt2}=\left(\frac1{\sqrt2},\ \frac1{\sqrt2}\right)$$
【小心】題目要「單位」向量，不能只寫 $(2,2)$ 或 $(1,1)$。`},
    {no: "9", ch: "多變數微分", q: R`Solve the following optimization problem using Lagrange multipliers:
$$f(x,y)=x^2\quad\text{subject to}\quad x+y=1$$`,
     sol: R`在 $(0,1)$ 有最小值 $0$；沒有最大值`,
     exp: R`【想法】列拉格朗日方程式解出臨界點，再判斷它是最大還是最小。
【步驟】1. 限制式 $g=x+y=1$，$\nabla f=\lambda\nabla g$：
$$2x=\lambda,\quad0=\lambda$$
2. $\lambda=0$，所以 $x=0$，代回限制式得 $y=1$。
3. $f=x^2\ge0$，而 $f(0,1)=0$，所以是最小值。
4. 限制式是一條無限長的直線，$x$ 可以任意大，$x^2$ 沒有上限，所以沒有最大值。
【小心】題目沒說求最大還是最小，兩個都要交代。$\lambda=0$ 是可以的，表示這個限制沒有影響到最小值。`},
    {no: "10", ch: "重積分", q: R`Evaluate the double integral
$$\iint_R(x+y)\,dA$$
where $R$ is the region bounded by $y=x$ and $y=x^2$.`,
     sol: R`$\dfrac3{20}$`,
     exp: R`【想法】先找交點決定範圍，再照順序積分。
【步驟】1. $x=x^2$ 得 $x=0,\ 1$。中間 $x\ge x^2$，所以 $x^2\le y\le x$。
2. 先積 $y$：
$$\int_{x^2}^x(x+y)\,dy=x(x-x^2)+\frac{x^2-x^4}2$$
$$=\frac32x^2-x^3-\frac12x^4$$
3. 再積 $x$：
$$\frac12-\frac14-\frac1{10}=\frac3{20}$$
【小心】在 0 到 1 之間，$x^2$ 比 $x$ 小，所以下限是 $x^2$，不要寫反。`}
  ]
}))(String.raw);
