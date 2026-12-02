import type { Page } from '../../types'

export const dgGuidePages: Page[] = [
  {
    id: 'dg-start',
    group: 'Подготовка',
    nav: 'С чего начать',
    title: 'Как готовиться к контрольной по теории поля',
    kicker: 'Перед задачами',
    body: String.raw`
Практикумы по дифференциальной геометрии и **теории поля** (сборник уровня B) обычно делятся на три связанных пласта:

1. **Скалярное поле** — градиент, производная по направлению, поверхности и линии уровня.
2. **Векторное поле в $\mathbb R^3$** — векторные линии, дивергенция и поток; ротор и циркуляция (формулы Гаусса и Стокса).
3. **Особые поля** — потенциальные, соленоидальные, гармонические; тождества $\operatorname{rot}(\operatorname{grad} u)=0$, $\operatorname{div}(\operatorname{rot}\mathbf a)=0$.

Здесь **четыре варианта по шесть задач**. В каждом варианте примерно **две задачи** на первый и второй пласты и **по одной–две** на циркуляцию и потенциал. Сложность согласована с листами «Практика 5–6» по теории поля: вычисления короче, чем в «тяжёлом» курсе многообразий, но с полными решениями.

Порядок:

1. [Карта вариантов](#dg-map) — узнать тип задачи.
2. [Градиент и производная по направлению](#dg-gradient).
3. [Поток, дивергенция, циркуляция, ротор](#dg-operators).
4. [Потенциал и Лаплас](#dg-potential).
5. Четыре [алгоритма](#dg-alg-gradient) по типам задач.
6. [Ловушки](#dg-traps).

Переключатель конспектов в шапке (в том числе **ДГ** рядом с интегралами, теорвером и рубежом БД) меняет документ; прогресс хранится **отдельно** для каждого экзамена.

На листе держите: **поле → оператор → формула → подстановка → ответ**.

Источник типов задач — практические листы по теории поля (OCR с PDF «Практика 9–11»); формулировки здесь переписаны своими словами.
`,
  },
  {
    id: 'dg-map',
    group: 'Подготовка',
    nav: 'Карта вариантов',
    title: 'Шесть типовых сюжетов на контрольной',
    kicker: 'Что повторяется',
    body: String.raw`
**Блок A — градиент и направление.**
- Найти $\operatorname{grad} u$ в точке и угол между градиентами.
- Производная $\dfrac{\partial u}{\partial \mathbf l}$ по заданному единичному направлению (через скалярное произведение).
- Уравнение поверхности уровня $u(x,y,z)=C$ через точку.

**Блок B — линии и уровни.**
- Уравнения векторных линий $\dfrac{dx}{P}=\dfrac{dy}{Q}=\dfrac{dz}{R}$.
- Линии уровня плоского поля $u(x,y)=C$.
- Касательная и нормальная плоскость к кривой $\mathbf r(t)$ (если встречается в смешанной контрольной).

**Блок C — $\operatorname{div}$ и поток.**
- $\operatorname{div}\mathbf a$ в точке (сумма трёх частных производных).
- Поток $\displaystyle\iint_S \mathbf a\cdot \mathbf n\,dS$ через часть плоскости, сферы, цилиндра.
- **Гаус:** $\displaystyle\iint_S \mathbf a\cdot \mathbf n\,dS = \iiint_V \operatorname{div}\mathbf a\,dV$ для замкнутой поверхности.

**Блок D — $\operatorname{rot}$ и циркуляция.**
- $\operatorname{rot}\mathbf a$ в точке (определитель с $\partial/\partial x$, $\partial/\partial y$, $\partial/\partial z$).
- Циркуляция $\displaystyle\oint_\Gamma \mathbf a\cdot d\mathbf r$ по окружности, эллипсу, сечению поверхности.
- **Стокс:** $\displaystyle\oint_\Gamma \mathbf a\cdot d\mathbf r = \iint_S (\operatorname{rot}\mathbf a)\cdot \mathbf n\,dS$.

**Блок E — потенциал.**
- Проверить $\dfrac{\partial R}{\partial y}=\dfrac{\partial Q}{\partial z}$, …; найти $u$: $a=\operatorname{grad}u$.
- Работа / интеграл $\int_{M_1}^{M_2} P\,dx+Q\,dy+R\,dz = u(M_2)-u(M_1)$.

Если в условии — только **скалярное произведение градиента на направление**, это блок A. Слова **поток** / **дивергенция** — блок C. **Циркуляция** / **ротор** / **Стокс** — блок D.
`,
  },
  {
    id: 'dg-gradient',
    group: 'Шпаргалка',
    nav: 'Градиент',
    title: 'Градиент и производная по направлению',
    kicker: 'Блок A',
    body: String.raw`
## Градиент

$$\operatorname{grad} u = \nabla u = \left(\frac{\partial u}{\partial x},\,\frac{\partial u}{\partial y},\,\frac{\partial u}{\partial z}\right).$$

Модуль $|\operatorname{grad} u|$ — наибольшая скорость роста $u$ в точке; градиент направлен **по нормали** к поверхности уровня $u=C$ в сторону возрастания $u$.

## Производная по направлению

Единичный вектор $\mathbf l^{0}=(\cos\alpha,\cos\beta,\cos\gamma)$:

$$\frac{\partial u}{\partial \mathbf l}\Big|_{M} = (\operatorname{grad} u,\,\mathbf l^{0}) = |\operatorname{grad} u|\cos\varphi,$$

где $\varphi$ — угол между $\operatorname{grad} u$ и $\mathbf l^{0}$.

Если дан **не** единичный вектор $\mathbf l$, сначала $\mathbf l^{0}=\mathbf l/|\mathbf l|$.

## Поверхности и линии уровня

Поверхность уровня: $u(x,y,z)=C$. Линии уровня (плоское поле): $u(x,y)=C$.

## Вектор-функция (касательная)

$\mathbf r(t)=x(t)\mathbf i+y(t)\mathbf j+z(t)\mathbf k$, скорость $\mathbf v=\mathbf r'(t)$, ускорение $\mathbf w=\mathbf r''(t)$.

Касательная в $t_0$: направляющий вектор $\mathbf r'(t_0)$; нормальная плоскость: $(\mathbf r'(t_0),\,\mathbf r-\mathbf r(t_0))=0$.

## Угол между градиентами

$$\cos\varphi = \frac{(\operatorname{grad} u_1,\operatorname{grad} u_2)}{|\operatorname{grad} u_1|\,|\operatorname{grad} u_2|}.$$

::fig dg-gradient
`,
  },
  {
    id: 'dg-operators',
    group: 'Шпаргалка',
    nav: 'Div, rot, поток',
    title: 'Дивергенция, ротор, поток и циркуляция',
    kicker: 'Блоки C–D',
    body: String.raw`
## Дивергенция

$$\mathbf a = P\mathbf i + Q\mathbf j + R\mathbf k \quad\Rightarrow\quad \operatorname{div}\mathbf a = \frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}.$$

## Поток

$$\Pi = \iint_S \mathbf a\cdot \mathbf n\,dS = \iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy$$

(при согласованной ориентации и единичной $\mathbf n$).

**Формула Гаусса–Остроградского** (замкнутая $S$, внешняя нормаль):

$$\iint_S \mathbf a\cdot \mathbf n\,dS = \iiint_V \operatorname{div}\mathbf a\,dV.$$

Для $\mathbf a=\mathbf r=x\mathbf i+y\mathbf j+z\mathbf k$: $\operatorname{div}\mathbf r=3$, поток через сферу радиуса $R$ наружу равен $4\pi R^3$.

## Ротор

$$\operatorname{rot}\mathbf a = \nabla\times\mathbf a = \begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial/\partial x&\partial/\partial y&\partial/\partial z\\ P&Q&R\end{vmatrix}.$$

Компоненты: $\bigl(\dfrac{\partial R}{\partial y}-\dfrac{\partial Q}{\partial z},\,\dfrac{\partial P}{\partial z}-\dfrac{\partial R}{\partial x},\,\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}\bigr)$.

## Циркуляция

$$C = \oint_\Gamma P\,dx+Q\,dy+R\,dz = \oint_\Gamma \mathbf a\cdot d\mathbf r.$$

**Формула Стокса** (Γ — граница ориентированной $S$, правило буравчика):

$$\oint_\Gamma \mathbf a\cdot d\mathbf r = \iint_S (\operatorname{rot}\mathbf a)\cdot \mathbf n\,dS.$$

## Векторные линии

$$\frac{dx}{P}=\frac{dy}{Q}=\frac{dz}{R}$$

(или два уравнения после разделения переменных).

::fig dg-flux
`,
  },
  {
    id: 'dg-potential',
    group: 'Шпаргалка',
    nav: 'Потенциал',
    title: 'Потенциальное, соленоидальное, гармоническое поле',
    kicker: 'Блок E',
    body: String.raw`
## Потенциальное поле (в односвязной области)

$\mathbf a=\operatorname{grad} u$. **Необходимые условия:**

$$\frac{\partial R}{\partial y}=\frac{\partial Q}{\partial z},\quad \frac{\partial P}{\partial z}=\frac{\partial R}{\partial x},\quad \frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}.$$

Восстановление $u$: интегрировать $P$ по $x$, добрать $y,z$ из остальных компонент.

Независимость пути: $\displaystyle\int_{M_1}^{M_2} P\,dx+Q\,dy+R\,dz = u(M_2)-u(M_1)$.

## Соленоидальное поле

$$\operatorname{div}\mathbf a = 0$$

везде в области (трубчатость потока).

## Гармоническое поле

Одновременно $\operatorname{rot}\mathbf a=0$ и $\operatorname{div}\mathbf a=0$. Потенциал $u$ удовлетворяет **уравнению Лапласа**:

$$\Delta u = \frac{\partial^2 u}{\partial x^2}+\frac{\partial^2 u}{\partial y^2}+\frac{\partial^2 u}{\partial z^2}=0.$$

Пример: $u=\ln r$, $r=\sqrt{x^2+y^2+z^2}$ вне начала координат ($\Delta u=0$ для $r\ne 0$).

## Тождества

$$\operatorname{rot}(\operatorname{grad} u)\equiv 0,\qquad \operatorname{div}(\operatorname{rot}\mathbf a)\equiv 0.$$

Поле $\dfrac{k}{r^{3}}\mathbf r$ (тягение к точке) — гармоническое вне начала; потенциал $\varphi=-k/r$.
`,
  },
  {
    id: 'dg-alg-gradient',
    group: 'Алгоритмы',
    nav: 'Градиент',
    title: 'Алгоритм: $\\operatorname{grad}$ и $\\partial u/\\partial \\mathbf l$',
    kicker: 'Блок A',
    body: String.raw`
**Вход:** $u(x,y,z)$, точка $M_0$, направление $\mathbf l$ или два поля для угла.

1. Частные производные $\partial u/\partial x,y,z$; подставить $M_0$.
2. $\operatorname{grad} u(M_0)=(u_x,u_y,u_z)$.
3. Если нужна производная по направлению: нормировать $\mathbf l$, взять скалярное произведение.
4. Поверхность уровня через $M_0$: $C=u(M_0)$, записать $u(x,y,z)=C$.
5. Угол: формула через косинус (нормировать оба градиента).

**Проверка:** $\partial u/\partial \mathbf l$ не превосходит $|\operatorname{grad} u|$.
`,
  },
  {
    id: 'dg-alg-flux',
    group: 'Алгоритмы',
    nav: 'Поток',
    title: 'Алгоритм: дивергенция и поток',
    kicker: 'Блок C',
    body: String.raw`
**Вход:** $\mathbf a$, поверхность $S$ (открытая или замкнутая).

1. $\operatorname{div}\mathbf a$ — три слагаемых; для точки — подстановка координат.
2. Если $S$ **замкнутая** и $\operatorname{div}\mathbf a$ проста (константа или многочлен низкой степени) — **Гаус**: поток = $\iiint_V \operatorname{div}\mathbf a\,dV$.
3. Если кусок плоскости в октанте — явный поверхностный интеграл или параметризация $z=z(x,y)$, проекция на $xy$.
4. Ориентация: внешняя нормаль / «острый угол с $Oz$» — проверить знак $\mathbf n$.

**Частый случай:** $\mathbf a=\mathbf r$, $\operatorname{div}=3$, объём шара $\dfrac{4}{3}\pi R^3$ → поток $4\pi R^3$.
`,
  },
  {
    id: 'dg-alg-stokes',
    group: 'Алгоритмы',
    nav: 'Циркуляция',
    title: 'Алгоритм: ротор и Стокс',
    kicker: 'Блок D',
    body: String.raw`
**Вход:** $\mathbf a$, замкнутый контур $\Gamma$.

1. $\operatorname{rot}\mathbf a$ — определитель (аккуратно со знаками минус).
2. **Прямой путь:** параметризация $\Gamma$ ($x=\cos t$, …), $\oint P\,dx+\cdots$.
3. **Стокс:** выбрать натянутую $S$ (часто $z=const$ или $y=const$), $\mathbf n$ по правилу буравчика; $\iint (\operatorname{rot}\mathbf a)\cdot\mathbf n\,dS$.
4. Если $\operatorname{rot}\mathbf a$ параллелен $\mathbf n$ и постоянен на $S$ — площадь $\times$ проекция.

**Круг в $z=0$, $\mathbf n=\mathbf k$:** для $\mathbf a=-y\mathbf i+x\mathbf j$ циркуляция $2\pi R^2$ (ротор $(0,0,2)$).
`,
  },
  {
    id: 'dg-alg-potential',
    group: 'Алгоритмы',
    nav: 'Потенциал',
    title: 'Алгоритм: потенциальность и $u$',
    kicker: 'Блок E',
    body: String.raw`
**Вход:** $P,Q,R$.

1. Проверить три равенства смешанных производных; если хоть одно не выполняется — **не** потенциально.
2. $u=\int P\,dx + \varphi(y,z)$; сравнить $\partial u/\partial y$ с $Q$ → $\varphi_y$; аналогично $R$.
3. Не забыть произвольную константу; подстановка $M_0$ для определённости.
4. Интеграл по пути: $u(M_2)-u(M_1)$; путь можно взять ломаной по осям.

**Соленоидальность:** только $\operatorname{div}\mathbf a=0$. **Гармоника:** потенциал + $\Delta u=0$.
`,
  },
  {
    id: 'dg-traps',
    group: 'Подготовка',
    nav: 'Ловушки',
    title: 'Типичные ошибки',
    kicker: 'На контрольной',
    body: String.raw`
1. **Направление:** производная по направлению — с **единичным** вектором; косинусы направления берут из нормированного $\mathbf l$.

2. **Знак ротора** в определителе: минус на компоненте $(\partial Q/\partial x - \partial P/\partial y)$ для $z$, аналогично для $x,y$.

3. **Ориентация** при Стоксе и Гауссе: обход контур и $\mathbf n$ — правило буравчика; «внешняя» нормаль для замкнутой поверхности.

4. **Поток через открытую** поверхность ≠ автоматически Гаус; нужна граница или явный интеграл.

5. **Потенциал:** путаница $\int P\,dx$ с полным $u$ — всегда добавлять неизвестные функции $\varphi(y,z)$.

6. **Векторные линии:** при $P=0$ на линии — разбивать на ветви, не сокращать множители без учёта исключений.

7. **Касательная:** канонические уравнения через **производные**, не через $t$ вне параметра, если просят в фиксированной точке $t_0$.
`,
  },
  {
    id: 'dg-answers',
    group: 'Подготовка',
    nav: 'Сводка ответов',
    title: 'Краткие ответы по вариантам',
    kicker: 'Самопроверка',
    body: String.raw`
| Вариант | 1 | 2 | 3 | 4 | 5 | 6 |
|---------|---|---|---|---|---|---|
| **1** | $(2,8,8)$, $5\sqrt2$ | $x^2+2y^2+2z^2=17$ | $x^2+y^2=C$ | $\operatorname{div}=3$ | $4\pi R^3$ | $u=x^2y+C$ |
| **2** | $2\sqrt6/3$ | $\mathbf e=\frac{1}{\sqrt6}(2,-1,1)$ | $xy=C$ | $\operatorname{rot}=(0,0,0)$ | $12\pi$ | $2\pi$ |
| **3** | $\cos\varphi=2\sqrt2/3$ | $xy=6$ | поток $4$ | $C=0$ | $u=xy+yz+zx$ | $\Delta u=0$ |
| **4** | $\lVert\nabla z\rVert=1$ | $\mathbf n^0=(3/5,4/5,0)$ | соленоид. | $C=\pi R^2$ | $A=2$ | $8\pi$ |

Точные выкладки — в карточках задач.
`,
  },
]