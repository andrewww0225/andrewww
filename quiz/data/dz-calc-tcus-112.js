(R => QUIZ.register({
  zone: "dazhuan", group: "dz-calc", groupName: "微積分", id: "dz-calc-tcus-112", name: "臺綜大 112", rich: true, math: true, needExp: true,
  questions: [
    {no: "1(a)", ch: "函數與極限", q: R`Evaluate
$$\lim_{x\to2}\frac{x^2+5}{x^3-2x}.$$`,
     sol: R`$\dfrac94$`,
     exp: R`【想法】先代進去看分母是不是 0，不是 0 就直接代。
【步驟】1. 分母在 $x=2$ 是 $8-4=4$，不是 0，所以函數在那裡連續。
2. 直接代入：$\frac{4+5}4=\frac94$。
【小心】不是 $\frac00$ 型，不能用羅必達法則。用了會得到 $\frac{2x}{3x^2-2}=\frac25$，是錯的。`},
    {no: "1(b)", ch: "積分", q: R`Evaluate
$$\int_{-1}^16x^5+3x^2\,dx.$$`,
     sol: R`$2$`,
     exp: R`【想法】區間左右對稱，奇函數的積分是 0。
【步驟】1. $6x^5$ 是奇函數，從 $-1$ 到 $1$ 積分是 0。
2. $3x^2$ 是偶函數：
$$2\int_0^13x^2\,dx=2$$
【小心】直接積也可以：$\left[x^6+x^3\right]_{-1}^1=2-0=2$，代 $-1$ 時 $x^6=1$、$x^3=-1$。`},
    {no: "2", ch: "積分", q: R`Evaluate
$$\int_1^2\frac1{x^2}\cos\left(\frac{\pi}x\right)dx.$$`,
     sol: R`$-\dfrac1{\pi}$`,
     exp: R`【想法】$\frac{\pi}x$ 的導數是 $-\frac{\pi}{x^2}$，前面剛好有 $\frac1{x^2}$，換變數。
【步驟】1. 設 $u=\frac{\pi}x$，$\frac1{x^2}\,dx=-\frac1{\pi}\,du$。
2. $x=1$ 時 $u=\pi$，$x=2$ 時 $u=\frac{\pi}2$：
$$-\frac1{\pi}\int_{\pi}^{\frac{\pi}2}\cos u\,du=-\frac1{\pi}\left[\sin u\right]_{\pi}^{\frac{\pi}2}$$
3. $\sin\frac{\pi}2-\sin\pi=1$，答案是 $-\frac1{\pi}$。
【小心】答案是負的沒有錯：$\frac{\pi}x$ 在 $\frac{\pi}2$ 到 $\pi$ 之間，$\cos$ 是負的。`},
    {no: "3", ch: "函數與極限", q: R`Evaluate
$$\lim_{x\to-\infty}\frac{\ln(8^x+9^x)}{3x}.$$`,
     sol: R`$\ln2$`,
     exp: R`【想法】$x\to-\infty$ 時，$8^x$ 和 $9^x$ 都趨近 0，但 $9^x$ 小得比較快，所以提出 $8^x$。
【步驟】1. 提出 $8^x$：
$$\ln(8^x+9^x)=x\ln8+\ln\left(1+\left(\frac98\right)^x\right)$$
2. $x\to-\infty$ 時 $\left(\frac98\right)^x\to0$，後面那項趨近 0。
3. 除以 $3x$：
$$\frac{\ln8}3=\frac{3\ln2}3=\ln2$$
【小心】如果是 $x\to+\infty$ 才要提出 $9^x$。負無窮大時底數小的比較大，例如 $8^{-1}>9^{-1}$。`},
    {no: "4", ch: "微分的應用", q: R`Find an equation for the tangent line to the curve $x^2+4xy+y^3+5=0$ at the point $(2,-1)$.`,
     sol: R`$y=-1$`,
     exp: R`【想法】隱微分求斜率，再寫切線。
【步驟】1. 兩邊對 $x$ 微分：
$$2x+4y+4xy'+3y^2y'=0$$
2. 代 $(2,-1)$：
$$4-4+8y'+3y'=0\ \Rightarrow\ y'=0$$
3. 斜率是 0，切線是水平線 $y=-1$。
【小心】$4xy$ 要用乘法規則，會有 $4y$ 和 $4xy'$ 兩項。斜率算出 0 不是算錯。`},
    {no: "5", ch: "微分的應用", q: R`Let $f(x)=\dfrac x{(x-1)^2}$. Find the intervals on which $f$ is increasing and the intervals on which $f$ is decreasing.`,
     sol: R`在 $[-1,1)$ 遞增
在 $(-\infty,-1]$ 和 $(1,\infty)$ 遞減`,
     exp: R`【想法】求 $f'$，看它在各個區間的正負。$x=1$ 沒有定義，也要當分界點。
【步驟】1. 除法規則，約掉一個 $(x-1)$：
$$f'(x)=\frac{(x-1)-2x}{(x-1)^3}=-\frac{x+1}{(x-1)^3}$$
2. 分界點是 $x=-1$（$f'=0$）和 $x=1$（沒有定義）：
| 範圍 | $x+1$ | $(x-1)^3$ | $f'$ |
| $x<-1$ | 負 | 負 | 負 |
| $-1<x<1$ | 正 | 負 | 正 |
| $x>1$ | 正 | 正 | 負 |
【小心】前面有一個負號，很容易整個弄反。$x=1$ 兩邊的情形不同，兩段遞減區間要分開寫。`},
    {no: "6", ch: "積分", q: R`Evaluate
$$\int_0^1\frac1{2x+10\sqrt x+12}\,dx.$$`,
     sol: R`$3\ln\dfrac43-2\ln\dfrac32$，也就是 $\ln\dfrac{256}{243}$`,
     exp: R`【想法】設 $u=\sqrt x$ 去掉根號，變成有理函數，再拆部分分式。
【步驟】1. $x=u^2$，$dx=2u\,du$：
$$\int_0^1\frac{2u}{2(u^2+5u+6)}\,du=\int_0^1\frac u{(u+2)(u+3)}\,du$$
2. 部分分式：
$$\frac u{(u+2)(u+3)}=\frac{-2}{u+2}+\frac3{u+3}$$
3. 積分：
$$\left[-2\ln(u+2)+3\ln(u+3)\right]_0^1=-2\ln\frac32+3\ln\frac43$$
4. 合併：
$$\ln\left(\frac{64}{27}\cdot\frac49\right)=\ln\frac{256}{243}$$
【小心】$dx$ 要換成 $2u\,du$，分子才會有 $u$。`},
    {no: "7", ch: "重積分", q: R`Evaluate
$$\int_0^{\pi/2}\int_y^{2y}\frac{\sin x}x\,dx\,dy+\int_{\pi/2}^{\pi}\int_y^{\pi}\frac{\sin x}x\,dx\,dy.$$`,
     sol: R`$1$`,
     exp: R`【想法】$\frac{\sin x}x$ 對 $x$ 積不出來，兩塊區域合起來，改成先積 $y$。
【步驟】1. 第一塊是 $y\le x\le2y$、$0\le y\le\frac{\pi}2$。第二塊是 $y\le x\le\pi$、$\frac{\pi}2\le y\le\pi$。
2. 合起來是三角形：$0\le x\le\pi$，$\frac x2\le y\le x$。
3. 先積 $y$，長度是 $x-\frac x2=\frac x2$：
$$\int_0^{\pi}\frac{\sin x}x\cdot\frac x2\,dx=\frac12\int_0^{\pi}\sin x\,dx=\frac12\cdot2=1$$
【小心】先畫圖。直線 $x=2y$ 就是 $y=\frac x2$，它是下邊界，$y=x$ 是上邊界。`},
    {no: "8", ch: "多變數微分", q: R`Use the method of Lagrange multipliers to find the minimum value of the function
$$f(x,y,z)=x-y+z$$
subject to the constraint $2x^2+4y^2+4z^2=9$.`,
     sol: R`$-3$`,
     exp: R`【想法】$\nabla f=\lambda\nabla g$，把 $x$、$y$、$z$ 都用 $\lambda$ 表示，再代回限制。
【步驟】1. 三個方程式：
$$1=4\lambda x,\quad -1=8\lambda y,\quad 1=8\lambda z$$
$$x=\frac1{4\lambda},\quad y=-\frac1{8\lambda},\quad z=\frac1{8\lambda}$$
2. 代回限制：
$$\frac2{16\lambda^2}+\frac4{64\lambda^2}+\frac4{64\lambda^2}=\frac1{4\lambda^2}=9$$
$$\lambda=\pm\frac16$$
3. $\lambda=-\frac16$ 時 $(x,y,z)=\left(-\frac32,\frac34,-\frac34\right)$，$f=-3$。
4. $\lambda=\frac16$ 時 $f=3$。所以最小值是 $-3$。
【小心】$f$ 裡 $y$ 的係數是 $-1$，所以最小值的 $y$ 是正的。`},
    {no: "9", ch: "多變數微分", q: R`Let $f(x,y,z)=x^2ze^y+xz^2$. In what direction does $f$ increase most rapidly at the point $(1,\ln2,2)$? What is the maximum rate of increase?`,
     sol: R`方向是 $(12,4,6)$，單位向量是 $\left(\dfrac67,\dfrac27,\dfrac37\right)$
最大增加率是 $14$`,
     exp: R`【想法】增加最快的方向是梯度的方向，最大增加率是梯度的長度。
【步驟】1. 偏導數：
$$f_x=2xze^y+z^2,\quad f_y=x^2ze^y,\quad f_z=x^2e^y+2xz$$
2. 代 $(1,\ln2,2)$，$e^{\ln2}=2$：
$f_x=8+4=12$，$f_y=4$，$f_z=2+4=6$。
3. 長度：
$$\sqrt{144+16+36}=\sqrt{196}=14$$
4. 除以 14 得到單位向量 $\left(\frac67,\frac27,\frac37\right)$。
【小心】題目問兩件事，方向和增加率都要寫。`},
    {no: "10", ch: "級數", q: R`For $|x|<\dfrac32$, the function $f(x)=\dfrac{2x^5}{16x^4+81}$ can be expressed as a power series $\displaystyle\sum_{n=0}^{\infty}a_nx^n$, where $a_n$'s are constants. Find the value of $a_{25}$.`,
     sol: R`$-\dfrac{2^{21}}{3^{24}}$`,
     exp: R`【想法】改寫成 $\frac1{1-r}$ 的形式，用等比級數展開，找 $x^{25}$ 的係數。
【步驟】1. 分母提出 81：
$$f(x)=\frac{2x^5}{81}\cdot\frac1{1+\frac{16x^4}{81}}$$
2. 等比級數，公比是 $-\frac{16x^4}{81}$：
$$f(x)=\frac{2x^5}{81}\sum_{k=0}^{\infty}(-1)^k\left(\frac{16}{81}\right)^kx^{4k}$$
3. $x$ 的次方是 $5+4k=25$，$k=5$。
4. 係數：
$$a_{25}=-\frac2{81}\left(\frac{16}{81}\right)^5=-\frac{2\cdot2^{20}}{3^4\cdot3^{20}}=-\frac{2^{21}}{3^{24}}$$
【小心】$k=5$ 是奇數，所以是負的。前面已經有 $x^5$，不要用 $4k=25$ 去找。`}
  ]
}))(String.raw);
