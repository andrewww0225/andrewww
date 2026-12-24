(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-ust-115", name: "台聯大 115", rich: true, math: true, needExp: true,
  questions: [
    {sec: "填充", no: "1", ch: "多變數微分", q: R`Given the data points $P(0,60)$, $P(2,74)$, $P(4,90)$, $P(6,106)$, find the least-square (regression) line through these data points.`,
     sol: R`$y=7.7x+59.4$`,
     exp: R`【想法】最小平方直線 $y=ax+b$，讓誤差平方和最小。斜率有公式，直線一定通過平均數那一點。
【步驟】1. 平均數：$\bar x=3$，$\bar y=\frac{60+74+90+106}4=82.5$。
2. 斜率：
$$a=\frac{\sum(x-\bar x)(y-\bar y)}{\sum(x-\bar x)^2}$$
分子：$67.5+8.5+7.5+70.5=154$（例如第一點是 $(-3)(-22.5)=67.5$）。
分母：$9+1+1+9=20$。
所以 $a=\frac{154}{20}=7.7$。
3. 截距：$b=82.5-7.7\times3=59.4$。
【小心】公式的來源是把 $\sum(ax+b-y)^2$ 分別對 $a$、$b$ 偏微分等於 0。平均數和公式都要用同一組資料，四個點都要算。`},
    {sec: "填充", no: "2", ch: "函數與極限", q: R`Find the limit
$$\lim_{x\to0}\frac{e^{x^2}-1}{1-\cos x}$$`,
     sol: R`$2$`,
     exp: R`【想法】$\frac00$ 型，用羅必達法則，或用 $x$ 很小時的近似。
【步驟】1. 上下各自微分：
$$\lim_{x\to0}\frac{2xe^{x^2}}{\sin x}$$
2. 拆開，$\frac x{\sin x}\to1$，$e^{x^2}\to1$：
$$2\cdot1\cdot1=2$$
【小心】$1-\cos x$ 微分是 $+\sin x$。近似法：$e^{x^2}-1\approx x^2$，$1-\cos x\approx\frac{x^2}2$，相除也是 2。`},
    {sec: "填充", no: "3", ch: "微分的應用", q: R`Find all tangent lines to the graph of $y=x^2-2x+3$ passing through the point $(2,-1)$.`,
     sol: R`$y=-2x+3$ 和 $y=6x-13$`,
     exp: R`【想法】$(2,-1)$ 不在拋物線上，所以要先設切點，再用「切線通過 $(2,-1)$」這個條件解切點。
【步驟】1. 設切點 $(a,\ a^2-2a+3)$，斜率是 $2a-2$。
2. 切點到 $(2,-1)$ 的斜率要一樣：
$$-1-(a^2-2a+3)=(2a-2)(2-a)$$
3. 整理得 $a^2-4a=0$，$a=0$ 或 $4$。
4. 寫出切線：
$a=0$：切點 $(0,3)$，斜率 $-2$，$y=-2x+3$。
$a=4$：切點 $(4,11)$，斜率 6，$y=6x-13$。
【小心】不能把 $x=2$ 代進 $2x-2$ 當斜率，因為 $(2,-1)$ 不是切點。最後把 $(2,-1)$ 代進兩條線檢查。`},
    {sec: "填充", no: "4", ch: "積分", q: R`Evaluate the integral
$$\int_0^1x^3e^{x^2}\,dx$$`,
     sol: R`$\dfrac12$`,
     exp: R`【想法】先用 $u=x^2$ 換變數，再用分部積分。
【步驟】1. $u=x^2$，$du=2x\,dx$，$x^3\,dx=\frac12u\,du$：
$$\frac12\int_0^1ue^u\,du$$
2. 分部積分 $\int ue^u\,du=(u-1)e^u+C$：
$$\frac12\left[(u-1)e^u\right]_0^1=\frac12\left[0-(-1)\right]=\frac12$$
【小心】$x^3=x^2\cdot x$，$x$ 拿去配 $du$，剩下 $x^2=u$。下限代 0 是 $-1$，減掉變成 $+1$。`},
    {sec: "填充", no: "5", ch: "微分", q: R`The following expression defines $y$ as a function of $x$ implicitly:
$$x^2y^3-y^2+x^3y=1$$
Find $\dfrac{dy}{dx}$ at the point $(1,1)$.`,
     sol: R`$-\dfrac52$`,
     exp: R`【想法】隱微分後直接代 $(1,1)$，不用先整理成 $y'$ 的式子。
【步驟】1. 兩邊對 $x$ 微分：
$$2xy^3+3x^2y^2y'-2yy'+3x^2y+x^3y'=0$$
2. 代入 $x=1$、$y=1$：
$$2+3y'-2y'+3+y'=0$$
3. $2y'=-5$，$y'=-\frac52$。
【小心】$x^2y^3$ 和 $x^3y$ 都是乘積，各會微分出兩項。先代數字再解 $y'$，比較不會算錯。`},
    {sec: "填充", no: "6", ch: "多變數微分", q: R`Find the minimum of the function $f(x,y,z)=x^2+y^2+z^3$ subject to the constraint $3x+2y+z=80$ and $x\ge0,\ y\ge0,\ z\ge0$.`,
     sol: R`最小值 $476$，在 $(18,12,2)$`,
     exp: R`【想法】用拉格朗日乘數法，把 $x$、$y$ 都用 $z$ 表示，再代回限制式。
【步驟】1. 列式：
$$2x=3\lambda,\quad2y=2\lambda,\quad3z^2=\lambda$$
所以 $x=\frac92z^2$，$y=3z^2$。
2. 代回限制式：
$$\frac{27}2z^2+6z^2+z=80\ \Rightarrow\ 39z^2+2z-160=0$$
3. 用公式解：
$$z=\frac{-2+\sqrt{4+24960}}{78}=\frac{-2+158}{78}=2$$
得 $x=18$，$y=12$。
4. $f=324+144+8=476$。
【小心】$z$ 還有一個負的解，但題目要求 $z\ge0$，所以不取。邊界也要看：$z=0$ 時最小是 $\frac{6400}{13}\approx492$，$y=0$ 時約 683，$x=0$ 時約 1506，都比 476 大。`},
    {sec: "填充", no: "7", ch: "微分", q: R`Find $\dfrac{dy}{dx}$ at $x=e$ (and simplify your answer) if $y=(\ln x)^x$.`,
     sol: R`$1$`,
     exp: R`【想法】底數和指數都有 $x$，用對數微分法。
【步驟】1. 取對數：$\ln y=x\ln(\ln x)$。
2. 微分：
$$\frac{y'}y=\ln(\ln x)+x\cdot\frac1{\ln x}\cdot\frac1x=\ln(\ln x)+\frac1{\ln x}$$
3. $x=e$ 時 $\ln e=1$，所以 $y=1^e=1$，右邊是 $\ln1+1=1$。
$$y'=1\cdot1=1$$
【小心】$\ln(\ln x)$ 微分是 $\frac1{\ln x}\cdot\frac1x$，兩層都要微分。`},
    {sec: "填充", no: "8", ch: "重積分", q: R`Evaluate the iterated integral
$$\int_0^1\int_y^1\frac y{x^3+1}\,dx\,dy$$`,
     sol: R`$\dfrac16\ln2$`,
     exp: R`【想法】$\frac1{x^3+1}$ 對 $x$ 積分很麻煩，先交換順序。
【步驟】1. 區域是 $y\le x\le1$、$0\le y\le1$，換成 $0\le y\le x$、$0\le x\le1$：
$$\int_0^1\frac1{x^3+1}\int_0^xy\,dy\,dx=\frac12\int_0^1\frac{x^2}{x^3+1}\,dx$$
2. 分子是分母微分的 $\frac13$：
$$\frac12\cdot\frac13\left[\ln(x^3+1)\right]_0^1=\frac16\ln2$$
【小心】換順序後多出來的 $x^2$ 剛好配 $x^3+1$ 的微分。下限 $\ln1=0$。`},
    {sec: "填充", no: "9", ch: "級數", q: R`Find the radius of convergence of the power series
$$\sum_{n=1}^{\infty}\frac{n!\,(x+1)^n}{3^n}$$`,
     sol: R`$0$`,
     exp: R`【想法】有階乘，用比值審斂法。
【步驟】1. 後項除以前項：
$$\frac{(n+1)!}{n!}\cdot\frac{|x+1|}3=\frac{(n+1)|x+1|}3$$
2. 只要 $x\ne-1$，$n\to\infty$ 時這個比值會變成無限大，級數發散。
3. 只有 $x=-1$ 時收斂，所以半徑是 0。
【小心】這題分子的 $n!$ 長得比 $3^n$ 快很多，所以半徑是 0。$e^x$ 的級數是 $n!$ 在分母，半徑才是無限大。分子、分母都有很大的項時，還是要用比值法算。`},
    {sec: "填充", no: "10", ch: "微分方程", q: R`Find $y\left(\dfrac{\pi}2\right)$, where $y$ is the solution to the initial value problem
$$y'(x)=\frac{\sin(x+y)+\sin(x-y)}{\sin(x+y)-\sin(x-y)},\quad y(0)=\frac{\pi}3$$`,
     sol: R`$\dfrac{\pi}2$`,
     exp: R`【想法】先用和角公式化簡，會變成可以分離變數的方程式。
【步驟】1. 展開 $\sin(x+y)$ 和 $\sin(x-y)$：
$$\text{分子}=2\sin x\cos y,\quad\text{分母}=2\cos x\sin y$$
所以
$$y'=\frac{\sin x\cos y}{\cos x\sin y}$$
2. 分離變數再積分：
$$\frac{\sin y}{\cos y}\,dy=\frac{\sin x}{\cos x}\,dx\ \Rightarrow\ \cos y=C\cos x$$
3. $x=0$、$y=\frac{\pi}3$：$C=\frac12$，所以 $\cos y=\frac12\cos x$。
4. $x=\frac{\pi}2$ 時 $\cos y=0$。$y$ 從 $\frac{\pi}3$ 連續變大，所以 $y=\frac{\pi}2$。
【小心】$\cos y=0$ 有很多解，要從初始值 $\frac{\pi}3$ 連續走過去，才知道是 $\frac{\pi}2$。`},
    {sec: "計算", no: "1", ch: "微分的應用", q: R`A company wants to make a cylindrical cup (a circular cylinder with open top) with a volume of $12\pi\ \text{cm}^3$. If the material cost of the side is 2/3 of the cost of the material of the base, what dimensions (that is, what is the radius and the height of the cylinder) should the cup have in order to minimize the construction cost?
一家公司想要製作一個圓柱形杯子（開口頂部的圓柱體），其體積為 $12\pi$ 立方公分。若側面的材料成本是底部材料成本的 2/3，請問該杯子應採用什麼尺寸（亦即半徑與高度為何），才能使建造成本達到最小？`,
     sol: R`半徑 2 公分，高 3 公分`,
     exp: R`【想法】把總成本寫成只有半徑 $r$ 的函數，再微分找最小值。題目說的 2/3 是每單位面積的材料價錢。
【步驟】1. 體積固定，用 $r$ 表示高 $h$：
$$\pi r^2h=12\pi\ \Rightarrow\ h=\frac{12}{r^2}$$
2. 設底部每平方公分 $c$ 元，側面就是 $\frac23c$ 元。杯子沒有蓋子，所以總成本是一個底加側面：
$$\begin{aligned}C&=c\cdot\pi r^2+\tfrac23c\cdot2\pi rh\\&=\pi c\left(r^2+\frac{16}r\right)\end{aligned}$$
3. 微分等於 0：
$$2r-\frac{16}{r^2}=0\ \Rightarrow\ r^3=8\ \Rightarrow\ r=2$$
4. 代回去，$h=\frac{12}{2^2}=3$。
5. 確認是最小值：括號裡再微分一次是 $2+\frac{32}{r^3}$，永遠大於 0，所以 $r=2$ 時成本最低。
【小心】沒有蓋子，底面積只算一次。微分等於 0 只是找到可能的點，第 5 步確認最小值也要寫上去。`},
    {sec: "計算", no: "2", ch: "微分的應用", q: R`A robotic welding arm is programmed to trace a precise, self-intersecting metal joint on a flat plate. The path of the weld follows the mathematical curve $x^3+y^3=9xy$, where $x$ and $y$ are measured in centimeters. As the robotic arm moves along the curve, sensors indicate that its horizontal position $x$ is increasing at a constant rate of 3 cm/s. Find the rate at which the vertical position $y$ is changing at the exact instant the arm passes through the point $(2,4)$.
機器手臂沿著曲線 $x^3+y^3=9xy$ 焊接，$x$ 和 $y$ 的單位為公分。水平位置 $x$ 正以 3 cm/s 的等速增加，求手臂通過點 $(2,4)$ 的瞬間，垂直位置 $y$ 的變化率。`,
     sol: R`$\dfrac{12}5$ cm/s（增加）`,
     exp: R`【想法】$x$ 和 $y$ 都隨時間改變，把曲線方程式兩邊對時間 $t$ 微分，這叫相關變率。
【步驟】1. 對 $t$ 微分：
$$3x^2\frac{dx}{dt}+3y^2\frac{dy}{dt}=9\left(y\frac{dx}{dt}+x\frac{dy}{dt}\right)$$
2. 代入 $x=2$、$y=4$、$\frac{dx}{dt}=3$：
$$36+48\frac{dy}{dt}=9\left(12+2\frac{dy}{dt}\right)$$
3. 整理：
$$30\frac{dy}{dt}=72\ \Rightarrow\ \frac{dy}{dt}=\frac{12}5$$
【小心】先微分再代數字，順序不能反。右邊 $xy$ 要用乘法公式。答案是正的，表示 $y$ 正在增加，單位是 cm/s。`}
  ]
}))(String.raw);
