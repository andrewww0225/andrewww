(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-113", name: "台聯大 113", rich: true, math: true, needExp: true,
  questions: [
    {sec: "填充", no: "1", ch: "重積分", q: R`Evaluate the integral:
$$\int_0^{\infty}\int_y^{\infty}y^2e^{-x^2}\,dx\,dy$$`,
     sol: R`$\dfrac16$`,
     exp: R`【想法】$e^{-x^2}$ 對 $x$ 積不出來，交換積分順序，先積 $y$。
【步驟】1. 區域是 $y\le x$、$y\ge0$，換成 $0\le y\le x$、$0\le x<\infty$：
$$\int_0^{\infty}e^{-x^2}\int_0^xy^2\,dy\,dx=\frac13\int_0^{\infty}x^3e^{-x^2}\,dx$$
2. 設 $u=x^2$，$du=2x\,dx$，$x^3\,dx=\frac12u\,du$：
$$\frac16\int_0^{\infty}ue^{-u}\,du=\frac16\cdot1=\frac16$$
【小心】$\int_0^{\infty}ue^{-u}\,du=1$ 可以直接用，也就是 $1!$。$x^3$ 要拆成 $x^2\cdot x$ 才能換變數。`},
    {sec: "填充", no: "2", ch: "微分的應用", q: R`Find the inflection points of the function
$$f(x)=e^x\sin x$$
over the interval $[0,2\pi]$. Remind you that the inflection point is where concavity changes and it is a point on the graph.`,
     sol: R`$\left(\dfrac{\pi}2,\ e^{\pi/2}\right)$ 和 $\left(\dfrac{3\pi}2,\ -e^{3\pi/2}\right)$`,
     exp: R`【想法】反曲點是凹向改變的地方，所以找 $f''$ 變號的點。
【步驟】1. 微分兩次：
$$f'=e^x(\sin x+\cos x)$$
$$f''=2e^x\cos x$$
2. $f''=0$ 時 $\cos x=0$，$x=\frac{\pi}2,\ \frac{3\pi}2$。
3. $\cos x$ 在這兩點的左右都變號，所以都是反曲點。代回 $f$ 求 $y$ 坐標：
$$f\left(\frac{\pi}2\right)=e^{\pi/2},\quad f\left(\frac{3\pi}2\right)=-e^{3\pi/2}$$
【小心】題目提醒反曲點是「圖形上的點」，所以要寫 $(x,y)$ 兩個坐標，只寫 $x$ 會被扣分。`},
    {sec: "填充", no: "3", ch: "函數與極限", q: R`Evaluate
$$\lim_{x\to0}\frac{x\sin x}{1-\cos x}$$`,
     sol: R`$2$`,
     exp: R`【想法】$\frac00$ 型。上下同乘 $1+\cos x$，把分母變成 $\sin^2x$。
【步驟】1. 上下同乘 $1+\cos x$：
$$\frac{x\sin x(1+\cos x)}{1-\cos^2x}=\frac{x(1+\cos x)}{\sin x}$$
2. $\frac x{\sin x}\to1$，$1+\cos x\to2$，所以極限是 2。
【小心】也可以記住 $x$ 很小時 $\sin x\approx x$、$1-\cos x\approx\frac{x^2}2$，直接得到 $\frac{x^2}{x^2/2}=2$，填充題用這個最快。`},
    {sec: "填充", no: "4", ch: "級數", q: R`Find the interval of convergence of the following power series:
$$\sum_{n=0}^{\infty}\frac{(-1)^n(n+2)}{3^n}(x-3)^n$$`,
     sol: R`$(0,6)$`,
     exp: R`【想法】先用比值審斂法求收斂半徑，再檢查兩個端點。
【步驟】1. 後項除以前項取絕對值：
$$\frac{n+3}{n+2}\cdot\frac{|x-3|}3\to\frac{|x-3|}3$$
2. 小於 1 時收斂：$|x-3|<3$，也就是 $0<x<6$。
3. 檢查端點。$x=0$ 時每一項是 $n+2$，$x=6$ 時每一項是 $(-1)^n(n+2)$，都不會趨近 0，所以兩端都發散。
【小心】收斂「區間」一定要檢查端點。一般項不趨近 0，級數就發散，正負交錯也一樣。`},
    {sec: "填充", no: "5", ch: "微分", q: R`Let
$$f(x)=\begin{cases}\sin(2x),&\text{if }x\le0;\\2x^2+ax+b-3,&\text{if }x>0.\end{cases}$$
Find $a$ and $b$ such that $f$ is differentiable at 0. Write your answer as $(a,b)$.`,
     sol: R`$(2,3)$`,
     exp: R`【想法】可微分有兩個條件：先要連續，再要左右兩邊的斜率相等。兩個條件剛好解兩個未知數。
【步驟】1. 連續：左邊 $\sin0=0$，右邊 $x\to0$ 時是 $b-3$，所以 $b=3$。
2. 斜率相等：左邊微分 $2\cos(2x)$，在 0 是 2；右邊微分 $4x+a$，在 0 是 $a$，所以 $a=2$。
【小心】不能只比較斜率。沒有先連續，就算兩邊斜率一樣也不可微分。`},
    {sec: "填充", no: "6", ch: "積分的應用", q: R`Find the volume of the right circular cone of base radius $r$ and height $h$ as shown in the following figure. Write your answer in terms of $h$ and $r$.
[img:dz-calc-ust-113-6.jpg 550x550]`,
     sol: R`$\dfrac13\pi r^2h$`,
     exp: R`【想法】把圓錐切成很多薄圓片，每片的半徑用相似三角形求，再積分。
【步驟】1. 從頂點往下量距離 $x$，那裡的圓片半徑和 $x$ 成正比：
$$\frac{\text{半徑}}x=\frac rh\ \Rightarrow\ \text{半徑}=\frac{rx}h$$
2. 把圓片的體積加起來：
$$V=\int_0^h\pi\left(\frac{rx}h\right)^2dx=\frac{\pi r^2}{h^2}\cdot\frac{h^3}3=\frac13\pi r^2h$$
【小心】這是填充題，記得公式就能直接寫。如果改考計算題，要會用上面的切片法推導。`},
    {sec: "填充", no: "7", ch: "多變數微分", q: R`Find all the extrema of the function $f(x,y)=x^3-12xy+8y^3$ on $(-\infty,\infty)\times(-\infty,\infty)$.`,
     sol: R`在 $(2,1)$ 有局部最小值 $-8$；沒有局部最大值`,
     exp: R`【想法】解 $f_x=f_y=0$，再用二階偏微分判斷。
【步驟】1. 解聯立：
$$3x^2-12y=0,\quad-12x+24y^2=0$$
第一式 $y=\frac{x^2}4$，代入第二式 $x=2y^2=\frac{x^4}8$，得 $x=0$ 或 $x=2$。臨界點是 $(0,0)$ 和 $(2,1)$。
2. $f_{xx}=6x$，$f_{yy}=48y$，$f_{xy}=-12$：
$$D=288xy-144$$
$(0,0)$：$D=-144<0$，鞍點，不是極值。
$(2,1)$：$D=432>0$，$f_{xx}=12>0$，局部最小。
3. 函數值 $f(2,1)=8-24+8=-8$。
【小心】$-8$ 只是局部最小。$x$ 往負的方向走，$x^3$ 會到負無限大，所以沒有絕對最小值。`},
    {sec: "填充", no: "8", ch: "微分", q: R`Suppose that $x^2+xy=\sin x$. Find $dy/dx$ in terms of $x$ and $y$.`,
     sol: R`$\dfrac{\cos x-2x-y}x$`,
     exp: R`【想法】隱微分：兩邊對 $x$ 微分，$y$ 當成 $x$ 的函數，再解出 $y'$。
【步驟】1. 兩邊微分，$xy$ 用乘法公式：
$$2x+y+xy'=\cos x$$
2. 移項，除以 $x$：
$$y'=\frac{\cos x-2x-y}x$$
【小心】$xy$ 微分是 $y+xy'$，兩項都要寫。`},
    {sec: "計算", no: "1", ch: "級數", q: R`Determine for which $p\ge0$ the series
$$\sum_{n=3}^{\infty}\frac1{n(\ln n)^p}$$
converges or diverges.`,
     sol: R`$p>1$ 收斂；$0\le p\le1$ 發散`,
     exp: R`【想法】$\frac1x$ 剛好是 $\ln x$ 的微分，很適合用積分審斂法。
【步驟】1. 檢查條件：$x\ge3$ 時，$f(x)=\frac1{x(\ln x)^p}$ 是正的、連續、遞減，可以用積分審斂法。
2. 設 $u=\ln x$，$du=\frac1x\,dx$：
$$\int_3^{\infty}\frac{dx}{x(\ln x)^p}=\int_{\ln3}^{\infty}\frac{du}{u^p}$$
3. 這就是 $p$ 積分：$p>1$ 收斂，$p\le1$ 發散。
4. 級數和積分同時收斂或同時發散，所以 $p>1$ 收斂，$0\le p\le1$ 發散。
【小心】計算題要先寫出「正、連續、遞減」三個條件，才能用積分審斂法。$p=1$ 時是 $\ln u$，發散，不要歸錯邊。`},
    {sec: "計算", no: "2", ch: "微分方程", q: R`A tank initially contains 20 gallons of pure water. Brine (high-concentration solution of salt) containing 2 pounds of salt per gallon flows into the tank at a rate of 4 gallons per minute, and the well-stirred mixture flows out of the tank at the same rate. How much salt is present at the end of 10 minutes?`,
     sol: R`$40(1-e^{-2})$ 磅，大約 34.6 磅`,
     exp: R`【題意】水槽一開始有 20 加侖純水。每加侖含 2 磅鹽的鹽水，以每分鐘 4 加侖流進來；攪拌均勻後，以同樣的速度流出去。10 分鐘後槽裡有多少鹽？
【想法】設 $A(t)$ 是 $t$ 分鐘時的鹽量，變化率＝流進的鹽減流出的鹽。
【步驟】1. 流進：$2\times4=8$ 磅／分。流出：槽裡永遠是 20 加侖，每加侖有 $\frac A{20}$ 磅，所以是 $4\cdot\frac A{20}=\frac A5$：
$$\frac{dA}{dt}=8-\frac A5,\quad A(0)=0$$
2. 分離變數：
$$\frac{dA}{40-A}=\frac{dt}5\ \Rightarrow\ 40-A=Ce^{-t/5}$$
3. $A(0)=0$，所以 $C=40$：
$$A(t)=40\left(1-e^{-t/5}\right)$$
4. $t=10$ 時，$A=40(1-e^{-2})$。
【小心】一開始是純水，所以 $A(0)=0$。檢查：時間很久以後 $A\to40$，剛好是 20 加侖乘 2 磅。原卷把 salt 印成 slat。`},
    {sec: "計算", no: "3", ch: "積分的應用", q: R`Find the area of the region $R$ that is completely enclosed by the graphs of the functions
$$y=f(x)=e^x-e^{-x}+3$$
$$y=g(x)=2e^x+5e^{-x}-2$$`,
     sol: R`$5\ln\dfrac32-2$`,
     exp: R`【想法】先解交點，再判斷哪個函數在上面，最後積分兩者的差。
【步驟】1. 令 $f=g$，整理後乘以 $e^x$：
$$e^x+6e^{-x}-5=0\ \Rightarrow\ (e^x)^2-5e^x+6=0$$
得 $e^x=2$ 或 $3$，所以 $x=\ln2,\ \ln3$。
2. 差是 $f-g=5-e^x-6e^{-x}$。在中間代 $e^x=2.5$：$5-2.5-2.4=0.1>0$，所以 $f$ 在上面。
3. 積分：
$$\int_{\ln2}^{\ln3}(5-e^x-6e^{-x})\,dx=\left[5x-e^x+6e^{-x}\right]_{\ln2}^{\ln3}$$
$$=(5\ln3-3+2)-(5\ln2-2+3)$$
$$=5\ln\frac32-2$$
【小心】$-6e^{-x}$ 積分是 $+6e^{-x}$。答案約 0.027，很小但是正的；如果算出負的，就是上下弄反了。`}
  ]
}))(String.raw);
