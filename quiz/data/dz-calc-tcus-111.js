(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-tcus-111", name: "臺綜大 111", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(a)", ch: "函數與極限", q: R`Evaluate the following limit.
$$\lim_{x\to0}\frac{4^x-1}x$$`,
     sol: R`$\ln4$`,
     exp: R`【想法】這就是 $4^x$ 在 $x=0$ 的導數。
【步驟】1. $(4^x)'=4^x\ln4$。
2. 代 $x=0$：$\ln4$，也可以寫成 $2\ln2$。
【小心】$4^x$ 的導數要乘 $\ln4$，不是 $x\cdot4^{x-1}$。`},
    {no: "1(b)", ch: "函數與極限", q: R`Evaluate the following limit.
$$\lim_{x\to-6}\frac{\sqrt{10-x}-4}{x+6}$$`,
     sol: R`$-\dfrac18$`,
     exp: R`【想法】$\frac00$ 型，分子有根號，上下同乘共軛。
【步驟】1. 同乘 $\sqrt{10-x}+4$，分子變成
$$(10-x)-16=-(x+6)$$
2. 約掉 $x+6$：
$$\lim_{x\to-6}\frac{-1}{\sqrt{10-x}+4}=-\frac18$$
【小心】分子是 $-(x+6)$，有一個負號。`},
    {no: "2", ch: "積分", q: R`Compute the integral
$$\int_0^3|x^2-3x+2|\,dx.$$`,
     sol: R`$\dfrac{11}6$`,
     exp: R`【想法】先找絕對值裡面變號的地方，分段積分。
【步驟】1. $x^2-3x+2=(x-1)(x-2)$，在 $1<x<2$ 是負的，其他地方是正的。
2. 反導函數是 $F(x)=\frac{x^3}3-\frac{3x^2}2+2x$：
$F(0)=0$，$F(1)=\frac56$，$F(2)=\frac23$，$F(3)=\frac32$。
3. 三段相加，中間那段變號：
$$\left(\frac56-0\right)+\left(\frac56-\frac23\right)+\left(\frac32-\frac23\right)=\frac56+\frac16+\frac56=\frac{11}6$$
【小心】不能先積完再取絕對值，$\left|F(3)-F(0)\right|=\frac32$ 是錯的。`},
    {no: "3", ch: "積分", q: R`Compute the integral
$$\int_0^{\pi}e^{-x}\sin(\pi-x)\,dx.$$`,
     sol: R`$\dfrac{1+e^{-\pi}}2$`,
     exp: R`【想法】$\sin(\pi-x)=\sin x$，先化簡，再分部積分兩次。
【步驟】1. 設 $I=\int_0^{\pi}e^{-x}\sin x\,dx$。
2. 第一次分部積分，邊界項 $\left[-e^{-x}\sin x\right]_0^{\pi}=0$：
$$I=\int_0^{\pi}e^{-x}\cos x\,dx$$
3. 第二次分部積分：
$$I=\left[-e^{-x}\cos x\right]_0^{\pi}-\int_0^{\pi}e^{-x}\sin x\,dx$$
$$I=(e^{-\pi}+1)-I$$
4. $2I=1+e^{-\pi}$，$I=\frac{1+e^{-\pi}}2$。
【小心】$-e^{-\pi}\cos\pi=+e^{-\pi}$，因為 $\cos\pi=-1$。`},
    {no: "4", ch: "積分", q: R`Compute the integral
$$\int_1^9\frac1{\sqrt x(1+\sqrt x)^2}\,dx.$$`,
     sol: R`$\dfrac12$`,
     exp: R`【想法】$1+\sqrt x$ 的導數是 $\frac1{2\sqrt x}$，前面剛好有 $\frac1{\sqrt x}$，換變數。
【步驟】1. 設 $u=1+\sqrt x$，$\frac1{\sqrt x}\,dx=2\,du$。
2. $x=1$ 時 $u=2$，$x=9$ 時 $u=4$：
$$2\int_2^4u^{-2}\,du=2\left(\frac12-\frac14\right)=\frac12$$
【小心】上下限也要跟著換成 $u$ 的值。`},
    {no: "5", ch: "積分", q: R`Compute the integral
$$\int_0^2\frac1{6x^2+7x+2}\,dx.$$`,
     sol: R`$\ln\dfrac54$`,
     exp: R`【想法】分母可以分解，拆成部分分式。
【步驟】1. $6x^2+7x+2=(2x+1)(3x+2)$：
$$\frac1{(2x+1)(3x+2)}=\frac2{2x+1}-\frac3{3x+2}$$
2. 積分，係數剛好抵消：
$$\left[\ln(2x+1)-\ln(3x+2)\right]_0^2=\ln\frac58-\ln\frac12=\ln\frac54$$
【小心】$\int\frac2{2x+1}\,dx=\ln(2x+1)$，除以 2 之後係數是 1。拆完可以代 $x=0$ 檢查：$2-\frac32=\frac12$，和原式一樣。`},
    {no: "6", ch: "微分的應用", q: R`Find the slope of the tangent line to the graph of $y^2(x^2+y^2)=x^2$ at the point $\left(\dfrac{\sqrt2}2,\dfrac{\sqrt2}2\right)$.`,
     sol: R`$\dfrac13$`,
     exp: R`【想法】先乘開再隱微分，代點求 $y'$。
【步驟】1. $x^2y^2+y^4=x^2$，兩邊對 $x$ 微分：
$$2xy^2+2x^2yy'+4y^3y'=2x$$
2. 在這一點 $x=y$，設都等於 $a$，$a^2=\frac12$。每一項除以 $2a$：
$$a^2+a^2y'+2a^2y'=1$$
3. 代 $a^2=\frac12$：
$$\frac12+\frac32y'=1\ \Rightarrow\ y'=\frac13$$
【小心】$x^2y^2$ 要用乘法規則，會有兩項。`},
    {no: "7(a)", ch: "多變數微分", q: R`Define $u(x,y)=y+xe^{xy}$, where $x=2s+t$ and $y=2t+1$.
Find $\dfrac{\partial u}{\partial x}$ when $(x,y)=(0,1)$.`,
     sol: R`$1$`,
     exp: R`【想法】對 $x$ 偏微分，把 $y$ 當常數。
【步驟】1. $xe^{xy}$ 用乘法規則：
$$\frac{\partial u}{\partial x}=e^{xy}+xye^{xy}$$
2. 代 $(0,1)$：$1+0=1$。
【小心】$e^{xy}$ 對 $x$ 微分要乘 $y$。`},
    {no: "7(b)", ch: "多變數微分", q: R`Define $u(x,y)=y+xe^{xy}$, where $x=2s+t$ and $y=2t+1$.
Find $\dfrac{\partial u}{\partial t}$ when $(s,t)=(0,0)$.`,
     sol: R`$3$`,
     exp: R`【想法】多變數的連鎖律，$t$ 會透過 $x$ 和 $y$ 兩條路影響 $u$。
【步驟】1. 連鎖律：
$$\frac{\partial u}{\partial t}=\frac{\partial u}{\partial x}\cdot\frac{\partial x}{\partial t}+\frac{\partial u}{\partial y}\cdot\frac{\partial y}{\partial t}$$
2. $(s,t)=(0,0)$ 時 $x=0$、$y=1$。
3. $\frac{\partial u}{\partial x}=e^{xy}+xye^{xy}=1$，$\frac{\partial u}{\partial y}=1+x^2e^{xy}=1$。
4. $\frac{\partial x}{\partial t}=1$、$\frac{\partial y}{\partial t}=2$，所以是 $1\cdot1+1\cdot2=3$。
【小心】要先把 $(s,t)$ 換成 $(x,y)$，不能把 $(0,0)$ 直接當成 $x$、$y$ 代進去。`},
    {no: "8(a)", ch: "級數", q: R`Let $\{a_n\}_{n\in\mathbb{N}}$ be a sequence defined by $a_n=\dfrac{2^n}{n!}$. Find $\displaystyle\sum_{n=1}^{\infty}na_n$.`,
     sol: R`$2e^2$`,
     exp: R`【想法】$n$ 和 $n!$ 約掉一個，變成 $e^x$ 的級數。
【步驟】1. 約分：
$$\frac{n\cdot2^n}{n!}=\frac{2^n}{(n-1)!}=2\cdot\frac{2^{n-1}}{(n-1)!}$$
2. 設 $k=n-1$：
$$2\sum_{k=0}^{\infty}\frac{2^k}{k!}=2e^2$$
【小心】提出一個 2，次方才會和階乘對上。`},
    {no: "8(b)", ch: "級數", q: R`Use the Integral Test to determine whether the series
$$\sum_{n=1}^{\infty}\frac1{n(\ln n)}$$
is convergent or divergent?`,
     sol: R`發散（divergent）`,
     exp: R`【題意】$n=1$ 時 $\ln1=0$，第一項沒有定義，應該是印錯，要從 $n=2$ 開始。少掉前面幾項不影響收斂或發散。
【想法】積分審斂法：$f(x)=\frac1{x\ln x}$ 在 $x\ge2$ 是正的、連續、遞減，級數和瑕積分同時收斂或發散。
【步驟】1. 設 $u=\ln x$，$du=\frac1x\,dx$：
$$\int_2^{\infty}\frac1{x\ln x}\,dx=\left[\ln(\ln x)\right]_2^{\infty}$$
2. $x\to\infty$ 時 $\ln(\ln x)\to\infty$，積分發散，所以級數發散。
【小心】一般項趨近 0 不代表收斂。同類的 $\sum\frac1{n(\ln n)^p}$ 要 $p>1$ 才收斂。`},
    {no: "9", ch: "多變數微分", q: R`Find the absolute maxima and absolute minima of
$$f(x,y)=3x^2+2y^2-4y$$
on the region $R$ in the $xy$-plane bounded by the graphs of $y=x^2$ and $y=4$.`,
     sol: R`最大值 $28$，在 $(2,4)$ 和 $(-2,4)$
最小值 $-2$，在 $(0,1)$`,
     exp: R`【想法】內部臨界點、兩段邊界、轉角點都算出來比較。
【步驟】1. 內部：$f_x=6x=0$、$f_y=4y-4=0$，得 $(0,1)$，在區域裡，$f=-2$。
2. 上邊界 $y=4$，$-2\le x\le2$：
$$f=3x^2+16$$
最小 16（$x=0$），最大 28（$x=\pm2$）。
3. 下邊界 $x^2=y$，$0\le y\le4$：
$$f=3y+2y^2-4y=2y^2-y$$
$y=\frac14$ 時最小，是 $-\frac18$；$y=4$ 時最大，是 28。
4. 比較：最大 28，最小 $-2$。
【小心】$y=x^2$ 上代掉 $x^2$ 比較快，但要記得 $y$ 的範圍是 0 到 4。`},
    {no: "10", ch: "多變數微分", q: R`Use Lagrange multipliers to find the extreme values of
$$f(x,y)=\frac54x^2+\frac74y^2-\frac{\sqrt3}2xy$$
subject to the constraint $x^2+y^2=1$.`,
     sol: R`最大值 $2$，在 $\pm\left(\dfrac12,-\dfrac{\sqrt3}2\right)$
最小值 $1$，在 $\pm\left(\dfrac{\sqrt3}2,\dfrac12\right)$`,
     exp: R`【想法】$\nabla f=\lambda\nabla g$ 會得到 $x$、$y$ 的齊次方程組，要有非零解，行列式必須是 0。
【步驟】1. 方程式除以 2：
$$\frac54x-\frac{\sqrt3}4y=\lambda x$$
$$-\frac{\sqrt3}4x+\frac74y=\lambda y$$
2. 行列式為 0：
$$\left(\frac54-\lambda\right)\left(\frac74-\lambda\right)-\frac3{16}=0$$
$$\lambda^2-3\lambda+2=0\ \Rightarrow\ \lambda=1,\ 2$$
3. 第一式乘 $x$、第二式乘 $y$ 相加，左邊就是 $f$，右邊是 $\lambda(x^2+y^2)=\lambda$。所以 $f$ 的極值就是 $\lambda$。
4. $\lambda=1$：$x=\sqrt3\,y$，點是 $\pm\left(\frac{\sqrt3}2,\frac12\right)$，最小值 1。
5. $\lambda=2$：$y=-\sqrt3\,x$，點是 $\pm\left(\frac12,-\frac{\sqrt3}2\right)$，最大值 2。
【小心】二次式在單位圓上的極值就是 $\lambda$，不用再把點代回去算，但代一次可以檢查。`}
  ]
}))(String.raw);
