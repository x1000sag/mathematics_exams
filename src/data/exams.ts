import type { Page } from '../types'
import { guidePages } from './guide'
import { variant1 } from './v1'
import { variant2 } from './v2'
import { variant3 } from './v3'
import { variant4 } from './v4'
import { probGuidePages } from './prob/guide'
import { probVariant1 } from './prob/pt-v1'
import { probVariant2 } from './prob/pt-v2'
import { probVariant3 } from './prob/pt-v3'
import { probVariant4 } from './prob/pt-v4'
import { dbGuidePages } from './db/guide'
import { dbVariant1 } from './db/db-v1'
import { dbVariant2 } from './db/db-v2'
import { dbVariant3 } from './db/db-v3'
import { dbVariant4 } from './db/db-v4'
import { dgGuidePages } from './dg/guide'
import { dgVariant1 } from './dg/dg-v1'
import { dgVariant2 } from './dg/dg-v2'
import { dgVariant3 } from './dg/dg-v3'
import { dgVariant4 } from './dg/dg-v4'

export type Exam = {
  id: string
  brandKicker: string
  brandTitle: string
  brandSubtitle: string
  groups: string[]
  pages: Page[]
}

const integralsPages: Page[] = [...guidePages, ...variant1, ...variant2, ...variant3, ...variant4]

const integralsGroups = ['Подготовка', 'Шпаргалка', 'Алгоритмы', 'Демо', 'Вариант 2', 'Вариант 3', 'Вариант 4']

const probGroups = [
  'Подготовка',
  'Шпаргалка',
  'Алгоритмы',
  'Вариант 1',
  'Вариант 2',
  'Вариант 3',
  'Вариант 4',
]

const probPages: Page[] = [
  ...probGuidePages,
  ...probVariant1,
  ...probVariant2,
  ...probVariant3,
  ...probVariant4,
]

const dbGroups = ['Подготовка', 'Шпаргалка', 'Вариант 1', 'Вариант 2', 'Вариант 3', 'Вариант 4']

const dbPages: Page[] = [
  ...dbGuidePages,
  ...dbVariant1,
  ...dbVariant2,
  ...dbVariant3,
  ...dbVariant4,
]

const dgGroups = [
  'Подготовка',
  'Шпаргалка',
  'Алгоритмы',
  'Вариант 1',
  'Вариант 2',
  'Вариант 3',
  'Вариант 4',
]

const dgPages: Page[] = [
  ...dgGuidePages,
  ...dgVariant1,
  ...dgVariant2,
  ...dgVariant3,
  ...dgVariant4,
]

const examTabLabels: Record<string, string> = {
  integrals: 'Интегралы',
  prob: 'Теорвер',
  db: 'Рубеж БД',
  dg: 'ДГ',
}

export function examTabLabel(id: string): string {
  return examTabLabels[id] ?? id
}

export const exams: Exam[] = [
  {
    id: 'integrals',
    brandKicker: 'К переписыванию',
    brandTitle: 'Криволинейные и поверхностные интегралы',
    brandSubtitle: 'Демо, три варианта контрольной, формулы и ловушки.',
    groups: integralsGroups,
    pages: integralsPages,
  },
  {
    id: 'prob',
    brandKicker: 'К переписыванию',
    brandTitle: 'Теория вероятностей',
    brandSubtitle: 'Абсолютно непрерывные СВ, стандартные распределения, преобразования.',
    groups: probGroups,
    pages: probPages,
  },
  {
    id: 'db',
    brandKicker: 'К рубежу',
    brandTitle: 'Базы данных',
    brandSubtitle: 'Лекции 7–11: производительность, ACID, безопасность, РСУБД, NoSQL/CAP.',
    groups: dbGroups,
    pages: dbPages,
  },
  {
    id: 'dg',
    brandKicker: 'К переписыванию',
    brandTitle: 'Теория поля и векторный анализ',
    brandSubtitle: 'Градиент, поток, ротор, циркуляция, потенциал — четыре варианта по практикуму ДГ.',
    groups: dgGroups,
    pages: dgPages,
  },
]

export function examById(id: string): Exam {
  return exams.find((exam) => exam.id === id) ?? exams[0]
}