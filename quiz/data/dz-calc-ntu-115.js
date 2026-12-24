(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-115", name: "台大 115", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(a)", ch: "微分", q: R`Fill in the blank.
$$\frac{d}{dx}\left((\sin x)^x\right)=\text{____}$$`,
     sol: R`$(\sin x)^x\left[\ln(\sin x)+x\cot x\right]$`,
     exp: R`【想法】底數和指數都有 $x$，不能直接套 $x^n$ 或 $a^x$ 的公式。先取 $\ln$ 把指數拿下來，再微分（對數微分法）。
【步驟】1. 設 $y=(\sin x)^x$，兩邊取對數：
$$\ln y=x\ln(\sin x)$$
2. 兩邊對 $x$ 微分，右邊用乘法公式：
$$\frac{y'}{y}=\ln(\sin x)+x\cdot\frac{\cos x}{\sin x}$$
3. 把 $y$ 乘回去：
$$y'=(\sin x)^x\left[\ln(\sin x)+x\cot x\right]$$
【小心】最後要把 $y$ 換回 $(\sin x)^x$，答案裡不能留 $y$。`},
    {no: "1(b)", ch: "微分", q: R`Fill in the blank.
$$\frac{d^2}{dx^2}\arctan(2x)=\text{____}$$`,
     sol: R`$-\dfrac{16x}{(1+4x^2)^2}$`,
     exp: R`【想法】$\frac{d}{dx}\arctan u=\frac{u'}{1+u^2}$，連續微分兩次。
【步驟】1. 微分一次：
$$\frac2{1+(2x)^2}=2(1+4x^2)^{-1}$$
2. 再微分一次：
$$2\cdot(-1)(1+4x^2)^{-2}\cdot8x=-\frac{16x}{(1+4x^2)^2}$$
【小心】$(2x)^2=4x^2$，不是 $2x^2$。第一次微分時裡面的 2 也要乘出來。`},
    {no: "1(c)", ch: "積分", q: R`Fill in the blank.
$$\int\frac{\ln x}{x^2}\,dx=\text{____}$$`,
     sol: R`$-\dfrac{\ln x+1}x+C$`,
     exp: R`【想法】$\ln x$ 微分後會變簡單，所以用分部積分，讓 $u=\ln x$。
【步驟】1. 設 $u=\ln x$，$dv=\frac1{x^2}\,dx$，則 $du=\frac1x\,dx$，$v=-\frac1x$：
$$\int\frac{\ln x}{x^2}\,dx=-\frac{\ln x}x+\int\frac1{x^2}\,dx$$
2. 剩下的積分是 $-\frac1x$：
$$-\frac{\ln x}x-\frac1x+C=-\frac{\ln x+1}x+C$$
【小心】不定積分一定要寫 $+C$。可以把答案微分回去，檢查是不是原來的函數。`},
    {no: "1(d)", ch: "積分", q: R`Fill in the blank.
$$\frac{d}{dx}\int_x^{x^2}\sin(t^2)\,dt=\text{____}$$`,
     sol: R`$2x\sin(x^4)-\sin(x^2)$`,
     exp: R`【想法】上下限都有 $x$ 的積分，用微積分基本定理：代上限再乘上限的微分，減掉代下限再乘下限的微分。
【步驟】1. 公式：
$$\frac d{dx}\int_{a(x)}^{b(x)}f(t)\,dt=f(b)\,b'-f(a)\,a'$$
2. 上限 $b=x^2$，$b'=2x$，$f(b)=\sin(x^4)$。
3. 下限 $a=x$，$a'=1$，$f(a)=\sin(x^2)$。
所以答案是 $2x\sin(x^4)-\sin(x^2)$。
【小心】代上限時是把 $t$ 換成 $x^2$，所以 $t^2$ 變成 $x^4$。不用真的把 $\sin(t^2)$ 積出來，它也積不出來。`},
    {no: "1(e)", ch: "瑕積分", q: R`Fill in the blank.
$$\int_0^{\infty}x^2e^{-x}\,dx=\text{____}$$`,
     sol: R`$2$`,
     exp: R`【想法】分部積分兩次，每次把 $x$ 的次方降一次。
【步驟】1. 第一次，$u=x^2$，$dv=e^{-x}\,dx$：
$$\left[-x^2e^{-x}\right]_0^{\infty}+2\int_0^{\infty}xe^{-x}\,dx$$
$x\to\infty$ 時 $x^2e^{-x}\to0$，所以前面那項是 0。
2. 第二次：
$$\int_0^{\infty}xe^{-x}\,dx=\left[-xe^{-x}\right]_0^{\infty}+\int_0^{\infty}e^{-x}\,dx=1$$
3. 答案是 $2\cdot1=2$。
【小心】可以記住 $\int_0^{\infty}x^ne^{-x}\,dx=n!$，這題 $n=2$，所以是 $2!=2$。填充題用這個最快。`},
    {no: "1(f)", ch: "函數與極限", q: R`Fill in the blank.
$$\lim_{x\to0}\frac{\sin x-x\cos x}{x^3}=\text{____}$$`,
     sol: R`$\dfrac13$`,
     exp: R`【想法】$x=0$ 時是 $\frac00$ 型，用羅必達法則。
【步驟】1. 上面微分，$\cos x$ 會消掉：
$$\cos x-(\cos x-x\sin x)=x\sin x$$
2. 下面微分是 $3x^2$，所以：
$$\lim_{x\to0}\frac{x\sin x}{3x^2}=\lim_{x\to0}\frac{\sin x}{3x}=\frac13$$
【小心】$x\cos x$ 要用乘法公式微分。約分以後就能用 $\frac{\sin x}x\to1$，不用一直羅必達下去。`},
    {no: "1(g)", ch: "函數與極限", q: R`Fill in the blank.
$$\lim_{x\to\infty}x\left(\sqrt{x^2+1}-x\right)=\text{____}$$`,
     sol: R`$\dfrac12$`,
     exp: R`【想法】這是 $\infty\cdot(\infty-\infty)$，看不出大小。乘以共軛 $\sqrt{x^2+1}+x$ 把根號化掉。
【步驟】1. 上下同乘共軛：
$$x\cdot\frac{(x^2+1)-x^2}{\sqrt{x^2+1}+x}=\frac x{\sqrt{x^2+1}+x}$$
2. 上下同除以 $x$：
$$\frac1{\sqrt{1+\frac1{x^2}}+1}\to\frac1{1+1}=\frac12$$
【小心】不能說「$\sqrt{x^2+1}$ 和 $x$ 差不多，所以相減是 0」。相減的確趨近 0，但前面乘了趨近無限大的 $x$。`},
    {no: "1(h)", ch: "積分", q: R`Fill in the blank.
$$\lim_{n\to\infty}\sum_{k=1}^n\frac n{n^2+k^2}=\text{____}$$`,
     sol: R`$\dfrac{\pi}4$`,
     exp: R`【想法】$n$ 項加起來取極限，想辦法湊成黎曼和 $\sum f\left(\frac kn\right)\cdot\frac1n$，就能換成定積分。
【步驟】1. 上下同除以 $n^2$：
$$\frac n{n^2+k^2}=\frac1n\cdot\frac1{1+\left(\frac kn\right)^2}$$
2. $\frac kn$ 換成 $x$，$\frac1n$ 換成 $dx$，範圍是 0 到 1：
$$\int_0^1\frac1{1+x^2}\,dx=\left[\arctan x\right]_0^1=\frac{\pi}4$$
【小心】一定要先提出一個 $\frac1n$，剩下的才是 $\frac kn$ 的函數。`},
    {no: "1(i,j)", ch: "級數", q: R`Fill in the blanks.
$$\ln(1+2x)=\sum_{k=1}^{\infty}\text{(1i)}\ x^k\quad\text{for }|x|<\text{(1j)}$$`,
     sol: R`(1i) $\dfrac{(-1)^{k-1}2^k}k$
(1j) $\dfrac12$`,
     exp: R`【想法】用已經會的 $\ln(1+t)$ 級數，把 $t$ 換成 $2x$。
【步驟】1. 已知 $|t|<1$ 時：
$$\ln(1+t)=\sum_{k=1}^{\infty}\frac{(-1)^{k-1}}kt^k$$
2. 代 $t=2x$：
$$\ln(1+2x)=\sum_{k=1}^{\infty}\frac{(-1)^{k-1}2^k}kx^k$$
3. 條件 $|2x|<1$，也就是 $|x|<\frac12$。
【小心】$(2x)^k=2^kx^k$，2 也要 $k$ 次方。第一項是 $2x$，係數為正，可以用來檢查正負號。`},
    {no: "2", ch: "多變數微分", q: R`The diagram below shows the level curves of a differentiable function $f(x,y)$. It is known that $f(x_0,y_0)$ is a local extreme value, $f_{xy}(x_0,y_0)\ne0$, and we denote the point $(x_0,y_0)$ by $M$. Suppose that $P=(x_1,y_1)$, $Q=(x_2,y_2)$ and vectors $\mathbf{n}_1=-4\mathbf{i}-2\mathbf{j}-2\mathbf{k}$, $\mathbf{n}_2=\alpha\mathbf{i}+\beta\mathbf{j}-\mathbf{k}$ are normal to the surface $z=f(x,y)$ at the points $(x_1,y_1,f(x_1,y_1))$ and $(x_2,y_2,f(x_2,y_2))$ in some order.
[img:dz-calc-ntu-115-2.jpg 680x500]
Fill in the blanks and choose ALL the correct answers among the given options.
(a) $\mathbf{n}_1$ is normal to the graph of $f(x,y)$ above the point (2a-i) (P / Q), and the gradient $\nabla f(x,y)$ at this point is (2a-ii).
(b) For the other point, the component $\alpha$ is (2b-i) (positive / negative / zero) and $\beta$ is (2b-ii) (positive / negative / zero).
(c) $f(x_0,y_0)$ is a (2c-i) (local maximum / local minimum), and $f_{xx}(x_0,y_0)$ is (2c-ii) (positive / negative / zero).
(d) Let $C$ be the parametric curve $\mathbf{r}(t)=(x(t),y(t))$ shown in the diagram where $\mathbf{r}(t_0)=M$, $\mathbf{r}(t_1)=P$, and $\mathbf{r}(t_2)=Q$. The function $g(t)=f(\mathbf{r}(t))$ attains a local extreme value at: (2d) ($t_0$ / $t_1$ / $t_2$).
(e) The dot product $\mathbf{r}'(t_1)\cdot\nabla f(P)$ is (2e) (positive / negative / zero).`,
     sol: R`(a) Q；$\nabla f=(-2,-1)$
(b) $\alpha$ positive（正），$\beta$ negative（負）
(c) local minimum（局部最小）；$f_{xx}$ positive（正）
(d) $t_0$ 和 $t_1$
(e) zero（0）`,
     exp: R`【題意】圖上是 $f$ 的等高線，中心 $M$ 是局部極值。給了曲面在 $P$、$Q$ 上方兩點的法向量，但沒說哪個是哪個，要從圖判斷。
【想法】曲面 $z=f(x,y)$ 的法向量是 $(f_x,f_y,-1)$ 的倍數，所以從法向量可以讀出梯度。梯度一定垂直等高線，指向 $f$ 變大的方向。
【步驟】(a) $\mathbf{n}_1$ 除以 2 變成 $(-2,-1,-1)$，所以梯度是 $(-2,-1)$，指向左下。$P$ 在右下，垂直等高線的方向是右下或左上；$Q$ 在左下，方向是左下或右上。所以是 $Q$。
(b) 在 $Q$ 梯度往外指，表示越往外 $f$ 越大。所以 $P$ 的梯度也往外，指向右下，$\alpha>0$，$\beta<0$。
(c) 越往外越大，中心 $M$ 就是局部最小。局部最小時 $f_{xx}\ge0$、$f_{xx}f_{yy}\ge f_{xy}^2$，而 $f_{xy}\ne0$，所以 $f_{xx}$ 不能是 0，是正的。
(d) $t_0$ 時在最低點 $M$，是局部最小。$t_1$ 時曲線剛好碰到等高線又往裡面走，在 $P$ 附近都在這條等高線內側，所以是局部最大。$t_2$ 時曲線穿過等高線往外走，不是極值。
(e) $g(t)$ 在 $t_1$ 是極值，$g'(t_1)=\mathbf{r}'(t_1)\cdot\nabla f(P)=0$。
【小心】題目說選出「所有」正確的，(d) 有兩個答案。`},
    {no: "3", ch: "微分方程", q: R`Given the differential equation
$$x\frac{dy}{dx}+2y=e^{-x^2},\quad x>0$$
solve for $y=y(x)$ with the initial condition $y(1)=0$.`,
     sol: R`$y=\dfrac{e^{-1}-e^{-x^2}}{2x^2}$`,
     exp: R`【想法】這是一階線性微分方程，兩邊乘上適當的函數，讓左邊變成某個乘積的微分。
【步驟】1. 兩邊乘以 $x$，左邊剛好是 $x^2y$ 的微分：
$$x^2y'+2xy=(x^2y)'=xe^{-x^2}$$
2. 兩邊積分：
$$x^2y=-\frac12e^{-x^2}+C$$
3. 代 $x=1$、$y=0$：$C=\frac12e^{-1}$。
4. 除以 $x^2$：
$$y=\frac{e^{-1}-e^{-x^2}}{2x^2}$$
【小心】如果用公式，要先除以 $x$ 變成 $y'+\frac2xy=\cdots$，積分因子是 $e^{2\ln x}=x^2$。積分常數要在除以 $x^2$ 之前加。`},
    {no: "4(a)", ch: "重積分", q: R`Evaluate the following integral.
$$\int_0^1\int_{y^2}^1ye^{x^2}\,dx\,dy$$`,
     sol: R`$\dfrac{e-1}4$`,
     exp: R`【想法】$e^{x^2}$ 對 $x$ 積不出來，所以交換積分順序，先積 $y$。
【步驟】1. 區域是 $y^2\le x\le1$、$0\le y\le1$。換成 $0\le y\le\sqrt x$、$0\le x\le1$：
$$\int_0^1\int_0^{\sqrt x}ye^{x^2}\,dy\,dx=\int_0^1\frac x2e^{x^2}\,dx$$
2. 設 $u=x^2$，$du=2x\,dx$：
$$\frac14\int_0^1e^u\,du=\frac{e-1}4$$
【小心】積完 $y$ 以後會多出一個 $x$，剛好可以做變數變換。這是出題者設計好的，順序換對就會出現。`},
    {no: "4(b)", ch: "重積分", q: R`Evaluate the following integral.
$$\iiint_E\sqrt{x^2+y^2}\,dV$$
where $E$ is the solid region inside the cylinder $x^2+y^2=1$, above the plane $z=0$, and below the paraboloid $z=3-x^2-y^2$.`,
     sol: R`$\dfrac{8\pi}5$`,
     exp: R`【想法】區域在圓柱裡面，函數是 $\sqrt{x^2+y^2}=r$，用圓柱坐標。
【步驟】1. 範圍：$0\le\theta\le2\pi$，$0\le r\le1$，$0\le z\le3-r^2$：
$$\int_0^{2\pi}\int_0^1\int_0^{3-r^2}r\cdot r\,dz\,dr\,d\theta$$
2. 積 $z$，再積 $r$：
$$2\pi\int_0^1(3r^2-r^4)\,dr=2\pi\left(1-\frac15\right)=\frac{8\pi}5$$
【小心】兩個 $r$：一個是函數，一個是體積元素 $r\,dz\,dr\,d\theta$ 帶來的。$r\le1$ 時 $3-r^2>0$，所以拋物面在上方，範圍沒問題。`},
    {no: "5(a)", ch: "多變數微分", q: R`Consider the function $f(x,y)=x^2-4xy+y^3$. Find the directional derivative of $f$ at $(2,1)$ in the direction towards the origin.`,
     sol: R`$\sqrt5$`,
     exp: R`【想法】方向導數＝梯度和「單位」方向向量的內積。
【步驟】1. 梯度：
$$\nabla f=(2x-4y,\ -4x+3y^2)$$
在 $(2,1)$ 是 $(0,-5)$。
2. 從 $(2,1)$ 往原點的方向是 $(-2,-1)$，長度 $\sqrt5$，單位向量是 $\frac1{\sqrt5}(-2,-1)$。
3. 內積：
$$(0,-5)\cdot\frac{(-2,-1)}{\sqrt5}=\frac5{\sqrt5}=\sqrt5$$
【小心】方向是「往原點」，所以是 $(0,0)-(2,1)$，不是 $(2,1)$。一定要先化成單位向量。`},
    {no: "5(b)", ch: "多變數微分", q: R`Consider the function $f(x,y)=x^2-4xy+y^3$. Find and classify all critical points of $f(x,y)$.`,
     sol: R`$(0,0)$：鞍點
$\left(\dfrac{16}3,\dfrac83\right)$：局部最小`,
     exp: R`【想法】先解 $f_x=f_y=0$，再用 $D=f_{xx}f_{yy}-f_{xy}^2$ 判斷。
【步驟】1. 解聯立：
$$2x-4y=0,\quad-4x+3y^2=0$$
第一式得 $x=2y$，代入第二式 $3y^2-8y=0$，$y=0$ 或 $\frac83$。
2. 二階偏微分：$f_{xx}=2$，$f_{yy}=6y$，$f_{xy}=-4$：
$$D=12y-16$$
3. 判斷：
$(0,0)$：$D=-16<0$，鞍點。
$\left(\frac{16}3,\frac83\right)$：$D=16>0$，$f_{xx}=2>0$，局部最小。
【小心】$D>0$ 時還要看 $f_{xx}$ 的正負：正的是局部最小，負的是局部最大。`},
    {no: "5(c)", ch: "多變數微分", q: R`Consider the function $f(x,y)=x^2-4xy+y^3$. Use the method of Lagrange multipliers to find the absolute maximum and minimum values of $g(x,y)=\dfrac{\partial f}{\partial x}$ on the ellipse $2x^2+y^2=1$.`,
     sol: R`最大值 $3\sqrt2$，最小值 $-3\sqrt2$`,
     exp: R`【想法】先算出 $g=2x-4y$，再用拉格朗日乘數法。
【步驟】1. 限制式 $h=2x^2+y^2=1$，列 $\nabla g=\lambda\nabla h$：
$$2=4\lambda x,\quad-4=2\lambda y$$
得 $x=\frac1{2\lambda}$，$y=-\frac2{\lambda}$。
2. 代回限制式：
$$\frac1{2\lambda^2}+\frac4{\lambda^2}=1\ \Rightarrow\ \lambda=\pm\frac3{\sqrt2}$$
3. 兩個點是 $\left(\frac{\sqrt2}6,-\frac{2\sqrt2}3\right)$ 和 $\left(-\frac{\sqrt2}6,\frac{2\sqrt2}3\right)$，代進 $g$：
$$2\cdot\frac{\sqrt2}6+4\cdot\frac{2\sqrt2}3=3\sqrt2$$
另一點是 $-3\sqrt2$。
【小心】橢圓是封閉的曲線，最大、最小值一定存在，所以比較這兩個值就好。題目求的是 $\frac{\partial f}{\partial x}$ 的極值，不是 $f$ 的極值。`}
  ]
}))(String.raw);
