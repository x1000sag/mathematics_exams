import type { Page } from '../../types'

const group = 'Вариант 4'

export const dgVariant4: Page[] = [
  {
    id: 'dg-4-1',
    group,
    nav: 'Задача 1',
    title: 'Модуль градиента',
    kicker: 'Вариант 4 · блок A',
    body: String.raw`
## Условие

$z=\sqrt{x^2+y^2}$ (конус в $z\ge 0$). Найти $|\operatorname{grad} z|$ в $M(3,4,5)$.

:::solution
$z_x=x/\sqrt{x^2+y^2}=3/5$, $z_y=4/5$, $z_z=0$.

$$|\operatorname{grad} z|=\sqrt{\left(\frac35\right)^2+\left(\frac45\right)^2+0}=1.$$
:::

:::answer
$$1$$
:::

:::note
На конусе $|\nabla z|=1$: максимальный подъём перпендикулярен уровневым окружностям.
:::
`,
  },
  {
    id: 'dg-4-2',
    group,
    nav: 'Задача 2',
    title: 'Нормаль к поверхности',
    kicker: 'Вариант 4 · блок A',
    body: String.raw`
## Условие

Поверхность $x^2+y^2=25$, $z=1$. Найти единичный вектор нормали в $(3,4,1)$ (рост $F=x^2+y^2-25$).

:::solution
$\nabla F=(2x,2y,0)$, в точке $(6,8,0)$, модуль $10$.

$$\mathbf n^0=\frac{1}{10}(6,8,0)=\left(\frac35,\frac45,0\right).$$
:::

:::answer
$$\mathbf n^0=\left(\dfrac35,\dfrac45,0\right)$$
:::
`,
  },
  {
    id: 'dg-4-3',
    group,
    nav: 'Задача 3',
    title: 'Соленоидальность',
    kicker: 'Вариант 4 · блок C',
    body: String.raw`
## Условие

$\mathbf a=(-y,\,x,\,0)$. Доказать $\operatorname{div}\mathbf a=0$ и указать потенциал, если он есть (в односвязной области).

:::solution
$\partial(-y)/\partial x=0$, $\partial x/\partial y=0$, $\partial 0/\partial z=0$, сумма $0$.

$\operatorname{rot}\mathbf a=(0,0,2)\ne 0$ — в плоскости поле **не** потенциально (циркуляция по окружности ненулевая).
:::

:::answer
$$\operatorname{div}\mathbf a=0,\quad \text{потенциала нет в } \mathbb R^2\setminus\{0\}$$
:::
`,
  },
  {
    id: 'dg-4-4',
    group,
    nav: 'Задача 4',
    title: 'Стокс на круге',
    kicker: 'Вариант 4 · блок D',
    body: String.raw`
## Условие

$\mathbf a=\dfrac12(-y,\,x,\,0)$. Циркуляция по кругу $x^2+y^2=R^2$, $z=0$, положительный обход, $\mathbf n=\mathbf k$.

:::solution
$\operatorname{rot}\mathbf a=(0,0,1)$.

$$C=\pi R^2.$$
:::

:::answer
$$C=\pi R^2$$
:::
`,
  },
  {
    id: 'dg-4-5',
    group,
    nav: 'Задача 5',
    title: 'Работа потенциального поля',
    kicker: 'Вариант 4 · блок E',
    body: String.raw`
## Условие

$\mathbf a=(2x,\,z,\,y)$. Найти потенциал и работу $\int_{(0,0,0)}^{(1,1,1)} 2x\,dx+z\,dy+y\,dz$.

:::solution
$\operatorname{rot}\mathbf a=0$. $u_x=2x \Rightarrow u=x^2+\varphi(y,z)$, $u_y=z=\varphi_y$, $u_z=y=\varphi_z$.

$\varphi=yz+f(x)$: $f'=0$, $u=x^2+yz+C$.

$$A=u(1,1,1)-u(0,0,0)=1+1=2.$$
:::

:::answer
$$u=x^2+yz+C,\qquad A=2$$
:::
`,
  },
  {
    id: 'dg-4-6',
    group,
    nav: 'Задача 6',
    title: 'Поток $z\\mathbf k$',
    kicker: 'Вариант 4 · блок C',
    body: String.raw`
## Условие

$\mathbf a=z\,\mathbf k$. Поток через верхнюю половину сферы $x^2+y^2+z^2=4$, $z\ge 0$, ориентация «вверх».

:::solution
На верхнем полушарии $z=\sqrt{4-x^2-y^2}$, $\mathbf a\cdot\mathbf n\,dS = z\,dS$.

Симметрия и известный интеграл $\iint z\,dS$ по полусфере $R=2$:

$$\Pi = \pi R^3 = 8\pi.$$
:::

:::answer
$$8\pi$$
:::

:::note
Эквивалентно $\iiint_V 1\,dV$ при $\operatorname{div}\mathbf a=1$.
:::
`,
  },
]