(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-tcus-113", name: "臺綜大 113", rich: true, math: true, needExp: true,
  questions: [
    {no: "1", ch: "微分", q: R`Given function $f(x)=(x^2-x+1)^{100}$.
(a) Find the first derivative $f'(0)$.
(b) Find the second derivative $f''(0)$.`,
     sol: R`(a) $-100$
(b) $10100$`,
     exp: R`【想法】用連鎖律微分兩次。代入 $x=0$ 時，括號裡剛好是 1，所以很好算。
【步驟】1. 設 $u=x^2-x+1$，$u'=2x-1$：
$$f'=100u^{99}(2x-1)$$
$x=0$ 時 $u=1$、$u'=-1$，所以 $f'(0)=-100$。
2. 再微分一次，用乘法公式：
$$f''=9900u^{98}(2x-1)^2+200u^{99}$$
代入 $x=0$：$9900+200=10100$。
【小心】第二次微分有兩項，$(2x-1)$ 微分得到的 2 也要乘進去，這一項最常漏掉。`},
    {no: "2", ch: "函數與極限", q: R`Evaluate the limit.
$$\lim_{x\to0}\frac{\sqrt{3+\cos3x}-2}{x^2}$$`,
     sol: R`$-\dfrac98$`,
     exp: R`【想法】$x=0$ 時是 $\frac00$ 型。先乘共軛把根號化掉，再用 $\frac{1-\cos t}{t^2}\to\frac12$。
【步驟】1. 上下同乘 $\sqrt{3+\cos3x}+2$：
$$\frac{\cos3x-1}{x^2\left(\sqrt{3+\cos3x}+2\right)}$$
2. 設 $t=3x$：
$$\frac{\cos3x-1}{x^2}=9\cdot\frac{\cos t-1}{t^2}\to-\frac92$$
3. 另一個因式趨近 $\sqrt4+2=4$，所以答案是
$$-\frac92\cdot\frac14=-\frac98$$
【小心】$\cos$ 裡面是 $3x$，平方後會多出 9 倍。用羅必達法則也可以，但要微分兩次。`},
    {no: "3(a)", ch: "微分", q: R`Given function $f(x)=2^{x^2}$. Find the derivative $f'(2)$.`,
     sol: R`$64\ln2$`,
     exp: R`【想法】底數是常數，用 $\frac{d}{dx}a^u=a^u\ln a\cdot u'$。
【步驟】1. 微分：
$$f'(x)=2^{x^2}\cdot\ln2\cdot2x$$
2. 代入 $x=2$：
$$2^4\cdot\ln2\cdot4=64\ln2$$
【小心】$2^{x^2}$ 是 2 的 $x^2$ 次方，不是 $(2^x)^2=2^{2x}$。兩個在 $x=2$ 剛好都是 16，但微分的結果不同。$\ln2$ 不要漏。`},
    {no: "3(b)", ch: "微分", q: R`Given function $g(x)=x^{2^x}$. Find the derivative $g'(2)$.`,
     sol: R`$64(\ln2)^2+32$`,
     exp: R`【想法】底數和指數都有 $x$，用對數微分法。
【步驟】1. 取對數：$\ln g=2^x\ln x$。
2. 微分，右邊用乘法公式：
$$\frac{g'}g=2^x\ln2\cdot\ln x+\frac{2^x}x$$
3. 代入 $x=2$，$g(2)=2^4=16$：
$$g'(2)=16\left[4(\ln2)^2+2\right]=64(\ln2)^2+32$$
【小心】$(\ln2)^2$ 是 $\ln2$ 乘 $\ln2$，不等於 $\ln4$。$2^x$ 微分會多一個 $\ln2$。`},
    {no: "4", ch: "積分", q: R`Evaluate the definite integral.
$$\int_2^3\frac{x}{x^2-5x+4}\,dx$$`,
     sol: R`$-\dfrac53\ln2$`,
     exp: R`【想法】分母可以分解成 $(x-1)(x-4)$，用部分分式拆成兩個簡單的分數再積分。
【步驟】1. 設
$$\frac{x}{(x-1)(x-4)}=\frac{A}{x-1}+\frac{B}{x-4}$$
去分母得 $x=A(x-4)+B(x-1)$。代 $x=1$ 得 $A=-\frac13$，代 $x=4$ 得 $B=\frac43$。
2. 積分：
$$\left[-\frac13\ln|x-1|+\frac43\ln|x-4|\right]_2^3$$
3. 代入上下限，$\ln1=0$：
$$-\frac13\ln2-\frac43\ln2=-\frac53\ln2$$
【小心】$x$ 在 2 到 3 之間時，$x-4$ 是負的，$\ln$ 裡面要加絕對值。這一段函數值都是負的，所以答案是負的，可以用來檢查正負號。`},
    {no: "5", ch: "瑕積分", q: R`Evaluate the improper integral.
$$\int_3^\infty e^{-\sqrt{3x}}\,dx$$`,
     sol: R`$\dfrac{8}{3e^3}$`,
     exp: R`【想法】指數裡有根號，先把整個根號換成新變數，再用分部積分。
【步驟】1. 設 $u=\sqrt{3x}$，則 $x=\frac{u^2}3$，$dx=\frac{2u}3\,du$。$x=3$ 時 $u=3$，$x\to\infty$ 時 $u\to\infty$，所以原式變成：
$$\frac23\int_3^\infty ue^{-u}\,du$$
2. 分部積分：
$$\int ue^{-u}\,du=-(u+1)e^{-u}+C$$
3. $u\to\infty$ 時 $(u+1)e^{-u}\to0$，下限代 $u=3$：
$$\frac23\left[0+4e^{-3}\right]=\frac8{3e^3}$$
【小心】換變數時，上下限和 $dx$ 都要一起換。上限是 $\infty$，要用極限算，不能直接代入。`},
    {no: "6", ch: "級數", q: R`Given the Taylor series of the function as below. Find the values of $c_1,\ c_2,\ c_3$.
$$\sqrt[5]{32+x}=2+c_1x+c_2x^2+c_3x^3+\cdots$$`,
     sol: R`$c_1=\dfrac1{80}$，$c_2=-\dfrac1{6400}$，$c_3=\dfrac3{1024000}$`,
     exp: R`【想法】提出 $32=2^5$，就能用二項式級數 $(1+t)^{1/5}$。
【步驟】1. 改寫：
$$\sqrt[5]{32+x}=2\left(1+\frac x{32}\right)^{1/5}$$
2. 二項式級數，$p=\frac15$：
$$(1+t)^p=1+pt+\frac{p(p-1)}2t^2+\frac{p(p-1)(p-2)}6t^3+\cdots$$
三個係數是 $\frac15$、$-\frac2{25}$、$\frac6{125}$。
3. 代 $t=\frac x{32}$，再乘 2：
$$\begin{aligned}c_1&=\frac25\cdot\frac1{32}=\frac1{80}\\c_2&=-\frac4{25}\cdot\frac1{32^2}=-\frac1{6400}\\c_3&=\frac{12}{125}\cdot\frac1{32^3}=\frac3{1024000}\end{aligned}$$
【小心】$t$ 是 $\frac x{32}$，所以平方項要除以 $32^2$，三次方項要除以 $32^3$。最前面的 2 也要乘進每一項。`},
    {no: "7(a)", ch: "微分", q: R`Given function $f(x)=\sin(3x)$. Find the higher derivative $f^{(111)}(0)$.`,
     sol: R`$-3^{111}$`,
     exp: R`【想法】$\sin$ 微分四次會回到自己，所以看 111 除以 4 的餘數。每微分一次會多乘一個 3。
【步驟】1. $111=4\times27+3$，餘數是 3。
2. $\sin$ 微分 3 次是 $-\cos$，所以：
$$f^{(111)}(x)=-3^{111}\cos(3x)$$
3. 代入 $x=0$，$\cos0=1$，得 $-3^{111}$。
【小心】順序是 $\sin\to\cos\to-\sin\to-\cos\to\sin$。111 次微分要乘 $3^{111}$，不是只乘 3。`},
    {no: "7(b)", ch: "級數", q: R`Given function $g(x)=\sin(x^3)$. Find the higher derivative $g^{(111)}(0)$.`,
     sol: R`$\dfrac{111!}{37!}$`,
     exp: R`【想法】直接微分 111 次不可能，改用級數：$x^{111}$ 的係數等於 $\frac{g^{(111)}(0)}{111!}$。
【步驟】1. $\sin t$ 的級數代 $t=x^3$：
$$\sin(x^3)=\sum_{k=0}^{\infty}\frac{(-1)^kx^{6k+3}}{(2k+1)!}$$
2. $6k+3=111$，得 $k=18$，這一項是
$$\frac{(-1)^{18}}{37!}x^{111}=\frac1{37!}x^{111}$$
3. 比較係數：
$$\frac{g^{(111)}(0)}{111!}=\frac1{37!}\ \Rightarrow\ g^{(111)}(0)=\frac{111!}{37!}$$
【小心】$k=18$ 是偶數，所以是正號。級數係數要再乘 $111!$ 才是微分的值。`},
    {no: "8", ch: "多變數微分", q: R`Given function $f(x,y)=(4x^2+y^2)e^{-2x}$. Find all critical points and determine their types (local maximum/local minimum/saddle point).`,
     sol: R`$(0,0)$：local minimum（局部最小）
$(1,0)$：saddle point（鞍點）`,
     exp: R`【想法】解 $f_x=f_y=0$ 找臨界點，再用二階偏微分判斷。
【步驟】1. 一階偏微分：
$$\begin{aligned}f_x&=(8x-8x^2-2y^2)e^{-2x}\\f_y&=2ye^{-2x}\end{aligned}$$
2. $f_y=0$ 得 $y=0$，代入 $f_x=0$ 得 $8x(1-x)=0$，$x=0$ 或 $1$。
3. 在 $y=0$ 時：
$$\begin{aligned}f_{xx}&=(8-32x+16x^2)e^{-2x}\\f_{yy}&=2e^{-2x},\quad f_{xy}=0\end{aligned}$$
$(0,0)$：$f_{xx}=8$，$f_{yy}=2$，$D=16>0$，局部最小。
$(1,0)$：$f_{xx}=-8e^{-2}$，$f_{yy}=2e^{-2}$，$D<0$，鞍點。
【小心】$e^{-2x}$ 永遠大於 0，解方程式時可以直接約掉。$(0,0)$ 也可以這樣看：$f\ge0$，而且 $f(0,0)=0$，所以一定是最小。`},
    {no: "9", ch: "多變數微分", q: R`The Cobb-Douglas production function is $P(x,y)=x^{1/3}y^{2/3}$ ($x$: capital, $y$: labour) subject to budget constraint $3x^{1/2}+5y^{1/2}=45$. Use the method of Lagrange multiplier to find the values of $x,\ y$ such that $P$ is maximized.`,
     sol: R`$x=25$，$y=36$`,
     exp: R`【題意】生產函數是 $P=x^{1/3}y^{2/3}$，在限制式 $3\sqrt x+5\sqrt y=45$ 之下，$x$、$y$ 各是多少時產量最大？
【想法】列出拉格朗日方程式，兩式相除把 $\lambda$ 消掉，得到 $x$ 和 $y$ 的關係。
【步驟】1. 列式：
$$\frac13x^{-2/3}y^{2/3}=\frac{3\lambda}2x^{-1/2}$$
$$\frac23x^{1/3}y^{-1/3}=\frac{5\lambda}2y^{-1/2}$$
2. 第一式除以第二式：
$$\frac y{2x}=\frac35\sqrt{\frac yx}\ \Rightarrow\ \sqrt{\frac yx}=\frac65$$
3. 所以 $\sqrt y=\frac65\sqrt x$，代回限制式：
$$3\sqrt x+6\sqrt x=45\ \Rightarrow\ \sqrt x=5$$
得 $x=25$，$\sqrt y=6$，$y=36$。
4. 確認是最大：限制線的兩端 $x=0$ 或 $y=0$ 時 $P=0$，中間 $P>0$，只有一個臨界點，所以是最大值。
【小心】限制式是平方根，不能把 $3x$、$5y$ 當成支出來套公式。要套的話，先設 $u=\sqrt x$、$v=\sqrt y$，變成 $P=u^{2/3}v^{4/3}$、$3u+5v=45$，這時 $3u:5v=1:2$，答案一樣。`},
    {no: "10", ch: "重積分", q: R`Evaluate the double integral.
$$\int_0^4\int_{\sqrt x}^2\sqrt x\cdot\frac{\sin(y^2)}{y^2}\,dy\,dx$$`,
     sol: R`$\dfrac{1-\cos4}3$`,
     exp: R`【想法】$\frac{\sin(y^2)}{y^2}$ 對 $y$ 積不出來，所以交換積分順序，先積 $x$。
【步驟】1. 區域是 $\sqrt x\le y\le2$、$0\le x\le4$，換成 $0\le x\le y^2$、$0\le y\le2$。
2. 先積 $x$：
$$\int_0^{y^2}\sqrt x\,dx=\frac23y^3$$
3. 再積 $y$，$y^2$ 約掉後剩一個 $y$：
$$\frac23\int_0^2y\sin(y^2)\,dy=\frac13\left[-\cos(y^2)\right]_0^2$$
答案是 $\frac{1-\cos4}3$。
【小心】$(y^2)^{3/2}=y^3$，因為 $y\ge0$。$\cos4$ 的 4 是弧度。`}
  ]
}))(String.raw);
