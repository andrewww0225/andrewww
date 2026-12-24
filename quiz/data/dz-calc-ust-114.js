(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-114", name: "台聯大 114", rich: true, math: true, needExp: true,
  questions: [
    {sec: "填充", no: "1", ch: "函數與極限", q: R`Evaluate
$$\lim_{n\to\infty}\frac{\sqrt{n+1}+\sqrt n}{n\left(\sqrt{n+1}-\sqrt n\right)}$$`,
     sol: R`$4$`,
     exp: R`【想法】分母有兩個根號相減，上下同乘共軛 $\sqrt{n+1}+\sqrt n$。
【步驟】1. 分母變成 $n\left[(n+1)-n\right]=n$：
$$\frac{\left(\sqrt{n+1}+\sqrt n\right)^2}n$$
2. 展開分子：
$$\frac{2n+1+2\sqrt{n(n+1)}}n=2+\frac1n+2\sqrt{1+\frac1n}$$
3. $n\to\infty$ 時是 $2+0+2=4$。
【小心】平方要展開成三項，中間那項 $2\sqrt{n(n+1)}$ 除以 $n$ 之後趨近 2，不要漏掉。`},
    {sec: "填充", no: "2", ch: "微分", q: R`Define the function
$$F(x)=f(\ln(2\sin x)),\quad0<x<\pi$$
where $f$ is differentiable on $(-\infty,\infty)$ and $f'(0)=2$. Find $F'(\pi/6)$.`,
     sol: R`$2\sqrt3$`,
     exp: R`【想法】三層的合成函數，用連鎖律一層一層微分。
【步驟】1. 連鎖律：
$$F'(x)=f'(\ln(2\sin x))\cdot\frac{2\cos x}{2\sin x}$$
2. 代 $x=\frac{\pi}6$：$2\sin\frac{\pi}6=1$，$\ln1=0$，剛好用到 $f'(0)=2$。
3. $\cot\frac{\pi}6=\sqrt3$，所以答案是 $2\sqrt3$。
【小心】$\ln(2\sin x)$ 微分後 2 會約掉，剩 $\cot x$。題目只給 $f'(0)$，代進去如果不是 0，就表示前面算錯了。`},
    {sec: "填充", no: "3", ch: "積分", q: R`Find the following integral
$$\int e^{x^3}x^2\,dx$$`,
     sol: R`$\dfrac13e^{x^3}+C$`,
     exp: R`【想法】$x^3$ 的微分是 $3x^2$，題目剛好有 $x^2$，用變數變換。
【步驟】1. 設 $u=x^3$，$du=3x^2\,dx$，$x^2\,dx=\frac13\,du$：
$$\frac13\int e^u\,du=\frac13e^u+C=\frac13e^{x^3}+C$$
【小心】不定積分要寫 $+C$，這份考卷寫明答案完全正確才給分。`},
    {sec: "填充", no: "4", ch: "多變數微分", q: R`Find all critical points of the function
$$f(x,y)=x^3-6xy-y^2,\ -\infty<x<\infty,\ -\infty<y<\infty$$
and classify each critical point as a location where a local maximum, local minimum, or saddle point occurs.`,
     sol: R`$(0,0)$：saddle point（鞍點）
$(-6,18)$：local maximum（局部最大）`,
     exp: R`【想法】解 $f_x=f_y=0$，再看 $D$ 和 $f_{xx}$ 的正負。
【步驟】1. 解聯立：
$$3x^2-6y=0,\quad-6x-2y=0$$
第二式 $y=-3x$，代入第一式 $3x^2+18x=0$，$x=0$ 或 $-6$。
2. $f_{xx}=6x$，$f_{yy}=-2$，$f_{xy}=-6$：
$$D=-12x-36$$
$(0,0)$：$D=-36<0$，鞍點。
$(-6,18)$：$D=36>0$，$f_{xx}=-36<0$，局部最大。
【小心】$D=f_{xx}f_{yy}-f_{xy}^2$，$(-6)^2$ 是正的 36，再減掉。`},
    {sec: "填充", no: "5", ch: "級數", q: R`Find the rational number that is represented by the repeating decimal
$$2.\overline{21}=2.21212121\ldots$$`,
     sol: R`$\dfrac{73}{33}$`,
     exp: R`【想法】循環的部分是等比級數，或者用移位相減。
【步驟】1. 寫成等比級數，首項 $0.21$，公比 $0.01$：
$$0.\overline{21}=\frac{0.21}{1-0.01}=\frac{21}{99}=\frac7{33}$$
2. 加上整數：
$$2+\frac7{33}=\frac{73}{33}$$
【小心】循環兩位數，分母是 99，不是 100。最後要約分。`},
    {sec: "填充", no: "6", ch: "積分的應用", q: R`Calculate the area of the region that is completely enclosed by the graphs of the functions $f(x)=x^2$ and $g(x)=4-x^2$.`,
     sol: R`$\dfrac{16\sqrt2}3$`,
     exp: R`【想法】先找交點，再積分「上面減下面」。
【步驟】1. $x^2=4-x^2$，$x=\pm\sqrt2$。中間 $4-x^2$ 在上面。
2. 左右對稱，算一半再乘 2：
$$2\int_0^{\sqrt2}(4-2x^2)\,dx=2\left[4x-\frac23x^3\right]_0^{\sqrt2}$$
3. $(\sqrt2)^3=2\sqrt2$：
$$2\left(4\sqrt2-\frac{4\sqrt2}3\right)=\frac{16\sqrt2}3$$
【小心】高度是 $(4-x^2)-x^2=4-2x^2$，兩個 $x^2$ 都要算到。`},
    {sec: "填充", no: "7", ch: "重積分", q: R`Evaluate the double integral
$$\iint_R20x^2e^{-y}\,dA$$
where $R=\{(x,y):0\le x\le3,\ 0\le y\le2\}$.`,
     sol: R`$180(1-e^{-2})$`,
     exp: R`【想法】區域是長方形，函數又是 $x$ 的部分乘 $y$ 的部分，可以拆成兩個定積分相乘。
【步驟】1. 拆開：
$$20\left(\int_0^3x^2\,dx\right)\left(\int_0^2e^{-y}\,dy\right)$$
2. 分別算：
$$20\cdot9\cdot(1-e^{-2})=180(1-e^{-2})$$
【小心】只有「長方形區域」加上「可以拆成乘積」兩個條件都成立時，才能這樣分開算。`},
    {sec: "填充", no: "8", ch: "函數與極限", q: R`Find the domain of the following function:
$$f(x)=\frac{\sqrt{4-x^2}}{\ln(x-1)}$$`,
     sol: R`$(1,2)$，也就是 $1<x<2$`,
     exp: R`【想法】把每個限制列出來，取共同的範圍。
【步驟】1. 根號裡面不能是負的：$4-x^2\ge0$，$-2\le x\le2$。
2. 對數裡面要大於 0：$x-1>0$，$x>1$。
3. 分母不能是 0：$\ln(x-1)\ne0$，所以 $x-1\ne1$，$x\ne2$。
4. 合起來是 $1<x<2$。
【小心】第三個條件最容易忘記。$x=2$ 符合前兩個條件，但會讓分母變成 0，所以右邊不能包含 2。`},
    {sec: "計算", no: "1", ch: "級數", q: R`Find the Taylor series of the function
$$f(x)=\frac x{3+2x}$$
and determine its radius of convergence.`,
     sol: R`$\displaystyle\sum_{n=0}^{\infty}\frac{(-1)^n2^n}{3^{n+1}}x^{n+1}$，收斂半徑 $\dfrac32$`,
     exp: R`【想法】題目沒說展開的中心，就是在 $x=0$ 展開。把分母湊成 $1+t$，用等比級數。
【步驟】1. 分母提出 3：
$$\frac x{3+2x}=\frac x3\cdot\frac1{1+\frac{2x}3}$$
2. $\frac1{1+t}=\sum(-t)^n$，代 $t=\frac{2x}3$：
$$\frac x3\sum_{n=0}^{\infty}\left(-\frac{2x}3\right)^n=\sum_{n=0}^{\infty}\frac{(-1)^n2^n}{3^{n+1}}x^{n+1}$$
3. 等比級數在 $|t|<1$ 時收斂：
$$\left|\frac{2x}3\right|<1\ \Rightarrow\ |x|<\frac32$$
所以半徑是 $\frac32$。
【小心】前面還乘了 $\frac x3$，所以 $x$ 的次方是 $n+1$，3 的次方也是 $n+1$。寫開是 $\frac x3-\frac{2x^2}9+\frac{4x^3}{27}-\cdots$。`},
    {sec: "計算", no: "2", ch: "微分方程", q: R`Use the separation of variables to solve the following differential equation:
$$\frac{dQ}{dt}=2(100-Q),\quad t\ge0$$
with the initial condition $Q(0)=3$.`,
     sol: R`$Q(t)=100-97e^{-2t}$`,
     exp: R`【想法】把 $Q$ 移到一邊，$t$ 移到另一邊，兩邊積分。
【步驟】1. 分離變數：
$$\frac{dQ}{100-Q}=2\,dt$$
2. 兩邊積分：
$$-\ln|100-Q|=2t+C_1\ \Rightarrow\ 100-Q=Ce^{-2t}$$
3. $t=0$、$Q=3$：$C=97$。
所以 $Q=100-97e^{-2t}$。
【小心】$\frac1{100-Q}$ 積分會多一個負號。檢查：$t\to\infty$ 時 $Q\to100$，和方程式一致，因為 $Q=100$ 時不再變化。`},
    {sec: "計算", no: "3", ch: "微分的應用", q: R`To create an open box from a square piece of cardboard, we can cut out identical squares from each corner and then fold up the resulting flaps. If the cardboard measures 10 inches on each side, determine the dimensions of the box that will yield the maximum volume. Note: Points will be awarded only if calculus is used in the solution.`,
     sol: R`底是邊長 $\dfrac{20}3$ 英寸的正方形，高 $\dfrac53$ 英寸（最大體積 $\dfrac{2000}{27}$ 立方英寸）`,
     exp: R`【題意】邊長 10 英寸的正方形紙板，四個角各剪掉一樣大的小正方形，再折成沒有蓋子的盒子。盒子的長寬高是多少時，體積最大？一定要用微積分解。
【想法】設剪掉的小正方形邊長是 $x$，把體積寫成 $x$ 的函數，再微分。
【步驟】1. 折起來後高是 $x$，底的邊長是 $10-2x$，範圍是 $0<x<5$：
$$V(x)=x(10-2x)^2$$
2. 微分：
$$V'=(10-2x)^2-4x(10-2x)=(10-2x)(10-6x)$$
3. $V'=0$ 時 $x=5$ 或 $\frac53$。$x=5$ 時底是 0，不行，所以 $x=\frac53$。
4. 確認最大：$x<\frac53$ 時 $V'>0$，$x>\frac53$ 時 $V'<0$，所以是最大值。
5. 底的邊長 $10-\frac{10}3=\frac{20}3$，高 $\frac53$。
【小心】兩邊都要剪，所以是 $10-2x$。題目問的是盒子的尺寸，不能只回答 $x$。`}
  ]
}))(String.raw);
