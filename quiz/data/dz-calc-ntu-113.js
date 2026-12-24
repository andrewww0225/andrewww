(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-113", name: "台大 113", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(a)", ch: "微分", q: R`Consider the curve $y=1-x+\tan(x)$ for $-\frac{\pi}2<x<\frac{\pi}2$. Find
$$\left.\frac{dy}{dx}\right|_{x=\frac{\pi}4}\ \text{and}\ \left.\frac{d^2y}{dx^2}\right|_{x=\frac{\pi}4}$$`,
     sol: R`$\dfrac{dy}{dx}=1$，$\dfrac{d^2y}{dx^2}=4$`,
     exp: R`【想法】連續微分兩次，再代入 $x=\frac{\pi}4$。
【步驟】1. 微分一次：
$$y'=-1+\sec^2x$$
$\sec\frac{\pi}4=\sqrt2$，所以 $y'=-1+2=1$。
2. 再微分一次：
$$y''=2\sec x\cdot\sec x\tan x=2\sec^2x\tan x$$
代入得 $y''=2\cdot2\cdot1=4$。
【小心】$\sec^2x$ 是「$\sec x$ 的平方」，微分要用連鎖律，不是只寫 $2\sec x$。`},
    {no: "1(b)", ch: "微分的應用", q: R`For a point $P$ on a smooth plane curve $C$, the osculating circle $O$ to $C$ at $P$ is defined to be the circle that satisfies two conditions:
(1) the circle $O$ and the curve $C$ share the same tangent line at $P$;
(2) the rate of change of the slope of tangent of $C$ at $P$ equals that of $O$ at $P$.
Now consider the curve $C:y=1-x+\tan(x)$ for $-\frac{\pi}2<x<\frac{\pi}2$. Find the center and the radius of the osculating circle $O$ to $C$ at the point whose $x$-coordinate equals $\frac{\pi}4$.`,
     sol: R`圓心 $\left(\dfrac{\pi}4-\dfrac12,\ \dfrac52-\dfrac{\pi}4\right)$，半徑 $\dfrac{\sqrt2}2$`,
     exp: R`【題意】密切圓和曲線在 $P$ 點有同一條切線，而且兩者的二階導數也一樣。求 $x=\frac{\pi}4$ 那一點的密切圓的圓心和半徑。
【想法】設圓心 $(a,b)$，對圓的方程式隱微分兩次，再把曲線在 $P$ 的 $y'=1$、$y''=4$ 代進去。
【步驟】1. $P$ 點的 $y$ 坐標是 $1-\frac{\pi}4+1=2-\frac{\pi}4$。
2. 圓 $(x-a)^2+(y-b)^2=r^2$ 微分一次：
$$(x-a)+(y-b)y'=0$$
再微分一次：
$$1+(y')^2+(y-b)y''=0$$
3. 代 $y'=1$、$y''=4$：$2+4(y-b)=0$，得 $y-b=-\frac12$；再代回第一式，得 $x-a=\frac12$。
4. 圓心：
$$a=\frac{\pi}4-\frac12,\quad b=2-\frac{\pi}4+\frac12=\frac52-\frac{\pi}4$$
半徑：
$$r=\sqrt{\frac14+\frac14}=\frac{\sqrt2}2$$
【小心】也可以直接用公式 $r=\frac{(1+(y')^2)^{3/2}}{|y''|}=\frac{2\sqrt2}4$ 驗算。$y''>0$ 表示曲線開口向上，圓心要在曲線上方。`},
    {no: "2(a)", ch: "積分", q: R`Consider $\displaystyle f(x)=\int_1^x\frac1{\sqrt{1+t^5}}\,dt$ for $x\ge1$. Prove that $f(x)<f(y)$ whenever $1\le x<y$.`,
     sol: R`$f(y)-f(x)=\displaystyle\int_x^y\frac1{\sqrt{1+t^5}}\,dt>0$，所以 $f(x)<f(y)$`,
     exp: R`【想法】要證明 $f$ 遞增，把兩個積分相減，看剩下那一段是不是正的。
【步驟】1. 相減，剩下 $x$ 到 $y$ 這一段：
$$f(y)-f(x)=\int_x^y\frac1{\sqrt{1+t^5}}\,dt$$
2. $t\ge1$ 時，$\frac1{\sqrt{1+t^5}}>0$，而且是連續函數。
3. 正的連續函數在 $x<y$ 的區間積分，結果大於 0，所以 $f(x)<f(y)$。
【小心】也可以用微積分基本定理：$f'(x)=\frac1{\sqrt{1+x^5}}>0$，所以 $f$ 嚴格遞增。兩種寫法選一種寫完整就好。`},
    {no: "2(b)", ch: "積分", q: R`Consider $\displaystyle f(x)=\int_1^x\frac1{\sqrt{1+t^5}}\,dt$ for $x\ge1$. Prove that $f(x)<\frac23$ for all $x\ge1$ and also show that $f(4)>\frac13$.`,
     sol: R`上界：和 $t^{-5/2}$ 比較，$f(x)\le\frac23\left(1-x^{-3/2}\right)<\frac23$
下界：用 $1+t^5\le2t^5$，$f(4)\ge\frac{7}{12\sqrt2}\approx0.41>\frac13$`,
     exp: R`【想法】這個積分算不出來，要找好積分的函數來比大小：分母放小，值變大，得到上界；分母放大，值變小，得到下界。
【步驟】1. 上界：$1+t^5>t^5$，所以
$$\frac1{\sqrt{1+t^5}}<t^{-5/2}$$
積分得到
$$f(x)\le\int_1^xt^{-5/2}\,dt=\frac23\left(1-x^{-3/2}\right)<\frac23$$
2. 下界：$t\ge1$ 時 $1\le t^5$，所以 $1+t^5\le2t^5$：
$$\frac1{\sqrt{1+t^5}}\ge\frac1{\sqrt2}t^{-5/2}$$
$$f(4)\ge\frac1{\sqrt2}\cdot\frac23\left(1-\frac18\right)=\frac7{12\sqrt2}$$
3. $\frac7{12\sqrt2}\approx0.41$，比 $\frac13$ 大。不用計算機也能確認：$7\times3=21$，$12\sqrt2<17$，所以 $\frac7{12\sqrt2}>\frac13$。
【小心】$x=1$ 時 $f(1)=0$，也小於 $\frac23$，所以上界的第一個符號寫 $\le$ 才涵蓋所有 $x\ge1$。`},
    {no: "2(c)", ch: "積分", q: R`Consider $\displaystyle f(x)=\int_1^x\frac1{\sqrt{1+t^5}}\,dt$ for $x\ge1$. Let $g(u)$, where $0<u<f(4)$, be a function such that $f(g(u))=u$. Find $g'(u)$ and $g''(u)$ in terms of $g(u)$.`,
     sol: R`$g'(u)=\sqrt{1+[g(u)]^5}$，$g''(u)=\dfrac52[g(u)]^4$`,
     exp: R`【想法】$g$ 是 $f$ 的反函數。把 $f(g(u))=u$ 兩邊對 $u$ 微分就可以解出 $g'$。
【步驟】1. 微積分基本定理：$f'(x)=\frac1{\sqrt{1+x^5}}$。
2. $f(g(u))=u$ 兩邊微分：
$$f'(g)\cdot g'=1\ \Rightarrow\ g'=\sqrt{1+g^5}$$
3. 再微分一次，記得連鎖律：
$$g''=\frac{5g^4\cdot g'}{2\sqrt{1+g^5}}$$
把 $g'=\sqrt{1+g^5}$ 代進去，剛好約掉：
$$g''=\frac52g^4$$
【小心】微分 $g^5$ 時會多一個 $g'$，這就是後面能約掉的原因，不要漏寫。`},
    {no: "2(d)", ch: "微分的應用", q: R`Consider $\displaystyle f(x)=\int_1^x\frac1{\sqrt{1+t^5}}\,dt$ for $x\ge1$. Let $g(u)$, where $0<u<f(4)$, be a function such that $f(g(u))=u$. Let $h(u)=e^u-g(u)$, where $0<u<f(4)$. Prove that $h(u)$ does not have a local minimum value.`,
     sol: R`在任何滿足 $h'(u)=0$ 的點，$h''(u)<0$，只可能是局部最大值，所以沒有局部最小值`,
     exp: R`【想法】先假設某一點是局部最小值，那裡一定有 $h'=0$，再證明那裡的 $h''$ 是負的，得到矛盾。
【步驟】1. 上一小題算出 $g'=\sqrt{1+g^5}$，$g''=\frac52g^4$，所以：
$$h'=e^u-\sqrt{1+g^5},\quad h''=e^u-\frac52g^4$$
2. 如果 $u_0$ 是局部最小值，因為 $h$ 可微，所以 $h'(u_0)=0$，也就是 $e^{u_0}=\sqrt{1+g^5}$。代進 $h''$：
$$h''(u_0)=\sqrt{1+g^5}-\frac52g^4$$
3. $u_0>0$ 時 $g(u_0)>1$，所以 $1+g^5<2g^5$：
$$\sqrt{1+g^5}<\sqrt2\,g^{5/2}<\sqrt2\,g^4<\frac52g^4$$
4. 所以 $h''(u_0)<0$，$u_0$ 是局部最大值，和假設矛盾。
【小心】一定要說明 $g(u_0)>1$，$g^{5/2}<g^4$ 才成立。理由是 $f(1)=0$、$f$ 遞增，而 $u_0>0$。`},
    {no: "3(a)", ch: "多變數微分", q: R`Let $a\in\mathbb{R}$ and $f(x,y,z)$, $g(x,y,z)$ be two smooth functions $\mathbb{R}^3\to\mathbb{R}$. Consider the optimization problem: Maximize $f(x,y,z)$ subject to $g(x,y,z)=a$.
Suppose, for each $a\in\mathbb{R}$, it is known that
(1) the maximum value $f_{\max}(a)$ of $f(x,y,z)$ is attained at $\mathbf{r}(a)=(x^*(a),y^*(a),z^*(a))$, i.e. $f_{\max}(a)=f(\mathbf{r}(a))$;
(2) there exists $\lambda(a)\in\mathbb{R}$ such that $\nabla f(\mathbf{r}(a))=\lambda(a)\cdot\nabla g(\mathbf{r}(a))$.
Prove that $\dfrac{df_{\max}}{da}=\lambda(a)$.`,
     sol: R`用連鎖律：
$$\begin{aligned}\frac{df_{\max}}{da}&=\nabla f\cdot\mathbf{r}'(a)\\&=\lambda\nabla g\cdot\mathbf{r}'(a)\\&=\lambda\cdot\frac{d}{da}(a)=\lambda(a)\end{aligned}$$`,
     exp: R`【題意】在 $g=a$ 的限制下求 $f$ 的最大值。限制的數字 $a$ 改變時，最大值跟著改變。證明最大值對 $a$ 的變化率剛好就是拉格朗日乘數 $\lambda$。
【想法】$f_{\max}$ 和限制式都是 $a$ 的函數，兩個都用連鎖律對 $a$ 微分，再用條件 (2) 連起來。
【步驟】1. 假設 $\mathbf{r}(a)$ 可以微分（題目沒寫，作答時要註明）。對 $f_{\max}(a)=f(\mathbf{r}(a))$ 微分：
$$\frac{df_{\max}}{da}=\nabla f(\mathbf{r}(a))\cdot\mathbf{r}'(a)$$
2. 用條件 (2) 把 $\nabla f$ 換掉：
$$\frac{df_{\max}}{da}=\lambda(a)\,\nabla g(\mathbf{r}(a))\cdot\mathbf{r}'(a)$$
3. 最大值的點一定滿足限制式 $g(\mathbf{r}(a))=a$，兩邊對 $a$ 微分：
$$\nabla g(\mathbf{r}(a))\cdot\mathbf{r}'(a)=1$$
4. 代回去，得到 $\frac{df_{\max}}{da}=\lambda(a)$。
【小心】第 3 步是關鍵：限制式對每一個 $a$ 都成立，所以才能兩邊微分。經濟學的「影子價格」就是這個 $\lambda$。`},
    {no: "3(b)", ch: "多變數微分", q: R`It is known that a differentiable function $f(x,y,z)$, when restricted to the surface $z=x^3+y^4-3xy^2+1$, attains a global maximum value at $(-1,1,4)$. Moreover, $f_y(-1,1,4)=20$. Use linearization to estimate the change of the maximum value when $f(x,y,z)$ is restricted to the surface $z=x^3+y^4-3xy^2+0.8$ instead.
(You may use $\dfrac{df_{\max}}{da}=\lambda(a)$ from part (a).)`,
     sol: R`最大值大約增加 $0.4$`,
     exp: R`【題意】$f$ 限制在曲面上時，最大值出現在 $(-1,1,4)$，而且那裡 $f_y=20$。曲面的常數從 1 改成 0.8，最大值大約改變多少？
【想法】把曲面寫成 $g=a$ 的形式，$a$ 就是那個常數。上一小題證明過 $\frac{df_{\max}}{da}=\lambda$，所以改變量大約是 $\lambda\cdot\Delta a$。
【步驟】1. 設 $g(x,y,z)=z-x^3-y^4+3xy^2$，原來的曲面是 $g=1$，新的是 $g=0.8$，所以 $\Delta a=-0.2$。
2. $g_y=-4y^3+6xy$，在 $(-1,1,4)$ 是 $-4-6=-10$。
3. 由 $f_y=\lambda g_y$ 得 $20=-10\lambda$，$\lambda=-2$。
4. 改變量大約是：
$$\lambda\cdot\Delta a=(-2)(-0.2)=0.4$$
【小心】$g$ 要寫成「等於常數」的樣子再微分，正負號最容易錯。題目括號裡的提示是我加的，原卷是同一大題的 (a) 小題。`},
    {no: "4(a)", ch: "瑕積分", q: R`Evaluate the following integral.
$$\int_0^1\frac1{\sqrt{x(1-x)}}\,dx$$`,
     sol: R`$\pi$`,
     exp: R`【想法】$x=0$ 和 $x=1$ 時分母都是 0，兩端都是瑕點。根號裡配方以後是 $\arcsin$ 的形式。
【步驟】1. 配方：
$$x-x^2=\frac14-\left(x-\frac12\right)^2$$
2. 套 $\int\frac{du}{\sqrt{a^2-u^2}}=\arcsin\frac ua+C$，其中 $a=\frac12$、$u=x-\frac12$：
$$\int\frac{dx}{\sqrt{x-x^2}}=\arcsin(2x-1)+C$$
3. 兩端取極限：
$$\arcsin(1)-\arcsin(-1)=\frac{\pi}2+\frac{\pi}2=\pi$$
【小心】也可以設 $x=\sin^2\theta$，會變成 $\int_0^{\pi/2}2\,d\theta$，答案一樣。兩端都是瑕點，計算題要寫出取極限的步驟。`},
    {no: "4(b)", ch: "積分", q: R`Evaluate the following integral.
$$\int_1^2\frac1{x^5}\cdot e^{-1/x^2}\,dx$$`,
     sol: R`$\dfrac58e^{-1/4}-\dfrac1e$`,
     exp: R`【想法】指數是 $-\frac1{x^2}$，微分後有 $\frac1{x^3}$，所以把 $\frac1{x^5}$ 拆成 $\frac1{x^2}\cdot\frac1{x^3}$。
【步驟】1. 設 $u=\frac1{x^2}$，則 $du=-\frac2{x^3}\,dx$。$x=1$ 時 $u=1$，$x=2$ 時 $u=\frac14$：
$$\int_1^{1/4}ue^{-u}\left(-\frac12\right)du=\frac12\int_{1/4}^1ue^{-u}\,du$$
2. 分部積分：
$$\int ue^{-u}\,du=-(u+1)e^{-u}+C$$
3. 代入上下限：
$$\frac12\left[-2e^{-1}+\frac54e^{-1/4}\right]=\frac58e^{-1/4}-\frac1e$$
【小心】換變數後上限比下限小，把上下限對調時負號會消掉，兩件事要一起做。`},
    {no: "4(c)", ch: "重積分", q: R`Evaluate the following integral.
$$\iint_R\sqrt{4-x^2-y^2}\,dA$$
where $R$ is the region enclosed by $x^2+y^2=2x$.`,
     sol: R`$\dfrac{8\pi}3-\dfrac{32}9$`,
     exp: R`【想法】有 $x^2+y^2$，區域又是圓，用極坐標。圓 $x^2+y^2=2x$ 變成 $r=2\cos\theta$。
【步驟】1. 範圍：$-\frac{\pi}2\le\theta\le\frac{\pi}2$，$0\le r\le2\cos\theta$。
$$\int_{-\pi/2}^{\pi/2}\int_0^{2\cos\theta}\sqrt{4-r^2}\,r\,dr\,d\theta$$
2. 先積 $r$：
$$\left[-\frac13(4-r^2)^{3/2}\right]_0^{2\cos\theta}=\frac83\left(1-|\sin\theta|^3\right)$$
3. 再積 $\theta$。左右對稱，算 0 到 $\frac{\pi}2$ 再乘 2：
$$\frac{16}3\int_0^{\pi/2}\left(1-\sin^3\theta\right)d\theta=\frac{16}3\left(\frac{\pi}2-\frac23\right)$$
答案是 $\frac{8\pi}3-\frac{32}9$。
【小心】$(4\sin^2\theta)^{3/2}=8|\sin\theta|^3$，要有絕對值。如果漏掉，$\sin^3\theta$ 正負兩半會互相抵消，算出 $\frac{8\pi}3$，比正確答案多了 $\frac{32}9$。`},
    {no: "4(d)", ch: "重積分", q: R`Evaluate the following integral.
$$\int_0^1\int_{\sqrt x}^1\int_0^{1-y}\sin\left((z-1)^4\right)dz\,dy\,dx$$`,
     sol: R`$\dfrac{1-\cos1}{12}$`,
     exp: R`【想法】$\sin((z-1)^4)$ 對 $z$ 積不出來，所以改變積分順序，把 $z$ 放到最後。
【步驟】1. 把區域寫出來：$0\le x\le1$，$\sqrt x\le y\le1$，$0\le z\le1-y$。換成先積 $x$、再積 $y$、最後積 $z$：
$$0\le x\le y^2,\quad0\le y\le1-z,\quad0\le z\le1$$
2. 積 $x$ 得 $y^2$，再積 $y$：
$$\int_0^{1-z}y^2\,dy=\frac{(1-z)^3}3$$
3. 最後積 $z$，設 $w=(1-z)^4$，$dw=-4(1-z)^3\,dz$：
$$\frac13\int_0^1(1-z)^3\sin\left((1-z)^4\right)dz=\frac1{12}\int_0^1\sin w\,dw$$
答案是 $\frac{1-\cos1}{12}$。
【小心】$(z-1)^4=(1-z)^4$，四次方可以直接換；三次方就不行，會差一個負號。`}
  ]
}))(String.raw);
