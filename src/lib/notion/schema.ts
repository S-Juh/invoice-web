import 'server-only'
import type { PageObjectResponse } from '@notionhq/client'

/**
 * 노션 워크스페이스에 실제로 만들어진 property는 영문이 아닌 한글명이다.
 * (CSV export로 확인, docs/PRD.md의 영문 초안과 다름)
 */
export const INVOICE_PROPERTIES = {
  quoteNumber: '제목 (Title)',
  clientName: '클라이언트명',
  issueDate: '발행일',
  validUntil: '유효기간',
  items: '견적 항목',
  subtotal: '공급가액',
  vat: '부가세',
  total: '총액',
  memo: '비고',
  status: '상태',
} as const

export const ITEM_PROPERTIES = {
  name: '항목명',
  description: '설명',
  quantity: '수량',
  unitPrice: '단가',
  amount: '금액',
} as const

export const VIEW_LOG_PROPERTIES = {
  title: '제목',
  viewedAt: '조회일시',
  quote: '소속 견적서',
} as const

type PageProperties = PageObjectResponse['properties']
type PageProperty = PageProperties[string]

function getProperty(properties: PageProperties, key: string): PageProperty {
  const property = properties[key]
  if (!property) {
    throw new Error(`노션 property를 찾을 수 없습니다: ${key}`)
  }
  return property
}

export function getTitleText(properties: PageProperties, key: string): string {
  const property = getProperty(properties, key)
  if (property.type !== 'title') {
    throw new Error(
      `property "${key}"는 title 타입이 아닙니다: ${property.type}`
    )
  }
  return property.title.map(item => item.plain_text).join('')
}

export function getRichText(properties: PageProperties, key: string): string {
  const property = getProperty(properties, key)
  if (property.type !== 'rich_text') {
    throw new Error(
      `property "${key}"는 rich_text 타입이 아닙니다: ${property.type}`
    )
  }
  return property.rich_text.map(item => item.plain_text).join('')
}

export function getOptionalRichText(
  properties: PageProperties,
  key: string
): string | null {
  const text = getRichText(properties, key)
  return text.length > 0 ? text : null
}

export function getPlainNumber(
  properties: PageProperties,
  key: string
): number {
  const property = getProperty(properties, key)
  if (property.type !== 'number') {
    throw new Error(
      `property "${key}"는 number 타입이 아닙니다: ${property.type}`
    )
  }
  if (property.number === null) {
    throw new Error(`property "${key}" 값이 비어있습니다`)
  }
  return property.number
}

export function getNumberFromFormula(
  properties: PageProperties,
  key: string
): number {
  const property = getProperty(properties, key)
  if (property.type !== 'formula') {
    throw new Error(
      `property "${key}"는 formula 타입이 아닙니다: ${property.type}`
    )
  }
  if (property.formula.type !== 'number') {
    throw new Error(
      `property "${key}"의 formula 결과가 number 타입이 아닙니다: ${property.formula.type}`
    )
  }
  if (property.formula.number === null) {
    throw new Error(`property "${key}" formula 값이 비어있습니다`)
  }
  return property.formula.number
}

export function getNumberFromRollup(
  properties: PageProperties,
  key: string
): number {
  const property = getProperty(properties, key)
  if (property.type !== 'rollup') {
    throw new Error(
      `property "${key}"는 rollup 타입이 아닙니다: ${property.type}`
    )
  }
  if (property.rollup.type !== 'number') {
    throw new Error(
      `property "${key}"의 rollup 결과가 number 타입이 아닙니다: ${property.rollup.type}`
    )
  }
  if (property.rollup.number === null) {
    throw new Error(`property "${key}" rollup 값이 비어있습니다`)
  }
  return property.rollup.number
}

export function getSelectName(properties: PageProperties, key: string): string {
  const property = getProperty(properties, key)
  if (property.type !== 'select') {
    throw new Error(
      `property "${key}"는 select 타입이 아닙니다: ${property.type}`
    )
  }
  if (property.select === null) {
    throw new Error(`property "${key}" 값이 비어있습니다`)
  }
  return property.select.name
}

export function getDateStart(properties: PageProperties, key: string): string {
  const property = getProperty(properties, key)
  if (property.type !== 'date') {
    throw new Error(
      `property "${key}"는 date 타입이 아닙니다: ${property.type}`
    )
  }
  if (property.date === null) {
    throw new Error(`property "${key}" 값이 비어있습니다`)
  }
  return property.date.start
}

export function getRelationIds(
  properties: PageProperties,
  key: string
): string[] {
  const property = getProperty(properties, key)
  if (property.type !== 'relation') {
    throw new Error(
      `property "${key}"는 relation 타입이 아닙니다: ${property.type}`
    )
  }
  return property.relation.map(item => item.id)
}
