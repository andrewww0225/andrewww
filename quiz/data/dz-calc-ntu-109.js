(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ntu-109", name: "台大 109", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "函數與極限", q: R`$$\lim_{x\to\infty}\frac{\sqrt[x]2-1}{\frac1x}=?$$`,
     sol: R`$\ln2$`,
     exp: R`【想法】$\sqrt[x]2=2^{1/x}$。設 $h=\frac1x$，就變成 $2^h$ 在 $h=0$ 的導數。
【步驟】1. $x\to\infty$ 時 $h\to0^+$：
$$\lim_{h\to0^+}\frac{2^h-1}h$$
2. 這是 $2^h$ 在 $h=0$ 的導數。$(2^h)'=2^h\ln2$，代 $h=0$ 得 $\ln2$。
【小心】$\sqrt[x]2$ 是 2 的 $x$ 次方根，不是 $x\sqrt2$。用羅必達法則也可以，先換成 $h$ 會比較好算。`},
    {no: "2", ch: "積分", q: R`Find $f'(2)$ if $f(x)=e^{g(x)}$ and
$$g(x)=\int_4^{x^2}\frac t{1+t^3}\,dt.$$`,
     sol: R`$\dfrac{16}{65}$`,
     exp: R`【想法】連鎖律：$f'(x)=e^{g(x)}g'(x)$，所以要 $g(2)$ 和 $g'(2)$。
【步驟】1. $x=2$ 時上限是 4，和下限一樣，$g(2)=0$，$e^{g(2)}=1$。
2. 微積分基本定理，再乘上限的導數 $2x$：
$$g'(x)=\frac{x^2}{1+x^6}\cdot2x=\frac{2x^3}{1+x^6}$$
3. 代 $x=2$：
$$g'(2)=\frac{16}{65}$$
4. $f'(2)=1\cdot\frac{16}{65}=\frac{16}{65}$。
【小心】$t^3$ 代入 $t=x^2$ 是 $x^6$。最後別忘了乘 $2x$。`},
    {no: "3", ch: "微分的應用", q: R`Trochoid $x=2\theta-\sin\theta$, $y=2-\cos\theta$. Find the tangent line of the curve at $\theta=\dfrac{\pi}2$.`,
     sol: R`$y-2=\dfrac12(x-\pi+1)$，也就是 $y=\dfrac12x+\dfrac{5-\pi}2$`,
     exp: R`【想法】參數式的斜率是 $\frac{dy/d\theta}{dx/d\theta}$，再用點斜式。
【步驟】1. 切點：$x=2\cdot\frac{\pi}2-1=\pi-1$，$y=2-0=2$。
2. 斜率：
$$\frac{dy}{dx}=\frac{\sin\theta}{2-\cos\theta}$$
$\theta=\frac{\pi}2$ 時是 $\frac12$。
3. 點斜式：$y-2=\frac12(x-(\pi-1))$，整理得 $y=\frac12x+\frac{5-\pi}2$。
【小心】點斜式要代的是 $x$ 坐標 $\pi-1$，不是 $\theta=\frac{\pi}2$。`},
    {no: "4", ch: "積分的應用", q: R`Trochoid $x=2\theta-\sin\theta$, $y=2-\cos\theta$. Find the area under the curve and above the $x$-axis for $0\le\theta\le2\pi$.`,
     sol: R`$9\pi$`,
     exp: R`【想法】面積是 $\int y\,dx$，把 $x$、$y$ 都換成 $\theta$。
【步驟】1. $dx=(2-\cos\theta)\,d\theta$，而且一直是正的，$x$ 跟著 $\theta$ 變大。
2. 面積：
$$\int_0^{2\pi}(2-\cos\theta)^2\,d\theta=\int_0^{2\pi}(4-4\cos\theta+\cos^2\theta)\,d\theta$$
3. 分開算：$4$ 的部分是 $8\pi$，$\cos\theta$ 積一整圈是 0，$\cos^2\theta$ 積一整圈是 $\pi$。
4. 總共 $9\pi$。
【小心】$\cos^2\theta=\frac{1+\cos2\theta}2$，積一整圈是 $\pi$，不是 0。`},
    {no: "5", ch: "積分的應用", q: R`Let the region $R$ be enclosed by the curves $y=x^2$ and $y=2-x^2$. Find the volume of the solid obtained by rotating the region $R$ about $x=1$.`,
     sol: R`$\dfrac{16\pi}3$`,
     exp: R`【想法】繞鉛直線旋轉，區域又是上下兩條曲線夾出來的，用圓柱殼法。
【步驟】1. 交點：$x^2=2-x^2$，$x=\pm1$。
2. 半徑是到 $x=1$ 的距離 $1-x$，高是 $(2-x^2)-x^2=2-2x^2$：
$$V=2\pi\int_{-1}^1(1-x)(2-2x^2)\,dx$$
3. 乘開後，含 $x$ 奇數次的部分在 $[-1,1]$ 積分是 0，剩下
$$2\pi\int_{-1}^1(2-2x^2)\,dx=2\pi\cdot\frac83=\frac{16\pi}3$$
【小心】旋轉軸 $x=1$ 剛好碰到區域的右端點，沒有穿過區域，所以半徑 $1-x$ 不會變負。`},
    {no: "6", ch: "積分的應用", q: R`Let the region $R$ be enclosed by the curves $y=x^2$ and $y=2-x^2$. Find the arc length of the region $R$.`,
     sol: R`$2\sqrt5+\ln(2+\sqrt5)$`,
     exp: R`【題意】「區域的弧長」指的是邊界的總長，也就是兩條曲線在 $-1\le x\le1$ 的長度相加。
【想法】兩條拋物線形狀一樣，只是上下顛倒，所以算一條乘 2。
【步驟】1. $y=x^2$ 的 $y'=2x$，$y=2-x^2$ 的 $y'=-2x$，平方後相同，長度都是
$$\int_{-1}^1\sqrt{1+4x^2}\,dx$$
2. 左右對稱，總長是
$$4\int_0^1\sqrt{1+4x^2}\,dx$$
3. 設 $2x=\tan\theta$ 積出來：
$$\int\sqrt{1+4x^2}\,dx=\frac x2\sqrt{1+4x^2}+\frac14\ln\left(2x+\sqrt{1+4x^2}\right)+C$$
4. 從 0 到 1 是 $\frac{\sqrt5}2+\frac14\ln(2+\sqrt5)$，乘 4 得 $2\sqrt5+\ln(2+\sqrt5)$，約 $5.92$。
【小心】只算一條曲線會少一半。`},
    {no: "7", ch: "重積分", q: R`Evaluate
$$\iint_R\cos\left(\frac{y-x}{y+x}\right)dA$$
where $R$ is the trapezoidal region with vertices $(1,0)$, $(2,0)$, $(0,2)$ and $(0,1)$.`,
     sol: R`$\dfrac32\sin1$`,
     exp: R`【想法】被積函數是 $\frac{y-x}{y+x}$ 的函數，設 $u=y-x$、$v=y+x$，區域有兩條邊剛好是「$v$ 等於常數」。
【步驟】1. 解出 $x=\frac{v-u}2$、$y=\frac{v+u}2$，雅可比行列式的絕對值是 $\frac12$。
2. 邊界：$x+y=1$ 和 $x+y=2$ 變成 $v=1$、$v=2$。$y=0$ 變成 $u=-v$，$x=0$ 變成 $u=v$。
3. 積分：
$$\frac12\int_1^2\int_{-v}^v\cos\frac uv\,du\,dv$$
4. 內層是 $\left[v\sin\frac uv\right]_{-v}^v=2v\sin1$：
$$\frac12\int_1^22v\sin1\,dv=\sin1\cdot\frac{4-1}2=\frac32\sin1$$
【小心】先積 $u$ 才積得出來。內層把 $v$ 當常數，積分時會多乘一個 $v$。`},
    {no: "8", ch: "多變數微分", q: R`Let $f(x,y)=x^4+y^4-4xy+1$. Find local maxima, local minima, and saddle points of $f(x,y)$.`,
     sol: R`局部極小：$(1,1)$ 和 $(-1,-1)$，值是 $-1$
鞍點：$(0,0)$
沒有局部極大`,
     exp: R`【想法】先解兩個偏導數都等於 0，再用 $D=f_{xx}f_{yy}-f_{xy}^2$ 判斷。
【步驟】1. 偏導數：
$$f_x=4x^3-4y=0,\quad f_y=4y^3-4x=0$$
2. $y=x^3$ 代入第二式：$x^9=x$，$x=0,\ \pm1$，得到 $(0,0)$、$(1,1)$、$(-1,-1)$。
3. $f_{xx}=12x^2$、$f_{yy}=12y^2$、$f_{xy}=-4$：
$$D=144x^2y^2-16$$
4. $(0,0)$：$D=-16<0$，鞍點。
5. $(\pm1,\pm1)$（同號）：$D=128>0$，$f_{xx}=12>0$，局部極小，值是 $1+1-4+1=-1$。
【小心】$x^9-x=0$ 要整個分解，不能約掉 $x$。`},
    {no: "9", ch: "多變數微分", q: R`Find the absolute maximum value and absolute minimum value of $f(x,y)=x^4+y^4-4xy+1$ on the disk $x^2+y^2\le1$.`,
     sol: R`最大值 $\dfrac72$，最小值 $-\dfrac12$`,
     exp: R`【想法】封閉區域求最大最小：內部的臨界點和邊界分開算，再比較。
【步驟】1. 內部：$f$ 的臨界點是 $(0,0)$、$(1,1)$、$(-1,-1)$，只有 $(0,0)$ 在圓盤裡，$f(0,0)=1$。
2. 邊界設 $x=\cos t$、$y=\sin t$，$s=\sin2t$，則 $xy=\frac s2$：
$$x^4+y^4=(x^2+y^2)^2-2x^2y^2=1-\frac{s^2}2$$
3. 所以邊界上
$$f=2-2s-\frac{s^2}2,\quad -1\le s\le1$$
4. 對 $s$ 微分是 $-2-s<0$，一直遞減，最大在 $s=-1$，最小在 $s=1$：
$$s=-1:\ 2+2-\frac12=\frac72$$
$$s=1:\ 2-2-\frac12=-\frac12$$
5. 和內部的 1 比較，最大 $\frac72$，最小 $-\frac12$。
【小心】$(1,1)$ 和 $(-1,-1)$ 不在圓盤裡，不能用它們的值 $-1$ 當最小值。最大發生在 $y=-x$，最小發生在 $y=x$ 的邊界點。`},
    {no: "10", ch: "微分方程", q: R`Solve the differential equation $xy'=y+x^2\sin x$ with $y(\pi)=2\pi$.`,
     sol: R`$y=x-x\cos x$`,
     exp: R`【想法】一階線性方程式，整理成 $y'+P(x)y=Q(x)$，找積分因子。
【步驟】1. 除以 $x$：
$$y'-\frac1xy=x\sin x$$
2. 積分因子是 $e^{-\int\frac1x\,dx}=\frac1x$，兩邊相乘，左邊會變成 $\frac yx$ 的導數：
$$\left(\frac yx\right)'=\sin x$$
3. 積分：$\frac yx=-\cos x+C$，$y=-x\cos x+Cx$。
4. 代 $y(\pi)=2\pi$：$\pi+C\pi=2\pi$，$C=1$。
5. $y=x-x\cos x$。
【小心】積分常數 $C$ 要在乘回 $x$ 之前就加上，最後是 $Cx$，不是 $+C$。`}
  ]
}))(String.raw);
