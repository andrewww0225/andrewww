(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-111", name: "台大 111", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "函數與極限", q: R`Evaluate the limits.
$$\lim_{x\to0}\frac{\ln(1-3x^2)}{e^{-x}+x-\cos x}=\text{ (1)}$$
$$\lim_{x\to\infty}\frac{\ln(1-3x^2)}{e^{-x}+x-\cos x}=\text{ (2)}$$`,
     sol: R`(1) $-3$
(2) 照印出來的題目，極限不存在。如果 $\ln$ 裡面原本是 $1+3x^2$，答案是 $0$`,
     exp: R`【題意】第二小題應該是印錯了：$x$ 很大時 $1-3x^2<0$，$\ln$ 沒有定義。合理的原題是 $\ln(1+3x^2)$。
【想法】第一小題是 $\frac00$ 型，用羅必達法則兩次，或用 $x$ 很小時的近似。第二小題比較誰變大得快。
【步驟】1. $x\to0$ 時，分子 $\ln(1-3x^2)\approx-3x^2$。
2. 分母展開到 $x^2$：
$$e^{-x}\approx1-x+\frac{x^2}2,\quad \cos x\approx1-\frac{x^2}2$$
$$e^{-x}+x-\cos x\approx x^2$$
3. 相除得到 $-3$。
4. $x\to\infty$ 時分母大約是 $x$（$e^{-x}\to0$，$\cos x$ 只在 $\pm1$ 之間）。分子若是 $\ln(1+3x^2)$，大約是 $2\ln x$，比 $x$ 慢很多，極限是 0。
【小心】分母的 $1$ 和 $x$ 都會抵消，所以要展開到 $x^2$ 才夠，只展開到 $x$，分母會變成 0，看不出極限。`},
    {no: "2", ch: "函數與極限", q: R`Consider the graph of the function
$$f(x)=\frac{\sqrt{x^4+2x^3}-\sqrt{x^4-x^3}}{\sqrt{x^2-5x}}.$$
Find all vertical asymptotes. (3) (Hint: find the domain)
Find all horizontal asymptotes. (4)`,
     sol: R`(3) $x=5$
(4) $y=\dfrac32$ 和 $y=-\dfrac32$`,
     exp: R`【想法】先求定義域，才知道哪些點可以趨近。水平漸近線把分子有理化。
【步驟】1. 三個根號的條件：
$x^4+2x^3\ge0$：$x\ge0$ 或 $x\le-2$。
$x^4-x^3\ge0$：$x\ge1$ 或 $x\le0$。
$x^2-5x>0$：$x>5$ 或 $x<0$。
合起來是 $x\le-2$ 或 $x>5$。
2. 分母為 0 的地方是 $x=0$ 和 $x=5$。$x=0$ 附近沒有定義，不用考慮。$x\to5^+$ 時分子趨近 $\sqrt{875}-\sqrt{500}>0$，分母趨近 $0^+$，所以 $x=5$ 是垂直漸近線。
3. 分子有理化：
$$\frac{3x^3}{\sqrt{x^4+2x^3}+\sqrt{x^4-x^3}}\approx\frac{3x^3}{2x^2}=\frac32x$$
4. 分母大約是 $|x|$，所以 $x\to\infty$ 時極限是 $\frac32$，$x\to-\infty$ 時極限是 $-\frac32$。
【小心】$x\to-\infty$ 時 $\sqrt{x^2-5x}\approx|x|=-x$，負號就是從這裡來的。$x=0$ 是最常見的錯答案，提示要你先求定義域就是為了排除它。`},
    {no: "3", ch: "微分的應用", q: R`Consider the curve given by the equation $x^3+y=9x\sqrt[3]y$.
Find an equation of the tangent line at the point $(4,8)$. (5)
Find $\dfrac{d^2y}{dx^2}$ at the point $(4,8)$. (6)`,
     sol: R`(5) $y=15x-52$
(6) $\dfrac{231}8$`,
     exp: R`【想法】隱微分兩次，每次都把點代進去，不用先解出 $y'$ 的式子。
【步驟】1. 兩邊對 $x$ 微分：
$$3x^2+y'=9y^{1/3}+3xy^{-2/3}y'$$
2. 代 $(4,8)$，$y^{1/3}=2$、$y^{-2/3}=\frac14$：
$$48+y'=18+3y'\ \Rightarrow\ y'=15$$
切線：$y-8=15(x-4)$，也就是 $y=15x-52$。
3. 再微分一次：
$$6x+y''=6y^{-2/3}y'-2xy^{-5/3}(y')^2+3xy^{-2/3}y''$$
4. 代 $(4,8)$、$y'=15$，$y^{-5/3}=\frac1{32}$：
$$24+y''=\frac{45}2-\frac{225}4+3y''$$
$$2y''=24+\frac{135}4=\frac{231}4$$
所以 $y''=\frac{231}8$。
【小心】第 3 步的 $6y^{-2/3}y'$ 是兩項合起來的：$9y^{1/3}$ 微分出 $3y^{-2/3}y'$，$3xy^{-2/3}y'$ 對 $x$ 微分又出一個 $3y^{-2/3}y'$，常漏掉一個。`},
    {no: "4", ch: "微分方程", q: R`Let $f$ be a smooth function and
$$F(x)=\int_{\sqrt2}^{\sqrt{2x}}\frac{t\,f(t)}{e^{t^2}}\,dt.$$
Find $F'(x)$. (7) (Your answer would contain $f$)
Suppose that $F(x)=f(\sqrt{2x})$. Solve the integral equation for $f$. (8)`,
     sol: R`(7) $e^{-2x}f(\sqrt{2x})$
(8) $f(t)=0$（$t\ge0$ 的部分都是 0）`,
     exp: R`【想法】第一格用微積分基本定理加連鎖律。第二格把積分方程式微分，變成微分方程，再用 $F(1)=0$ 決定常數。
【步驟】1. 上限代入，乘上上限的導數 $\frac{d}{dx}\sqrt{2x}=\frac1{\sqrt{2x}}$：
$$F'(x)=\frac{\sqrt{2x}\,f(\sqrt{2x})}{e^{2x}}\cdot\frac1{\sqrt{2x}}=e^{-2x}f(\sqrt{2x})$$
2. 代入 $F(x)=f(\sqrt{2x})$，得到
$$F'(x)=e^{-2x}F(x)$$
3. 解這個方程式：
$$F(x)=Ce^{-\frac12e^{-2x}}$$
4. $x=1$ 時上下限都是 $\sqrt2$，所以 $F(1)=0$，$C=0$。
5. 因此 $F(x)=0$，也就是 $f(\sqrt{2x})=0$，$f$ 是零函數。
【小心】只做到第 3 步會寫成 $f(t)=Ce^{-\frac12e^{-t^2}}$，但它要滿足原來的積分方程式，$C$ 只能是 0。微分過的方程式會多出常數，一定要代回原式檢查。`},
    {no: "5", ch: "積分的應用", q: R`Let $R$ be the region under $y=\sqrt x$, above $y=\ln x$, and between $x=1$ and $x=2$.
Find the volume of the solid obtained by rotating $R$ about the $x$-axis. (9)
Find the volume of the solid obtained by rotating $R$ about the line $x=4$. (10)`,
     sol: R`(9) $\pi\left(4\ln2-2(\ln2)^2-\dfrac12\right)$
(10) $\pi\left(\dfrac{112\sqrt2}{15}-12\ln2+\dfrac{59}{30}\right)$`,
     exp: R`【想法】繞 $x$ 軸用墊圈法，繞直線 $x=4$ 用圓柱殼法，兩個都對 $x$ 積分。
【步驟】1. 繞 $x$ 軸，外半徑 $\sqrt x$，內半徑 $\ln x$：
$$V=\pi\int_1^2\left(x-(\ln x)^2\right)dx$$
2. 分部積分兩次：
$$\int(\ln x)^2dx=x(\ln x)^2-2x\ln x+2x+C$$
從 1 到 2 是 $2(\ln2)^2-4\ln2+2$，而 $\int_1^2x\,dx=\frac32$，相減就是答案。
3. 繞 $x=4$，半徑 $4-x$，高 $\sqrt x-\ln x$：
$$V=2\pi\int_1^2(4-x)(\sqrt x-\ln x)\,dx$$
4. 分成兩個積分：
$$\int_1^2(4x^{1/2}-x^{3/2})\,dx=\frac{56\sqrt2-34}{15}$$
$$\int_1^2(4-x)\ln x\,dx=6\ln2-\frac{13}4$$
5. 相減再乘 $2\pi$：
$$2\pi\left(\frac{56\sqrt2}{15}-6\ln2+\frac{59}{60}\right)$$
約 $13.2$。
【小心】圓柱殼的半徑是到旋轉軸的距離，區域在 $x=4$ 的左邊，所以是 $4-x$，不是 $x$。`},
    {no: "6", ch: "瑕積分", q: R`Evaluate
$$\int\left(\frac1x+\tan^{-1}x-\frac{\pi}2\right)dx=\text{ (11)}$$
Determine if the improper integral
$$\int_1^{\infty}\left(\frac1x+\tan^{-1}x-\frac{\pi}2\right)dx$$
is convergent or divergent. Evaluate the improper integral if it is convergent. (12)`,
     sol: R`(11)
$$\ln|x|+x\tan^{-1}x-\frac12\ln(1+x^2)-\frac{\pi}2x+C$$
(12) 收斂，值是 $\dfrac{\pi}4+\dfrac12\ln2-1$`,
     exp: R`【想法】$\tan^{-1}x$ 用分部積分。瑕積分要把會趨近無窮大的項先合併，再取極限。
【步驟】1. 分部積分：
$$\int\tan^{-1}x\,dx=x\tan^{-1}x-\frac12\ln(1+x^2)+C$$
加上 $\ln|x|$ 和 $-\frac{\pi}2x$ 就是第一格。
2. 把反導函數寫成兩組：
$$\ln\frac x{\sqrt{1+x^2}}+x\left(\tan^{-1}x-\frac{\pi}2\right)$$
3. $x\to\infty$ 時第一組趨近 $\ln1=0$。
4. $x>0$ 時 $\tan^{-1}x-\frac{\pi}2=-\tan^{-1}\frac1x$，所以第二組是
$$-x\tan^{-1}\frac1x\to-1$$
5. $x=1$ 的值：
$$\ln\frac1{\sqrt2}-\frac{\pi}4=-\frac12\ln2-\frac{\pi}4$$
6. 相減：$-1+\frac12\ln2+\frac{\pi}4$，約 $0.132$。
【小心】不能拆成三個瑕積分各自算，因為 $\int_1^{\infty}\frac1x\,dx$ 本身就發散。`},
    {no: "7(1)", ch: "重積分", q: R`Evaluate the given double integral.
$$\int_0^4\int_0^{\sqrt{32-2y^2}}y\cos(x^3-96x)\,dx\,dy=\text{ (13)}$$`,
     sol: R`$\dfrac1{12}\sin(256\sqrt2)$`,
     exp: R`【想法】$\cos(x^3-96x)$ 對 $x$ 積不出來，交換積分順序，先積 $y$。
【步驟】1. 區域是 $x^2+2y^2\le32$ 的第一象限部分。換成 $0\le x\le4\sqrt2$，$0\le y\le\sqrt{\frac{32-x^2}2}$。
2. 先積 $y$，$\int y\,dy=\frac{y^2}2$：
$$\int_0^{4\sqrt2}\frac{32-x^2}4\cos(x^3-96x)\,dx$$
3. 設 $u=x^3-96x$，$du=3(x^2-32)\,dx$，所以
$$\frac{32-x^2}4\,dx=-\frac1{12}\,du$$
4. $x=4\sqrt2$ 時 $u=128\sqrt2-384\sqrt2=-256\sqrt2$：
$$-\frac1{12}\left[\sin u\right]_0^{-256\sqrt2}=\frac1{12}\sin(256\sqrt2)$$
【小心】$\sin(-a)=-\sin a$，和前面的負號抵消，答案是正號的寫法。`},
    {no: "7(2)", ch: "重積分", q: R`Evaluate the given double integral.
$$\int_0^4\int_0^{\sqrt{32-2y^2}}\sin(x^2+2y^2)\,dx\,dy=\text{ (14)}$$`,
     sol: R`$\dfrac{\sqrt2\,\pi}8(1-\cos32)$`,
     exp: R`【想法】區域是橢圓 $x^2+2y^2\le32$ 的四分之一。先把 $y$ 伸縮變成圓，再用極坐標。
【步驟】1. 設 $v=\sqrt2\,y$，$dy=\frac1{\sqrt2}\,dv$，區域變成 $x^2+v^2\le32$ 的第一象限。
2. 換極坐標：
$$\frac1{\sqrt2}\int_0^{\frac{\pi}2}\int_0^{\sqrt{32}}\sin(r^2)\,r\,dr\,d\theta$$
3. 內層：
$$\int_0^{\sqrt{32}}\sin(r^2)\,r\,dr=\left[-\frac12\cos(r^2)\right]_0^{\sqrt{32}}=\frac{1-\cos32}2$$
4. 相乘：
$$\frac1{\sqrt2}\cdot\frac{\pi}2\cdot\frac{1-\cos32}2=\frac{\sqrt2\,\pi}8(1-\cos32)$$
【小心】換變數要補上 $\frac1{\sqrt2}$，這是最常漏的地方。$\cos32$ 的 32 是弧度。`},
    {no: "8", ch: "級數", q: R`Let $f(x)=e^{x^3}+e^{-x^3}$.
Find the Taylor Series of $f(x)$ at $x=0$. (15)
Use the Taylor Series to find the value of $f^{(2022)}(0)$. (16)`,
     sol: R`(15) $\displaystyle\sum_{n=0}^{\infty}\frac{2x^{6n}}{(2n)!}$
(16) $\dfrac{2\cdot2022!}{674!}$`,
     exp: R`【想法】用 $e^u$ 的級數代 $u=x^3$ 和 $u=-x^3$，奇數次會抵消。高階導數從係數讀出來。
【步驟】1. 兩個級數相加：
$$\sum_{k=0}^{\infty}\frac{x^{3k}+(-1)^kx^{3k}}{k!}$$
$k$ 是奇數時抵消，$k=2n$ 時變成兩倍：
$$f(x)=\sum_{n=0}^{\infty}\frac{2x^{6n}}{(2n)!}$$
2. 泰勒級數裡 $x^{2022}$ 的係數等於 $\frac{f^{(2022)}(0)}{2022!}$。
3. $6n=2022$，$n=337$，$2n=674$，係數是 $\frac2{674!}$。
4. 所以
$$f^{(2022)}(0)=\frac{2\cdot2022!}{674!}$$
【小心】分母是 $(2n)!=674!$，不是 $337!$。`},
    {no: "9", ch: "微分的應用", q: R`Sketch the curve $y=(x-4)\sqrt[3]{x^2}$. Label the following information: (a) Intervals of Increase/Decrease (b) Concavity (c) Local Extrema.`,
     sol: R`(a) 在 $(-\infty,0]$ 和 $\left[\dfrac85,\infty\right)$ 遞增，在 $\left[0,\dfrac85\right]$ 遞減
(b) 在 $\left(-\infty,-\dfrac45\right)$ 凹向下，在 $\left(-\dfrac45,0\right)$ 和 $(0,\infty)$ 凹向上
(c) 局部極大 $y(0)=0$；局部極小 $y\left(\dfrac85\right)=-\dfrac{12}5\left(\dfrac85\right)^{2/3}$，約 $-3.28$`,
     exp: R`【想法】先乘開變成次方，再微分兩次看正負。
【步驟】1. 乘開並微分：
$$y=x^{5/3}-4x^{2/3}$$
$$y'=\frac53x^{2/3}-\frac83x^{-1/3}=\frac{5x-8}{3x^{1/3}}$$
2. $y'=0$ 在 $x=\frac85$，$y'$ 不存在在 $x=0$：
| 範圍 | $5x-8$ | $x^{1/3}$ | $y'$ |
| $x<0$ | 負 | 負 | 正 |
| $0<x<\frac85$ | 負 | 正 | 負 |
| $x>\frac85$ | 正 | 正 | 正 |
3. 所以 $x=0$ 是局部極大，$x=\frac85$ 是局部極小。
4. 二階導數：
$$y''=\frac{10}9x^{-1/3}+\frac89x^{-4/3}=\frac{10x+8}{9x^{4/3}}$$
分母是正的，正負看 $10x+8$，在 $x=-\frac45$ 變號，是反曲點。
【圖怎麼畫】通過 $(0,0)$ 和 $(4,0)$。左邊從很低的地方上升，在原點形成尖點（切線是垂直的），下降到 $(1.6,-3.28)$，再一路上升。
【小心】$x=0$ 的導數不存在，但函數連續，還是可以有極值。`},
    {no: "10", ch: "多變數微分", q: R`Use the method of Lagrange Multipliers to find the point(s) on the surface $y^2=16+xz$ that are closest to the origin.`,
     sol: R`$(0,4,0)$ 和 $(0,-4,0)$，距離是 4`,
     exp: R`【想法】求 $x^2+y^2+z^2$ 在限制 $y^2-xz=16$ 之下的最小值。
【步驟】1. 設 $g=y^2-xz$，$\nabla f=\lambda\nabla g$：
$$2x=-\lambda z,\quad 2y=2\lambda y,\quad 2z=-\lambda x$$
2. 第二式給 $y=0$ 或 $\lambda=1$。
3. $\lambda=1$：$2x=-z$、$2z=-x$，只有 $x=z=0$。代回限制得 $y^2=16$，$y=\pm4$，距離平方是 16。
4. $y=0$：$xz=-16$。第一式和第三式給 $x^2=z^2$，因為 $xz<0$，所以 $z=-x$，$x=\pm4$，距離平方是 32。
5. 比較後最小是 16，最近的點是 $(0,\pm4,0)$。
【小心】第 2 步不能直接約掉 $y$，$y=0$ 的情形也要算出來比較。`}
  ]
}))(String.raw);
