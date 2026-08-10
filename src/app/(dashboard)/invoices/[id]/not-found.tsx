import { QuoteAlert } from '@/components/quotes/quote-alert'

export default function InvoiceNotFound() {
  return (
    <QuoteAlert
      variant="destructive"
      title="견적서를 찾을 수 없습니다"
      description="요청하신 견적서가 존재하지 않거나 유효기간이 만료되었을 수 있습니다."
    />
  )
}
