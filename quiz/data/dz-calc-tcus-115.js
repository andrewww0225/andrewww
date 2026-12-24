(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-tcus-115", name: "臺綜大 115", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(a)", ch: "函數與極限", q: R`Evaluate the following limit.
$$\lim_{x\to1}\frac{\log_2(2x-1)-x^2}{x+3}$$`,
     sol: R`$-\dfrac14$`,
     exp: R`【想法】先把 $x=1$ 代進去看看。分母是 4，不是 0，所以直接代入就是答案。
【步驟】1. 分子：$\log_2(1)-1=0-1=-1$。
2. 分母：$1+3=4$。
3. 極限是 $-\frac14$。
【小心】不是 $\frac00$ 或 $\frac{\infty}{\infty}$ 型就不能用羅必達法則，用了反而會錯。先代入檢查再決定方法。`},
    {no: "1(b)", ch: "函數與極限", q: R`Evaluate the following limit.
$$\lim_{x\to0}\frac{\log_3(2x+1)-x^2}{\sin x}$$`,
     sol: R`$\dfrac2{\ln3}$`,
     exp: R`【想法】$x=0$ 時上下都是 0，可以用羅必達法則。
【步驟】1. 上面微分，記得 $\log_3u=\frac{\ln u}{\ln3}$：
$$\frac2{(2x+1)\ln3}-2x\to\frac2{\ln3}$$
2. 下面微分：$\cos x\to1$。
3. 所以極限是 $\frac2{\ln3}$。
【小心】底數是 3 的對數，微分會多一個 $\frac1{\ln3}$。裡面的 $2x+1$ 微分還要再乘 2。`},
    {no: "2", ch: "微分的應用", q: R`Let $f(x)=\dfrac{x^2}{x-1}$ defined over $(-\infty,1)\cup(1,\infty)$.
(a) Find the intervals on which $f$ is increasing.
(b) Find the intervals on which $f$ is concave down.`,
     sol: R`(a) $(-\infty,0)$ 和 $(2,\infty)$
(b) $(-\infty,1)$`,
     exp: R`【想法】$f'>0$ 的地方遞增，$f''<0$ 的地方凹向下。
【步驟】1. 用除法公式：
$$f'=\frac{2x(x-1)-x^2}{(x-1)^2}=\frac{x(x-2)}{(x-1)^2}$$
分母是正的，所以 $x(x-2)>0$，也就是 $x<0$ 或 $x>2$。
2. 二次微分前，先把函數拆開比較快：
$$f=x+1+\frac1{x-1},\quad f''=\frac2{(x-1)^3}$$
$f''<0$ 時 $x-1<0$，也就是 $x<1$。
【小心】$x=1$ 沒有定義，區間不能跨過 1。遞增的兩段要分開寫，用「和」連起來。`},
    {no: "3", ch: "積分", q: R`Compute the indefinite integral
$$\int3x^3+3^x+\sin(3x)\,dx$$`,
     sol: R`$\dfrac34x^4+\dfrac{3^x}{\ln3}-\dfrac13\cos(3x)+C$`,
     exp: R`【想法】三項分開積分，每一項用不同的公式。
【步驟】1. 次方函數：$\int3x^3\,dx=\frac34x^4$。
2. 指數函數：$\int3^x\,dx=\frac{3^x}{\ln3}$。
3. 三角函數：$\int\sin(3x)\,dx=-\frac13\cos(3x)$。
加起來，再加上 $C$。
【小心】$3x^3$ 和 $3^x$ 很像，但公式完全不同：$x$ 在底數用次方公式，$x$ 在指數要除以 $\ln3$。`},
    {no: "4", ch: "積分", q: R`Evaluate
$$\int_1^3\frac{\ln u}{u^2}\,du$$`,
     sol: R`$\dfrac{2-\ln3}3$`,
     exp: R`【想法】分部積分，讓 $\ln u$ 微分變簡單。
【步驟】1. 設 $w=\ln u$，$dv=\frac1{u^2}\,du$，$v=-\frac1u$：
$$\int\frac{\ln u}{u^2}\,du=-\frac{\ln u}u-\frac1u+C$$
2. 代入上下限：
$$\left(-\frac{\ln3}3-\frac13\right)-(0-1)=\frac{2-\ln3}3$$
【小心】下限代 $u=1$ 是 $-1$，減掉負的變成加 1。$\ln3\approx1.10$，所以答案約 0.30，是正的。`},
    {no: "5", ch: "微分的應用", q: R`For the plane curve defined by the equation
$$x^2\cos(\pi y)+xy+2=0$$
find the tangent line equation at $(1,-1)$.`,
     sol: R`$y=3x-4$`,
     exp: R`【想法】用隱微分求 $(1,-1)$ 的斜率，再寫點斜式。
【步驟】1. 兩邊對 $x$ 微分：
$$2x\cos(\pi y)-\pi x^2\sin(\pi y)y'+y+xy'=0$$
2. 代入 $(1,-1)$，$\cos(-\pi)=-1$，$\sin(-\pi)=0$：
$$-2-0-1+y'=0\ \Rightarrow\ y'=3$$
3. 切線：
$$y+1=3(x-1)\ \Rightarrow\ y=3x-4$$
【小心】$x^2\cos(\pi y)$ 和 $xy$ 都要用乘法公式。$\cos(\pi y)$ 微分會多出 $\pi y'$。`},
    {no: "6", ch: "級數", q: R`Find $f^{(72)}(0)$ of the function $f(x)=\cos(x^3)$.`,
     sol: R`$\dfrac{72!}{24!}$`,
     exp: R`【想法】用級數找 $x^{72}$ 的係數，再乘 $72!$。
【步驟】1. $\cos t$ 的級數代 $t=x^3$：
$$\cos(x^3)=\sum_{k=0}^{\infty}\frac{(-1)^kx^{6k}}{(2k)!}$$
2. $6k=72$，$k=12$，這一項是 $\frac1{24!}x^{72}$（12 是偶數，所以是正的）。
3. 係數等於 $\frac{f^{(72)}(0)}{72!}$，所以
$$f^{(72)}(0)=\frac{72!}{24!}$$
【小心】$(2k)!=24!$，不是 $12!$。$\frac{72!}{24!}$ 不能約成 $3!$，階乘不能這樣約分。`},
    {no: "7", ch: "多變數微分", q: R`Find all saddle points of the function $f(x,y)=xy-x^2y-xy^2$.`,
     sol: R`$(0,0)$、$(1,0)$、$(0,1)$`,
     exp: R`【想法】先找出所有臨界點，再用 $D=f_{xx}f_{yy}-f_{xy}^2$，$D<0$ 的是鞍點。
【步驟】1. 一階偏微分：
$$\begin{aligned}f_x&=y(1-2x-y)=0\\f_y&=x(1-x-2y)=0\end{aligned}$$
2. 分情況解，得到四個點：$(0,0)$、$(1,0)$、$(0,1)$、$\left(\frac13,\frac13\right)$。
3. 二階：$f_{xx}=-2y$，$f_{yy}=-2x$，$f_{xy}=1-2x-2y$。
$$D=4xy-(1-2x-2y)^2$$
前三點 $D=-1$，都是鞍點。$\left(\frac13,\frac13\right)$ 的 $D=\frac49-\frac19=\frac13>0$，是局部最大，不是鞍點。
【小心】$y=0$ 和 $1-2x-y=0$ 要分別和第二式配對，不要漏掉 $(1,0)$ 或 $(0,1)$。`},
    {no: "8", ch: "多變數微分", q: R`Use the method of Lagrangian multiplier to find the minimum of $f(x,y,z)=2x+y-3z$ subject to the constraint $z=x^2+y^2$.`,
     sol: R`沒有最小值。拉格朗日乘數法找到的點 $\left(\dfrac13,\dfrac16,\dfrac5{36}\right)$ 是最大值，$f=\dfrac5{12}$`,
     exp: R`【原卷】題目印的是 minimum，但這個函數在限制下沒有最小值，只有最大值，應該是把 maximum 印錯了。考試時把臨界點和這個理由都寫出來。
【想法】照一般步驟列式解出臨界點，再檢查是最大還是最小。
【步驟】1. 限制式 $g=x^2+y^2-z=0$，$\nabla f=\lambda\nabla g$：
$$2=2\lambda x,\quad1=2\lambda y,\quad-3=-\lambda$$
2. $\lambda=3$，所以 $x=\frac13$，$y=\frac16$，$z=\frac19+\frac1{36}=\frac5{36}$。
3. 函數值：
$$f=\frac23+\frac16-\frac{15}{36}=\frac5{12}$$
4. 判斷：把 $z=x^2+y^2$ 代進去，$f=2x+y-3x^2-3y^2$，開口向下，所以是最大值。$x$、$y$ 越大，$f$ 越往負無限大走，沒有最小值。
【小心】拉格朗日乘數法只給候選點，是最大還是最小要自己判斷。`},
    {no: "9", ch: "積分的應用", q: R`Find the unit tangent vector and the exact length of the curve
$$C:\ \mathbf{r}(t)=t^2\mathbf{i}+6t\mathbf{j}+4t^{3/2}\mathbf{k},\ 0\le t\le1$$`,
     sol: R`單位切向量 $\dfrac{(t,\ 3,\ 3\sqrt t)}{\sqrt{t^2+9t+9}}$
長度 $\dfrac{11\sqrt{19}-27}2-\dfrac{45}4\ln\dfrac{11+2\sqrt{19}}{15}$`,
     exp: R`【想法】先算速度向量和它的長度：除以長度是單位切向量，積分長度就是弧長。
【步驟】1. 微分：
$$\mathbf{r}'(t)=(2t,\ 6,\ 6\sqrt t)$$
$$|\mathbf{r}'(t)|=\sqrt{4t^2+36t+36}=2\sqrt{t^2+9t+9}$$
2. 單位切向量：上下約掉 2，得 $\frac{(t,\ 3,\ 3\sqrt t)}{\sqrt{t^2+9t+9}}$。
3. 弧長，先配方，設 $u=t+\frac92$：
$$L=2\int_0^1\sqrt{t^2+9t+9}\,dt=2\int_{9/2}^{11/2}\sqrt{u^2-\frac{45}4}\,du$$
4. 套公式
$$\begin{aligned}2\int\sqrt{u^2-a^2}\,du&=u\sqrt{u^2-a^2}\\&\quad-a^2\ln\left|u+\sqrt{u^2-a^2}\right|\end{aligned}$$
$u=\frac{11}2$ 時根號是 $\sqrt{19}$，$u=\frac92$ 時根號是 3：
$$\frac{11}2\sqrt{19}-\frac{27}2-\frac{45}4\ln\frac{11+2\sqrt{19}}{15}$$
大約是 7.40。
【小心】這題的根號不是完全平方，所以數字很醜。如果原題的 $6t$ 是 $9t$ 的誤印，根號會變成 $2t+9$，長度就是 10。照印出來的題目算，答案就是上面那個。`},
    {no: "10", ch: "重積分", q: R`Evaluate the double integral
$$\iint_Dy^2e^{xy}\,dA$$
where $D$ is the region enclosed by $y=x$, $y=4$, and $x=0$.`,
     sol: R`$\dfrac{e^{16}-17}2$`,
     exp: R`【想法】先積 $x$ 比較容易：$e^{xy}$ 對 $x$ 積分是 $\frac1ye^{xy}$，可以約掉一個 $y$。
【步驟】1. 區域是三角形，$0\le x\le y$，$0\le y\le4$：
$$\int_0^4\int_0^yy^2e^{xy}\,dx\,dy=\int_0^4\left[ye^{xy}\right]_0^y\,dy$$
2. 代入：
$$\int_0^4\left(ye^{y^2}-y\right)dy=\left[\frac12e^{y^2}-\frac{y^2}2\right]_0^4$$
3. 算出來：
$$\left(\frac{e^{16}}2-8\right)-\frac12=\frac{e^{16}-17}2$$
【小心】下限 $x=0$ 時 $e^0=1$，所以要減 $y$，不是減 0。如果先積 $y$，要分部積分兩次，麻煩很多。`}
  ]
}))(String.raw);
