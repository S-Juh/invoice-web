export type QuoteStatus = '초안' | '발행됨' | '만료'

export interface SupplierInfo {
  companyName: string
  businessRegistrationNumber: string
  contact: string
}

export interface QuoteItem {
  id: string
  name: string
  description: string | null
  quantity: number
  unitPrice: number
  amount: number
}

/** 목록 화면용 경량 요약 정보. 견적 항목(items)은 포함하지 않는다. */
export interface QuoteSummary {
  id: string
  quoteNumber: string
  clientName: string
  issueDate: string
  status: QuoteStatus
}

export interface Quote {
  /** Notion Page ID. 별도 slug 없이 이 값을 그대로 공개 URL 식별자로 사용한다. */
  id: string
  quoteNumber: string
  clientName: string
  supplierInfo: SupplierInfo
  issueDate: string
  validUntil: string
  items: QuoteItem[]
  subtotal: number
  vat: number
  total: number
  memo: string | null
  status: QuoteStatus
}
