(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-111", name: "台聯大 111", rich: true, math: true, needExp: true,
  questions: [
    {sec: "簡答", no: "1", ch: "微分", q: R`Find the slope of the tangent line to the graph of $f(x)=x^{\ln x}$ at the point $(e,e)$.`,
     sol: R`$2$`,
     exp: R`【想法】底數和指數都有 $x$，取對數微分。
【步驟】1. $\ln f=\ln x\cdot\ln x=(\ln x)^2$。
2. 兩邊微分：
$$\frac{f'}f=\frac{2\ln x}x$$
3. 代 $x=e$，$f=e$、$\ln e=1$：
$$f'(e)=e\cdot\frac2e=2$$
【小心】最後要乘回 $f(e)=e$。`},
    {sec: "簡答", no: "2", ch: "函數與極限", q: R`Find the limit
$$\lim_{x\to0}\frac{\sin x-x\cos x}{\tan^3x}.$$`,
     sol: R`$\dfrac13$`,
     exp: R`【想法】$x$ 很小時 $\tan x\approx x$，先把分母換成 $x^3$，再用羅必達法則。
【步驟】1. 拆成兩個極限：
$$\frac{\sin x-x\cos x}{x^3}\cdot\frac{x^3}{\tan^3x}$$
後面那個趨近 1。
2. 前面用羅必達法則，分子的導數是 $\cos x-\cos x+x\sin x=x\sin x$：
$$\lim_{x\to0}\frac{x\sin x}{3x^2}=\frac13\lim_{x\to0}\frac{\sin x}x=\frac13$$
【小心】直接對 $\tan^3x$ 用羅必達法則會很亂，先換成 $x^3$ 比較快。但分子不能只把 $\sin x$ 換成 $x$，這樣會算出錯的 $\frac12$。$\sin x$ 和 $\cos x$ 都要展開到夠高的次方。`},
    {sec: "簡答", no: "3", ch: "重積分", q: R`Find the volume of the solid bounded above by the surface $z=f(x,y)=e^{x+2y}$ and below by the plane region $R$, where $R$ is the triangle with vertices $(0,0)$, $(1,0)$, and $(0,1)$.`,
     sol: R`$\dfrac{(e-1)^2}2$`,
     exp: R`【想法】體積是 $\iint_Re^{x+2y}\,dA$，斜邊是 $x+y=1$。
【步驟】1. 先積 $y$，從 0 到 $1-x$：
$$\int_0^1e^x\cdot\frac{e^{2(1-x)}-1}2\,dx=\frac12\int_0^1(e^{2-x}-e^x)\,dx$$
2. 積分：
$$\frac12\left[-e^{2-x}-e^x\right]_0^1=\frac12\left(-2e+e^2+1\right)$$
3. 整理成 $\frac{(e-1)^2}2$。
【小心】代 $x=1$ 時是 $-e-e=-2e$，代 $x=0$ 時是 $-e^2-1$，兩個相減要注意正負號。`},
    {sec: "簡答", no: "4", ch: "微分的應用", q: R`Find the maximum value of $f(x)=x^{\frac12}(1-x)^3$ on the closed interval $[0,1]$.`,
     sol: R`$\dfrac{216}{343\sqrt7}$（在 $x=\dfrac17$）`,
     exp: R`【想法】找臨界點，和端點比較。
【步驟】1. 微分後提出公因式：
$$f'(x)=\frac{(1-x)^2}{2\sqrt x}\left((1-x)-6x\right)$$
2. $f'=0$ 在 $x=1$ 或 $1-7x=0$，$x=\frac17$。
3. 端點 $f(0)=f(1)=0$，而 $f\left(\frac17\right)>0$，所以最大值在 $x=\frac17$：
$$f\left(\frac17\right)=\frac1{\sqrt7}\left(\frac67\right)^3=\frac{216}{343\sqrt7}$$
【小心】題目問的是最大「值」，不是發生的位置。約 $0.238$。`},
    {sec: "簡答", no: "5", ch: "積分", q: R`Find the limit
$$\lim_{n\to\infty}\sum_{k=1}^n\frac1n\ln\left(1+\frac kn\right).$$`,
     sol: R`$2\ln2-1$`,
     exp: R`【想法】這是黎曼和，$\frac1n$ 是寬度，$\frac kn$ 是 0 到 1 之間的點，極限是定積分。
【步驟】1. 寫成積分：
$$\int_0^1\ln(1+x)\,dx$$
2. 設 $u=1+x$，$\int\ln u\,du=u\ln u-u+C$：
$$\left[u\ln u-u\right]_1^2=(2\ln2-2)-(0-1)=2\ln2-1$$
【小心】換成 $u$ 之後，範圍是 1 到 2。`},
    {sec: "簡答", no: "6", ch: "瑕積分", q: R`Evaluate the integral
$$\int_0^{\ln2}x^{-2}e^{-1/x}\,dx.$$`,
     sol: R`$e^{-1/\ln2}$`,
     exp: R`【想法】$x=0$ 沒有定義，是瑕積分。$-\frac1x$ 的導數剛好是 $x^{-2}$，換變數。
【步驟】1. 設 $u=-\frac1x$，$du=x^{-2}\,dx$，反導函數是 $e^{-1/x}$。
2. 取極限：
$$\lim_{a\to0^+}\left[e^{-1/x}\right]_a^{\ln2}=e^{-1/\ln2}-\lim_{a\to0^+}e^{-1/a}$$
3. $a\to0^+$ 時 $-\frac1a\to-\infty$，後面那項是 0。
【小心】$e^{-1/\ln2}$ 不能化簡成 $\frac12$，$e^{-\ln2}$ 才是 $\frac12$。`},
    {sec: "簡答", no: "7", ch: "多變數微分", q: R`The production for a certain country in the early years following World War II is described by the function
$$f(x,y)=30x^{2/3}y^{1/3}$$
units, when $x$ units of labor and $y$ units of capital were utilized. Find the approximate change in output if the amount expended on labor had been decreased from 125 units to 123 units and the amount expended on capital had been increased from 27 to 29 units.`,
     sol: R`增加約 $\dfrac{284}9$ 單位（約 $31.56$）`,
     exp: R`【想法】用全微分 $df=f_x\,dx+f_y\,dy$ 估計變化量。
【步驟】1. 偏導數：
$$f_x=20\left(\frac yx\right)^{1/3},\quad f_y=10\left(\frac xy\right)^{2/3}$$
2. 代 $(125,27)$，$\frac{27}{125}$ 的立方根是 $\frac35$：
$$f_x=20\cdot\frac35=12,\quad f_y=10\cdot\frac{25}9=\frac{250}9$$
3. $dx=-2$、$dy=2$：
$$df=-24+\frac{500}9=\frac{284}9$$
【小心】勞動是減少，$dx$ 是負的。「approximate」就是提示用全微分，不用算真正的差。`},
    {sec: "簡答", no: "8", ch: "級數", q: R`Find the radius of convergence of the power series
$$\sum_{n=1}^{\infty}\frac{(-1)^{n+1}(x+2)^n}{n2^n}.$$`,
     sol: R`$2$`,
     exp: R`【想法】比值審斂法。
【步驟】1. 後項除以前項的絕對值：
$$\frac n{n+1}\cdot\frac{|x+2|}2\to\frac{|x+2|}2$$
2. 小於 1 時收斂：$|x+2|<2$，半徑是 2。
【小心】題目只問半徑，不用檢查端點。收斂區間的中心是 $-2$，不是 0。`},
    {sec: "計算", no: "1(a)", ch: "級數", q: R`Determine if the series converges or diverges.
$$\sum_{n=0}^{\infty}\left(\ln(4e^n-1)-\ln(2e^n+1)\right)$$`,
     sol: R`發散（diverges）`,
     exp: R`【想法】先看一般項會不會趨近 0。
【步驟】1. 合併對數，上下除以 $e^n$：
$$\ln\frac{4e^n-1}{2e^n+1}=\ln\frac{4-e^{-n}}{2+e^{-n}}$$
2. $n\to\infty$ 時 $e^{-n}\to0$，一般項趨近 $\ln2$。
3. 一般項不趨近 0，級數發散。
【小心】看到兩個對數相減，容易以為前後項會互相抵消，但這裡不是同一個式子的前後項，抵消不掉。`},
    {sec: "計算", no: "1(b)", ch: "級數", q: R`Determine if the series converges or diverges.
$$\sum_{n=2}^{\infty}\frac1{n(\ln n)^{3/2}}$$`,
     sol: R`收斂（converges）`,
     exp: R`【想法】有 $\frac1n$ 和 $\ln n$，用積分審斂法。
【步驟】1. $f(x)=\frac1{x(\ln x)^{3/2}}$ 在 $x\ge2$ 是正的、連續、遞減。
2. 設 $u=\ln x$，$du=\frac1x\,dx$：
$$\int_2^{\infty}\frac{dx}{x(\ln x)^{3/2}}=\int_{\ln2}^{\infty}u^{-3/2}\,du$$
3. 積分：
$$\left[-2u^{-1/2}\right]_{\ln2}^{\infty}=\frac2{\sqrt{\ln2}}$$
是有限值，所以級數收斂。
【小心】$\frac2{\sqrt{\ln2}}$ 是積分的值，不是級數的和。比值審斂法在這裡會得到 1，判斷不出來。`},
    {sec: "計算", no: "2", ch: "多變數微分", q: R`Find the critical point(s) of the function $f(x,y)=e^{x^2-y^2}$. Then use the second derivative test to classify the nature of the point.`,
     sol: R`臨界點 $(0,0)$，是鞍點`,
     exp: R`【想法】偏導數都等於 0 找臨界點，再算 $D=f_{xx}f_{yy}-f_{xy}^2$。
【步驟】1. 偏導數：
$$f_x=2xe^{x^2-y^2},\quad f_y=-2ye^{x^2-y^2}$$
指數函數不會是 0，所以只有 $(0,0)$。
2. 二階偏導數：
$$f_{xx}=(2+4x^2)e^{x^2-y^2}$$
$$f_{yy}=(-2+4y^2)e^{x^2-y^2}$$
$$f_{xy}=-4xye^{x^2-y^2}$$
3. 代 $(0,0)$：$f_{xx}=2$、$f_{yy}=-2$、$f_{xy}=0$，$D=-4<0$，鞍點。
【小心】$D<0$ 就是鞍點，不用再看 $f_{xx}$ 的正負。`},
    {sec: "計算", no: "3", ch: "重積分", q: R`Sketch the region of integration and evaluate the integral
$$\int_0^1\int_{\sqrt[3]y}^1\frac{2\pi\sin(\pi x^2)}{x^2}\,dx\,dy.$$`,
     sol: R`$2$
區域：$0\le x\le1$、$0\le y\le x^3$，也就是 $y=x^3$ 下方、$x$ 軸上方、$x=1$ 左邊`,
     exp: R`【想法】對 $x$ 積不出來，畫出區域後交換順序，先積 $y$。
【步驟】1. $x\ge\sqrt[3]y$ 就是 $y\le x^3$，區域由 $y=x^3$、$x$ 軸、$x=1$ 圍成。
2. 交換順序：
$$\int_0^1\int_0^{x^3}\frac{2\pi\sin(\pi x^2)}{x^2}\,dy\,dx=\int_0^12\pi x\sin(\pi x^2)\,dx$$
3. 設 $u=\pi x^2$，$du=2\pi x\,dx$：
$$\int_0^{\pi}\sin u\,du=2$$
【圖怎麼畫】畫 $y=x^3$ 從 $(0,0)$ 到 $(1,1)$，再畫直線 $x=1$ 和 $x$ 軸，把曲線下方塗滿。
【小心】先積 $y$ 時上限是 $x^3$，不是 1，所以會多出 $x^3$ 約掉分母的 $x^2$。`}
  ]
}))(String.raw);
