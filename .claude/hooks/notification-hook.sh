#!/bin/bash
# Claude Code Notification 훅 - 권한 요청 및 사용자 입력 대기 알림
#
# 이 스크립트는 Claude Code가 Notification 이벤트를 발생시킬 때 실행됩니다.
# 주로 권한 요청이나 사용자 입력 대기 상황에서 Slack 알림을 보냅니다.

# .env 파일에서 Slack 웹훅 URL 로드
if [ -f "$CLAUDE_PROJECT_DIR/.env" ]; then
    source "$CLAUDE_PROJECT_DIR/.env"
else
    echo "오류: .env 파일을 찾을 수 없습니다: $CLAUDE_PROJECT_DIR/.env" >&2
    exit 1
fi

# Slack 웹훅 URL 확인
if [ -z "$SLACK_WEBHOOK_URL" ]; then
    echo "오류: SLACK_WEBHOOK_URL이 설정되지 않았습니다." >&2
    exit 1
fi

# JSON 입력에서 메시지 추출 (있는 경우)
MESSAGE=$(jq -r '.message')

# 프로젝트명 추출
PROJECT_NAME=$(basename "$CLAUDE_PROJECT_DIR")

# 현재 시간
TIMESTAMP=$(date '+%Y-%m-%d %H:%M:%S')

# 디버깅을 위한 변수 출력 (stderr로 출력)
echo "DEBUG: MESSAGE = '$MESSAGE'" >&2
echo "DEBUG: PROJECT_NAME = '$PROJECT_NAME'" >&2
echo "DEBUG: TIMESTAMP = '$TIMESTAMP'" >&2

# JSON payload 생성 (jq로 이스케이프 처리 + UTF-8 인코딩 보장)
PAYLOAD_FILE=$(mktemp)
jq -n \
  --arg project "$PROJECT_NAME" \
  --arg status "$MESSAGE" \
  --arg time "$TIMESTAMP" \
  '{channel: "#claude-code", username: "Claude Code", icon_emoji: ":bell:",
    text: "🔔 권한 요청 알림\n\n프로젝트: \($project)\n상태: \($status)\n시간: \($time)\n\nClaude Code에서 알림이 도착했습니다."}' \
  > "$PAYLOAD_FILE"

# Slack으로 알림 전송
# 주의: payload를 커맨드라인 인자(--data-urlencode)로 넘기면 Git Bash -> 네이티브 curl.exe
# 프로세스 생성 과정에서 UTF-8 -> 시스템 코드페이지 변환이 일어나 한글이 깨진다.
# 파일로 전달(--data-binary @file)하면 curl이 바이트를 그대로 읽어 보내므로 이 문제를 피할 수 있다.
curl -X POST \
  -H "Content-Type: application/json; charset=utf-8" \
  --data-binary "@$PAYLOAD_FILE" \
  "$SLACK_WEBHOOK_URL" > /dev/null 2>&1
STATUS=$?
rm -f "$PAYLOAD_FILE"

# 성공 여부 확인
if [ $STATUS -eq 0 ]; then
    echo "Slack 알림이 성공적으로 전송되었습니다." >&2
else
    echo "Slack 알림 전송에 실패했습니다." >&2
    exit 1
fi