import 'server-only'
import { cache } from 'react'
import {
  APIErrorCode,
  extractNotionId,
  isFullPage,
  isNotionClientError,
} from '@notionhq/client'
import type { PageObjectResponse } from '@notionhq/client'
import { notion } from '@/lib/notion/client'
import { env } from '@/lib/env'
import {
  INVOICE_PROPERTIES,
  ITEM_PROPERTIES,
  getDateStart,
  getNumberFromFormula,
  getNumberFromRollup,
  getOptionalRichText,
  getPlainNumber,
  getRelationIds,
  getRichText,
  getSelectName,
  getTitleText,
} from '@/lib/notion/schema'
import { SUPPLIER_INFO } from '@/lib/supplier-info'
import type { Quote, QuoteItem, QuoteStatus, QuoteSummary } from '@/types/quote'

const QUOTE_STATUSES: readonly QuoteStatus[] = ['초안', '발행됨', '만료']

function isQuoteStatus(value: string): value is QuoteStatus {
  return (QUOTE_STATUSES as readonly string[]).includes(value)
}

// 유효기간(validUntil)이 오늘(자정 기준)보다 과거인지 확인한다
function isExpired(validUntil: string): boolean {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return new Date(validUntil) < today
}

// 견적서 페이지가 실제 Invoices DB 소속인지 확인한다 (다른 워크스페이스 페이지가 slug로 들어오는 것을 방지)
// database_id는 extractNotionId로 정규화 후 비교한다 (.env에 대시 없이 입력돼도 안전하게 비교하기 위함)
function isInvoicePage(page: PageObjectResponse): boolean {
  return (
    page.parent.type === 'data_source_id' &&
    page.parent.database_id === extractNotionId(env.NOTION_DATABASE_ID)
  )
}

async function fetchQuoteItem(pageId: string): Promise<QuoteItem> {
  const page = await notion.pages.retrieve({ page_id: pageId })
  if (!isFullPage(page)) {
    throw new Error(`견적 항목 페이지를 불러올 수 없습니다: ${pageId}`)
  }

  const { properties } = page
  return {
    id: page.id,
    name: getTitleText(properties, ITEM_PROPERTIES.name),
    description: getOptionalRichText(properties, ITEM_PROPERTIES.description),
    quantity: getPlainNumber(properties, ITEM_PROPERTIES.quantity),
    unitPrice: getPlainNumber(properties, ITEM_PROPERTIES.unitPrice),
    amount: getNumberFromFormula(properties, ITEM_PROPERTIES.amount),
  }
}

function mapPageToQuote(page: PageObjectResponse, items: QuoteItem[]): Quote {
  const { properties } = page
  const status = getSelectName(properties, INVOICE_PROPERTIES.status)
  if (!isQuoteStatus(status)) {
    throw new Error(`알 수 없는 견적서 상태입니다: ${status}`)
  }

  return {
    id: page.id,
    quoteNumber: getTitleText(properties, INVOICE_PROPERTIES.quoteNumber),
    clientName: getRichText(properties, INVOICE_PROPERTIES.clientName),
    supplierInfo: SUPPLIER_INFO,
    issueDate: getDateStart(properties, INVOICE_PROPERTIES.issueDate),
    validUntil: getDateStart(properties, INVOICE_PROPERTIES.validUntil),
    items,
    subtotal: getNumberFromRollup(properties, INVOICE_PROPERTIES.subtotal),
    vat: getNumberFromFormula(properties, INVOICE_PROPERTIES.vat),
    total: getNumberFromFormula(properties, INVOICE_PROPERTIES.total),
    memo: getOptionalRichText(properties, INVOICE_PROPERTIES.memo),
    status,
  }
}

function mapPageToQuoteSummary(page: PageObjectResponse): QuoteSummary {
  const { properties } = page
  const status = getSelectName(properties, INVOICE_PROPERTIES.status)
  if (!isQuoteStatus(status)) {
    throw new Error(`알 수 없는 견적서 상태입니다: ${status}`)
  }

  return {
    id: page.id,
    quoteNumber: getTitleText(properties, INVOICE_PROPERTIES.quoteNumber),
    clientName: getRichText(properties, INVOICE_PROPERTIES.clientName),
    issueDate: getDateStart(properties, INVOICE_PROPERTIES.issueDate),
    status,
  }
}

/**
 * 견적서 목록을 요약 정보로 조회한다 (내부 관리 화면용, 견적 항목은 포함하지 않음).
 * 클라이언트 공개 링크(getQuoteBySlug)와 달리 만료 여부로 걸러내지 않는다.
 */
export async function getQuotes(): Promise<QuoteSummary[]> {
  const response = await notion.dataSources.query({
    data_source_id: env.NOTION_INVOICE_DATA_SOURCE_ID,
    sorts: [
      { property: INVOICE_PROPERTIES.issueDate, direction: 'descending' },
    ],
  })

  return response.results.filter(isFullPage).map(mapPageToQuoteSummary)
}

/**
 * slug(Notion Page ID)로 견적서 1건을 조회한다.
 *
 * 반환값 규약:
 * - `null`: slug 형식 불량, 페이지 없음, 다른 DB 소속, 유효기간 만료 등 "유효하지 않은 링크"로 취급해야 하는 모든 경우
 *   (다른 견적서의 존재 여부가 노출되지 않도록 원인을 구분하지 않고 통합한다)
 * - throw: property 스키마 불일치, 인증/네트워크 오류 등 실제 장애 — 호출부에서 error.tsx로 처리한다
 */
export const getQuoteBySlug = cache(async function getQuoteBySlug(
  slug: string
): Promise<Quote | null> {
  const pageId = extractNotionId(slug)
  if (!pageId) {
    return null
  }

  let page
  try {
    page = await notion.pages.retrieve({ page_id: pageId })
  } catch (error) {
    if (
      isNotionClientError(error) &&
      (error.code === APIErrorCode.ObjectNotFound ||
        error.code === APIErrorCode.ValidationError)
    ) {
      return null
    }
    throw error
  }

  if (!isFullPage(page) || !isInvoicePage(page)) {
    return null
  }

  const itemIds = getRelationIds(page.properties, INVOICE_PROPERTIES.items)
  const items = await Promise.all(itemIds.map(fetchQuoteItem))

  const quote = mapPageToQuote(page, items)
  if (isExpired(quote.validUntil)) {
    return null
  }

  return quote
})
