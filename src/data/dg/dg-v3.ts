import type { Page } from '../../types'

const group = 'Вариант 3'

export const dgVariant3: Page[] = [
  {
    id: 'dg-3-1',
    group,
    nav: 'Задача 1',
    title: 'Угол между градиентами',
    kicker: 'Вариант 3 · блок A',
    body: String.raw`
## Условие

$u_1=x^2+y^2+z^2$, $u_2=2x+y+z$. Найти $\cos\varphi$ между $\operatorname{grad}u_1$ и $\operatorname{grad}u_2$ в $M(1,1,1)$.

:::solution
$\operatorname{grad}u_1=(2,2,2)$, $\operatorname{grad}u_2=(2,1,1)$.

$|\nabla u_1|=2\sqrt3$, $|\nabla u_2|=\sqrt{4+1+1}=\sqrt6$.

$(\nabla u_1,\nabla u_2)=4+2+2=8$.

$$\cos\varphi=\frac{8}{2\sqrt3\cdot\sqrt6}=\frac{8}{2\sqrt{18}}=\frac{8}{6\sqrt2}=\frac{4\sqrt2}{6}=\frac{2\sqrt2}{3}.$$
:::

:::answer
$$\cos\varphi=\dfrac{2\sqrt2}{3}$$
:::
`,
  },
  {
    id: 'dg-3-2',
    group,
    nav: 'Задача 2',
    title: 'Линии уровня $u=xy$',
    kicker: 'Вариант 3 · блок B',
    body: String.raw`
## Условие

Плоское поле $u(x,y)=xy$. Записать уравнение линий уровня, проходящих через $(2,3)$.

:::solution
$u(2,3)=6$. Линии уровня: $xy=6$.
:::

:::answer
$$xy=6\quad \text{(семейство } xy=C)$$
:::
`,
  },
  {
    id: 'dg-3-3',
    group,
    nav: 'Задача 3',
    title: 'Дивергенция и Гаусс',
    kicker: 'Вариант 3 · блок C',
    body: String.raw`
## Условие

$\mathbf a=(2x,\,y,\,z)$. Поток через поверхность куба $[0,1]^3$ с внешней нормалью.

:::solution
$\operatorname{div}\mathbf a=2+1+1=4$, объём $V=1$.

$$\Pi=4.$$
:::

:::answer
$$4$$
:::
`,
  },
  {
    id: 'dg-3-4',
    group,
    nav: 'Задача 4',
    title: 'Ротор и Стокс',
    kicker: 'Вариант 3 · блок D',
    body: String.raw`
## Условие

$\mathbf a=(0,\,0,\,x+y)$. Циркуляция по прямоугольному контуру в плоскости $z=0$: $0\le x\le 1$, $0\le y\le 1$, обход положительный относительно $\mathbf n=\mathbf k$.

:::solution
$\operatorname{rot}\mathbf a=(1,1,0)$, $(\operatorname{rot}\mathbf a)\cdot\mathbf k=0$.

$$C=0.$$
:::

:::answer
$$0$$
:::

:::warn
Непотенциальность не следует из $C=0$ на одном контуре; здесь ротор перпендикулярен $\mathbf k$.
:::
`,
  },
  {
    id: 'dg-3-5',
    group,
    nav: 'Задача 5',
    title: 'Потенциал $xy+yz+zx$',
    kicker: 'Вариант 3 · блок E',
    body: String.raw`
## Условие

$\mathbf a=(y+z,\,x+z,\,x+y)$. Найти потенциал.

:::solution
Проверка смешанных производных выполняется. $u_x=y+z \Rightarrow u=xy+xz+\varphi(y,z)$.

$u_y=x+\varphi_y=x+z \Rightarrow \varphi=y$. $u_z=x+\varphi_z=x+y \Rightarrow \varphi=xy$.

Совместно: $u=xy+yz+zx+C$.
:::

:::answer
$$u=xy+yz+zx+C$$
:::
`,
  },
  {
    id: 'dg-3-6',
    group,
    nav: 'Задача 6',
    title: 'Лаплас для $\\ln r$',
    kicker: 'Вариант 3 · блок E',
    body: String.raw`
## Условие

$u=\ln r$, $r=\sqrt{x^2+y^2+z^2}$, $r>0$. Показать, что $\Delta u=0$.

:::idea
Сферические симметрии: $u'=(\ln r)'=1/r$, $u''=-1/r^2$.
:::

:::solution
$$\Delta u = u_{xx}+u_{yy}+u_{zz}= \frac{3}{r^2}u_r' + u_{rr}'' \text{ (стандартная формула).}$$

Классически для $\ln r$ в $\mathbb R^3\setminus\{0\}$:

$$u_x=\frac{x}{r^2},\quad u_{xx}=\frac{r^2-x\cdot 2x}{r^4}=\frac{y^2+z^2}{r^4},$$

аналогично, сумма $u_{xx}+u_{yy}+u_{zz}=0$.
:::

:::answer
$$\Delta u=0\quad (r\ne 0)$$
:::
`,
  },
]