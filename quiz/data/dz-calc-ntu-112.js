(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-112", name: "台大 112", rich: true, math: true, needExp: true,
  questions: [
    {sec: "填充", no: "1", ch: "微分", q: R`Suppose that $f(x)$ is differentiable at $x=1$. Evaluate the following limit in terms of $f(1)$ and $f'(1)$.
$$\lim_{a\to0}\frac{\sqrt{f(e^{2a})}-\sqrt{f(1)}}{\log_2(1-3a)}$$`,
     sol: R`$-\dfrac{\ln2}3\cdot\dfrac{f'(1)}{\sqrt{f(1)}}$`,
     exp: R`【想法】$a\to0$ 時 $e^{2a}\to1$，是 $\frac00$ 型。分子、分母都除以 $a$，兩邊各自變成導數的定義。
【步驟】1. 設 $h(a)=\sqrt{f(e^{2a})}$，分子除以 $a$ 的極限就是 $h'(0)$。用連鎖律：
$$h'(a)=\frac{f'(e^{2a})\cdot2e^{2a}}{2\sqrt{f(e^{2a})}}$$
$$h'(0)=\frac{f'(1)}{\sqrt{f(1)}}$$
2. 分母先換底：
$$\log_2(1-3a)=\frac{\ln(1-3a)}{\ln2}$$
除以 $a$ 的極限是 $-\frac3{\ln2}$。
3. 相除：
$$\frac{f'(1)}{\sqrt{f(1)}}\div\left(-\frac3{\ln2}\right)=-\frac{\ln2}3\cdot\frac{f'(1)}{\sqrt{f(1)}}$$
【小心】題目只說 $f$ 在 $x=1$ 可微，所以用「導數的定義」最穩。羅必達法則要求 $f$ 在附近也可微，這裡條件不夠。答案有意義的前提是 $f(1)>0$。`},
    {sec: "填充", no: "2", ch: "微分的應用", q: R`Suppose that
$$\sqrt{3+y}\,x^3-xy-1=0.$$
At $(x,y)=(1,1)$, $\dfrac{dx}{dy}=$ (2). By the linear approximation, we can approximate the real root of $\sqrt{4.1}\,x^3-1.1x-1=0$ with (3).`,
     sol: R`(2) $\dfrac3{20}$
(3) $1.015$`,
     exp: R`【想法】把 $x$ 看成 $y$ 的函數，隱微分求 $\frac{dx}{dy}$。第二格的方程式就是 $y=1.1$ 的情形，用線性近似。
【步驟】1. 兩邊對 $y$ 微分：
$$\frac{x^3}{2\sqrt{3+y}}+3x^2\sqrt{3+y}\,\frac{dx}{dy}-x-y\frac{dx}{dy}=0$$
2. 代 $x=1$、$y=1$，$\sqrt{3+y}=2$：
$$\frac14+6\frac{dx}{dy}-1-\frac{dx}{dy}=0$$
$$5\frac{dx}{dy}=\frac34\ \Rightarrow\ \frac{dx}{dy}=\frac3{20}$$
3. $y=1.1$ 時 $\sqrt{3+y}=\sqrt{4.1}$，正好是第二個方程式。$y$ 增加 $0.1$：
$$x\approx1+\frac3{20}\times0.1=1.015$$
【小心】題目問的是 $\frac{dx}{dy}$，不是 $\frac{dy}{dx}$，兩個互為倒數。`},
    {sec: "填充", no: "3", ch: "微分的應用", q: R`Consider the curve satisfying $5x^2+2xy+y^2=16$. The higest point of the curve (point with the largest $y$ coordinate) is (4).`,
     sol: R`$\left(-\dfrac2{\sqrt5},\ 2\sqrt5\right)$`,
     exp: R`【想法】最高點的切線是水平的，所以找 $\frac{dy}{dx}=0$ 的點。
【步驟】1. 隱微分：
$$10x+2y+2xy'+2yy'=0$$
2. 代 $y'=0$，得 $10x+2y=0$，$y=-5x$。
3. 代回曲線：
$$5x^2-10x^2+25x^2=20x^2=16$$
$$x=\pm\frac2{\sqrt5}$$
4. $y=-5x$，$x$ 取負的時候 $y$ 才是正的：$x=-\frac2{\sqrt5}$，$y=\frac{10}{\sqrt5}=2\sqrt5$。
【小心】另一個點 $\left(\frac2{\sqrt5},-2\sqrt5\right)$ 是最低點。也可以把方程式看成 $x$ 的二次式，用判別式 $\ge0$ 得到 $y^2\le20$ 來驗算。`},
    {sec: "填充", no: "4", ch: "積分", q: R`Suppose that $f(u)>0$. Let
$$F(x)=\int_0^{x^2}\int_4^tf(u)\,du\,dt.$$
On what intervals is $F(x)$ increasing? (5)`,
     sol: R`$[-2,0]$ 和 $[2,\infty)$`,
     exp: R`【想法】用微積分基本定理求 $F'(x)$，再看它在哪裡是正的。
【步驟】1. 外層的上限是 $x^2$，微分時要乘上 $2x$：
$$F'(x)=2x\int_4^{x^2}f(u)\,du$$
2. 因為 $f>0$，這個積分的正負看上限有沒有超過 4：$x^2>4$ 時是正的，$x^2<4$ 時是負的。
3. 和 $2x$ 的正負合起來看：
| 範圍 | $2x$ | 積分 | $F'$ |
| $x<-2$ | 負 | 正 | 負 |
| $-2<x<0$ | 負 | 負 | 正 |
| $0<x<2$ | 正 | 負 | 負 |
| $x>2$ | 正 | 正 | 正 |
4. 所以 $F$ 在 $[-2,0]$ 和 $[2,\infty)$ 遞增。
【小心】積分的上限比下限小時，值是負的，很容易漏掉。兩個區間要分開寫，不能用聯集說「在聯集上遞增」。`},
    {sec: "填充", no: "5", ch: "積分", q: R`Let $f(x)=x^3+2^x+1$ and $g(x)=f^{-1}(x)$, the inverse function of $f(x)$. Then $g'(4)=$ (6) and $\displaystyle\int_2^4g(x)\,dx=$ (7).`,
     sol: R`(6) $\dfrac1{3+2\ln2}$
(7) $\dfrac{11}4-\dfrac1{\ln2}$`,
     exp: R`【想法】先找對應的點：$f(0)=2$、$f(1)=4$。反函數的積分用換變數 $x=f(t)$，變回 $f$ 的積分。
【步驟】1. $f'(x)=3x^2+2^x\ln2$，$f'(1)=3+2\ln2$，所以
$$g'(4)=\frac1{f'(1)}=\frac1{3+2\ln2}$$
2. 設 $x=f(t)$，$g(x)=t$。$x$ 從 2 到 4，$t$ 從 0 到 1：
$$\int_2^4g(x)\,dx=\int_0^1t\,f'(t)\,dt$$
3. 分部積分：
$$\left[t\,f(t)\right]_0^1-\int_0^1f(t)\,dt=4-\int_0^1(t^3+2^t+1)\,dt$$
4. 右邊的積分：
$$\frac14+\frac{2-1}{\ln2}+1=\frac54+\frac1{\ln2}$$
5. 相減得 $4-\frac54-\frac1{\ln2}=\frac{11}4-\frac1{\ln2}$，約 $1.307$。
【小心】$2^x$ 微分是乘 $\ln2$，積分是除以 $\ln2$，不要弄反。`},
    {sec: "填充", no: "6", ch: "級數", q: R`Use the Maclaurin series of $\dfrac{\sin(x^2)}x$ to write the integral as the sum of an infinite series.
$$\int_0^{\frac12}\frac{\sin(x^2)}x\,dx=\text{ (8)}$$`,
     sol: R`$$\sum_{n=0}^{\infty}\frac{(-1)^n}{(2n+1)!\,(4n+2)\,2^{4n+2}}$$`,
     exp: R`【想法】從 $\sin x$ 的級數開始，把 $x$ 換成 $x^2$，除以 $x$，再逐項積分。
【步驟】1. 換成 $x^2$：
$$\sin(x^2)=\sum_{n=0}^{\infty}\frac{(-1)^nx^{4n+2}}{(2n+1)!}$$
2. 除以 $x$，次方少 1：
$$\frac{\sin(x^2)}x=\sum_{n=0}^{\infty}\frac{(-1)^nx^{4n+1}}{(2n+1)!}$$
3. 逐項積分，從 0 到 $\frac12$：
$$\int_0^{\frac12}x^{4n+1}\,dx=\frac1{(4n+2)\,2^{4n+2}}$$
4. 合起來就是答案。
【小心】寫出前兩項可以檢查：$n=0$ 是 $\frac1{2\cdot4}=\frac18$，$n=1$ 是 $-\frac1{6\cdot6\cdot64}=-\frac1{2304}$。`},
    {sec: "填充", no: "7", ch: "多變數微分", q: R`Assume that
$$|f(x,y)-1+2y|\le\sin(x^2+y^2)\ \text{ for }x^2+y^2\le1.$$
Then the tangent plane of $y=f(x,y)$ at $(0,0,f(0,0))$ is (9). The tangent line of the level curve $f(x,y)=f(0,0)$ at $(0,0)$ is (10). The maximum value of directional derivatives of $f$ at $(0,0)$, $D_{\mathbf{u}}f(0,0)$, is (11).`,
     sol: R`(9) $z=1-2y$
(10) $y=0$
(11) $2$`,
     exp: R`【題意】題目的「$y=f(x,y)$」是印刷錯誤，應該是 $z=f(x,y)$。
【想法】不等式說 $f$ 和 $1-2y$ 的差不超過 $\sin(x^2+y^2)$，這個差比 $\sqrt{x^2+y^2}$ 更快趨近 0，所以 $1-2y$ 就是 $f$ 在原點的線性近似。
【步驟】1. 代 $(0,0)$：$|f(0,0)-1|\le0$，所以 $f(0,0)=1$。
2. 設 $r=\sqrt{x^2+y^2}$，誤差除以距離：
$$\frac{|f(x,y)-(1-2y)|}r\le\frac{\sin(r^2)}r\to0$$
所以 $f$ 在原點可微，切平面是 $z=1-2y$。
3. 從切平面讀出 $f_x(0,0)=0$、$f_y(0,0)=-2$，梯度是 $(0,-2)$。
4. 等高線的切線和梯度垂直：$0\cdot x-2y=0$，也就是 $y=0$。
5. 方向導數的最大值是梯度的長度，等於 2。
【小心】不需要知道 $f$ 的式子。看到「和某個一次式的差很小」，就想到可微的定義。`},
    {sec: "填充", no: "8", ch: "多變數微分", q: R`Find critical points of $f(x,y)=-2x^4+x^2y-y^2+7y$ and indicate whether they are local maximum, local minimum, or saddle points. (12)`,
     sol: R`$\left(0,\dfrac72\right)$ 是鞍點
$(1,4)$、$(-1,4)$ 是局部極大`,
     exp: R`【想法】兩個偏導數都等於 0 找臨界點，再用 $D=f_{xx}f_{yy}-f_{xy}^2$ 判斷。
【步驟】1. 偏導數：
$$f_x=-8x^3+2xy=2x(y-4x^2)$$
$$f_y=x^2-2y+7$$
2. $f_x=0$ 有兩種情形：
$x=0$：代入 $f_y=0$ 得 $y=\frac72$。
$y=4x^2$：代入得 $x^2-8x^2+7=0$，$x=\pm1$，$y=4$。
3. 二階偏導數：
$$f_{xx}=-24x^2+2y,\quad f_{xy}=2x,\quad f_{yy}=-2$$
4. $\left(0,\frac72\right)$：$f_{xx}=7$，$D=7\cdot(-2)-0=-14<0$，鞍點。
5. $(\pm1,4)$：$f_{xx}=-16$，$D=32-4=28>0$，而且 $f_{xx}<0$，局部極大。
【小心】$f_x=0$ 不能直接約掉 $x$，不然會漏掉 $x=0$ 那個點。`},
    {sec: "填充", no: "9(a)", ch: "重積分", q: R`$$\int_0^1\int_{\sin^{-1}y}^{\frac{\pi}2}\frac{\cos x}{\sqrt{1+\cos^2x}}\,dx\,dy=\text{ (13)}$$`,
     sol: R`$\sqrt2-1$`,
     exp: R`【想法】先對 $x$ 積比較麻煩，交換積分順序，先積 $y$ 會多出 $\sin x$，剛好可以換變數。
【步驟】1. 區域是 $\sin^{-1}y\le x\le\frac{\pi}2$，也就是 $0\le x\le\frac{\pi}2$、$0\le y\le\sin x$。
2. 先積 $y$：
$$\int_0^{\frac{\pi}2}\frac{\sin x\cos x}{\sqrt{1+\cos^2x}}\,dx$$
3. 設 $u=1+\cos^2x$，$du=-2\sin x\cos x\,dx$，$u$ 從 2 到 1：
$$\frac12\int_1^2u^{-1/2}\,du=\left[\sqrt u\right]_1^2=\sqrt2-1$$
【小心】$\sin^{-1}y$ 是反正弦，不是 $\frac1{\sin y}$。換變數後上下限顛倒，和 $du$ 的負號抵消。`},
    {sec: "填充", no: "9(b)", ch: "重積分", q: R`$$\int_0^2\int_0^{\sqrt{2x-x^2}}\sqrt{x^2+y^2}\,dy\,dx=\text{ (14)}$$`,
     sol: R`$\dfrac{16}9$`,
     exp: R`【想法】有 $\sqrt{x^2+y^2}$，區域又是圓的一部分，改用極坐標。
【步驟】1. $y=\sqrt{2x-x^2}$ 平方後是 $x^2+y^2=2x$，圓心 $(1,0)$、半徑 1，區域是上半圓。
2. 換成極坐標：$r^2=2r\cos\theta$，所以 $0\le r\le2\cos\theta$，$0\le\theta\le\frac{\pi}2$。
3. 積分：
$$\int_0^{\frac{\pi}2}\int_0^{2\cos\theta}r\cdot r\,dr\,d\theta=\frac83\int_0^{\frac{\pi}2}\cos^3\theta\,d\theta$$
4. $\cos^3\theta=(1-\sin^2\theta)\cos\theta$，積分是 $1-\frac13=\frac23$：
$$\frac83\cdot\frac23=\frac{16}9$$
【小心】$dy\,dx$ 換成 $r\,dr\,d\theta$，多一個 $r$。圓心不在原點，所以 $r$ 的上限是 $2\cos\theta$，不是 1。`},
    {sec: "計算", no: "1(a)", ch: "微分的應用", q: R`The function
$$f(x)=\begin{cases}\frac{2e^{-x}}{(1+e^{-x})^2},&\text{if }x\ge0\\0,&\text{if }x<0\end{cases}$$
is the probability density function of a random variable $X$.
Sketch the graph of $f(x)$, indicating intervals of increase/decrease, inflection point(s), and the horizontal asymptote.`,
     sol: R`$x>0$ 時遞減，沒有遞增的區間；$f(0)=\dfrac12$ 是最大值
反曲點 $\left(\ln(2+\sqrt3),\ \dfrac13\right)$，左邊凹向下、右邊凹向上
水平漸近線 $y=0$`,
     exp: R`【想法】設 $s=\frac1{1+e^{-x}}$，$f$ 會變成 $2s(1-s)$，微分兩次都很短。
【步驟】1. $1-s=\frac{e^{-x}}{1+e^{-x}}$，而且 $s'=s(1-s)$，所以
$$f=2s(1-s)$$
$$f'=2s(1-s)(1-2s)$$
2. $x>0$ 時 $s>\frac12$，$f'<0$，所以 $f$ 在 $[0,\infty)$ 遞減，$f(0)=\frac12$ 最大。
3. 再微分一次：
$$f''=2s(1-s)(1-6s+6s^2)$$
4. $6s^2-6s+1=0$ 得 $s=\frac{3\pm\sqrt3}6$，$x>0$ 要取 $s=\frac{3+\sqrt3}6$。換回 $x$：
$$x=\ln\frac s{1-s}=\ln\frac{3+\sqrt3}{3-\sqrt3}=\ln(2+\sqrt3)$$
約 $1.32$。這時 $s(1-s)=\frac16$，$f=\frac13$。
5. $0<x<\ln(2+\sqrt3)$ 時 $f''<0$，凹向下；再往右 $f''>0$，凹向上。
6. $x\to\infty$ 時 $e^{-x}\to0$，$f\to0$，水平漸近線是 $y=0$。
【圖怎麼畫】$x<0$ 貼著 $x$ 軸；$x=0$ 跳到高度 $\frac12$（實心點），從水平方向開始往下彎，過 $\left(1.32,\frac13\right)$ 後改成往上彎，慢慢貼近 $x$ 軸。
【小心】$x=0$ 不連續：左邊的值是 0，右邊從 $\frac12$ 開始，原點要畫空心圈。`},
    {sec: "計算", no: "1(b)", ch: "瑕積分", q: R`The function
$$f(x)=\begin{cases}\frac{2e^{-x}}{(1+e^{-x})^2},&\text{if }x\ge0\\0,&\text{if }x<0\end{cases}$$
is the probability density function of a random variable $X$.
Evaluate the expected value of $X$ which is $\displaystyle\int_0^{\infty}xf(x)\,dx$.`,
     sol: R`$2\ln2$`,
     exp: R`【想法】分部積分，$x$ 拿去微分，$f(x)$ 拿去積分。$f$ 的反導函數選一個在無窮遠會趨近 0 的，邊界項才好算。
【步驟】1. 設 $u=1+e^{-x}$，$du=-e^{-x}\,dx$：
$$\int\frac{2e^{-x}}{(1+e^{-x})^2}\,dx=\frac2{1+e^{-x}}+C$$
2. 取 $C=-2$，反導函數變成
$$G(x)=\frac2{1+e^{-x}}-2=-\frac{2e^{-x}}{1+e^{-x}}$$
3. 分部積分：
$$\int_0^{\infty}xf\,dx=\left[xG(x)\right]_0^{\infty}-\int_0^{\infty}G(x)\,dx$$
$x\to\infty$ 時 $xe^{-x}\to0$，$x=0$ 時也是 0，所以邊界項是 0。
4. 剩下的積分：
$$\int_0^{\infty}\frac{2e^{-x}}{1+e^{-x}}\,dx=\left[-2\ln(1+e^{-x})\right]_0^{\infty}=2\ln2$$
【小心】如果直接用 $\frac2{1+e^{-x}}$，邊界項和後面的積分都會變成 $\infty$，不能分開取極限。先減掉 2，兩項就各自收斂。`},
    {sec: "計算", no: "2", ch: "多變數微分", q: R`The plane $x+2y+z=2$ intersects the cone $y=x^2+z^2$ in an ellipse. Find the points on the ellipse that are nearest and farthest from the origin.`,
     sol: R`最近：$\left(\dfrac12,\dfrac12,\dfrac12\right)$，距離 $\dfrac{\sqrt3}2$
最遠：$(-1,2,-1)$，距離 $\sqrt6$`,
     exp: R`【題意】$y=x^2+z^2$ 其實是拋物面，題目寫成 cone，不影響計算。
【想法】兩個限制條件，用兩個拉格朗日乘數，求 $x^2+y^2+z^2$ 的極值。
【步驟】1. 設 $g=x+2y+z$、$h=x^2+z^2-y$，$\nabla f=\lambda\nabla g+\mu\nabla h$：
$$2x=\lambda+2\mu x$$
$$2y=2\lambda-\mu$$
$$2z=\lambda+2\mu z$$
2. 第一式減第三式：$2(x-z)=2\mu(x-z)$，所以 $x=z$ 或 $\mu=1$。
3. $\mu=1$ 時第一式給 $\lambda=0$，第二式給 $y=-\frac12$，但 $y=x^2+z^2\ge0$，不可能。
4. $x=z$ 時，$y=2x^2$，代入平面：
$$2x+4x^2=2\ \Rightarrow\ 2x^2+x-1=0$$
$$x=\frac12\ \text{或}\ x=-1$$
5. 得到兩點 $\left(\frac12,\frac12,\frac12\right)$ 和 $(-1,2,-1)$，距離平方是 $\frac34$ 和 $6$。橢圓是封閉的，最近、最遠一定存在，所以就是這兩點。
【小心】第 2 步不能直接約掉 $x-z$，要先討論 $\mu=1$。題目問的是「點」，不是只寫距離。`}
  ]
}))(String.raw);
