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
5. [Алгоритмы](#dg-alg-gradient): градиент, [векторные линии](#dg-alg-lines), [поток](#dg-alg-flux), [Стокс](#dg-alg-stokes), [потенциал](#dg-alg-potential).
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

Подробная схема решения — на странице [«Алгоритм: векторные линии»](#dg-alg-lines).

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
    id: 'dg-alg-lines',
    group: 'Алгоритмы',
    nav: 'Векторные линии',
    title: 'Алгоритм: векторные линии',
    kicker: 'Блок B',
    body: String.raw`
**Вход:** $\mathbf a = P\mathbf i + Q\mathbf j + R\mathbf k$, нужно семейство кривых, касательные которых параллельны $\mathbf a$.

## 1. Записать канонический вид

$$\frac{dx}{P}=\frac{dy}{Q}=\frac{dz}{R}.$$

Каждая кривая — решение **двух** независимых соотношений (две «первых интеграции»), например $F(x,y,z)=C_1$ и $G(x,y,z)=C_2$.

## 2. Зависимость от $z$

| Ситуация | Что делать |
|----------|------------|
| $R\equiv 0$ (поле в слоях $z=\mathrm{const}$) | Уравнение по $z$ вырождается: $\dfrac{dx}{P}=\dfrac{dy}{Q}$, линия лежит в плоскости $z=z_0$ |
| $P,Q$ не зависят от $z$, но $R\ne 0$ | Часто удобно взять $\dfrac{dx}{P}=\dfrac{dy}{Q}$ и отдельно $\dfrac{dy}{Q}=\dfrac{dz}{R}$ |
| Все три компоненты нетривиально зависят от $z$ | Искать пару дробей без лишних неизвестных; при необходимости параметризовать одну координату |

:::idea
Если после упрощения одна координата **не входит** в соотношение, это и есть вторая интеграла: «$z=C$» или «$x=C$».
:::

## 3. Выбор пары равных дробей

Из цепочки $\dfrac{dx}{P}=\dfrac{dy}{Q}=\dfrac{dz}{R}$ равны **любые две** соседние дроби. На практике:

1. Посмотреть, где знаменатели **короче** или сокращаются с числителем дифференциала.
2. При общем множителе в $P,Q,R$ **не сокращать** его до проверки **особых линий** (см. ниже).
3. Цель — прийти к виду $\dfrac{d(\text{что-то})}{\text{что-то}} = \mathrm{const}$ или к разделению переменных.

**Разделение переменных:** если получилось, например, $\dfrac{dx}{x}=-\dfrac{dy}{y}$, то $\ln|x|+\ln|y|=C_1$, то есть $xy=C$.

## 4. Особые линии ($P=0$ или $Q=0$ или $R=0$)

Точки, где $\mathbf a=\mathbf 0$, и целые кривые, где **обнуляется знаменатель** одной из дробей, могут не попасть в общее семейство после деления.

1. Отдельно решить $P=0$, $Q=0$, $R=0$ (как уравнения кривых/поверхностей).
2. Проверить, что вдоль этих множеств касательная всё же collinear с $\mathbf a$ (часто это прямая или ось).
3. Указать их **дополнительно** к $F=C$, $G=C$.

:::warn
Как в [варианте 2, задача 3](#dg-2-3): при $Q=-xy$ деление на $y$ даёт $xy=C$, но линия **$y=0$** ($x$ произвольно) тоже удовлетворяет системе — её записывают отдельно.
:::

## 5. Мини-пример (тот же тип, что на контрольной)

Поле $\mathbf a = y\,\mathbf i - x\,\mathbf j$ в плоскости $z=\mathrm{const}$ ($R=0$):

$$\frac{dx}{y}=\frac{dy}{-x}\quad\Rightarrow\quad x\,dx + y\,dy = 0\quad\Rightarrow\quad \frac{x^2+y^2}{2}=C.$$

Семейство — окружности с центром в начале; $z$ свободно (второй интеграл $z=C_2$).

**Плоское поле с $xy$** (логика как в варианте 2): из $\dfrac{dx}{y}=\dfrac{dy}{-xy}$ при $y\ne 0$ следует $\dfrac{dx}{1}=-\dfrac{dy}{x}$, откуда $xy=C$; плюс ветвь $y=0$.

## 6. Порядок на листе

1. Записать $\dfrac{dx}{P}=\dfrac{dy}{Q}=\dfrac{dz}{R}$.
2. Выбрать удобную пару, упростить (без неучтённого деления).
3. Интегрировать → первая связь $F(x,y,z)=C$.
4. Повторить для третьей координаты или выписать $z=C$, если $R=0$.
5. Перечислить особые линии.
6. **Проверка:** подставить параметризацию линии и убедиться, что $\mathbf r'(t)\parallel \mathbf a$.
`,
  },
  {
    id: 'dg-alg-flux',
    group: 'Алгоритмы',
    nav: 'Поток',
    title: 'Алгоритм: дивергенция и поток',
    kicker: 'Блок C',
    body: String.raw`
**Вход:** $\mathbf a=P\mathbf i+Q\mathbf j+R\mathbf k$, поверхность $S$ (открытая или замкнутая).

## $\operatorname{div}\mathbf a$ в точке vs формула Гауса

| Задача | Действие |
|--------|----------|
| «Найти $\operatorname{div}\mathbf a$ в $M_0$» | Только три частные производные и подстановка координат $M_0$; **интегралы не нужны** |
| «Поток через $S$» | Либо поверхностный $\displaystyle\iint_S \mathbf a\cdot\mathbf n\,dS$, либо (для **замкнутой** $S$) $\displaystyle\iiint_V \operatorname{div}\mathbf a\,dV$ |

:::note
$\operatorname{div}\mathbf a=0$ **в точке** не означает нулевой поток через произвольную открытую пластину: соленоидальность нужна **в объёме**, через который «трубится» поток, или нужен явный интеграл.
:::

## Эквивалентные формы потока

При согласованной ориентации (внешняя нормаль или заданный «верх» грани):

$$\iint_S \mathbf a\cdot \mathbf n\,dS = \iint_S P\,dy\,dz + Q\,dz\,dx + R\,dx\,dy.$$

**Как читать $P\,dy\,dz$:** проекция $S$ на плоскость $yz$, площадной элемент с учётом знака $n_x$ (аналогично $Q\,dz\,dx$ ↔ $n_y$, $R\,dx\,dy$ ↔ $n_z$).

:::idea
Для куска плоскости $z=\mathrm{const}$ с нормалью $\pm\mathbf k$ поток сводится к $\displaystyle\iint_D R(x,y,z_0)\,dx\,dy$ со знаком «верх» ($+\mathbf k$) или «низ» ($-\mathbf k$).
:::

## Ориентация $\mathbf n$ и знак

1. **Замкнутая** поверхность — почти всегда **внешняя** $\mathbf n$ (из объёма наружу).
2. **Открытая** грань — в условии: «острый угол с $Oz$», «нормаль вверх» → выписать явно $\mathbf n^0$, например для $z=f(x,y)$ вверх: $\mathbf n\parallel (-f_x,-f_y,1)$.
3. Смена $\mathbf n\mapsto -\mathbf n$ меняет поток на минус.

## Шаги по типовым $S$

### Сфера $x^2+y^2+z^2=R^2$ (замкнутая)

1. Вычислить $\operatorname{div}\mathbf a$.
2. Если в шаре $V$ дивергенция простая (константа, линейна по $x,y,z$) — **Гаус**: $\displaystyle\iiint_V \operatorname{div}\mathbf a\,dV$.
3. Центрально-симметричный объём; для $\operatorname{div}\mathbf a=k$ — $k\cdot \dfrac{4}{3}\pi R^3$.

### Полушарие $x^2+y^2+z^2\le R^2$, $z\ge 0$

1. Гаус по **полусферическому** объёму, если $\operatorname{div}$ проста внутри.
2. Иначе: $S = S_{\mathrm{крив}}+\text{диск }z=0$; на дне зафиксировать $\mathbf n$ (обычно вниз, $-\mathbf k$) и интегрировать $R\,dx\,dy$.

### Куб (или прямоугольный параллелепипед)

1. При многочленной $\operatorname{div}\mathbf a$ — **Гаус** по $[a,b]\times[c,d]\times[e,f]$ — тройной интеграл по постоянным пределам.
2. При очень громоздкой $\mathbf a$ — шесть граней по отдельности: на каждой грани одна компонента $\mathbf a\cdot\mathbf n$ ненулевая ($\mathbf n=\pm\mathbf i,\pm\mathbf j,\pm\mathbf k$).

### Кусок плоскости (треугольник в октанте, $z=0$ или $z=h$)

1. Параметризация $(x,y)$, $z=z_0$ или $z=z(x,y)$.
2. $\displaystyle\Pi = \iint_D \mathbf a\cdot\mathbf n\,dS = \pm\iint_D R\,dx\,dy$ (или проекция на $yz$/$xz$, если так задана нормаль).
3. Пределы из границы области (прямые $x=0$, $y=0$, $x+y=a$ и т.п.).

## Быстрая развилка на контрольной

1. $\operatorname{div}\mathbf a$ в точке? → три производные, стоп.
2. $S$ замкнута и $\operatorname{div}\mathbf a$ интегрируется внутри? → Гаус.
3. Иначе → параметризация + $\mathbf a\cdot\mathbf n$ или форма $P\,dy\,dz+\cdots$.

**Эталон:** $\mathbf a=\mathbf r$, $\operatorname{div}=3$, шар радиуса $R$ → поток $3\cdot \dfrac{4}{3}\pi R^3 = 4\pi R^3$ наружу.
`,
  },
  {
    id: 'dg-alg-stokes',
    group: 'Алгоритмы',
    nav: 'Циркуляция',
    title: 'Алгоритм: ротор и Стокс',
    kicker: 'Блок D',
    body: String.raw`
**Вход:** $\mathbf a=P\mathbf i+Q\mathbf j+R\mathbf k$, замкнутый контур $\Gamma$ (или кусочно-гладкий замкнутый).

## Ротор: развёрнутый определитель

$$\operatorname{rot}\mathbf a = \begin{vmatrix}\mathbf i&\mathbf j&\mathbf k\\ \partial/\partial x&\partial/\partial y&\partial/\partial z\\ P&Q&R\end{vmatrix}.$$

Раскрытие «по первой строке»:

$$\operatorname{rot}\mathbf a = \mathbf i\Bigl(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z}\Bigr) - \mathbf j\Bigl(\frac{\partial R}{\partial x}-\frac{\partial P}{\partial z}\Bigr) + \mathbf k\Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr).$$

| Компонента | Формула | Типичная ошибка |
|------------|---------|-----------------|
| $x$ | $\dfrac{\partial R}{\partial y}-\dfrac{\partial Q}{\partial z}$ | перепутать с $\dfrac{\partial Q}{\partial z}-\dfrac{\partial R}{\partial y}$ |
| $y$ | $\dfrac{\partial P}{\partial z}-\dfrac{\partial R}{\partial x}$ | **минус** перед столбцом $\mathbf j$ в определителе |
| $z$ | $\dfrac{\partial Q}{\partial x}-\dfrac{\partial P}{\partial y}$ | знак на $z$ |

:::warn
Минус у средней компоненты — следствие раскрытия определителя; при «запоминании тройки» лучше каждый раз пройти первую строку, чем учить наизусть без знака.
:::

## Прямой контур vs Стокс

| Прямой $\displaystyle\oint_\Gamma P\,dx+Q\,dy+R\,dz$ | Формула Стокса |
|------------------------------------------------------|----------------|
| Контур прост: окружность, отрезок по оси, мало параметров | $\operatorname{rot}\mathbf a$ прост на натянутой $S$ |
| Нужен только скалярный результат по параметру $t$ | Контур «кривой», а ротор — константа или одна компонента |
| Ротор громоздкий, а $\Gamma$ — прямоугольник в $z=0$ | Площадь $\times (\operatorname{rot}\mathbf a)_z$ |

:::idea
Если $\operatorname{rot}\mathbf a\equiv\mathbf 0$ **в односвязной области**, охватывающей $\Gamma$, то циркуляция $C=0$ **без интегрирования** — см. [вариант 2, задача 4](#dg-2-4).
:::

## Натянутая поверхность и $\mathbf n$

1. Выбрать $S$ с границей $\Gamma$ (часто круг/прямоугольник в $z=z_0$).
2. **Правило буравчика:** обход $\Gamma$ (например, против часовой в $xy$) ↔ $\mathbf n$ «вытянутого» буравчика.
3. Для плоскости $z=0$ и обхода против часовой обычно $\mathbf n=\mathbf k$.

$$\oint_\Gamma \mathbf a\cdot d\mathbf r = \iint_S (\operatorname{rot}\mathbf a)\cdot \mathbf n\,dS.$$

Если $(\operatorname{rot}\mathbf a)\cdot\mathbf n$ **постоянно** на $S$:

$$C = \bigl((\operatorname{rot}\mathbf a)\cdot\mathbf n\bigr)\,\operatorname{meas}(S).$$

## Плоскость $z=0$

### Окружность $x^2+y^2=R^2$, $\mathbf n=\mathbf k$

Площадь $\pi R^2$. Для $\mathbf a=-y\mathbf i+x\mathbf j$: $\operatorname{rot}\mathbf a=(0,0,2)$, $C=2\pi R^2$.

### Прямоугольник $0\le x\le a$, $0\le y\le b$

$$\oint_\Gamma P\,dx+\cdots = \iint\limits_{[0,a]\times[0,b]} \Bigl(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}\Bigr)dx\,dy$$

(частный случай Стокса; удобно, если $P,Q$ — многочлены).

## Порядок на листе

1. $\operatorname{rot}\mathbf a$ — определитель или таблица компонент.
2. Область односвязна и $\operatorname{rot}\mathbf a=\mathbf 0$? → $C=0$.
3. Иначе: оценить прямой параметрический интеграл vs площадь по Стоксу.
4. Для Стокса: $S$, $\mathbf n$, скалярное произведение с ротором, площадь.
5. **Проверка:** знак (обход и $\mathbf n$ согласованы).
`,
  },
  {
    id: 'dg-alg-potential',
    group: 'Алгоритмы',
    nav: 'Потенциал',
    title: 'Алгоритм: потенциальность и $u$',
    kicker: 'Блок E',
    body: String.raw`
**Вход:** $P,Q,R$ (или вопрос о работе поля по пути).

## 1. Критерий потенциальности (не путать с $\operatorname{div}$)

В **односвязной** области поле $\mathbf a$ потенциально $\Leftrightarrow$

$$\frac{\partial R}{\partial y}=\frac{\partial Q}{\partial z},\quad \frac{\partial P}{\partial z}=\frac{\partial R}{\partial x},\quad \frac{\partial Q}{\partial x}=\frac{\partial P}{\partial y}.$$

| Свойство | Условие | Следствие |
|----------|---------|-----------|
| Потенциальное | равенства смешанных производных | $\mathbf a=\operatorname{grad}u$, циркуляция по замкнутому контуру $0$ |
| Соленоидальное | $\operatorname{div}\mathbf a=0$ | поток через **замкнутую** $S$ равен $0$ (если дивергенция $0$ внутри) |
| Гармоническое | $\operatorname{rot}\mathbf a=0$ и $\operatorname{div}\mathbf a=0$ | потенциал $u$ удовлетворяет $\Delta u=0$ |

:::note
$\operatorname{div}\mathbf a=0$ **не** даёт потенциала: поле может быть соленоидальным, но не градиентным (нужны ещё равенства производных $P,Q,R$).
:::

## 2. Восстановление $u$ по $\mathbf a=\operatorname{grad}u$

1. $u(x,y,z)=\displaystyle\int P(x,y,z)\,dx + \varphi(y,z)$ (неизвестная $\varphi$).
2. Дифференцировать: $\dfrac{\partial u}{\partial y}=Q$ → найти $\dfrac{\partial\varphi}{\partial y}$; интегрировать по $y$, добавить $\psi(z)$.
3. $\dfrac{\partial u}{\partial z}=R$ → выразить $\psi'(z)$, интегрировать по $z$.
4. Константу можно зафиксировать подстановкой точки $M_0$: $u(M_0)=0$ или заданное значение.

## 3. Ломаная по осям (интеграл по пути)

Если $u$ уже найден:

$$\int_{M_1}^{M_2} P\,dx+Q\,dy+R\,dz = u(M_2)-u(M_1).$$

Если удобнее **сразу по пути**, классическая ломаная $M_1\to(x_2,y_1,z_1)\to(x_2,y_2,z_1)\to M_2$:

1. Отрезок параллелен $Ox$: $dy=dz=0$, вклад $\displaystyle\int_{x_1}^{x_2} P(x,y_1,z_1)\,dx$.
2. Далее вдоль $Oy$ при $x=x_2$, $z=z_1$: $\displaystyle\int_{y_1}^{y_2} Q(x_2,y,z_1)\,dy$.
3. Далее вдоль $Oz$: $\displaystyle\int_{z_1}^{z_2} R(x_2,y_2,z)\,dz$.

Сумма трёх отрезков равна $u(M_2)-u(M_1)$, если поле потенциально на этом «прямоугольнике».

:::idea
Ломаную используют и как **проверку** после нахождения $u$ через $\int P\,dx$: подставить концы и сравнить с разностью потенциалов.
:::

## 4. Гармоника и Лаплас (кратко)

Если $\mathbf a=\operatorname{grad}u$ и $\operatorname{div}\mathbf a=0$, то $\Delta u=0$. На контрольной часто просят **проверить** $\Delta u=0$ для данного $u$ (подставить вторые производные) или назвать потенциал для поля вида $k\mathbf r/r^3$ вне начала — там $\varphi=-k/r$, $\Delta\varphi=0$ при $r\ne 0$.

Подробнее тождества — [страница «Потенциал»](#dg-potential).

## Порядок на листе

1. Три равенства смешанных производных → да/нет.
2. Если да: $u$ через интеграл по $x$ + $\varphi(y,z)$, или ломаная от $M_0$ до $M$.
3. Работа / интеграл: разность $u$ в концах.
4. Если в задаче «соленоидально» — отдельно $\dfrac{\partial P}{\partial x}+\dfrac{\partial Q}{\partial y}+\dfrac{\partial R}{\partial z}$.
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