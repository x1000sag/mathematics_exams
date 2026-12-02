import type { Page } from '../../types'

const group = 'Вариант 1'

export const dgVariant1: Page[] = [
  {
    id: 'dg-1-1',
    group,
    nav: 'Задача 1',
    title: 'Градиент и производная по направлению',
    kicker: 'Вариант 1 · блок A',
    body: String.raw`
## Условие

Скалярное поле $u(x,y,z)=x^2+2y^2+2z^2$. Найти $\operatorname{grad}u$ в точке $M(1,2,2)$ и производную по направлению вектора $\mathbf l=(1,1,0)$.

:::idea
Нормировать $\mathbf l$. Производная — скалярное произведение $(\operatorname{grad}u,\mathbf l^0)$.
:::

:::solution
$u_x=2x$, $u_y=4y$, $u_z=4z$. В $M$: $\operatorname{grad}u=(2,8,8)$.

$|\mathbf l|=\sqrt2$, $\mathbf l^0=\dfrac{1}{\sqrt2}(1,1,0)$.

$$\frac{\partial u}{\partial \mathbf l} = \frac{2+8}{\sqrt2} = \frac{10}{\sqrt2} = 5\sqrt2.$$
:::

:::answer
$$\operatorname{grad}u(1,2,2)=(2,8,8),\qquad \frac{\partial u}{\partial \mathbf l}=5\sqrt2$$
:::

:::warn
Компоненты градиента — **частные производные**, не значения $u$.
:::
`,
  },
  {
    id: 'dg-1-2',
    group,
    nav: 'Задача 2',
    title: 'Поверхность уровня',
    kicker: 'Вариант 1 · блок A',
    body: String.raw`
## Условие

Найти уравнение поверхности уровня поля $u=x^2+2y^2+2z^2$, проходящей через $M(1,2,2)$.

:::solution
$u(M)=1+8+8=17$. Поверхность уровня: $x^2+2y^2+2z^2=17$.
:::

:::answer
$$x^2+2y^2+2z^2=17$$
:::
`,
  },
  {
    id: 'dg-1-3',
    group,
    nav: 'Задача 3',
    title: 'Векторные линии',
    kicker: 'Вариант 1 · блок B',
    body: String.raw`
## Условие

Поле $\mathbf a = y\,\mathbf i - x\,\mathbf j$ в плоскости $z=\mathrm{const}$. Найти уравнения векторных линий.

:::idea
$\dfrac{dx}{y}=\dfrac{dy}{-x}$. Разделить переменные.
:::

:::solution
$$-x\,dx = y\,dy,\qquad -\frac{x^2}{2}=\frac{y^2}{2}+C_1,\qquad x^2+y^2=C.$$
:::

:::answer
$$x^2+y^2=C\quad (C\ge 0)$$
:::

:::note
В плоскости $z=0$ линии — концентрические окружности вокруг начала.
:::
`,
  },
  {
    id: 'dg-1-4',
    group,
    nav: 'Задача 4',
    title: 'Дивергенция в точке',
    kicker: 'Вариант 1 · блок C',
    body: String.raw`
## Условие

$\mathbf a=(xy,\,yz,\,zx)$. Найти $\operatorname{div}\mathbf a$ в $M(1,1,1)$.

:::solution
$\operatorname{div}\mathbf a = y+z+x$. В $M$: $1+1+1=3$.
:::

:::answer
$$3$$
:::
`,
  },
  {
    id: 'dg-1-5',
    group,
    nav: 'Задача 5',
    title: 'Поток радиуса-вектора',
    kicker: 'Вариант 1 · блок C',
    body: String.raw`
## Условие

Найти поток $\mathbf a=\mathbf r=x\mathbf i+y\mathbf j+z\mathbf k$ через сферу $x^2+y^2+z^2=R^2$ в направлении **внешней** нормали.

:::idea
$\operatorname{div}\mathbf r=3$. Формула Гаусса.
:::

:::solution
$$\iint_S \mathbf r\cdot \mathbf n\,dS = \iiint_V 3\,dV = 3\cdot\frac{4}{3}\pi R^3 = 4\pi R^3.$$
:::

:::answer
$$4\pi R^3$$
:::

:::note
Совпадает с физической «теоремой о потоке» для поля $\mathbf r$ в $\mathbb R^3$.
:::
`,
  },
  {
    id: 'dg-1-6',
    group,
    nav: 'Задача 6',
    title: 'Потенциальное поле',
    kicker: 'Вариант 1 · блок E',
    body: String.raw`
## Условие

Проверить потенциальность $\mathbf a=(2xy,\,x^2,\,0)$ и найти потенциал $u$.

:::solution
$P_y=2x=Q_x$, $P_z=0=R_x$, $Q_z=0=R_y$. Поле потенциально.

$u_x=2xy \Rightarrow u=x^2y+\varphi(y,z)$. $\varphi=0$ из $u_y=x^2=Q$. $u_z=0$.

$$u=x^2y+C.$$
:::

:::answer
$$u=x^2y+C$$
:::
`,
  },
]