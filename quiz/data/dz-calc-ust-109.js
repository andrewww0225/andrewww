(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-109", name: "台聯大 109", rich: true, math: true, needExp: true,
  questions: [
    {sec: "簡答", no: "1", ch: "函數與極限", q: R`Find the value of
$$\lim_{x\to\infty}\frac{x+\cos x}{x-\cos x}.$$`,
     sol: R`$1$`,
     exp: R`【想法】$\cos x$ 一直在 $\pm1$ 之間，和 $x$ 比起來可以忽略。上下同除以 $x$。
【步驟】1. 同除以 $x$：
$$\frac{1+\frac{\cos x}x}{1-\frac{\cos x}x}$$
2. $\left|\frac{\cos x}x\right|\le\frac1x\to0$（夾擠定理），所以極限是 1。
【小心】不能用羅必達法則：微分後是 $\frac{1-\sin x}{1+\sin x}$，極限不存在，但這不代表原來的極限不存在。`},
    {sec: "簡答", no: "2", ch: "函數與極限", q: R`Find all horizontal asymptotes of graph of the function
$$f(x)=\frac{|x|x}{x^2+1}.$$`,
     sol: R`$y=1$ 和 $y=-1$`,
     exp: R`【想法】有絕對值，$x\to\infty$ 和 $x\to-\infty$ 分開算。
【步驟】1. $x>0$ 時 $f(x)=\frac{x^2}{x^2+1}\to1$。
2. $x<0$ 時 $f(x)=\frac{-x^2}{x^2+1}\to-1$。
【小心】水平漸近線最多可以有兩條，兩邊都要檢查。`},
    {sec: "簡答", no: "3", ch: "積分", q: R`Find the smallest positive ($x>0$) inflection point of
$$F(x)=\int_0^x\cos(t^{3/2})\,dt.$$`,
     sol: R`$x=\pi^{2/3}$`,
     exp: R`【想法】反曲點是 $F''$ 變號的地方。用微積分基本定理得到 $F'$，再微分一次。
【步驟】1. $F'(x)=\cos(x^{3/2})$。
2. 再微分：
$$F''(x)=-\sin(x^{3/2})\cdot\frac32x^{1/2}$$
3. $x>0$ 時，$F''=0$ 要 $\sin(x^{3/2})=0$，最小的是 $x^{3/2}=\pi$，$x=\pi^{2/3}$。
4. $\sin$ 在 $\pi$ 前後由正變負，$F''$ 由負變正，確實是反曲點。
【小心】不是找 $F'=0$，那是極值點（$x^{3/2}=\frac{\pi}2$）。`},
    {sec: "簡答", no: "4", ch: "多變數微分", q: R`A building in the shape of a rectangular box is to have a volume of 12,000 ft³. It is estimated that the annual heating and cooling costs will be \$2/square foot for the top, \$4/square foot for the front and back, and \$3/square foot for the sides. What is the minimal annual heating and cooling cost?`,
     sol: R`\$7,200`,
     exp: R`【想法】設長寬高，寫出總費用，在體積固定下求最小。三項的乘積和體積有關，用算幾不等式最快。
【步驟】1. 正面寬 $x$、側面深 $y$、高 $z$，$xyz=12000$。
2. 費用：頂 $2xy$，前後 $4\cdot2xz$，兩側 $3\cdot2yz$：
$$C=2xy+8xz+6yz$$
3. 算幾不等式：
$$C\ge3\sqrt[3]{96(xyz)^2}=3\sqrt[3]{96\times144\times10^6}$$
4. $96\times144=13824=24^3$，所以 $C\ge3\times2400=7200$。
5. 三項相等時成立：$2xy=8xz=6yz=2400$，解得 $x=30$、$y=40$、$z=10$，體積正好是 12000。
【小心】前後有兩面、兩側有兩面，都要乘 2。底面沒有提到費用，不用算。`},
    {sec: "簡答", no: "5", ch: "多變數微分", q: R`Find the values of $p$ for which the function
$$f(x,y)=\begin{cases}\frac{(xy)^p}{x^4+y^4},&\text{if }(x,y)\ne(0,0)\\0,&\text{if }(x,y)=(0,0)\end{cases}$$
is discontinuous at $(0,0)$.`,
     sol: R`$p\le2$`,
     exp: R`【想法】分子是 $2p$ 次，分母是 4 次，用 $r$ 的次方比較。分子次數要比較高才會趨近 0。
【步驟】1. 沿著 $y=x>0$ 靠近原點：
$$f(x,x)=\frac{x^{2p}}{2x^4}=\frac12x^{2p-4}$$
2. $p<2$ 時趨近無窮大，$p=2$ 時趨近 $\frac12$，都不是 0，所以不連續。
3. $p>2$ 時，用 $|xy|\le\frac{r^2}2$ 和 $x^4+y^4\ge\frac{r^4}2$：
$$|f(x,y)|\le\frac{(r^2/2)^p}{r^4/2}=2^{1-p}\,r^{2p-4}\to0$$
所以連續。
4. 答案是 $p\le2$。
【小心】$p=2$ 也不連續，等號不能漏。只檢查一條路徑可以證明不連續，但證明連續要用不等式控制所有方向。`},
    {sec: "簡答", no: "6", ch: "重積分", q: R`Evaluate
$$\int_0^{\ln5}\int_{e^x}^5\frac1{\ln y}\,dy\,dx.$$`,
     sol: R`$4$`,
     exp: R`【想法】$\frac1{\ln y}$ 積不出來，交換順序先積 $x$，剛好約掉。
【步驟】1. 區域 $e^x\le y\le5$、$x\ge0$，換成 $1\le y\le5$、$0\le x\le\ln y$。
2. 先積 $x$：
$$\int_1^5\frac1{\ln y}\cdot\ln y\,dy=\int_1^51\,dy=4$$
【小心】$y$ 的下限是 1（$x=0$ 時 $e^0=1$），不是 0。`},
    {sec: "簡答", no: "7", ch: "多變數微分", q: R`How many local extreme values does the function $f(x,y)=10xye^{-(x^2+y^2)}$ have?`,
     sol: R`4 個點有極值：局部極大 $\dfrac5e$（2 個點）、局部極小 $-\dfrac5e$（2 個點）`,
     exp: R`【題意】沒有官方答案。數「發生極值的點」是 4 個；如果數「不同的極值」，只有 $\frac5e$ 和 $-\frac5e$ 兩個。作答時把點和值都寫出來最安全。
【想法】找臨界點，再判斷每一個是極大、極小還是鞍點。
【步驟】1. 偏導數：
$$f_x=10y(1-2x^2)e^{-(x^2+y^2)}$$
$$f_y=10x(1-2y^2)e^{-(x^2+y^2)}$$
2. 都等於 0：$(0,0)$，或 $x=\pm\frac1{\sqrt2}$ 且 $y=\pm\frac1{\sqrt2}$（四種組合）。
3. $(0,0)$ 附近 $f$ 和 $xy$ 同號，有正有負，是鞍點。
4. $x$、$y$ 同號的兩點：$f=10\cdot\frac12e^{-1}=\frac5e$。$x$、$y$ 異號的兩點：$f=-\frac5e$。
5. 遠處 $f\to0$，所以這四點就是最大和最小的地方，都是極值。
【小心】$y=0$ 要配 $x=0$ 才能讓 $f_y=0$，不能配 $x=\pm\frac1{\sqrt2}$。`},
    {sec: "簡答", no: "8", ch: "重積分", q: R`Let $f(x,y)=kxye^{-(x^2+y^2)}$ be a joint probability density function on $D=\{0<x<\infty,\ 0<y<\infty\}$, then $k=?$`,
     sol: R`$4$`,
     exp: R`【想法】機率密度函數在整個區域的積分是 1。$x$ 和 $y$ 可以分開積。
【步驟】1. 拆成兩個相同的積分：
$$k\int_0^{\infty}xe^{-x^2}\,dx\cdot\int_0^{\infty}ye^{-y^2}\,dy=1$$
2. 每一個都是
$$\left[-\frac12e^{-x^2}\right]_0^{\infty}=\frac12$$
3. $\frac k4=1$，$k=4$。
【小心】被積函數可以寫成「$x$ 的函數」乘「$y$ 的函數」，而且範圍互不影響，才能拆開。`},
    {sec: "計算", no: "1", ch: "多變數微分", q: R`Goods 1 and 2 are available at prices (in dollars) of $p_1$ per unit of good 1 and $p_2$ per unit of good 2. A utility function $U(x_1,x_2)$ is a function representing the [b]utility[/b] or benefit fo consuming $x_j$ units of good $j$. The [b]marginal utility[/b] of the $j$th good is $\partial U/\partial x_j$, the rate of increase in utility per unit increase in the $j$th good. Prove the following law of economics: Given a budget of $L$ dollars, utility is maximized at the consumption level $(a,b)$ where the ratio of marginal utility is equal to the ratio of prices:
$$\frac{\text{Marginal utility of good 1}}{\text{Marginal utility of good 2}}=\frac{\partial U/\partial x_1}{\partial U/\partial x_2}=\frac{p_1}{p_2}$$`,
     sol: R`在 $p_1x_1+p_2x_2=L$ 之下最大化 $U$，拉格朗日條件是 $U_{x_1}=\lambda p_1$、$U_{x_2}=\lambda p_2$，兩式相除就得證`,
     exp: R`【想法】這是有限制條件的最大化，直接寫出拉格朗日條件。
【步驟】1. 假設邊際效用都是正的（多消費，效用就增加），所以消費者會把預算花完，限制是
$$g(x_1,x_2)=p_1x_1+p_2x_2=L$$
2. 假設 $U$ 可微，最大值發生在 $a>0$、$b>0$ 的點。因為 $\nabla g=(p_1,p_2)\ne(0,0)$，拉格朗日定理說存在 $\lambda$ 使得
$$\nabla U(a,b)=\lambda\nabla g(a,b)$$
3. 寫成分量：
$$\frac{\partial U}{\partial x_1}=\lambda p_1,\quad \frac{\partial U}{\partial x_2}=\lambda p_2$$
4. 因為假設邊際效用是正的，$\lambda\ne0$，兩式相除：
$$\frac{\partial U/\partial x_1}{\partial U/\partial x_2}=\frac{\lambda p_1}{\lambda p_2}=\frac{p_1}{p_2}$$
證完。
【小心】要寫出 $\lambda\ne0$ 才能相除。經濟學的說法是「每一塊錢買到的邊際效用相同」：$\frac{MU_1}{p_1}=\frac{MU_2}{p_2}=\lambda$。`},
    {sec: "計算", no: "2(a)", ch: "級數", q: R`Determine whether the series
$$\sum_{n=1}^{\infty}(-1)^n\ln\left(1+\frac1n\right)$$
diverges or converges conditionally or converges absolutely and give reasons for your answer.`,
     sol: R`條件收斂（converges conditionally）`,
     exp: R`【想法】先看取絕對值後收不收斂，再用交錯級數審斂法。
【步驟】1. 取絕對值，會前後抵消：
$$\sum_{n=1}^N\ln\frac{n+1}n=\sum_{n=1}^N\left(\ln(n+1)-\ln n\right)=\ln(N+1)$$
$N\to\infty$ 時趨近無窮大，所以不是絕對收斂。
2. 原級數是交錯級數，$b_n=\ln\left(1+\frac1n\right)$ 是正的、遞減，而且 $b_n\to\ln1=0$。
3. 交錯級數審斂法的條件都符合，所以收斂。
4. 收斂但不絕對收斂，就是條件收斂。
【小心】兩步都要寫。只證明收斂，不能說是「條件」收斂。`},
    {sec: "計算", no: "2(b)", ch: "級數", q: R`Show that if $\displaystyle\sum_{n=1}^{\infty}a_n$ converges, then
$$\sum_{n=1}^{\infty}\left(\frac{3+\sin(a_n)}5\right)^n$$
converges.`,
     sol: R`$a_n\to0$，用根值審斂法得到極限 $\dfrac35<1$，所以收斂`,
     exp: R`【想法】一般項是 $n$ 次方，用根值審斂法。
【步驟】1. $\sum a_n$ 收斂，所以 $a_n\to0$。
2. $\sin$ 是連續函數，$\sin(a_n)\to0$。
3. $3+\sin(a_n)\ge2>0$，每一項都是正的。開 $n$ 次方：
$$\lim_{n\to\infty}\frac{3+\sin(a_n)}5=\frac35<1$$
4. 根值審斂法，級數收斂。
【小心】其實 $\frac{3+\sin(a_n)}5\le\frac45$ 一定成立，所以直接和公比 $\frac45$ 的等比級數比較也能證明，連 $\sum a_n$ 收斂都用不到。`},
    {sec: "計算", no: "3", ch: "微分的應用", q: R`A trough with a trapezoidal cross section is to be constructed with a 1-foot base and sides that are 20 feet long and 1 foot wide, as shown in the figure. Only the angle $\theta$ can be varied. What value of $\theta$ will maximize the trough's volume?
[img:dz-calc-ust-109-3.jpg 580x247]`,
     sol: R`$\theta=\dfrac{\pi}6$（$30°$）`,
     exp: R`【想法】長度固定是 20，體積最大就是橫截面的梯形面積最大。
【步驟】1. 圖上的 $\theta$ 是側邊和鉛直線的夾角，所以高是 $\cos\theta$，上底是 $1+2\sin\theta$。
2. 面積：
$$A=\frac{1+(1+2\sin\theta)}2\cos\theta=(1+\sin\theta)\cos\theta$$
3. 微分：
$$A'=\cos^2\theta-(1+\sin\theta)\sin\theta=1-\sin\theta-2\sin^2\theta$$
$$=(1-2\sin\theta)(1+\sin\theta)$$
4. $0\le\theta\le\frac{\pi}2$ 時 $1+\sin\theta>0$，所以 $\sin\theta=\frac12$，$\theta=\frac{\pi}6$。
5. $\theta<\frac{\pi}6$ 時 $A'>0$，$\theta>\frac{\pi}6$ 時 $A'<0$，所以是最大值。
【小心】先看清楚圖上的 $\theta$ 是和鉛直線夾，不是和水平線夾，不然 $\sin$、$\cos$ 會對調。最大體積是 $20\cdot\frac32\cdot\frac{\sqrt3}2=15\sqrt3$ 立方英尺。`}
  ]
}))(String.raw);
