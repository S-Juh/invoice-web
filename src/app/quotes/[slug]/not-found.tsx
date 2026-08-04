import { QuoteAlert } from '@/components/quotes/quote-alert'

export default function QuoteNotFound() {
  return (
    <QuoteAlert
      variant="destructive"
      title="견적서를 찾을 수 없습니다"
      description="요청하신 링크가 유효하지 않거나 만료되었을 수 있습니다."
    />
  )
}
