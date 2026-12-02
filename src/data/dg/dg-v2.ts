import type { Page } from '../../types'

const group = 'Вариант 2'

export const dgVariant2: Page[] = [
  {
    id: 'dg-2-1',
    group,
    nav: 'Задача 1',
    title: 'Производная по направлению',
    kicker: 'Вариант 2 · блок A',
    body: String.raw`
## Условие

$u=x^2+y^2+z^2$. Найти $\dfrac{\partial u}{\partial \mathbf l}$ в $M(1,2,2)$ по направлению $\mathbf l=2\mathbf i+\mathbf j-\mathbf k$.

:::solution
$\operatorname{grad}u=(2x,2y,2z)$, в $M$: $(2,4,4)$. $|\mathbf l|=\sqrt{4+1+1}=\sqrt6$.

$$\frac{\partial u}{\partial \mathbf l}=\frac{(2,4,4)\cdot(2,1,-1)}{\sqrt6}=\frac{4+4-4}{\sqrt6}=\frac{4}{\sqrt6}=\frac{2\sqrt6}{3}.$$
:::

:::answer
$$\dfrac{2\sqrt6}{3}$$
:::
`,
  },
  {
    id: 'dg-2-2',
    group,
    nav: 'Задача 2',
    title: 'Градиент поля $2x-y+z$',
    kicker: 'Вариант 2 · блок A',
    body: String.raw`
## Условие

$u=2x-y+z$. Найти $\operatorname{grad}u$ и единичный вектор, совпадающий с направлением градиента в любой точке.

:::solution
$\operatorname{grad}u=(2,-1,1)$, $|\operatorname{grad}u|=\sqrt{4+1+1}=\sqrt6$.

$$\mathbf e=\frac{1}{\sqrt6}(2,-1,1).$$
:::

:::answer
$$\operatorname{grad}u=(2,-1,1),\quad \mathbf e=\dfrac{1}{\sqrt6}(2,-1,1)$$
:::
`,
  },
  {
    id: 'dg-2-3',
    group,
    nav: 'Задача 3',
    title: 'Векторные линии $y\\mathbf i-xy\\mathbf j$',
    kicker: 'Вариант 2 · блок B',
    body: String.raw`
## Условие

$\mathbf a = y\,\mathbf i - xy\,\mathbf j$. Найти семейство векторных линий.

:::solution
$$\frac{dx}{y}=\frac{dy}{-xy} \Rightarrow \frac{dx}{y}=-\frac{dy}{xy} \Rightarrow \frac{dx}{1}=-\frac{dy}{x}.$$
$$-\frac{dy}{y}=\frac{dx}{x},\quad \ln|y|=-\ln|x|+C_1,\quad xy=C.$$
:::

:::answer
$$xy=C$$
:::

:::warn
При $y=0$ компонента $Q=-xy=0$ — отдельная линия $y=0$, $x$ произвольно.
:::
`,
  },
  {
    id: 'dg-2-4',
    group,
    nav: 'Задача 4',
    title: 'Ротор',
    kicker: 'Вариант 2 · блок D',
    body: String.raw`
## Условие

$\mathbf a=(y^2,\,x^2,\,2z)$. Найти $\operatorname{rot}\mathbf a$ в $M(1,0,1)$.

:::solution
$\operatorname{rot}\mathbf a=\bigl(\dfrac{\partial R}{\partial y}-\dfrac{\partial Q}{\partial z},\,\dfrac{\partial P}{\partial z}-\dfrac{\partial R}{\partial x},\,\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}\bigr)
=(0-0,\,0-0,\,0-2y)=(0,0,-2y)$.

В $M$: $(0,0,0)$.
:::

:::answer
$$(0,0,0)$$
:::
`,
  },
  {
    id: 'dg-2-5',
    group,
    nav: 'Задача 5',
    title: 'Поток через сферу $R=1$',
    kicker: 'Вариант 2 · блок C',
    body: String.raw`
## Условие

$\mathbf a = 3\mathbf r$. Поток через сферу $x^2+y^2+z^2=1$ (внешняя нормаль).

:::solution
$\operatorname{div}(3\mathbf r)=9$.

$$\Pi = 9\cdot\frac{4}{3}\pi\cdot 1^3 = 12\pi.$$
:::

:::answer
$$12\pi$$
:::
`,
  },
  {
    id: 'dg-2-6',
    group,
    nav: 'Задача 6',
    title: 'Циркуляция по окружности',
    kicker: 'Вариант 2 · блок D',
    body: String.raw`
## Условие

$\mathbf a=-y\mathbf i+x\mathbf j$. Циркуляция по окружности $x^2+y^2=1$, $z=0$, обход против часовой стрелки, если смотреть с $+z$.

:::idea
$\operatorname{rot}\mathbf a=(0,0,2)$, Стокс с $S$ — круг, $\mathbf n=\mathbf k$.
:::

:::solution
$$C=\iint_S 2\,dS = 2\cdot\pi\cdot 1^2 = 2\pi.$$
:::

:::answer
$$2\pi$$
:::

:::note
Прямой интеграл: $x=\cos t$, $y=\sin t$ даёт тот же результат.
:::
`,
  },
]