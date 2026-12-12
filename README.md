# 🌐 릴라 · 뮤즈 AI 회의실

주제 하나만 던지면 **릴라(Pickle)** 와 **뮤즈(Meta Muse)** 가 4~8턴 동안 서로 부딪히며 회의하고,
결론 · 3단계 실행 로드맵 · 체크포인트까지 뽑아 주는 웹앱입니다.

- 🖥 폰 · PC 어디서나 접속 (GitHub Pages, 비용 0원)
- 🎛 4턴 / 6턴 / 8턴 선택
- 🎉 회의가 끝나면 결론 팝업 알림
- 📋 회의록 복사 · 마크다운 저장
- 🧠 실제 피클·뮤즈에 붙여 넣는 프롬프트 가이드 내장
- 🗂 지난 회의는 브라우저에 자동 저장

## 주소

- 앱: https://hongyangkyu-sys.github.io/lila-muse-meeting-room/
- 저장소: https://github.com/hongyangkyu-sys/lila-muse-meeting-room

## 쓰는 법

1. 회의 주제를 입력하거나 추천 칩을 누릅니다.
2. 턴 수(4 / 6 / 8)를 고르고 **회의 시작**.
3. 두 캐릭터가 번갈아 발언하는 것을 봅니다. (건너뛰기로 바로 결론 가능)
4. 끝나면 뜨는 팝업에서 결론·로드맵·조언을 확인하고 **회의록 복사** 또는 **마크다운 저장**.

## 캐릭터

| | 역할 | 색 | 관점 |
|---|---|---|---|
| 릴라 (Pickle) | 실행 담당 | 민트 | 현실성, 비용·시간, 지표 검증, 조건부 수용 |
| 뮤즈 (Meta Muse) | 전략 담당 | 인디고 | 트렌드, 포지셔닝, 확장 구조, 왜 지금인가 |

## 파일 구조

```
index.html            화면
style.css             스타일 (글래스모피즘 · 반응형 · 다크)
app.js                토론 시나리오 엔진 + UI 로직
assets/icon.svg       앱 아이콘
manifest.webmanifest  홈 화면 추가용 매니페스트
```

## 동작 방식

`app.js` 의 `DOMAINS` 가 주제 키워드를 읽어 도메인(블로그·투자·전자책·커머스·영상·앱·마케팅·커리어·건강·여행·학습·부동산·절약·AI 등)을 고르고,
`LINES` 의 턴별 발언 템플릿에 그 도메인의 지표·비용·리스크·기회를 끼워 넣어 대사를 만듭니다.
같은 주제는 항상 같은 회의가 나오도록 해시 시드로 문장 변형을 고정했습니다.

> ⚠️ 이 앱은 **외부 AI API를 호출하지 않습니다.** 회의 내용은 내장 시나리오 엔진이 만드는 시뮬레이션이고,
> 숫자와 기간은 계획용 추정치입니다. 실제 결정 전에는 한 번 더 확인하세요.
> 실제 AI와 회의하려면 앱의 **프롬프트 가이드**를 복사해 피클·뮤즈에 붙여 넣으면 됩니다.

## 수정하기

```bash
git clone https://github.com/hongyangkyu-sys/lila-muse-meeting-room.git
cd lila-muse-meeting-room
# index.html / style.css / app.js 수정
git add -A && git commit -m "update" && git push
```

`main` 브랜치에 푸시하면 GitHub Pages가 1분 안에 자동 반영합니다.
