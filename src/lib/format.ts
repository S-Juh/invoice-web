const currencyFormatter = new Intl.NumberFormat('ko-KR', {
  maximumFractionDigits: 0,
})

export function formatCurrency(amount: number): string {
  return `${currencyFormatter.format(amount)}원`
}

// 노션 날짜 속성이 "YYYY-MM-DD" 형식이라 new Date()로 파싱하면 서버(UTC)/클라이언트(KST)
// 타임존 차이로 하루가 밀릴 수 있어, 문자열을 직접 잘라 재조립한다.
export function formatDate(dateString: string): string {
  const [year, month, day] = dateString.slice(0, 10).split('-')
  return `${year}.${month}.${day}`
}

// 조회 로그의 조회일시는 시각(offset) 포함 ISO 문자열이라 new Date()로 안전하게 파싱 가능하다.
const dateTimeFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export function formatDateTime(dateString: string): string {
  return dateTimeFormatter.format(new Date(dateString))
}
