(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-114", name: "台大 114", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(1)", ch: "函數與極限", q: R`Evaluate.
$$\lim_{x\to1}\frac{\sqrt[3]{x+7}-2}{1-\sqrt{x}}$$`,
     sol: R`$-\dfrac16$`,
     exp: R`【想法】把 $x=1$ 代進去，上下都是 0，是 $\frac00$ 型，可以用羅必達法則：上下各自微分，再代入。
【步驟】1. 上面微分，代入 $x=1$：
$$\frac13(x+7)^{-2/3}\to\frac13\cdot\frac14=\frac1{12}$$
2. 下面微分，代入 $x=1$：
$$-\frac1{2\sqrt x}\to-\frac12$$
3. 相除：
$$\frac1{12}\div\left(-\frac12\right)=-\frac16$$
【小心】羅必達是上下「分別」微分，不是用除法的微分公式。下面的 $1-\sqrt x$ 微分後有負號，不要漏掉。`},
    {no: "1(2)", ch: "函數與極限", q: R`Evaluate.
$$\lim_{x\to\infty}x\tan\frac{\pi}x\,\tan^{-1}\frac x{\pi}$$`,
     sol: R`$\dfrac{\pi^2}2$`,
     exp: R`【想法】拆成兩部分的乘積，各自有極限，就可以分開算再相乘。
【步驟】1. 前半部：設 $t=\frac{\pi}x$，$x\to\infty$ 時 $t\to0$：
$$x\tan\frac{\pi}x=\pi\cdot\frac{\tan t}t\to\pi$$
2. 後半部：$\frac x{\pi}\to\infty$，所以 $\tan^{-1}\frac x{\pi}\to\frac{\pi}2$。
3. 相乘：
$$\pi\cdot\frac{\pi}2=\frac{\pi^2}2$$
【小心】$\tan^{-1}$ 是反正切函數 $\arctan$，不是 $\frac1{\tan}$。`},
    {no: "2", ch: "微分的應用", q: R`Find the absolute maximum value and the absolute minimum value of
$$f(x)=\frac{\sin x}{2-\cos x}$$
over the closed interval $[0,\pi]$.`,
     sol: R`最大值 $\dfrac{\sqrt3}3$，最小值 $0$`,
     exp: R`【想法】閉區間上的最大、最小值，只會出現在微分等於 0 的點或兩個端點。全部算出來比大小。
【步驟】1. 用除法公式微分：
$$f'(x)=\frac{\cos x(2-\cos x)-\sin^2x}{(2-\cos x)^2}=\frac{2\cos x-1}{(2-\cos x)^2}$$
2. $f'(x)=0$ 時 $\cos x=\frac12$，$x=\frac{\pi}3$。
3. 比較三個值：
$$f(0)=0,\quad f(\pi)=0,\quad f\left(\frac{\pi}3\right)=\frac{\sqrt3/2}{3/2}=\frac{\sqrt3}3$$
【小心】$-\cos^2x-\sin^2x=-1$，合併後分子才會變成 $2\cos x-1$。最小值在端點，不要只看微分等於 0 的點。`},
    {no: "3(5)", ch: "積分的應用", q: R`Let $R$ be the region bounded by $y=\ln x$, $y=0$, and $x=e^2$. Find the volume of the solid obtained by rotating $R$ about the $x$-axis.`,
     sol: R`$2\pi(e^2-1)$`,
     exp: R`【想法】繞 $x$ 軸轉，每一片是半徑 $\ln x$ 的圓盤，用圓盤法。$y=\ln x$ 和 $y=0$ 交在 $x=1$，所以 $x$ 從 1 到 $e^2$。
【步驟】1. 列式：
$$V=\pi\int_1^{e^2}(\ln x)^2\,dx$$
2. 分部積分兩次：
$$\int(\ln x)^2\,dx=x(\ln x)^2-2x\ln x+2x+C$$
3. 代入上下限，$\ln e^2=2$：
$$\pi\left[(4e^2-4e^2+2e^2)-2\right]=2\pi(e^2-1)$$
【小心】下限代 $x=1$ 時，$\ln1=0$，但還剩下 $2x=2$，不是 0。`},
    {no: "3(6)", ch: "積分的應用", q: R`Let $R$ be the region bounded by $y=\ln x$, $y=0$, and $x=e^2$. Find the volume of the solid obtained by rotating $R$ about the $y$-axis.`,
     sol: R`$\dfrac{\pi}2(3e^4+1)$`,
     exp: R`【想法】繞 $y$ 軸轉，用圓柱殼法：每一層的半徑是 $x$、高是 $\ln x$。
【步驟】1. 列式：
$$V=2\pi\int_1^{e^2}x\ln x\,dx$$
2. 分部積分：
$$\int x\ln x\,dx=\frac{x^2}2\ln x-\frac{x^2}4+C$$
3. 代入上下限：
$$2\pi\left[\left(e^4-\frac{e^4}4\right)+\frac14\right]=\frac{\pi}2(3e^4+1)$$
【小心】$(e^2)^2=e^4$。也可以用墊圈法驗算：$\pi\int_0^2(e^4-e^{2y})\,dy$，答案一樣。`},
    {no: "4(7)", ch: "重積分", q: R`Evaluate.
$$\int_0^2\int_{x^2}^4\int_0^{x\sin(y^2)}2025\,dz\,dy\,dx$$`,
     sol: R`$\dfrac{2025}4(1-\cos16)$`,
     exp: R`【想法】先積 $z$ 很簡單，但接著 $\sin(y^2)$ 對 $y$ 積不出來，所以要交換 $x$ 和 $y$ 的順序。
【步驟】1. 積 $z$：
$$\int_0^2\int_{x^2}^42025x\sin(y^2)\,dy\,dx$$
2. 區域是 $x^2\le y\le4$、$0\le x\le2$。換成先積 $x$：$0\le x\le\sqrt y$，$0\le y\le4$：
$$2025\int_0^4\sin(y^2)\cdot\frac y2\,dy$$
3. 設 $u=y^2$，$du=2y\,dy$：
$$\frac{2025}4\int_0^{16}\sin u\,du=\frac{2025}4(1-\cos16)$$
【小心】$\cos16$ 的 16 是弧度，留著就好，不用再化簡。換順序時先畫圖，上下限才不會寫錯。`},
    {no: "4(8)", ch: "重積分", q: R`Evaluate.
$$\int_{-1}^1\int_{|y|}^{\sqrt{2-y^2}}(x^2+y^2)^{3/2}\,dx\,dy$$`,
     sol: R`$\dfrac{2\sqrt2\,\pi}5$`,
     exp: R`【想法】有 $x^2+y^2$，邊界又有圓 $x^2+y^2=2$，改用極坐標。
【步驟】1. 看區域：$x\ge|y|$ 是夾在 $y=x$ 和 $y=-x$ 之間的右邊扇形，$x\le\sqrt{2-y^2}$ 是半徑 $\sqrt2$ 的圓內。所以 $-\frac{\pi}4\le\theta\le\frac{\pi}4$，$0\le r\le\sqrt2$。
2. 函數變成 $r^3$，再乘上極坐標多出來的 $r$：
$$\int_{-\pi/4}^{\pi/4}\int_0^{\sqrt2}r^4\,dr\,d\theta=\frac{\pi}2\cdot\frac{(\sqrt2)^5}5$$
3. $(\sqrt2)^5=4\sqrt2$，所以答案是 $\frac{2\sqrt2\,\pi}5$。
【小心】$dx\,dy$ 要換成 $r\,dr\,d\theta$，那個 $r$ 最常漏掉。`},
    {no: "5(a)", ch: "級數", q: R`Given that the Maclaurin series of $\sin x$ is
$$\sum_{n=0}^{\infty}\frac{(-1)^nx^{2n+1}}{(2n+1)!}$$
Explain why this fact leads to $\dfrac{\sin x}x\approx1-\dfrac{x^2}6+\dfrac{x^4}{120}$ for small positive $x$-values.`,
     sol: R`每一項除以 $x$，得 $\dfrac{\sin x}x=1-\dfrac{x^2}{3!}+\dfrac{x^4}{5!}-\cdots$；$x$ 很小時，後面的項小到可以忽略`,
     exp: R`【想法】把級數寫開，每一項除以 $x$，再說明為什麼只留前三項就夠準。
【步驟】1. 寫開：
$$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\frac{x^7}{7!}+\cdots$$
2. $x>0$，可以兩邊除以 $x$：
$$\frac{\sin x}x=1-\frac{x^2}6+\frac{x^4}{120}-\frac{x^6}{5040}+\cdots$$
3. 這是正負交錯的級數，$x$ 很小時每一項越來越小，所以只留前三項的誤差不會超過下一項：
$$\text{誤差}\le\frac{x^6}{5040}$$
$x$ 很小時這個數非常小，所以可以用前三項當近似值。
【小心】題目問「為什麼」，只寫除以 $x$ 不夠，要說明丟掉的項為什麼可以忽略。`},
    {no: "5(b)", ch: "微分的應用", q: R`Sketch the graph of $f(x)=1-\dfrac{x^2}6+\dfrac{x^4}{120}$. Label the local extrema and inflection points.`,
     sol: R`局部最大值：$(0,1)$
局部最小值：$\left(\pm\sqrt{10},\ \dfrac16\right)$
反曲點：$\left(\pm\sqrt{\dfrac{10}3},\ \dfrac{29}{54}\right)$
圖形左右對稱，像 W 的形狀`,
     exp: R`【想法】一次微分找極值，二次微分找反曲點。只有偶數次方，圖形對 $y$ 軸對稱。
【步驟】1. 一次微分：
$$f'(x)=-\frac x3+\frac{x^3}{30}=\frac{x(x^2-10)}{30}$$
$f'=0$ 時 $x=0,\ \pm\sqrt{10}$。
2. 二次微分：
$$f''(x)=-\frac13+\frac{x^2}{10}$$
$f''(0)<0$，所以 $(0,1)$ 是局部最大。$f''(\pm\sqrt{10})=\frac23>0$，是局部最小，值是
$$1-\frac{10}6+\frac{100}{120}=\frac16$$
3. $f''=0$ 時 $x^2=\frac{10}3$，兩邊的凹向不同，是反曲點，值是
$$1-\frac{10}{18}+\frac{100}{1080}=\frac{29}{54}$$
4. 畫圖：中間最高點 $(0,1)$，往兩邊下降到高度 $\frac16$，再往上升到無限大。整條曲線都在 $x$ 軸上方。
【小心】$\frac{\sin x}x$ 會碰到 0，但這個近似的多項式不會。$x$ 大的時候兩者差很多，不要照 $\frac{\sin x}x$ 的樣子畫。`},
    {no: "6(a)", ch: "微分方程", q: R`Consider the differential equation $\dfrac{dy}{dx}=y-2x$. Suppose that $f(x)=mx+b$ is a solution to the differential equation. Find the values of $m$ and $b$.`,
     sol: R`$m=2$，$b=2$`,
     exp: R`【想法】把 $y=mx+b$ 代進方程式，左右兩邊對每一個 $x$ 都要相等，所以比較係數。
【步驟】1. 左邊：$y'=m$。右邊：
$$mx+b-2x=(m-2)x+b$$
2. $x$ 的係數要是 0，所以 $m=2$。
3. 常數項要相等，所以 $b=m=2$。
【小心】驗算：$y=2x+2$，左邊是 2，右邊是 $2x+2-2x=2$，相等。`},
    {no: "6(b)", ch: "微分方程", q: R`Consider the differential equation $\dfrac{dy}{dx}=y-2x$. Find the most general solution using the formula for linear differential equations:
$$y'+P(x)\cdot y=Q(x)$$
$$\Rightarrow\ y=\frac1{I(x)}\int I(x)\cdot Q(x)\,dx$$
where $I(x)=\exp\left(\int P(x)\,dx\right)=e^{\int P(x)dx}$.`,
     sol: R`$y=2x+2+Ce^x$`,
     exp: R`【想法】先整理成 $y'+P(x)y=Q(x)$ 的樣子，再套題目給的公式。
【步驟】1. 移項：$y'-y=-2x$，所以 $P(x)=-1$，$Q(x)=-2x$。
2. 積分因子：
$$I(x)=e^{\int-1\,dx}=e^{-x}$$
3. 代公式，再用分部積分：
$$y=e^x\int-2xe^{-x}\,dx=e^x\left[2xe^{-x}+2e^{-x}+C\right]$$
4. 乘開：$y=2x+2+Ce^x$。
【小心】積分常數 $C$ 要在乘 $e^x$ 之前就加上去，所以最後是 $Ce^x$，不是 $+C$。$C=0$ 時就是上一小題的直線解。`},
    {no: "7(a)", ch: "多變數微分", q: R`Consider the part of the surface $x^3yz^2=2$ in the first octant ($x>0,\ y>0,\ z>0$). Use Lagrange multipliers to find the point on the surface $x^3yz^2=2$ that is closest to the origin.`,
     sol: R`$\left(3^{1/4},\ 3^{-1/4},\ \sqrt2\cdot3^{-1/4}\right)$`,
     exp: R`【想法】距離最小等於距離平方最小，所以求 $x^2+y^2+z^2$ 的最小值，限制式是 $x^3yz^2=2$。
【步驟】1. 列拉格朗日方程式：
$$\begin{aligned}2x&=3\lambda x^2yz^2\\2y&=\lambda x^3z^2\\2z&=2\lambda x^3yz\end{aligned}$$
2. 三式分別乘以 $x$、$y$、$z$，右邊都會出現 $x^3yz^2=2$：
$$x^2=3\lambda,\quad y^2=\lambda,\quad z^2=2\lambda$$
3. 代回限制式的平方 $x^6y^2z^4=4$：
$$27\lambda^3\cdot\lambda\cdot4\lambda^2=4\ \Rightarrow\ \lambda^6=\frac1{27}$$
得 $\lambda=\frac1{\sqrt3}$（$x^2>0$，所以取正的）。
4. 所以 $x^2=\sqrt3$，$y^2=\frac1{\sqrt3}$，$z^2=\frac2{\sqrt3}$，開根號就是答案。最短距離的平方是 $6\lambda=2\sqrt3$。
【小心】各式乘以 $x$、$y$、$z$ 是這類題目的常用技巧，可以很快得到三個變數的比例，不用硬解。`},
    {no: "7(b)", ch: "多變數微分", q: R`Consider the part of the surface $x^3yz^2=2$ in the first octant ($x>0,\ y>0,\ z>0$). Let $f(x,y)=x^2+y^2+\dfrac2{x^3y}$. Find all critical points of $f$ (points with $f_x=f_y=0$). How is this related to finding the point on the surface that is closest to the origin?`,
     sol: R`臨界點 $\left(3^{1/4},\ 3^{-1/4}\right)$ 和 $\left(-3^{1/4},\ -3^{-1/4}\right)$，在第一卦限的是前面那一個
$f(x,y)$ 就是曲面上的點到原點的距離平方，所以第一卦限的臨界點就是最近點的 $x$、$y$ 坐標`,
     exp: R`【想法】令兩個偏微分都等於 0，解聯立方程式；再看 $f$ 的第三項其實是什麼。
【步驟】1. 偏微分：
$$f_x=2x-\frac6{x^4y}=0\ \Rightarrow\ x^5y=3$$
$$f_y=2y-\frac2{x^3y^2}=0\ \Rightarrow\ x^3y^3=1$$
2. 第二式得 $xy=1$，代入第一式 $x^4\cdot xy=3$，得 $x^4=3$，所以 $x=\pm3^{1/4}$，$y=\frac1x$ 同號。第一卦限取正的。
3. 關係：曲面上 $z^2=\frac2{x^3y}$，所以
$$f(x,y)=x^2+y^2+z^2$$
就是到原點的距離平方。讓 $f$ 最小，等於找最近的點，和拉格朗日乘數法的答案一樣。
【小心】題目問「所有」臨界點，$x$、$y$ 同為負的那一組也滿足 $f_x=f_y=0$，要一起寫；和 (a) 的最近點有關的是正的那一組。`},
    {no: "7(c)", ch: "多變數微分", q: R`Let $f(x,y)=x^2+y^2+\dfrac2{x^3y}$ for $x>0,\ y>0$. Its critical point is $\left(3^{1/4},3^{-1/4}\right)$. Find $f_{xx}$, $f_{xy}$, $f_{yy}$ and $D=f_{xx}f_{yy}-[f_{xy}]^2$ at the critical point.`,
     sol: R`$f_{xx}=10$，$f_{xy}=2\sqrt3$，$f_{yy}=6$，$D=48$`,
     exp: R`【想法】先算出三個二階偏微分，再用臨界點的關係 $x^5y=3$、$xy=1$ 代入，比直接代根號快。
【步驟】1. 二階偏微分：
$$f_{xx}=2+\frac{24}{x^5y},\quad f_{yy}=2+\frac4{x^3y^3},\quad f_{xy}=\frac6{x^4y^2}$$
2. 代入 $x^5y=3$，$x^3y^3=1$：
$$f_{xx}=2+8=10,\quad f_{yy}=2+4=6$$
3. $x^4=3$、$y^2=\frac1{\sqrt3}$，所以
$$f_{xy}=\frac6{3/\sqrt3}=2\sqrt3$$
4. $D=10\cdot6-(2\sqrt3)^2=60-12=48$。
【小心】$D>0$ 而且 $f_{xx}>0$，所以這一點是局部最小，和「最近的點」一致。題目裡的臨界點是我從上一小題補上來的。`},
    {no: "8", ch: "重積分", q: R`Find the average value of the function $F(x,y,z)=x+y+z$ over the solid
$$E:\ x^2+y^2+z^2\le1,\ x\ge0,\ y\ge0,\ z\ge0$$
The formula for average value is $\displaystyle\frac1{\text{Volume}(E)}\iiint_EF(x,y,z)\,dV$.`,
     sol: R`$\dfrac98$`,
     exp: R`【想法】$E$ 是八分之一個單位球，三個變數的地位一樣，所以 $x$、$y$、$z$ 的積分相等，算一個再乘 3。
【步驟】1. 體積：
$$\frac18\cdot\frac43\pi=\frac{\pi}6$$
2. 用球坐標算 $z=\rho\cos\phi$ 的積分：
$$\int_0^{\pi/2}\int_0^{\pi/2}\int_0^1\rho\cos\phi\cdot\rho^2\sin\phi\,d\rho\,d\phi\,d\theta$$
$$=\frac{\pi}2\cdot\frac12\cdot\frac14=\frac{\pi}{16}$$
3. 平均值：
$$\frac{3\cdot\pi/16}{\pi/6}=\frac98$$
【小心】球坐標的體積元素是 $\rho^2\sin\phi$，不要漏掉。三個變數對稱時，選最好算的 $z$ 來算。`}
  ]
}))(String.raw);
