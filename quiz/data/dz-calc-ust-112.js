(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-112", name: "台聯大 112", rich: true, math: true, needExp: true,
  questions: [
    {sec: "填充", no: "1", ch: "函數與極限", q: R`Find the limit
$$\lim_{x\to0^+}\left(\frac1x-\frac1{e^x-1}\right).$$`,
     sol: R`$\dfrac12$`,
     exp: R`【想法】$\infty-\infty$ 型，先通分變成 $\frac00$。
【步驟】1. 通分：
$$\frac{e^x-1-x}{x(e^x-1)}$$
2. 羅必達法則兩次：
$$\lim_{x\to0^+}\frac{e^x-1}{e^x-1+xe^x}=\lim_{x\to0^+}\frac{e^x}{2e^x+xe^x}=\frac12$$
【小心】也可以用 $e^x\approx1+x+\frac{x^2}2$，分子約 $\frac{x^2}2$，分母約 $x^2$，馬上看出 $\frac12$。`},
    {sec: "填充", no: "2", ch: "微分", q: R`Find
$$\frac{d^{2023}}{dx^{2023}}(x\sin x).$$`,
     sol: R`$-x\cos x-2023\sin x$`,
     exp: R`【想法】乘積的高階導數，$x$ 微分兩次就是 0，所以只剩兩項。
【步驟】1. 萊布尼茲公式：
$$(x\sin x)^{(n)}=x(\sin x)^{(n)}+n(\sin x)^{(n-1)}$$
2. $\sin x$ 每微分 4 次循環一次。$2023=4\times505+3$，第 2023 次和第 3 次一樣，是 $-\cos x$。
3. 第 2022 次和第 2 次一樣，是 $-\sin x$。
4. 合起來是 $-x\cos x-2023\sin x$。
【小心】可以用小的次數檢查公式：$n=1$ 時是 $x\cos x+\sin x$，正確。`},
    {sec: "填充", no: "3", ch: "瑕積分", q: R`Evaluate the integral
$$\int_{-1}^4\frac{dx}{\sqrt{|x|}}.$$`,
     sol: R`$6$`,
     exp: R`【想法】$x=0$ 沒有定義，是瑕積分，從 0 切成兩段。
【步驟】1. 左邊用對稱，$\int_{-1}^0\frac{dx}{\sqrt{-x}}=\int_0^1\frac{dx}{\sqrt x}$：
$$\lim_{a\to0^+}\left[2\sqrt x\right]_a^1=2$$
2. 右邊：
$$\lim_{a\to0^+}\left[2\sqrt x\right]_a^4=4$$
3. 兩段都收斂，相加是 6。
【小心】一定要從 0 切開，兩段都收斂才能相加。`},
    {sec: "填充", no: "4", ch: "重積分", q: R`Evaluate the integral
$$\int_0^8\int_{\sqrt[3]x}^2\frac1{y^4+1}\,dy\,dx.$$`,
     sol: R`$\dfrac14\ln17$`,
     exp: R`【想法】$\frac1{y^4+1}$ 對 $y$ 積分很麻煩，交換順序先積 $x$，會多出 $y^3$。
【步驟】1. 區域是 $\sqrt[3]x\le y\le2$，換成 $0\le y\le2$、$0\le x\le y^3$。
2. 先積 $x$：
$$\int_0^2\frac{y^3}{y^4+1}\,dy=\left[\frac14\ln(y^4+1)\right]_0^2=\frac14\ln17$$
【小心】$y\ge\sqrt[3]x$ 是在曲線的上方，所以 $x$ 是從 0 到 $y^3$，不是從 $y^3$ 到 8。`},
    {sec: "填充", no: "5", ch: "積分的應用", q: R`Consider the region bounded by the graphs of $y=\ln x$, $y=0$, and $x=e$. Find the volume of the solid formed by revolving the region about the $x$-axis.`,
     sol: R`$\pi(e-2)$`,
     exp: R`【想法】繞 $x$ 軸，用圓盤法，半徑是 $\ln x$。
【步驟】1. $\ln x=0$ 在 $x=1$，所以範圍是 1 到 $e$：
$$V=\pi\int_1^e(\ln x)^2\,dx$$
2. 分部積分兩次：
$$\int(\ln x)^2dx=x(\ln x)^2-2x\ln x+2x+C$$
3. 代 $e$ 得 $e-2e+2e=e$，代 1 得 2，相減是 $e-2$。
4. $V=\pi(e-2)$。
【小心】$(\ln x)^2$ 不等於 $2\ln x$，$\ln(x^2)$ 才是。`},
    {sec: "填充", no: "6", ch: "微分", q: R`Let $y=(\sin x)^x$, $\sin x>0$. Find $\dfrac{dy}{dx}$.`,
     sol: R`$(\sin x)^x\left(\ln(\sin x)+x\cot x\right)$`,
     exp: R`【想法】底數和指數都有 $x$，兩邊取對數再微分。
【步驟】1. $\ln y=x\ln(\sin x)$。
2. 兩邊微分，右邊用乘法規則：
$$\frac{y'}y=\ln(\sin x)+x\cdot\frac{\cos x}{\sin x}$$
3. 乘回 $y$：
$$y'=(\sin x)^x\left(\ln(\sin x)+x\cot x\right)$$
【小心】不能用 $x^n$ 的公式寫成 $x(\sin x)^{x-1}\cos x$，指數不是常數。`},
    {sec: "填充", no: "7", ch: "函數與極限", q: R`Assume that constants $a$ and $b$ are positive. Find equations for all horizontal asymptotes for the graph of
$$y=\frac{\sqrt{ax^2+4}}{x-b}.$$`,
     sol: R`$y=\sqrt a$ 和 $y=-\sqrt a$`,
     exp: R`【想法】分別算 $x\to\infty$ 和 $x\to-\infty$ 的極限。
【步驟】1. 根號提出 $x^2$：
$$\sqrt{ax^2+4}=|x|\sqrt{a+\frac4{x^2}}$$
2. $x\to\infty$ 時 $|x|=x$，極限是 $\sqrt a$。
3. $x\to-\infty$ 時 $|x|=-x$，極限是 $-\sqrt a$。
【小心】$\sqrt{x^2}=|x|$，負的那一邊會多一個負號。兩條都要寫，只寫一條答案就不完整。$x=b$ 是垂直漸近線，題目沒有問。`},
    {sec: "填充", no: "8", ch: "多變數微分", q: R`We say that the two commodities are [b]substitute commodities[/b] if a decrease in the demand for one results in an increase in the demand for the other. Conversely, two commodities are referred to as [b]complementary commodities[/b] if a decrease in the demand for one results in a decrease in the demand for the other as well. Suppose that the demand equations that relate the quantities demanded $x$ and $y$ to the unit prices $p$ and $q$ of the commodities A and B respectively are given by
$$x=f(p,q)=\frac{q^2}{q+p^2}\ \text{ and }\ y=g(p,q)=e^{-2q+p}.$$
Are A and B substitute, complementary or neither?`,
     sol: R`替代品（substitute）`,
     exp: R`【想法】看一個商品漲價時，另一個商品的需求量怎麼變，也就是 $\frac{\partial x}{\partial q}$ 和 $\frac{\partial y}{\partial p}$ 的正負。
【步驟】1. B 漲價對 A 的影響：
$$\frac{\partial x}{\partial q}=\frac{2q(q+p^2)-q^2}{(q+p^2)^2}=\frac{q^2+2p^2q}{(q+p^2)^2}>0$$
2. A 漲價對 B 的影響：
$$\frac{\partial y}{\partial p}=e^{-2q+p}>0$$
3. 兩個都是正的：B 漲價時 B 的需求量減少、A 的需求量增加，反過來也一樣，所以是替代品。
【小心】兩個都是負的才是互補品，一正一負則兩者都不是。要看的是「交叉」的偏導數，不是 $\frac{\partial x}{\partial p}$。`},
    {sec: "計算", no: "1", ch: "微分", q: R`Consider the function
$$f(x)=\begin{cases}x\sin\left(\frac1x\right),&x\ne0\\0,&x=0\end{cases}$$
(a) Show that $f$ is continuous at $x=0$.
(b) Find $f'(x)$ for $x\ne0$.
(c) Use the limit definition of the derivative to show that $f$ is not differentiable at $x=0$.`,
     sol: R`(a) 夾擠定理：$|f(x)|\le|x|\to0=f(0)$
(b) $f'(x)=\sin\dfrac1x-\dfrac1x\cos\dfrac1x$
(c) $\dfrac{f(h)-f(0)}h=\sin\dfrac1h$，$h\to0$ 時極限不存在`,
     exp: R`【想法】連續用夾擠定理，$x\ne0$ 用乘法規則和連鎖律，$x=0$ 只能用定義。
【步驟】(a) 因為 $\left|\sin\frac1x\right|\le1$：
$$-|x|\le x\sin\frac1x\le|x|$$
$x\to0$ 時兩邊都趨近 0，所以 $\lim_{x\to0}f(x)=0=f(0)$，連續。
(b) $x\ne0$ 時：
$$f'(x)=\sin\frac1x+x\cos\frac1x\cdot\left(-\frac1{x^2}\right)$$
$$=\sin\frac1x-\frac1x\cos\frac1x$$
(c) 用定義：
$$\frac{f(h)-f(0)}h=\frac{h\sin\frac1h}h=\sin\frac1h$$
取 $h=\frac1{2n\pi}$，值是 0。取 $h=\frac1{2n\pi+\frac{\pi}2}$，值是 1。兩組 $h$ 都趨近 0，值卻不同，極限不存在，所以 $f$ 在 0 不可微。
【小心】(c) 不能用「$f'(x)$ 在 $x\to0$ 沒有極限」來證明，那樣不夠嚴謹。要找兩個數列才算證完。`},
    {sec: "計算", no: "2(a)", ch: "級數", q: R`Use the integral test to determine if the series
$$\sum_{n=1}^{\infty}\frac n{n^2+4}$$
converges or diverges.`,
     sol: R`發散（diverges）`,
     exp: R`【想法】積分審斂法要先確認函數是正的、連續、最後會遞減，再算瑕積分。
【步驟】1. 設 $f(x)=\frac x{x^2+4}$，在 $x\ge1$ 是正的、連續。
2. $f'(x)=\frac{4-x^2}{(x^2+4)^2}$，$x>2$ 時是負的，所以從 $x=2$ 開始遞減。
3. 瑕積分：
$$\int_2^{\infty}\frac x{x^2+4}\,dx=\left[\frac12\ln(x^2+4)\right]_2^{\infty}=\infty$$
4. 積分發散，所以級數發散。
【小心】要寫出「遞減」這個條件才完整。它不是從 $n=1$ 就遞減，但前面有限項不影響結論。`},
    {sec: "計算", no: "2(b)", ch: "級數", q: R`Find all values of $x$ for which
$$\sum_{n=1}^{\infty}\left(\sqrt{n+1}-\sqrt n\right)(x-3)^n$$
converges absolutely.`,
     sol: R`$2<x<4$`,
     exp: R`【想法】係數先有理化，再用比值審斂法，最後檢查端點。
【步驟】1. 有理化：
$$\sqrt{n+1}-\sqrt n=\frac1{\sqrt{n+1}+\sqrt n}$$
2. 後項除以前項的絕對值：
$$\frac{\sqrt{n+1}+\sqrt n}{\sqrt{n+2}+\sqrt{n+1}}\,|x-3|\to|x-3|$$
3. $|x-3|<1$ 時絕對收斂，$|x-3|>1$ 時發散。
4. 端點 $|x-3|=1$，取絕對值後是 $\sum(\sqrt{n+1}-\sqrt n)$，前 $N$ 項的和是 $\sqrt{N+1}-1\to\infty$，發散，不是絕對收斂。
5. 所以是 $2<x<4$。
【小心】題目問的是「絕對」收斂。$x=2$ 時是交錯級數，會條件收斂，但不算在內。`},
    {sec: "計算", no: "3", ch: "多變數微分", q: R`Suppose $x$ units of labor and $y$ units of capital are required to produce
$$f(x,y)=100x^{3/4}y^{1/4}$$
units of a certain product. If each unit of labor costs \$200, each unit of capital costs \$300, and a total of \$60,000 is available for production, determine how many units of labor and how many units of capital should be used to maximize production.`,
     sol: R`勞動 $x=225$ 單位，資本 $y=50$ 單位`,
     exp: R`【想法】在預算 $200x+300y=60000$ 之下求 $f$ 的最大值，用拉格朗日乘數。
【步驟】1. 方程式：
$$75x^{-1/4}y^{1/4}=200\lambda$$
$$25x^{3/4}y^{-3/4}=300\lambda$$
2. 兩式相除：
$$\frac{3y}x=\frac23\ \Rightarrow\ y=\frac29x$$
3. 代入預算：
$$200x+300\cdot\frac29x=\frac{800}3x=60000$$
$x=225$，$y=50$。
4. 端點 $x=0$ 或 $y=0$ 時產量是 0，所以這一點是最大值。
【小心】柯布－道格拉斯函數的指數相加是 1 時，花在每種投入的錢的比例就等於它的指數。這題勞動 $\frac34$、資本 $\frac14$：$45000\div200=225$，$15000\div300=50$，可以用來驗算。`}
  ]
}))(String.raw);
