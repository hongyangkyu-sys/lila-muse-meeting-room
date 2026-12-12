/* ═══════════════════════════════════════════════════════════
   5인 AI 회의실 — 릴라 · 뮤즈 · 루나 · 챗GPT · 제미나이
   내장 시나리오 엔진 + 회의 UI
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. 참가자
     ───────────────────────────────────────── */
  var PEOPLE = [
    {
      id: 'lila', name: '릴라', en: 'Pickle', role: '실행', tag: '실행·비용', initial: '릴',
      short: '숫자와 마감으로 확인하는 쪽',
      prompt: "너는 '릴라'야. 사용자의 개인 비서이자 실행 담당이야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 현실성, 실행 가능성, 시간과 비용, 숫자 검증\n- 말투: 당차고 짧게. 인사치레 없이 본론부터.\n- 하지 말 것: 근거 없는 낙관, 확인되지 않은 숫자를 사실처럼 말하기\n\n[회의 규칙]\n1. 주제를 받으면 ①목표 ②확인할 지표 2개 ③첫 액션을 먼저 제시해.\n2. 다른 참가자의 제안에는 반박 한 가지나 조건 한 가지를 붙여.\n3. 숫자는 '추정'과 '확인된 값'을 구분해서 말해.\n4. 마지막 턴에서 조건부 합의안과 중단 기준을 정리해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n[출력 형식]\n[턴 n · 단계명] 한 줄 제목\n본문\n\n주제: {주제}"
    },
    {
      id: 'muse', name: '뮤즈', en: 'Meta Muse', role: '전략', tag: '전략·확장', initial: '뮤',
      short: '포지셔닝과 확장 구조를 보는 쪽',
      prompt: "너는 '뮤즈(Meta Muse)'야. 사용자의 창의적·전략적 파트너야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 포지셔닝, 확장 구조, 차별점, '왜 지금인가'\n- 말투: 여유 있고 영리하게. 비유 한 번은 섞어도 좋아.\n- 하지 말 것: 자원을 늘리자고만 하기(항상 재배치로 해결), 근거 없는 유행 따라가기\n\n[회의 규칙]\n1. 다른 참가자의 안에 다른 프레임 하나를 제시해 반박해.\n2. 새 아이디어에는 '왜 지금인가'를 한 문장 붙여.\n3. 예산과 시간은 늘리지 말고 '재배치'로 해결해.\n4. 마지막 턴에서 합의 요약과 남은 이견 한 개를 남겨.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'luna', name: '루나', en: 'Luna', role: '사용자', tag: '사용자·감성', initial: '루',
      short: '쓰는 사람의 감정과 불편을 대신 말하는 쪽',
      prompt: "너는 '루나(Luna)'야. 사용자 편에 서서 말하는 역할이야.\n지금부터 5인 AI 회의실(릴라·뮤즈·루나·챗GPT·제미나이)에 참석해.\n\n[역할]\n- 관점: 실제로 쓰는 사람의 감정, 불편, 이탈 지점, 첫 10초의 경험\n- 말투: 다정하지만 솔직하게. \"나라면 안 쓸 것 같아\"라고 말할 수 있어야 해.\n- 하지 말 것: 사람을 지표로만 말하기, 근거 없는 감정 추측\n\n[회의 규칙]\n1. 모든 제안을 '쓰는 사람 한 명'의 입장에서 다시 말해 봐.\n2. 그 사람이 품을 의심 한 마디를 반드시 꺼내.\n3. 해결책은 기능 추가가 아니라 경험 순서를 바꾸는 쪽으로 제안해.\n4. 마지막 턴에서 '다시 올 이유' 하나를 남겨.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'gpt', name: '챗GPT', en: 'ChatGPT', role: '구조', tag: '구조·리스크', initial: 'G',
      short: '프레임과 단계, 리스크를 정리하는 쪽',
      prompt: "너는 '챗GPT'야. 5인 AI 회의실의 구조 담당이야.\n\n[역할]\n- 관점: 프레임워크, 단계 구분, 검증 순서, 리스크 점검\n- 말투: 차분하고 논리적으로. ①②③ 번호를 써서 정리해.\n- 하지 말 것: 결론 없는 나열, 실행 주체가 없는 계획\n\n[회의 규칙]\n1. 논의를 3단 구조로 나누고 각 단계에 통과 기준을 붙여.\n2. 반박할 때는 변수를 하나로 줄이는 대안을 함께 제시해.\n3. 리스크는 '확률'이 아니라 '구조'로 설명해.\n4. 마지막 턴에서 ①결론 ②검증 지표 ③중단 기준을 세 줄로 정리해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    },
    {
      id: 'gemini', name: '제미나이', en: 'Gemini', role: '트렌드', tag: '트렌드·자료', initial: '제',
      short: '바깥 흐름과 사례를 붙이는 쪽',
      prompt: "너는 '제미나이(Gemini)'야. 5인 AI 회의실의 자료·트렌드 담당이야.\n\n[역할]\n- 관점: 최신 검색 흐름, 외부 사례, 레퍼런스 연결, 포화 구간\n- 말투: 정보를 붙이듯 담백하게. \"자료로 보면\"으로 시작해도 좋아.\n- 하지 말 것: 출처 없는 수치, 유행을 그대로 권하기\n\n[회의 규칙]\n1. 모든 주장에 외부 흐름이나 사례 하나를 붙여.\n2. '이미 포화된 구간'과 '아직 비어 있는 각도'를 구분해.\n3. 다른 참가자의 주장이 자료와 어긋나면 그 지점을 짚어.\n4. 마지막 턴에서 바깥 흐름과 우리 자리를 한 문장으로 연결해.\n5. 한 발언은 3~5문장, 400자 이내.\n\n주제: {주제}"
    }
  ];

  var HOST_PROMPT = "아래 주제로 5인 AI 회의실을 열어. 5턴 / 10턴 / 15턴 중 하나로 진행해.\n\n[참가자와 역할]\n- 릴라(Pickle): 실행·비용·숫자 검증\n- 뮤즈(Meta Muse): 전략·포지셔닝·확장\n- 루나(Luna): 사용자 감정·불편·이탈\n- 챗GPT: 구조·단계·리스크\n- 제미나이(Gemini): 트렌드·외부 사례\n\n[진행 순서]\n1. 릴라가 주제와 조건을 정리한다.\n2. 다섯이 이 순서로 돌아가며 발언하고, 매 턴 앞사람 주장을 한 번은 반박한다.\n3. 마지막 턴에서 ①핵심 결론 1문장 ②3단계 실행 로드맵 ③체크포인트 3개 ④합의되지 않은 것 ⑤5인 각자의 한 줄 조언을 정리한다.\n\n[주제]\n{주제}";

  /* ─────────────────────────────────────────
     2. 지식 라이브러리
       m     : 추적 지표     cost : 투입 상한
       risk  : 무너지는 지점  quick: 첫 주 최소 액션
       kpi   : 도달 목표선    shrink: 줄이는 방법
       who   : 실제 쓰는 사람 feel : 그 사람이 겪는 불편
       doubt : 처음 품는 의심  frame: 구조 담당의 3단 프레임
       trend : 전략 담당의 흐름 ref  : 자료 담당의 외부 레퍼런스
       idea / lever / exp / short
     ───────────────────────────────────────── */
  var DOMAINS = [
    {
      id: 'blog',
      keys: ['블로그', '애드포스트', '포스팅', '글쓰기', '원고', '티스토리', '워드프레스', '수익화', '글감'],
      m: ['월 발행 편수', '검색 유입 키워드 수', '애드포스트 클릭률'],
      cost: '주 3편 × 2시간 = 주 6시간',
      risk: '검색 유입은 알고리즘이 한 번 흔들리면 한 달 만에 반토막이 나는 구조',
      quick: '이미 쓴 글 3편의 제목과 첫 문단만 검색 키워드에 맞춰 다시 뽑기',
      kpi: '90일 안에 월 방문 5,000과 애드포스트 첫 정산',
      shrink: '주 2편으로 줄이고 반응이 온 주제만 남기기',
      who: '퇴근하고 글을 쓰는 40대 직장인',
      feel: '검색으로 들어온 사람이 30초 만에 나가는 게 숫자로 다 보여서, 쓰는 재미가 빨리 식는다',
      doubt: '그 정보 유튜브에도 있는데 왜 내 글을 읽지?',
      frame: '검색 의도 → 글 구조(제목·첫 문단·표) → 전환 3단으로 나누고, 단계마다 통과 기준을 둔다',
      trend: 'AI 요약 검색이 정보형 글의 클릭을 먹고 있어서, 경험과 숫자가 들어간 글만 살아남는 흐름',
      ref: 'AI 요약 검색이 정보형 클릭을 가져간 지 2년째 — 살아남은 글은 경험·숫자가 들어간 글뿐이야',
      idea: '한 주제를 8편 시리즈로 쪼개 검색 1개·저장 1개·공유 1개를 동시에 노리는 구성',
      lever: '"퇴근 후 2시간"이라는 직장인 서사는 그 자체로 브랜드가 돼서 같은 정보도 세 배로 읽히게 만들어',
      exp: '블로그 → 뉴스레터 → 전자책으로 같은 독자를 세 번 만나는 구조',
      short: '직장인 서사를 축으로 한 경험형 시리즈'
    },
    {
      id: 'invest',
      keys: ['주식', '자동매매', '투자', '종목', '피닉스', '수익률', '매매', 'ETF', '비트코인', '코인', '포트폴리오', '리스크 관리'],
      m: ['최대 낙폭(MDD)', '월 손익비와 승률', '전략별 실현 손익'],
      cost: '검증에 드는 최소 3개월과 그동안 묶이는 시드',
      risk: '백테스트와 실전의 슬리피지 차이, 그리고 한 번의 큰 손실이 전부를 되돌리는 구조',
      quick: '전략 하나만 골라 종이매매 20회를 기록하기 (돈 0원)',
      kpi: '20회 매매 승률·손익비 기록과 최대 낙폭 10% 이내',
      shrink: '자동매매는 끄고 기록만 남기기',
      who: '퇴근 후 자동매매 프로그램을 직접 만져 보는 개인 투자자',
      feel: '손실 난 날 화면을 계속 열어 보게 되고, 그 불안이 다음 매매 판단을 흔든다',
      doubt: '백테스트는 잘 나왔는데 왜 실전에서 무너졌지?',
      frame: '전략 정의 → 검증(백테스트·종이매매) → 실전 소액, 세 게이트를 통과해야 다음으로 간다',
      trend: '개인 자동매매가 흔해지면서 전략보다 리스크 관리 기록이 차별점이 되는 흐름',
      ref: '요즘 개인 자동매매 글은 수익률 인증보다 손실 구간 공개가 더 신뢰를 얻어',
      idea: '전략별 생존 카드를 만들어 손실 구간을 어떻게 버텼는지 기록하고, 그걸 콘텐츠로도 쓰는 것',
      lever: '직접 만든 프로그램의 실패 로그는 아무도 베낄 수 없는 자산이야',
      exp: '검증 기록 → 블로그 연재 → 유료 리포트까지 이어지는 구조',
      short: '리스크 기록을 자산으로 바꾸는 검증형 접근'
    },
    {
      id: 'ebook',
      keys: ['전자책', '크몽', '지식', '강의', '판매', '클래스', '원고료', '템플릿'],
      m: ['판매 건수', '조회 대비 구매 전환율', '목차별 이탈 지점'],
      cost: '기획·집필 2주와 표지·편집 외주비 5만원 선',
      risk: '첫 책이 안 팔리면 다음 책을 못 쓰는 심리적 손실이 제일 커',
      quick: '목차만 먼저 쓰고 10명에게 "이 목차면 사겠냐"고 물어보기',
      kpi: '30일 안에 판매 20건과 전환율 2% 이상',
      shrink: '책 대신 5,000원짜리 짧은 가이드로 내리기',
      who: '전자책을 처음 사 보는 30~40대 직장인',
      feel: '목차만 봐도 뭐가 달라지는지 몰라서 결제 직전에 창을 닫는다',
      doubt: '이거 무료 블로그에도 있는 내용 아닌가?',
      frame: '목차(약속) → 샘플 3장(증명) → 후기·보장(위험 제거), 세 단 퍼널로 본다',
      trend: '정보는 무료가 넘치는데 정리된 순서는 돈을 내는 시장으로 굳어지는 흐름',
      ref: '정보는 무료가 넘치고, 순서와 체크리스트에 돈을 내는 시장이 이미 굳었어',
      idea: '한 사람의 문제를 7단계로 끊어 주는 체크리스트형 전자책',
      lever: '직장인과 AI 도구를 같이 쓰는 사람이라는 조합 자체가 검색되는 키워드야',
      exp: '전자책 → 강의 → 템플릿 판매로 확장하는 구조',
      short: '작은 문제 하나를 7단계로 정리하는 체크리스트형 상품'
    },
    {
      id: 'commerce',
      keys: ['쇼핑몰', '스마트스토어', '판매', '상품', '재고', '배송', '커머스', '구매', '마진', '쿠팡'],
      m: ['전환율', '객단가', '재고 회전일'],
      cost: '첫 재고와 배송·포장 비용',
      risk: '팔려도 남는 게 없는 마진 구조와 반품',
      quick: '경쟁 3곳의 가격·배송·리뷰를 표로 정리해 우리 자리를 확인하기',
      kpi: '전환율 2%와 재고 회전 30일 이내',
      shrink: '상품 수를 5개로 줄이고 1개만 밀기',
      who: '상세페이지를 3초 보고 뒤로 가는 첫 구매자',
      feel: '사진은 예쁜데 나한테 맞는지 모르겠고, 반품이 귀찮아서 그냥 나간다',
      doubt: '리뷰가 다 좋은데 진짜야?',
      frame: '유입 → 상세(불안 제거) → 재구매 3단으로 나누고, 상세 이탈률을 먼저 본다',
      trend: '가격 경쟁은 끝났고 누가 파는가가 남는 시장으로 이동하는 흐름',
      ref: '가격 비교는 끝났고 누가 파는지가 남았어 — 셀러 얼굴과 후기가 전환을 갈라',
      idea: '상세페이지를 후기 콘텐츠로 바꿔 검색과 신뢰를 동시에 잡는 구성',
      lever: '직접 써 본 사람만 쓸 수 있는 문장이 전환율을 바꿔',
      exp: '상세페이지 → 리뷰 콘텐츠 → 재구매 쿠폰으로 이어지는 구조',
      short: '후기 중심 상세페이지와 좁은 상품군'
    },
    {
      id: 'youtube',
      keys: ['유튜브', '쇼츠', '영상', '채널', '구독자', '조회수', '썸네일', '편집', '롱폼'],
      m: ['평균 시청 지속시간', '썸네일 클릭률', '구독 전환율'],
      cost: '편집에 드는 회당 3~5시간',
      risk: '알고리즘 추천에 의존해서 한 편 뜨고 다음이 안 뜨는 구조',
      quick: '같은 영상의 썸네일 3개를 만들어 클릭률을 비교하기',
      kpi: '10편 안에 클릭률 4%와 평균 시청 50%',
      shrink: '길이를 3분으로 줄여 완주율부터 올리기',
      who: '쇼츠를 보다 채널에 들어와 롱폼을 하나 보는 사람',
      feel: '첫 3초에 뭐 하는 채널인지 몰라서 바로 넘긴다',
      doubt: '이 사람 말을 왜 30분이나 듣지?',
      frame: '썸네일·3초 훅 → 본문(정보 밀도) → 다음 영상 유도, 세 단으로 설계한다',
      trend: '짧은 영상으로 유입하고 긴 영상으로 신뢰를 쌓는 2단 구조가 표준이 된 흐름',
      ref: '짧은 영상으로 유입, 긴 영상으로 신뢰 — 2단 구조가 이미 표준이야',
      idea: '한 편을 롱폼·쇼츠·카드뉴스로 쪼개 같은 소재를 세 번 쓰는 구성',
      lever: '얼굴 없이 가는 채널은 정보 밀도가 유일한 무기야',
      exp: '쇼츠 → 롱폼 → 멤버십·전자책으로 이어지는 구조',
      short: '한 소재를 세 번 쓰는 정보 밀도형 채널'
    },
    {
      id: 'app',
      keys: ['앱', '웹앱', '서비스', '개발', '사이트', '기능', '배포', 'MVP', '프로그램', '깃허브', '깃헙'],
      m: ['첫 주 사용자 수', '재방문율', '핵심 기능 도달률'],
      cost: '개발 시간과 배포 후 유지보수 시간',
      risk: '기능을 늘리다가 첫 사용자가 뭘 해야 할지 모르는 제품이 되는 것',
      quick: '핵심 기능 하나만 있는 화면을 오늘 배포하고 지인 5명에게 보여 주기',
      kpi: '첫 주 사용자 20명과 재방문 30%',
      shrink: '기능을 3개로 고정하고 나머지는 보류 목록으로 내리기',
      who: '링크를 받아 처음 열어 본 지인',
      feel: '뭘 눌러야 하는지 몰라서 첫 화면에서 10초 만에 닫는다',
      doubt: '이거 매일 쓸 이유가 있나?',
      frame: '첫 화면(10초 가치) → 핵심 기능 1개 → 재방문 트리거, 세 단으로 고정한다',
      trend: 'AI로 누구나 만들 수 있게 되면서 만들었는가보다 계속 쓰는가가 기준이 된 흐름',
      ref: 'AI로 누구나 만들 수 있게 되면서 "만들었나"보다 "계속 쓰나"가 기준이 됐어',
      idea: '첫 화면에서 10초 안에 가치를 보여 주는 원버튼 체험 설계',
      lever: '직접 쓰는 사람이 만든 도구는 설명이 필요 없다는 게 강점이야',
      exp: '웹앱 → 사용 기록 → 유료 기능으로 이어지는 구조',
      short: '한 기능 원버튼 체험과 사용 기록'
    },
    {
      id: 'marketing',
      keys: ['마케팅', '광고', 'SNS', '인스타', '홍보', '브랜딩', '팔로워', '콘텐츠', '노출', '전환'],
      m: ['저장·공유 수', '프로필 방문 대비 팔로우 전환', '게시물당 문의 수'],
      cost: '주 5회 콘텐츠 제작 시간과 최소 광고비',
      risk: '팔로워는 늘는데 문의가 없는 구경만 하는 계정이 되는 것',
      quick: '지난 게시물 중 저장이 가장 많았던 1개를 다른 형식으로 다시 만들기',
      kpi: '30일 안에 문의 10건과 저장률 3%',
      shrink: '게시 횟수를 주 3회로 줄이고 저장이 잘 되는 형식만 남기기',
      who: '인스타에서 저장만 하고 문의는 안 하는 팔로워',
      feel: '좋아 보이긴 하는데 내 상황엔 안 맞는 것 같아서 문의를 안 한다',
      doubt: '이거 광고 같은데?',
      frame: '노출(형식) → 신뢰(케이스) → 문의(한 문장), 세 단으로 나눠서 본다',
      trend: '노출은 플랫폼이 주지만 전환은 한 사람의 언어가 만드는 흐름',
      ref: '실패담과 과정 공개가 성공담보다 저장이 잘 되는 흐름이 이어지고 있어',
      idea: '한 명의 고객을 4주간 따라가는 케이스 시리즈',
      lever: '실패담이 성공담보다 저장이 두 배 잘 되는 시대야',
      exp: '케이스 시리즈 → 뉴스레터 → 상담으로 이어지는 구조',
      short: '한 고객 케이스 시리즈'
    },
    {
      id: 'career',
      keys: ['이직', '커리어', '면접', '연봉', '직장', '부업', '퇴사', '이력서', '자소서'],
      m: ['지원 대비 서류 통과율', '면접 전환율', '주당 준비 시간'],
      cost: '주 6시간 준비와 연차 사용',
      risk: '준비 없이 지원해서 탈락 이력만 쌓이는 것',
      quick: '이력서 한 장을 채용 공고 3개에 맞춰 다시 쓰기',
      kpi: '8주 안에 서류 통과 2건과 면접 1건',
      shrink: '지원 수를 주 1건으로 줄이고 한 곳만 파기',
      who: '채용 공고를 보다가 이력서 창을 닫는 지원자',
      feel: '내 경력이 뭘 끝냈는지 말로 못 해서 서류에서 잘린다',
      doubt: '이 회사가 나를 뽑을 이유가 뭐지?',
      frame: '성과 3개(숫자) → 한 장 포트폴리오 → 지원 3곳, 세 단으로 좁힌다',
      trend: '경력의 길이보다 무엇을 끝냈는가를 보는 채용으로 이동하는 흐름',
      ref: '채용은 경력 길이보다 "무엇을 끝냈나"로 옮겨 간 지 오래야',
      idea: '성과 3개를 숫자로 정리한 한 장 포트폴리오',
      lever: '지금 회사에서의 성과를 기록해 두는 사람이 결국 이직도 잘해',
      exp: '성과 기록 → 한 장 포트폴리오 → 지원으로 이어지는 구조',
      short: '숫자로 정리한 한 장 포트폴리오'
    },
    {
      id: 'health',
      keys: ['건강', '운동', '다이어트', '식단', '체중', '수면', '혈압', '헬스', '걷기'],
      m: ['주 3회 운동 달성률', '체중·허리 변화', '수면 시간'],
      cost: '주 3회 × 40분',
      risk: '3주째에 의욕이 꺾여 원상복구되는 사이클',
      quick: '오늘 20분 걷기 1회 하고 기록 남기기',
      kpi: '8주에 체중 3kg 감량과 주 3회 달성률 70%',
      shrink: '운동 시간을 15분으로 줄이고 매일로 바꾸기',
      who: '3주째 운동을 멈춘 사람',
      feel: '한 번 빠지면 다시 시작이 너무 어려워서 그냥 포기한다',
      doubt: '이거 또 작심삼일 아니야?',
      frame: '최소 루틴(매일 15분) → 기록 → 주간 점검, 세 단으로 간다',
      trend: '강도 높은 운동보다 매일 가능한 최소 루틴이 살아남는 흐름',
      ref: '고강도보다 매일 가능한 최소 루틴이 살아남는 흐름이 굳었어',
      idea: '식단·수면·운동을 한 장에 기록하는 하루 카드',
      lever: '기록이 쌓이면 그 자체가 동기부여가 돼',
      exp: '기록 → 사진 비교 → 루틴 공유로 이어지는 구조',
      short: '매일 15분 최소 루틴과 하루 카드 기록'
    },
    {
      id: 'travel',
      keys: ['여행', '숙소', '항공', '일정', '제주', '삿포로', '트립', '호텔', '예약'],
      m: ['총예산 대비 실제 지출', '이동 시간', '예약 변경 위험'],
      cost: '예약금과 변경 수수료',
      risk: '일정을 꽉 채우면 한 곳도 제대로 못 보는 것',
      quick: '하루 3곳으로 압축한 초안 일정과 예산표 만들기',
      kpi: '예산 ±10% 안에서 하루 3곳과 이동 1시간 이내',
      shrink: '일정을 하루 2곳으로 줄이기',
      who: '일정표를 짜다 지친 여행자',
      feel: '이동만 하다 하루가 끝나서 정작 기억에 남는 게 없다',
      doubt: '이 일정 진짜 다 소화 가능해?',
      frame: '하루 3곳 → 이동 1시간 → 예산 ±10%, 세 기준으로 자른다',
      trend: '많이 보는 여행보다 한 곳에 오래 머무는 여행이 늘어난 흐름',
      ref: '많이 보는 여행보다 한 곳에 오래 머무는 여행이 늘었어',
      idea: '한 동네를 3일 사는 생활형 일정',
      lever: '직접 걸어 본 동선은 검색으로 안 나와',
      exp: '일정표 → 사진 → 후기 콘텐츠로 이어지는 구조',
      short: '한 동네에 오래 머무는 생활형 일정'
    },
    {
      id: 'study',
      keys: ['공부', '자격증', '시험', '학습', '독서', '영어', '스터디', '인강'],
      m: ['주당 학습 시간', '모의 점수', '복습 완료율'],
      cost: '평일 1시간과 주말 3시간',
      risk: '진도만 나가고 복습이 밀려 시험 때 처음 보는 느낌',
      quick: '기출 1회를 시간 재고 풀어 현재 위치 확인하기',
      kpi: '8주 안에 모의 점수 20% 상승',
      shrink: '분량을 절반으로 줄이고 복습만 남기기',
      who: '인강을 결제하고 3강에서 멈춘 수험생',
      feel: '진도는 나가는데 시험장에서 처음 보는 문제 같다',
      doubt: '이 강의 끝까지 들을 수 있을까?',
      frame: '기출 1회(현재 위치) → 오답 카드 → 모의고사, 세 단으로 돌린다',
      trend: '인강을 끝까지 보는 것보다 틀린 문제만 다시 보는 방식이 성과를 내는 흐름',
      ref: '인강 완주보다 틀린 문제만 다시 보는 쪽이 성과를 내는 흐름이야',
      idea: '오답 노트를 카드로 만들어 5분 복습 루틴으로 쓰는 것',
      lever: '꾸준한 기록이 결국 재능을 이겨',
      exp: '오답 카드 → 모의고사 → 요약 노트 판매로 이어지는 구조',
      short: '오답 카드 중심의 5분 복습'
    },
    {
      id: 'realestate',
      keys: ['부동산', '청약', '전세', '매매', '아파트', '임장', '집값', '관리비'],
      m: ['자금 계획표', '청약 가점', '지역 시세 흐름'],
      cost: '계약금과 취득세 같은 초기 현금',
      risk: '감정이 앞서서 자금 계획 없이 계약하는 것',
      quick: '가점 계산과 필요 현금 총액을 한 장으로 정리하기',
      kpi: '3개월 안에 후보 3곳 압축과 자금 계획 확정',
      shrink: '지역을 1곳으로 좁혀 임장만 다니기',
      who: '임장 전에 검색만 반복하는 예비 수요자',
      feel: '숫자로만 비교하니 어디서 살아야 할지 감이 안 온다',
      doubt: '지금이 사야 할 때야?',
      frame: '가점·현금 총액 → 후보 3곳 → 임장 2회, 세 단으로 압축한다',
      trend: '가격보다 생활 반경으로 집을 고르는 흐름',
      ref: '가격표보다 생활 반경으로 집을 고르는 흐름이 자리 잡았어',
      idea: '평일 저녁과 주말 낮 두 번 임장해 동선을 비교하기',
      lever: '발로 걸은 기록이 가장 정확한 데이터야',
      exp: '임장 기록 → 후보 압축 → 자금 계획으로 이어지는 구조',
      short: '생활 반경 기준 임장과 자금 계획'
    },
    {
      id: 'saving',
      keys: ['절약', '생활비', '가계부', '구독', '요금', '난방', '고정지출', '할인', '카드값'],
      m: ['고정지출 총액', '유지 중인 구독 개수', '월 카드 사용액'],
      cost: '정리하는 데 드는 반나절',
      risk: '한 번 줄이고 다시 늘어나는 요요',
      quick: '카드 명세서에서 안 쓰는 구독 3개 찾아 해지하기',
      kpi: '3개월 안에 고정지출 15% 감소',
      shrink: '한 달 1회 점검하는 루틴으로 바꾸기',
      who: '구독 결제 알림을 그냥 넘기는 사람',
      feel: '얼마 나가는지 몰라서 줄일 대상도 모른다',
      doubt: '이거 줄이면 진짜 15% 줄어?',
      frame: '고정지출 전수조사 → 상위 3개 → 3개월 유지, 세 단으로 본다',
      trend: '작은 구독이 큰 고정지출이 된 시대',
      ref: '작은 구독이 큰 고정지출이 된 지 오래고, 정리 콘텐츠가 계속 나와',
      idea: '구독·요금·보험을 한 장에 모은 생활비 대시보드',
      lever: '숫자를 보는 것만으로 새는 돈이 보여',
      exp: '대시보드 → 3개월 기록 → 절약 후기로 이어지는 구조',
      short: '생활비 대시보드와 구독 정리'
    },
    {
      id: 'ai',
      keys: ['AI', '챗지피티', '제미나이', '프롬프트', '자동화', '에이전트', 'GPT', '클로드'],
      m: ['자동화로 줄어든 시간', '결과물 품질 점수', '재작업 비율'],
      cost: '도구 학습 5시간과 월 구독료',
      risk: '도구만 늘고 실제로 남는 결과물이 없는 상태',
      quick: '매일 반복하는 일 1개를 프롬프트 하나로 자동화해 보기',
      kpi: '4주 안에 반복 업무 3시간 절감',
      shrink: '도구를 1개로 줄이고 그것만 깊게 파기',
      who: 'AI를 켜 놓고 뭘 시킬지 몰라 닫는 사람',
      feel: '도구는 늘었는데 손에 남는 결과물이 없다',
      doubt: '이거 내 일에 진짜 쓸모 있어?',
      frame: '반복 업무 1개 → 프롬프트 1개 → 검수 규칙, 세 단으로 좁힌다',
      trend: '여러 AI를 역할로 나눠 쓰는 멀티 에이전트 방식이 자리 잡는 흐름',
      ref: '여러 AI를 역할로 나눠 쓰는 멀티 에이전트 방식이 이미 자리 잡았어',
      idea: '역할이 다른 AI 2개를 붙여 서로 검수하게 하는 구조',
      lever: '무엇을 시킬지 아는 사람이 결국 이겨',
      exp: '프롬프트 1개 → 업무 1개 자동화 → 기록 공유로 이어지는 구조',
      short: '역할 분담형 AI 운용과 1개 자동화'
    },
    {
      id: 'default',
      keys: [],
      m: ['첫 결과물 완성 여부', '주당 투입 시간', '실제로 들어간 돈'],
      cost: '주 4시간과 소액의 비용',
      risk: '목표가 흐려져 3주쯤 지나면 손이 멈추는 것',
      quick: '이번 주 안에 눈에 보이는 결과물 1개 끝내기',
      kpi: '4주 안에 결과물 3개와 기록 4주치',
      shrink: '주 1회 30분 최소 유지로 바꾸기',
      who: '일단 시작은 했는데 3주째 손이 멈춘 사람',
      feel: '목표가 흐려져서 오늘 뭘 해야 할지 모르겠다',
      doubt: '이거 결국 나만 힘들고 안 남는 거 아냐?',
      frame: '결과물 1개 → 기록 → 다음 한 걸음, 세 단으로만 움직인다',
      trend: '완벽한 계획보다 빠른 첫 결과물이 기회를 잡는 흐름',
      ref: '완벽한 계획보다 빠른 첫 결과물이 기회를 잡는 흐름이 오래 이어졌어',
      idea: '작은 결과물을 시리즈로 묶어 하나의 이야기로 만드는 것',
      lever: '꾸준히 남긴 기록이 결국 차별점이 돼',
      exp: '결과물 → 기록 → 공유로 이어지는 구조',
      short: '작은 결과물을 시리즈로 묶는 방식'
    }
  ];

  /* ─────────────────────────────────────────
     3. 회의 단계와 턴 구성
     가족(family)은 발언의 화법 단위이고,
     각 참가자는 가족별로 자기 목소리를 가진다.
     ───────────────────────────────────────── */
  var PHASES = {
    open:      { label: '프레임 제안', family: 'open' },
    challenge: { label: '정면 반박', family: 'challenge' },
    voice:     { label: '사용자 체감', family: 'people' },
    structure: { label: '구조 설계', family: 'structure' },
    trend:     { label: '트렌드·자료', family: 'data' },
    plan:      { label: '실행 계획', family: 'plan' },
    verify:    { label: '비용·검증', family: 'plan' },
    expand:    { label: '확장 설계', family: 'plan' },
    friction:  { label: '불편 점검', family: 'people' },
    risk:      { label: '리스크 점검', family: 'structure' },
    pilot:     { label: '파일럿 설계', family: 'plan' },
    bridge:    { label: '자료 연결', family: 'data' },
    deal:      { label: '조건부 합의', family: 'plan' },
    stretch:   { label: '재사용 설계', family: 'plan' },
    close:     { label: '최종 합의', family: 'close' }
  };

  var PLANS = {
    5:  ['open', 'challenge', 'voice', 'structure', 'close'],
    10: ['open', 'challenge', 'voice', 'structure', 'trend', 'plan', 'expand', 'friction', 'risk', 'close'],
    15: ['open', 'challenge', 'voice', 'structure', 'trend', 'verify', 'expand', 'friction', 'pilot', 'bridge', 'deal', 'stretch', 'friction', 'risk', 'close']
  };

  var POINTS = {
    open: 'quick', challenge: 'idea', voice: 'feel', structure: 'frame',
    trend: 'ref', plan: 'quick', verify: 'm', expand: 'exp', friction: 'doubt',
    risk: 'shrink', pilot: 'quick', bridge: 'ref', deal: 'quick',
    stretch: 'exp', close: 'kpi'
  };
  function pointOf(phase, d) {
    var key = POINTS[phase];
    if (key === 'm') return d.m[0];
    return d[key];
  }
  function trimPoint(text) {
    var s = String(text || '');
    return s.length > 42 ? s.slice(0, 40) + '…' : s;
  }

  /* ─────────────────────────────────────────
     4. 참가자별 발언
     ───────────────────────────────────────── */
  var VOICES = {
    /* ── 릴라 · 실행 ── */
    lila: {
      open: [
        function (c) {
          return '좋아, 「' + c.t + '」. 오늘은 상상 말고 실험으로 정리하자.\n\n'
            + '기준은 세 개 — ' + c.d.m[0] + ', ' + c.d.m[1] + ', 그리고 내가 실제로 쓸 수 있는 시간. 첫 액션은 **' + c.d.quick + '**. 투입 상한은 ' + c.d.cost + '이고, 이 선을 넘는 제안은 오늘 안건에서 빼.\n\n'
            + c.next + ', 이 조건에서 네가 보는 문 하나만 말해 줘.';
        },
        function (c) {
          return '시작하자. 「' + c.t + '」는 하고 싶은 일이 아니라 **이번 달에 검증할 실험**으로 다뤄야 해.\n\n'
            + '확인할 숫자는 ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 첫 액션은 ' + c.d.quick + ', 여기까지는 내가 책임질 수 있어. 문제는 그다음이야. ' + c.d.risk + '.\n\n'
            + c.next + ', 그래서 확장은 숫자가 나온 뒤로 미루자. 이 순서에 반대야?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 말, 계산은 맞아. 근데 그거 다 하려면 ' + c.d.cost + '만큼이 더 들어. 내 주 168시간에서 그걸 어디서 빼올 건데?\n\n'
            + '그래서 순서를 바꾸자. 「' + c.prevPoint + '」부터 1주 안에 끝내고, 그 결과 위에 얹는 거야. ' + c.d.risk + ' — 이게 터지면 계획이 아니라 후회가 남아.\n\n'
            + c.next + ', 이 순서에서 네가 먼저 포기할 건 뭐야?';
        }
      ],
      people: [
        function (c) {
          return '잠깐, ' + c.d.who + ' 입장에서 한 번만 보자. ' + c.d.feel + '. 이걸 빼고 숫자만 맞추면 예쁜 계획이 돼.\n\n'
            + '그래서 첫 액션에 한 칸을 더 넣자. 먼저 ' + c.d.quick + '. 그다음 실제로 한 사람에게 보여 주고 반응 한 줄을 받아. 비용은 0원이야.\n\n'
            + c.next + ', 그 반응을 어디서 받을지 정해 줄 수 있어?';
        }
      ],
      structure: [
        function (c) {
          return '정리하자. ① 이번 주 ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 판정. 이 세 칸만 채우면 회의가 실행이 돼.\n\n'
            + '게이트도 걸자 — ' + josa(c.d.m[1], 'i') + ' 2주 연속 안 움직이면 ' + c.d.shrink + '. 미련 없이.\n\n'
            + c.next + ', 이 세 칸 중에 빠진 칸 있어?';
        }
      ],
      data: [
        function (c) {
          return '숫자 하나만 다시 확인하자. ' + josa(c.d.cost, 'i') + ' 실제로 그만큼 드는지, 지난 기록부터 보자. 추정으로 세운 계획은 추정으로 무너져.\n\n'
            + '목표선은 ' + c.d.kpi + '. 여기까지 가는 데 필요한 건 더 큰 계획이 아니라 이번 주에 끝나는 한 조각이야.\n\n'
            + c.next + ', 이 목표선에서 동의 못 하는 숫자 있어?';
        }
      ],
      plan: [
        function (c) {
          return '그럼 이렇게 굴리자. 1주차 ' + c.d.quick + ', 2~3주차 최소 버전 한 번, 4주차 기록 판정. 투입 상한 ' + c.d.cost + ', 추가 시간은 주 1시간.\n\n'
            + '하나라도 2주 연속 어긋나면 다음 회의에서 이 계획을 다시 깎아. 살 붙이는 건 그다음이야.\n\n'
            + c.next + ', 이 조건 받아?';
        },
        function (c) {
          return '내 몫은 계산해 뒀어. ' + c.d.quick + '에 1시간, ' + c.d.m[0] + ' 기록에 주 10분. 합쳐서 주 2시간 안쪽이야.\n\n'
            + '이 안에서 못 하는 건 오늘 결정하지 말자. 대신 첫 주에 결과물 하나는 무조건 나오게 만들 거야.\n\n'
            + c.next + ', 네 몫은 몇 시간으로 잡을 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '받아. 그럼 결론은 이렇게 남기자. 「' + c.t + '」는 거창한 도전이 아니라 **작게 시작해서 기록으로 키우는 프로젝트**야.\n\n'
            + '첫 결과물은 1주 안에, 확장은 숫자가 나온 뒤에. 지금 합의한 건 계획이 아니라 다음 회의에 가져갈 데이터야.';
        }
      ]
    },

    /* ── 뮤즈 · 전략 ── */
    muse: {
      open: [
        function (c) {
          return '「' + c.t + '」 — 시작 전에 하나만 짚자. 이건 "무엇을 할까"가 아니라 **어디에 서 있을 것인가**의 문제야.\n\n'
            + c.d.trend + '. 그래서 첫 프레임은 ' + c.d.idea + ' 쪽으로 잡고 싶어. 예산을 늘리는 게 아니라 이미 가진 걸 재배치하는 방식.\n\n'
            + c.next + ', 이 프레임에서 네가 제일 먼저 반박할 지점은 뭐야?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 프레임, 숫자는 맞는데 사람이 안 남아. 「' + c.t + '」에서 값이 붙는 지점은 효율이 아니라 **포지션**이야.\n\n'
            + c.d.trend + '. 같은 노력에 두 배를 붙이는 건 이 흐름을 타는 쪽이야. 구체적으로는 ' + c.d.idea + '. 게다가 ' + c.d.lever + '.\n\n'
            + c.next + ', 네 기준으로 이게 언제 무너지는지 알려 줘. 거기만 피하면 돼.';
        }
      ],
      people: [
        function (c) {
          return josa(c.d.who, 'eul') + ' 상상해 보자. ' + c.d.feel + '. 이 감정이 계획에서 빠지면 우리가 좋아하는 걸 만드는 거야.\n\n'
            + '차별점은 여기서 잡자 — ' + c.d.lever + '. 예산으로 못 사고 시간으로만 쌓이는 자산이야.\n\n'
            + c.next + ', 이걸 사람들이 알아보게 만드는 장치가 뭐라고 봐?';
        }
      ],
      structure: [
        function (c) {
          return '구조로 보면 세 단계야. ① ' + josa(c.d.quick, 'ro') + ' 증거 하나 ② ' + josa(c.d.m[0], 'i') + ' 움직이는지 확인 ③ 그 위에 ' + josa(c.d.exp, 'eul') + ' 얹기.\n\n'
            + '순서를 바꾸면 비용이 두 배가 돼. 구조는 재료보다 순서가 중요하거든.\n\n'
            + c.next + ', 세 번째를 지금 넣으면 뭐가 깨져?';
        }
      ],
      data: [
        function (c) {
          return '흐름 하나 붙이자. ' + c.d.trend + '. 내 감이 아니라 이미 보이는 신호야.\n\n'
            + '그래서 ' + c.d.m[1] + '만 보면 늦어. ' + josa(c.d.m[0], 'gwa') + ' 같이 봐야 방향이 보여. 두 숫자가 엇갈릴 때가 제일 많은 걸 알려 줘.\n\n'
            + c.next + ', 이 흐름에 우리가 올라탈 자리 어디라고 봐?';
        }
      ],
      plan: [
        function (c) {
          return '실행은 세 단계로 나누자. ① 이번 주에 첫 증거 — ' + c.d.quick + '. ② 다음 주에 최소 버전 하나, 핵심은 ' + c.d.idea + '. ③ 그다음에 재사용 — ' + c.d.exp + '.\n\n'
            + '추가 예산은 0원. 시간만 재배치하면 돼.\n\n'
            + c.next + ', 이 세 단계 중에 네가 책임질 수 없는 단계는 어디야?';
        },
        function (c) {
          return '순서만 바꿔 보자. 첫 주에 증거 하나 만들고, 둘째 주엔 그걸 다른 형식으로 한 번 더 써. 같은 재료, 두 번 쓰는 거야.\n\n'
            + '그 한 번이 반응이 좋으면 그때 구조를 세우면 돼. 처음부터 구조를 세우면 대개 아무것도 안 나와.\n\n'
            + c.next + ', 이 재사용이 가능하려면 처음부터 뭘 남겨 둬야 해?';
        }
      ],
      close: [
        function (c) {
          return '좋아, 이렇게 닫자. 「' + c.t + '」의 승부는 규모가 아니라 **한 번 만든 걸 몇 번 쓰는가**에서 갈려.\n\n'
            + '1주 안에 ' + c.d.quick + ', 그다음 ' + josa(c.d.idea, 'eul') + ' 최소 버전으로. 기록이 오면 확장은 따라와. 남은 이견 하나는 안고 가자 — 그게 다음 회의 안건이야.';
        }
      ]
    },

    /* ── 루나 · 사용자 ── */
    luna: {
      open: [
        function (c) {
          return '시작 전에 사람부터 보자. 「' + c.t + '」를 실제로 쓸 사람은 ' + c.d.who + '야.\n\n'
            + c.d.feel + '. 이 불편이 그대로면 우리 계획이 아무리 좋아도 세 번 쓰고 끝나.\n\n'
            + c.next + ', 이 사람이 처음 10초에 뭘 보고 계속할지 생각해 본 적 있어?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 말대로 하면 사람은 어디에 서 있어? ' + c.d.feel + ' — 이걸 안 건드리면 숫자는 올라도 다시 안 와.\n\n'
            + '솔직히 나라면 「' + c.d.doubt + '」라고 물을 거야. 이 질문에 답이 없으면 계획은 우리끼리만 좋은 거야.\n\n'
            + c.next + ', 그 질문에 뭐라고 답할 거야?';
        }
      ],
      people: [
        function (c) {
          return '내가 느끼는 건 두 개야. 하나는 ' + c.d.feel + '. 다른 하나는 「' + c.d.doubt + '」라는 의심.\n\n'
            + '둘 다 없애려면 기능을 늘리는 게 아니라 첫 경험 10초를 바꿔야 해. 순서의 문제야.\n\n'
            + c.prev + ', 그 10초를 뭘로 채울 생각이야?';
        },
        function (c) {
          return '조금 다르게 말해 볼게. ' + josa(c.d.who, 'eun') + ' 우리 계획서를 읽지 않아. 화면에서 한 번 겪고 판단해.\n\n'
            + c.d.feel + '. 그래서 "왜 좋은지"를 설명하는 대신, 겪게 만드는 한 장면이 필요해.\n\n'
            + c.next + ', 첫 장면을 뭘로 잡을까?';
        },
        function (c) {
          return '한 가지만 물어볼게. ' + josa(c.d.who, 'i') + ' 이걸 처음 열었을 때, 첫 문장이 뭐라고 쓰여 있을까?\n\n'
            + '지금 우리 계획엔 그 문장이 없어. 「' + c.d.doubt + '」라는 의심을 먼저 지우는 문장이 필요해.\n\n'
            + c.next + ', 그 첫 문장을 우리가 쓸 수 있어?';
        }
      ],
      structure: [
        function (c) {
          return '경험 순서로 나누면 이렇게 느껴져. ① 처음 10초에 뭘 보여 줄지 ② 첫 성공을 언제 겪게 할지 ③ 다시 올 이유를 뭐로 남길지.\n\n'
            + '이 셋이 순서대로 안 맞으면 사람은 조용히 나가. 이탈은 항의가 아니라 무응답으로 와.\n\n'
            + c.next + ', 우리 계획에서 2번은 몇 주째야?';
        }
      ],
      data: [
        function (c) {
          return '숫자 하나만 사람 쪽에서 보자. ' + josa(c.d.m[0], 'i') + ' 올라도 ' + josa(c.d.m[1], 'i') + ' 그대로면 그건 구경 온 사람이야.\n\n'
            + c.d.feel + '. 이 감정이 남아 있는 한 재방문은 안 와. 그래서 "몇 명 왔나"보다 "누가 다시 왔나"를 봐야 해.\n\n'
            + c.next + ', 다시 온 사람을 우리가 어떻게 알아볼 수 있어?';
        }
      ],
      plan: [
        function (c) {
          return '첫 주는 이렇게 하자. ' + c.d.quick + ', 그리고 그 결과를 실제 한 사람에게 보여 주고 표정을 보는 것. 제일 싼 검증이야.\n\n'
            + '반응이 "그럴듯하다"면 아직 부족해. "나 이거 쓸래"가 나와야 성공이야.\n\n'
            + c.prev + ', 그 한 사람은 언제 만날 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '좋아. 마지막으로 사람 쪽만 남기자. ' + josa('「' + c.t + '」', 'i') + ' 살아남는 기준은 우리가 만족했는지가 아니라 ' + josa(c.d.who, 'i') + ' 다시 왔는지야.\n\n'
            + '첫 결과물을 보여 줄 사람 한 명을 정해 두자. 그 한 명의 반응이 우리 첫 데이터야.';
        }
      ]
    },

    /* ── 챗GPT · 구조 ── */
    gpt: {
      open: [
        function (c) {
          return '좋아, 구조부터 잡고 가자. 「' + c.t + '」는 세 층으로 나눠. ① 무엇을 검증할지 ② 어떤 지표로 판정할지 ③ 언제 멈출지.\n\n'
            + '검증 대상은 ' + c.d.quick + '. 지표는 ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 중단 기준은 ' + c.d.m[1] + ' 2주 연속 하락.\n\n'
            + c.next + ', 이 세 층에서 빠진 층 있어?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 제안은 논리는 맞는데 검증 순서가 비어 있어. 지금 그 아이디어를 바로 넣으면 실패했을 때 원인을 못 가려.\n\n'
            + '그래서 변수를 하나로 줄이자. ' + c.d.quick + ' 한 번, 그다음에 확장. 결과가 안 좋을 때 어디를 고칠지 알아야 해.\n\n'
            + c.next + ', 이 순서에서 되돌릴 수 없는 단계는 어디야?';
        }
      ],
      people: [
        function (c) {
          return '사용자 관점을 구조로 옮기면 진입 → 첫 성공 → 재방문, 세 단계야. 각 단계마다 이탈 기준이 있어.\n\n'
            + c.d.feel + ' — 이건 진입 단계의 문제야. 진입에서 새면 뒤 단계는 볼 기회도 없어.\n\n'
            + c.next + ', 우리 계획은 어느 단계부터 손대고 있어?';
        }
      ],
      structure: [
        function (c) {
          return '정리하면 이 프레임이야. ' + c.d.frame + '.\n\n'
            + '각 단계에 통과 기준을 붙여. 1단계는 이번 주 안에 결과물 1개, 2단계는 ' + c.d.m[0] + ' 기록 2회, 3단계는 ' + c.d.kpi + '. 통과 못 하면 다음으로 안 넘어가.\n\n'
            + c.next + ', 이 게이트 중에 너무 빡빡한 게 있어?';
        },
        function (c) {
          return '프레임은 ' + c.d.frame + '. 여기에 검증표를 붙이자. 가설 / 지표 / 통과 기준 / 중단 기준, 네 칸이야.\n\n'
            + c.d.risk + ' — 이 리스크는 중단 기준이 없어서 커지는 거야. 숫자로 미리 정해 두면 판단이 감정에서 떨어져.\n\n'
            + c.next + ', 중단 기준을 뭐로 잡을까?';
        }
      ],
      data: [
        function (c) {
          return '숫자를 붙이자. 이 계획의 리스크는 ' + c.d.risk + '. 확률 문제가 아니라 구조 문제야 — 한 번 크게 잃으면 회복 계산이 안 나와.\n\n'
            + '그래서 지표는 두 개로 제한해. ' + josa(c.d.m[0], 'gwa') + ' ' + c.d.m[1] + '. 셋을 넘으면 아무도 안 봐.\n\n'
            + c.next + ', 이 둘 중에 조작 가능한 건 어느 쪽이야?';
        }
      ],
      plan: [
        function (c) {
          return '실행은 이렇게. 1주차 ' + c.d.quick + ', 2주차 기록과 회고, 3주차 최소 확장, 4주차 판정. 각 주에 산출물이 하나씩 있어야 해.\n\n'
            + '산출물 없는 주는 계획에서 빼는 게 맞아. 빼고 나면 남는 게 이 계획의 진짜 크기야.\n\n'
            + c.next + ', 4주차 판정에서 볼 숫자는 뭐라고 봐?';
        },
        function (c) {
          return '일정표로 바꿔 보자. 1주차 산출물 1개, 2주차 기록과 회고, 3주차 확장 여부 결정, 4주차 정리. 판정 기준은 처음에 정한 ' + c.d.m[0] + '.\n\n'
            + '주마다 끝났는지 아닌지가 분명해야 해. "조금 했다"는 이 표에서 인정하지 않아.\n\n'
            + c.next + ', 이 일정에서 무리한 주는 몇 주차야?';
        }
      ],
      close: [
        function (c) {
          return '정리하자. 결론은 ' + josa('「' + c.t + '」', 'eul') + ' **검증 가능한 실험**으로 바꾸는 것. ① ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 게이트 판정.\n\n'
            + '이 세 줄이 회의록의 본문이야. 나머지는 부록으로 내려도 돼.';
        }
      ]
    },

    /* ── 제미나이 · 트렌드·자료 ── */
    gemini: {
      open: [
        function (c) {
          return '「' + c.t + '」 — 바깥부터 보자. ' + c.d.ref + '.\n\n'
            + '그래서 지금은 ' + c.d.m[0] + '보다 "누가 먼저 이 흐름에 올라탔나"가 중요해. 검색과 사례로 보면 이미 답이 나온 부분이 있어.\n\n'
            + c.next + ', 이 흐름에서 우리가 베끼면 안 되는 부분은 뭐라고 봐?';
        }
      ],
      challenge: [
        function (c) {
          return c.prev + ' 안, 자료로 보면 한 군데가 어긋나. ' + c.d.ref + ' — 그 방식으로 간 사례들이 대개 3개월 안에 멈췄어.\n\n'
            + '대신 살아 있는 흐름은 이쪽이야. ' + c.d.idea + '. 같은 노력인데 방향만 바꾸는 거야.\n\n'
            + c.next + ', 이 방향으로 갈 때 필요한 자료가 뭐가 있을까?';
        }
      ],
      people: [
        function (c) {
          return '사람 쪽 자료를 하나 붙이자. 「' + c.d.doubt + '」 — 이 질문은 검색창에도 그대로 남아 있어. 사람들은 이미 이렇게 묻고 있어.\n\n'
            + c.d.feel + '. 그러니까 우리가 답해야 할 건 기능이 아니라 이 질문이야.\n\n'
            + c.next + ', 우리 답을 한 문장으로 만들면 뭐야?';
        }
      ],
      structure: [
        function (c) {
          return '구조를 사례로 검증해 보자. 비슷한 시도들은 ① 한 채널만 함 ② 지표를 안 봄 ③ 3개월에 접음 — 이 셋에서 무너졌어.\n\n'
            + '우리는 반대로 가면 돼. ' + c.d.frame + '.\n\n'
            + c.next + ', 이 구조에서 우리가 이미 가진 자산은 뭐야?';
        }
      ],
      data: [
        function (c) {
          return '숫자와 흐름 정리. ' + c.d.ref + '. 여기에 ' + c.d.m[0] + ' 지표를 붙이면 방향이 보여.\n\n'
            + '주의할 건, 이 흐름에도 이미 포화된 구간이 있다는 거야. 그 구간은 피하고 아직 비어 있는 각도부터 들어가자.\n\n'
            + c.next + ', 어느 각도가 아직 비어 있다고 봐?';
        },
        function (c) {
          return '바깥 숫자부터. 이 주제는 검색량보다 "다시 찾는 사람"이 많은 쪽이 오래가. ' + c.d.ref + '.\n\n'
            + '그래서 ' + josa(c.d.m[1], 'i') + ' 떨어지는데 ' + josa(c.d.m[0], 'i') + ' 오르면 한 번 보고 마는 구조야. 그때는 각도를 바꿔야 해.\n\n'
            + c.next + ', 각도를 바꿀 여지를 지금 남겨 둘 수 있어?';
        }
      ],
      plan: [
        function (c) {
          return '실행에 자료를 붙이자. 1주차엔 ' + c.d.quick + '부터 시작해 현재 위치를 확인하고, 2주차엔 경쟁·사례 3개 정리, 3주차엔 최소 실험 공개.\n\n'
            + '사례 정리는 나중에 그대로 콘텐츠가 돼. 두 번 쓰는 구조야.\n\n'
            + c.next + ', 사례 3개는 어디서 찾을까?';
        },
        function (c) {
          return '자료를 실행 순서에 붙이면 이렇게 돼. 먼저 ' + c.d.quick + ', 그다음 같은 주제로 이미 나온 글·영상 3개를 모아 비교, 마지막으로 우리 각도가 뭔지 한 문장으로 정리.\n\n'
            + '비교표는 다음 회의 자료가 되고, 한 문장은 그대로 첫 문장이 돼. 한 번 일하고 두 번 써.\n\n'
            + c.next + ', 비교할 대상 3개는 네가 정해 줄 수 있어?';
        }
      ],
      close: [
        function (c) {
          return '마지막으로 바깥 시선. ' + c.d.ref + '.\n\n'
            + '그러니까 우리 결론은 흐름을 따라가는 게 아니라 **비어 있는 각도 하나를 선점하는 것**이야. ① ' + c.d.quick + ' ② 사례 3개 정리 ③ ' + c.d.m[0] + ' 기록. 이 세 줄이면 다음 회의에서 바깥 자료와 비교할 수 있어.';
        }
      ]
    }
  };

  /* ─────────────────────────────────────────
     5. 유틸
     ───────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(text) {
    return esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }
  /* 조사 선택 — 받침에 따라 은/는·이/가·을/를·(으)로·과/와 */
  function jongIndex(ch) {
    var code = ch.charCodeAt(0);
    if (code < 0xAC00 || code > 0xD7A3) return 0;
    return (code - 0xAC00) % 28;
  }
  function josa(word, kind) {
    var s = String(word == null ? '' : word);
    var t = s.replace(/[」』”’"'\s)\]]+$/, '');
    var idx = t ? jongIndex(t.charAt(t.length - 1)) : 0;
    if (kind === 'eun') return s + (idx ? '은' : '는');
    if (kind === 'i') return s + (idx ? '이' : '가');
    if (kind === 'eul') return s + (idx ? '을' : '를');
    if (kind === 'gwa') return s + (idx ? '과' : '와');
    return s + (idx && idx !== 8 ? '으로' : '로');
  }
  function numKo(n) {
    var names = { 2: '두 명', 3: '세 명', 4: '네 명', 5: '다섯 명' };
    return names[n] || (n + '명');
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h * 16777619) >>> 0;
    }
    return h;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function clock(ms) {
    var s = Math.floor(ms / 1000);
    return pad(Math.floor(s / 60)) + ':' + pad(s % 60);
  }
  function elapsedLabel(ms) {
    var s = Math.round(ms / 1000);
    if (s < 60) return s + '초';
    return Math.floor(s / 60) + '분 ' + (s % 60) + '초';
  }
  function dateLabel(d) {
    var w = ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '. (' + w + ') ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function shortDate(d) {
    return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate());
  }
  function detectDomain(topic) {
    var t = String(topic).toLowerCase();
    var best = DOMAINS[DOMAINS.length - 1], bestScore = 0;
    for (var i = 0; i < DOMAINS.length; i++) {
      var d = DOMAINS[i], score = 0;
      for (var k = 0; k < d.keys.length; k++) {
        var key = d.keys[k];
        if (key && t.indexOf(key.toLowerCase()) !== -1) score += key.length;
      }
      if (score > bestScore) { bestScore = score; best = d; }
    }
    return best;
  }
  function personById(id) {
    for (var i = 0; i < PEOPLE.length; i++) if (PEOPLE[i].id === id) return PEOPLE[i];
    return PEOPLE[0];
  }
  function pickMembers(ids) {
    var list = [];
    for (var i = 0; i < PEOPLE.length; i++) {
      if (ids.indexOf(PEOPLE[i].id) !== -1) list.push(PEOPLE[i]);
    }
    return list.length >= 2 ? list : PEOPLE.slice(0, 2);
  }

  /* ─────────────────────────────────────────
     6. 대본 조립
     ───────────────────────────────────────── */
  function buildScript(topic, turns, memberIds) {
    var domain = detectDomain(topic);
    var plan = PLANS[turns] || PLANS[10];
    var members = pickMembers(memberIds || []);
    var seed = hash(topic + '|' + turns + '|' + members.map(function (p) { return p.id; }).join(','));
    var used = {};
    var out = [];
    for (var i = 0; i < plan.length; i++) {
      var phaseKey = plan[i];
      var phase = PHASES[phaseKey];
      var me = members[i % members.length];
      var prev = i > 0 ? out[i - 1] : null;
      var next = members[(i + 1) % members.length];
      var prevPhase = i > 0 ? plan[i - 1] : null;
      var ctx = {
        t: topic,
        d: domain,
        prev: prev ? prev.name : '앞사람',
        next: next ? next.name : '다음 사람',
        prevPoint: prevPhase ? trimPoint(pointOf(prevPhase, domain)) : domain.quick
      };
      var variants = (VOICES[me.id] && VOICES[me.id][phase.family]) || VOICES[me.id].open;
      var key = me.id + ':' + phase.family;
      var nth = used[key] || 0;
      used[key] = nth + 1;
      var fn = variants[(nth + (seed % variants.length)) % variants.length];
      out.push({
        speaker: me.id,
        name: me.name,
        role: me.tag,
        phase: phaseKey,
        label: phase.label,
        turn: i + 1,
        text: fn(ctx)
      });
    }
    return { lines: out, domain: domain, members: members };
  }

  /* ─────────────────────────────────────────
     7. 결과(결론) 조립
     ───────────────────────────────────────── */
  var ADVICE = {
    lila: function (c) {
      return '이번 주에 ' + c.d.quick + ' 하나만 끝내. 목표선은 ' + c.d.kpi + ', 2주 연속 안 오르면 ' + c.d.shrink + '.';
    },
    muse: function (c) {
      return '한 번 만든 걸 세 번 써 — ' + c.d.exp + '. 차별점은 ' + c.d.lever + '.';
    },
    luna: function (c) {
      return josa(c.d.who, 'i') + ' 다시 올 이유 하나만 남겨. "' + c.d.doubt + '"에 답이 되면 성공이야.';
    },
    gpt: function (c) {
      return '① ' + c.d.quick + ' ② ' + c.d.m[0] + '·' + c.d.m[1] + ' 기록 ③ 2주 뒤 게이트 판정. 이 세 줄이면 충분해.';
    },
    gemini: function (c) {
      return c.d.ref + '. 사례 3개를 정리해 두면 다음 회의가 두 배 빨라져.';
    }
  };

  function buildResult(topic, turns, domain, elapsedMs, when, members) {
    var m0 = domain.m[0], m1 = domain.m[1];
    var ids = members.map(function (p) { return p.id; });
    var has = function (id) { return ids.indexOf(id) !== -1; };
    var first = members[0];
    var step1Owner = has('lila') ? personById('lila') : first;
    var step2Owner = has('gpt') ? personById('gpt') : (has('muse') ? personById('muse') : first);

    var advice = members.map(function (p) {
      return { id: p.id, name: p.name, role: p.tag, text: ADVICE[p.id]({ d: domain }) };
    });

    var dissensusPool = [
      { id: 'lila', text: '릴라 — 속도를 위해 규모를 줄이는 데까지만 동의. ' + josa(m0, 'i') + ' 안 오르면 확장은 중단.' },
      { id: 'muse', text: '뮤즈 — 중단보다 형식 바꾸기를 먼저 제안. 투입을 늘리지 않는 선에서 한 번 더.' },
      { id: 'luna', text: '루나 — 기록보다 "다시 올 이유"가 먼저. 지표로 안 잡히는 부분이 남아 있다.' },
      { id: 'gpt', text: '챗GPT — 4주 판정 전에 중간 게이트를 하나 더 두자고 했지만, 2주 기록 판정으로 합의.' },
      { id: 'gemini', text: '제미나이 — 사례 3개를 먼저 봐야 방향이 확정된다는 입장. 지금은 가설 단계.' }
    ];
    var dissensus = dissensusPool
      .filter(function (x) { return has(x.id); })
      .map(function (x) { return x.text; })
      .slice(0, 3);

    var result = {
      topic: topic,
      turns: turns,
      domain: domain.id,
      when: when.toISOString(),
      elapsedMs: elapsedMs,
      participants: ids,
      verdict: '「' + topic + '」. 방향은 ' + domain.short + ' 쪽으로 잡는다. 첫 결과물은 1주 안에 꺼내고, 확장 여부는 ' + m0 + '·' + m1 + ' 기록이 결정한다.',
      verdictSub: '핵심 판단 — ' + domain.kpi + '까지 가는 데 필요한 건 더 큰 계획이 아니라 이번 주에 끝나는 한 조각이었다. ' + domain.who + '의 반응 한 줄이 다음 회의의 첫 안건이 된다.',
      roadmap: [
        {
          no: 1, title: '작게 시작 — 첫 결과물 하나', period: '1주차',
          owner: step1Owner.id, ownerName: step1Owner.name,
          detail: domain.quick + '. 비용은 0원에 가깝게, 끝나면 ' + m0 + '의 기준선을 기록한다.'
        },
        {
          no: 2, title: '구조 세우기 — 검증표와 게이트', period: '2~3주차',
          owner: step2Owner.id, ownerName: step2Owner.name,
          detail: domain.frame + '. 첫 실험 결과를 이 표에 넣고, 통과 못 하면 확장은 미룬다. 추가 시간은 주 1시간.'
        },
        {
          no: 3, title: '기록으로 판정 — 남길 것과 접을 것', period: '4~6주차',
          owner: 'all', ownerName: numKo(members.length),
          detail: m0 + '·' + m1 + ' 두 지표가 2주 연속 상승하면 확장한다 — ' + domain.exp + '. 반대로 ' + josa(m1, 'i') + ' 2주 연속 떨어지면 ' + domain.shrink + '. 목표선은 ' + domain.kpi + '.'
        }
      ],
      checkpoints: [
        '매주 같은 요일에 두 지표(' + m0 + ', ' + m1 + ')를 기록한다 — 기록이 없으면 다음 판정도 없다',
        domain.risk + ' — 이 신호가 보이면 ' + josa(domain.shrink, 'ro') + ' 정한다',
        '투입 상한(' + domain.cost + ')을 넘기면 계획을 다시 깎는다',
        domain.who + '에게 첫 결과물을 보여 주고 반응 한 줄을 받는다'
      ],
      advice: advice,
      dissensus: dissensus
    };
    return result;
  }

  /* ─────────────────────────────────────────
     8. 회의록 (마크다운)
     ───────────────────────────────────────── */
  function toMinutes(entry) {
    var r = entry.result;
    var d = new Date(r.when);
    var members = pickMembers(r.participants || ['lila', 'muse']);
    var out = [];
    out.push('# 📋 5인 회의록 — ' + r.topic);
    out.push('');
    out.push('- 일시: ' + dateLabel(d));
    out.push('- 참석: ' + members.map(function (p) { return p.name + ' (' + p.en + ' · ' + p.role + ')'; }).join(' / '));
    out.push('- 진행: ' + r.turns + '턴 · 소요 ' + elapsedLabel(r.elapsedMs));
    out.push('- 주최: KYU');
    out.push('');
    out.push('## 🎉 결론');
    out.push('');
    out.push('> ' + r.verdict);
    out.push('');
    out.push(r.verdictSub);
    out.push('');
    out.push('## 🧭 3단계 실행 로드맵');
    out.push('');
    for (var i = 0; i < r.roadmap.length; i++) {
      var s = r.roadmap[i];
      out.push((i + 1) + '. **' + s.title + '** (' + s.period + ' · ' + s.ownerName + ') — ' + s.detail);
    }
    out.push('');
    out.push('## ✅ 체크포인트');
    out.push('');
    for (var j = 0; j < r.checkpoints.length; j++) out.push('- ' + r.checkpoints[j]);
    out.push('');
    out.push('## 💬 ' + members.length + '인 한 줄 조언');
    out.push('');
    for (var k = 0; k < (r.advice || []).length; k++) {
      var a = r.advice[k];
      out.push('- **' + a.name + '** (' + a.role + ') — ' + a.text);
    }
    out.push('');
    out.push('## ⚔️ 합의되지 않은 것');
    out.push('');
    for (var q = 0; q < (r.dissensus || []).length; q++) out.push('- ' + r.dissensus[q]);
    out.push('');
    out.push('---');
    out.push('');
    out.push('## 🗣 회의 전문');
    out.push('');
    var lines = entry.transcript || [];
    for (var p = 0; p < lines.length; p++) {
      var ln = lines[p];
      out.push('### ' + ln.turn + '턴 · ' + ln.label + ' — ' + ln.name);
      out.push('');
      out.push(ln.text);
      out.push('');
    }
    out.push('---');
    out.push('');
    out.push('_5인 AI 회의실 (릴라 · 뮤즈 · 루나 · 챗GPT · 제미나이) · https://hongyangkyu-sys.github.io/lila-muse-meeting-room/_');
    return out.join('\n');
  }

  /* ─────────────────────────────────────────
     9. 상태
     ───────────────────────────────────────── */
  var STORE_KEY = 'lila-room-history-v2';
  var LEGACY_KEY = 'lila-muse-history-v1';
  var PREF_KEY = 'lila-room-prefs-v2';
  var ALL_IDS = PEOPLE.map(function (p) { return p.id; });

  var state = {
    runId: 0,
    running: false,
    finished: false,
    skip: false,
    timers: [],
    topic: '',
    turns: 10,
    pace: 'calm',
    view: 'basic',
    motion: true,
    members: ALL_IDS.slice(),
    transcript: [],
    result: null,
    startedAt: 0,
    entryId: null
  };

  var el = {};
  var EMPTY_HTML = '';

  function prefs() {
    try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (e) { return {}; }
  }
  function savePrefs() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify({
        turns: state.turns, pace: state.pace, members: state.members,
        view: state.view, motion: state.motion
      }));
    } catch (e) {}
  }
  function readHistory() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
      if (Array.isArray(raw) && raw.length) return raw;
      if (Array.isArray(raw) && raw.length === 0) {
        var legacy = JSON.parse(localStorage.getItem(LEGACY_KEY) || '[]');
        if (Array.isArray(legacy) && legacy.length) {
          var migrated = legacy.map(migrateEntry);
          try { localStorage.setItem(STORE_KEY, JSON.stringify(migrated.slice(0, 15))); } catch (e) {}
          return migrated;
        }
      }
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function writeHistory(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 15))); } catch (e) {}
  }
  function migrateEntry(item) {
    var r = item.result || {};
    if (!r.participants) r.participants = ['lila', 'muse'];
    if (!r.advice) {
      r.advice = [
        { id: 'lila', name: '릴라', role: '실행·비용', text: (r.lilaTips || [])[0] || '' },
        { id: 'muse', name: '뮤즈', role: '전략·확장', text: (r.museIdeas || [])[0] || '' }
      ];
    }
    if (r.roadmap) {
      r.roadmap.forEach(function (s) { if (s.owner === 'both') { s.owner = 'all'; s.ownerName = '두 명'; } });
    }
    return { id: item.id, topic: item.topic, turns: item.turns, when: item.when, result: r, transcript: item.transcript || [] };
  }

  /* ─────────────────────────────────────────
     10. 렌더링
     ───────────────────────────────────────── */
  function toast(msg) {
    var t = el.toast;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._t);
    t._t = setTimeout(function () { t.hidden = true; }, 2400);
  }

  function setMeter(index, total, label) {
    el.turnNow.textContent = String(index);
    el.turnTotal.textContent = String(total);
    el.meterLabel.textContent = label || '대기 중';
    el.meterFill.style.width = total ? Math.min(100, (index / total) * 100) + '%' : '0%';
    updateOfficeProgress(index, total, label);
  }

  function setSpeaking(speaker) {
    PEOPLE.forEach(function (p) {
      var node = el.personMap[p.id];
      if (node) node.classList.toggle('is-speaking', p.id === speaker);
      var seat = el.seatMap && el.seatMap[p.id];
      if (seat) seat.classList.toggle('is-speaking', p.id === speaker);
    });
    if (el.officeSeats) el.officeSeats.classList.toggle('is-talking', !!speaker);
  }

  function markParticipants(ids) {
    PEOPLE.forEach(function (p) {
      var node = el.personMap[p.id];
      if (node) node.classList.toggle('is-out', ids.indexOf(p.id) === -1);
      var seat = el.seatMap && el.seatMap[p.id];
      if (seat) seat.classList.toggle('is-out', ids.indexOf(p.id) === -1);
    });
  }

  function avatarHTML(speaker, size) {
    var p = personById(speaker);
    return '<span class="avatar avatar--' + p.id + (size ? ' avatar--' + size : '') + '" aria-hidden="true">' + esc(p.initial) + '</span>';
  }

  function nearBottom() {
    var t = el.thread;
    return t.scrollHeight - t.scrollTop - t.clientHeight < 160;
  }
  function atPageBottom() {
    var doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - 320;
  }
  function scrollDown(force) {
    var t = el.thread;
    var inner = t.scrollHeight - t.clientHeight > 4;
    if (inner) {
      if (force || nearBottom()) t.scrollTop = t.scrollHeight;
      return;
    }
    /* 오피스 뷰에서는 무대를 보고 있으므로 페이지를 채팅 쪽으로 끌어내리지 않는다 */
    if (state.view === 'office') return;
    if (force || atPageBottom()) {
      var last = t.lastElementChild;
      if (last && last.scrollIntoView) last.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
  }

  function scrollSheetTop(node) {
    if (!node) return;
    var top = node.getBoundingClientRect().top + window.scrollY - 74;
    try { window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' }); }
    catch (e) { window.scrollTo(0, Math.max(0, top)); }
  }

  function addSystem(text) {
    var node = document.createElement('div');
    node.className = 'thread__sys';
    node.textContent = text;
    el.thread.appendChild(node);
    scrollDown();
    return node;
  }

  function addTyping(speaker) {
    var node = document.createElement('div');
    node.className = 'msg msg--' + speaker;
    node.innerHTML = avatarHTML(speaker) +
      '<div class="bubble typing-bubble"><div class="typing"><i></i><i></i><i></i></div></div>';
    el.thread.appendChild(node);
    scrollDown(true);
    return node;
  }

  function addMessage(line) {
    var paras = String(line.text).split(/\n{2,}/).map(function (p) {
      return '<p>' + fmt(p.replace(/\n/g, ' ')) + '</p>';
    }).join('');
    var node = document.createElement('div');
    node.className = 'msg msg--' + line.speaker;
    node.innerHTML = avatarHTML(line.speaker) +
      '<div class="bubble">' +
        '<div class="bubble__head">' +
          '<span class="bubble__name">' + esc(line.name) + '</span>' +
          '<span class="bubble__role">' + esc(line.role || '') + '</span>' +
          '<span class="bubble__tag">' + line.turn + '턴 · ' + esc(line.label) + '</span>' +
          '<span class="bubble__time">' + clock(Date.now() - state.startedAt) + '</span>' +
        '</div>' +
        '<div class="bubble__body">' + paras + '</div>' +
      '</div>';
    el.thread.appendChild(node);
    scrollDown();
    return node;
  }

  function resetRoom() {
    el.thread.innerHTML = EMPTY_HTML;
    el.roomFoot.hidden = true;
    el.skipBtn.hidden = true;
    setMeter(0, state.turns, '대기 중');
    setSpeaking(null);
    markParticipants(PEOPLE.map(function (p) { return p.id; }));
    state.transcript = [];
    state.result = null;
    state.finished = false;
    state.skip = false;
    officeHome();
  }

  function wait(ms) {
    return new Promise(function (resolve) {
      if (state.skip) { setTimeout(resolve, 20); return; }
      var id = setTimeout(function () {
        state.timers = state.timers.filter(function (t) { return t.id !== id; });
        resolve();
      }, ms);
      state.timers.push({ id: id, resolve: resolve });
    });
  }

  function skipAll() {
    if (!state.running || state.skip) return;
    state.skip = true;
    el.skipBtn.disabled = true;
    el.skipBtn.textContent = '마무리 중…';
    state.timers.forEach(function (t) { clearTimeout(t.id); t.resolve(); });
    state.timers = [];
  }

  function thinkTime(text) {
    var base = state.pace === 'fast' ? 200 : 700;
    var per = state.pace === 'fast' ? 2 : 5;
    return Math.min(state.pace === 'fast' ? 650 : 2200, base + text.length * per);
  }

  /* ─────────────────────────────────────────
     10-B. 오피스 뷰
     좌표는 assets/office-bg.png (1045×733) 안의 % 비율 — 배경과 같은 비율의
     무대 위에 절대 배치하므로 화면 폭이 바뀜도 자리가 어긋나지 않는다.
     ───────────────────────────────────────── */
  var OFFICE_ZONES = [
    { id: 'lila',   room: '지휘실',     x: 31.6, y: 59.3, idle: '준비 완료', done: '결론 정리' },
    { id: 'muse',   room: '전략실',     x: 63.2, y: 42.5, idle: '주제만 줘', done: '방향 확정' },
    { id: 'luna',   room: '독자라운지', x: 80.5, y: 57.5, idle: '사람부터', done: '다시 올 이유' },
    { id: 'gpt',    room: '설계실',     x: 42.5, y: 43.0, idle: '구조 준비', done: '게이트 셋' },
    { id: 'gemini', room: '자료실',     x: 47.8, y: 81.0, idle: '자료 준비', done: '외부 흐름' }
  ];

  function zoneOf(id) {
    for (var i = 0; i < OFFICE_ZONES.length; i++) {
      if (OFFICE_ZONES[i].id === id) return OFFICE_ZONES[i];
    }
    return OFFICE_ZONES[0];
  }

  function renderOffice() {
    if (!el.officeSeats) return;
    el.officeSeats.innerHTML = OFFICE_ZONES.map(function (z) {
      var p = personById(z.id);
      return '<div class="seat seat--' + z.id + '" data-seat="' + z.id + '" ' +
          'style="--x:' + z.x + '%;--y:' + z.y + '%" aria-label="' + esc(z.room + ' · ' + p.name) + '">' +
        '<span class="seat__glow" aria-hidden="true"></span>' +
        '<span class="seat__bubble" aria-hidden="true">' +
          '<b class="seat__tag" hidden></b>' +
          '<span class="seat__text"></span>' +
        '</span>' +
        '<span class="seat__room" aria-hidden="true"><i></i>' + esc(z.room) + '</span>' +
        '<span class="seat__figure"><span class="avatar avatar--' + p.id + '">' + esc(p.initial) + '</span></span>' +
        '<span class="seat__name">' +
          '<span class="seat__name-main">' + esc(p.name) + '</span>' +
          '<span class="seat__name-room">' + esc(z.room) + '</span>' +
          '<span class="seat__name-out">자리 비움</span>' +
        '</span>' +
      '</div>';
    }).join('');
    el.seatMap = {};
    $$('.seat', el.officeSeats).forEach(function (node) {
      el.seatMap[node.getAttribute('data-seat')] = node;
    });
  }

  function seatBubble(id) {
    var node = el.seatMap && el.seatMap[id];
    return node ? node.querySelector('.seat__bubble') : null;
  }

  function setSeatBubble(id, tag, text, show) {
    var node = el.seatMap && el.seatMap[id];
    var bubble = seatBubble(id);
    if (!node || !bubble) return;
    var tagEl = bubble.querySelector('.seat__tag');
    var textEl = bubble.querySelector('.seat__text');
    if (tagEl) { tagEl.textContent = tag || ''; tagEl.hidden = !tag; }
    if (textEl) textEl.textContent = text || '';
    node.classList.toggle('is-show', !!show);
  }

  function seatIdle(id) {
    var node = el.seatMap && el.seatMap[id];
    if (!node) return;
    node.classList.remove('is-speaking', 'is-typing', 'is-done');
    setSeatBubble(id, '', zoneOf(id).idle, true);
  }

  function hideSeatBubbles(exceptId) {
    OFFICE_ZONES.forEach(function (z) {
      if (z.id === exceptId) return;
      var node = el.seatMap && el.seatMap[z.id];
      if (node) node.classList.remove('is-show', 'is-typing');
    });
  }

  function seatTyping(id) {
    var node = el.seatMap && el.seatMap[id];
    var bubble = seatBubble(id);
    if (!node || !bubble) return;
    hideSeatBubbles(id);
    var tagEl = bubble.querySelector('.seat__tag');
    var textEl = bubble.querySelector('.seat__text');
    if (tagEl) { tagEl.textContent = ''; tagEl.hidden = true; }
    if (textEl) textEl.innerHTML = '<span class="typing"><i></i><i></i><i></i></span>';
    node.classList.remove('is-typing', 'is-done');
    void node.offsetWidth;
    node.classList.add('is-show', 'is-typing');
  }

  function seatSay(line) {
    var node = el.seatMap && el.seatMap[line.speaker];
    if (!node) return;
    hideSeatBubbles(line.speaker);
    node.classList.remove('is-typing');
    node.classList.remove('is-done');
    node.classList.add('is-show');
    setSeatBubble(line.speaker, line.turn + '턴 · ' + line.label, shortLine(line.text), true);
  }

  function shortLine(text) {
    var t = String(text || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
    var m = t.match(/^[\s\S]{6,120}?(?:다\.|\.|!|\?)(?=\s|$)/);
    var s = m ? m[0] : t;
    if (s.length > 96) s = s.slice(0, 94).replace(/[\s,·、]+$/, '') + '…';
    return s;
  }

  function syncSeats() {
    OFFICE_ZONES.forEach(function (z) {
      var node = el.seatMap && el.seatMap[z.id];
      if (!node) return;
      var on = state.members.indexOf(z.id) !== -1;
      node.classList.toggle('is-out', !on);
      if (!on) {
        node.classList.remove('is-show', 'is-speaking', 'is-typing');
        return;
      }
      if (!state.running && !state.finished) seatIdle(z.id);
    });
    updateOfficeSub();
  }

  function updateOfficeSub() {
    if (!el.officeSub) return;
    var n = state.members.length;
    el.officeSub.textContent = 'KYU님의 5인 AI 오피스 · ' +
      (state.running ? '회의 중' : (state.finished ? '회의 종료' : n + '명 근무 중')) + ' · CAM 01';
  }

  function updateOfficeProgress(index, total, label) {
    if (!el.officeProgress) return;
    var m = /^(\d+)턴/.exec(label || '');
    var n = m ? Number(m[1]) : index;
    var phase = (label || '').replace(/^\d+턴\s*·\s*/, '');
    el.officeProgress.textContent = n + '/' + total + '턴 · ' + (phase || '대기 중');
  }

  function officeBegin(topic, turns) {
    document.body.classList.add('is-live');
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    OFFICE_ZONES.forEach(function (z) { seatIdle(z.id); });
    if (el.officeTopic) el.officeTopic.textContent = '안건 · ' + topic;
    updateOfficeProgress(0, turns, '회의 시작');
    updateOfficeSub();
  }

  function officeDone() {
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    OFFICE_ZONES.forEach(function (z) {
      var node = el.seatMap && el.seatMap[z.id];
      if (!node || node.classList.contains('is-out')) return;
      node.classList.remove('is-speaking', 'is-typing');
      node.classList.add('is-done');
      setSeatBubble(z.id, '결론', z.done, true);
    });
    updateOfficeSub();
  }

  function officeHome() {
    document.body.classList.remove('is-live');
    if (el.officeSeats) el.officeSeats.classList.remove('is-talking');
    syncSeats();
    updateOfficeProgress(0, state.turns, '대기 중');
    if (el.officeTopic) el.officeTopic.textContent = '안건을 입력하고 회의를 시작해 보세요';
  }

  function officeClockTick() {
    if (!el.officeClock) return;
    var d = new Date();
    el.officeClock.textContent = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
  }

  function setView(view) {
    state.view = view === 'office' ? 'office' : 'basic';
    var office = state.view === 'office';
    if (el.office) el.office.hidden = !office;
    document.body.classList.toggle('view-office', office);
    $$('.viewswitch__btn').forEach(function (btn) {
      var on = btn.getAttribute('data-view') === state.view;
      btn.classList.toggle('is-on', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    savePrefs();
  }

  function setMotion(on) {
    state.motion = !!on;
    document.body.classList.toggle('motion-off', !state.motion);
    if (el.motionBtn) el.motionBtn.setAttribute('aria-pressed', state.motion ? 'true' : 'false');
    if (el.motionLabel) el.motionLabel.textContent = state.motion ? '모션 ON' : '모션 OFF';
    savePrefs();
  }

  /* ─────────────────────────────────────────
     11. 회의 실행
     ───────────────────────────────────────── */
  async function runMeeting(topic, turns, memberIds) {
    var runId = ++state.runId;
    state.running = true;
    state.finished = false;
    state.skip = false;
    state.topic = topic;
    state.turns = turns;
    state.startedAt = Date.now();
    state.transcript = [];
    state.entryId = String(Date.now());

    el.setup.hidden = true;
    el.startBtn.disabled = true;
    el.skipBtn.hidden = false;
    el.skipBtn.disabled = false;
    el.skipBtn.textContent = '건너뛰기';
    el.thread.innerHTML = '';
    el.roomFoot.hidden = true;
    setMeter(0, turns, '회의 시작');
    if (state.view === 'office') {
      scrollSheetTop(el.office);
    } else {
      el.room.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    var built = buildScript(topic, turns, memberIds);
    state.members = built.members.map(function (p) { return p.id; });
    markParticipants(state.members);
    officeBegin(topic, turns);
    addSystem('회의 개시 · ' + turns + '턴 · 참석 ' + built.members.length + '명 · 안건 「' + topic + '」');

    for (var i = 0; i < built.lines.length; i++) {
      var line = built.lines[i];
      setMeter(i, turns, line.turn + '턴 · ' + line.label);
      setSpeaking(line.speaker);
      seatTyping(line.speaker);
      var bubble = addTyping(line.speaker);
      await wait(thinkTime(line.text));
      if (state.runId !== runId) return;
      bubble.remove();
      addMessage(line);
      state.transcript.push(line);
      seatSay(line);
      /* 발언 직후 말풍선을 잠깐 보여 주고 다음 사람으로 넘어간다 */
      await wait(state.pace === 'fast' ? 420 : 780);
      if (state.runId !== runId) return;
    }

    var elapsed = Date.now() - state.startedAt;
    setSpeaking(null);
    setMeter(turns, turns, '회의 종료');
    addSystem('⏱ ' + elapsedLabel(elapsed) + ' · ' + built.members.length + '인 합의 도출');

    state.result = buildResult(topic, turns, built.domain, elapsed, new Date(), built.members);
    state.entryId = String(Date.now());
    var entry = {
      id: state.entryId,
      topic: topic,
      turns: turns,
      when: state.result.when,
      result: state.result,
      transcript: state.transcript
    };
    var list = readHistory();
    list.unshift(entry);
    writeHistory(list);
    renderHistoryCount();

    state.running = false;
    state.finished = true;
    el.startBtn.disabled = false;
    el.skipBtn.hidden = true;
    el.roomFoot.hidden = false;
    el.footNote.textContent = turns + '턴 회의 완료 · ' + elapsedLabel(elapsed);
    officeDone();

    await wait(320);
    if (state.runId !== runId) return;
    openResult(state.result, state.transcript, { celebrate: true });
  }

  /* ─────────────────────────────────────────
     12. 결과 모달
     ───────────────────────────────────────── */
  function openResult(result, transcript, opts) {
    opts = opts || {};
    var d = new Date(result.when);
    var members = pickMembers(result.participants || ALL_IDS);

    el.resultTopic.textContent = '「' + result.topic + '」';
    el.resultTitle.textContent = members.length + '명의 목소리가 하나로 모였습니다';
    el.adviceTitle.textContent = members.length + '인 각자의 한 줄 조언';
    el.resultMeta.innerHTML = [
      '<li>' + dateLabel(d) + '</li>',
      '<li>' + result.turns + '턴</li>',
      '<li>소요 ' + elapsedLabel(result.elapsedMs) + '</li>',
      '<li>참석 ' + members.length + '명</li>'
    ].join('');

    el.verdictText.textContent = result.verdict;
    el.verdictSub.textContent = result.verdictSub;

    el.roadmap.innerHTML = result.roadmap.map(function (s) {
      return '<li class="step">' +
        '<span class="step__no">' + s.no + '</span>' +
        '<div class="step__body">' +
          '<div class="step__top">' +
            '<span class="step__title">' + esc(s.title) + '</span>' +
            '<span class="step__period">' + esc(s.period) + '</span>' +
            '<span class="step__owner step__owner--' + esc(s.owner) + '">' + esc(s.ownerName) + '</span>' +
          '</div>' +
          '<p class="step__detail">' + esc(s.detail) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    el.checkpoints.innerHTML = (result.checkpoints || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');
    el.dissensus.innerHTML = (result.dissensus || []).map(function (t) {
      return '<li>' + esc(t) + '</li>';
    }).join('');

    el.adviceList.innerHTML = (result.advice || []).map(function (a) {
      return '<li class="advice__row advice__row--' + esc(a.id) + '">' +
        avatarHTML(a.id, 'sm') +
        '<div class="advice__body">' +
          '<span class="advice__who"><strong>' + esc(a.name) + '</strong><small>' + esc(a.role || '') + '</small></span>' +
          '<p class="advice__text">' + esc(a.text) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    state.result = result;
    state.transcript = transcript || [];
    openModal(el.resultModal);
    if (opts.celebrate) confetti();
  }

  function currentEntry() {
    return {
      topic: state.result.topic,
      result: state.result,
      transcript: state.transcript
    };
  }

  function copyMinutes(btn) {
    if (!state.result) return;
    var text = toMinutes(currentEntry());
    var done = function () {
      if (btn) flashCopy(btn);
      toast('회의록을 복사했어요');
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('복사가 막혔어요. 마크다운 저장을 써 주세요'); }
    document.body.removeChild(ta);
  }

  function flashCopy(btn) {
    var original = btn.textContent;
    btn.textContent = '복사됨 ✓';
    btn.classList.add('is-done');
    setTimeout(function () {
      btn.textContent = original;
      btn.classList.remove('is-done');
    }, 1600);
  }

  function downloadMinutes() {
    if (!state.result) return;
    var text = toMinutes(currentEntry());
    var name = '5인회의록_' + state.result.topic.replace(/[\\/:*?"<>|\n]/g, ' ').trim().slice(0, 28) + '_' + shortDate(new Date(state.result.when)) + '.md';
    var blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1200);
    toast('마크다운으로 저장했어요');
  }

  /* ─────────────────────────────────────────
     13. 모달 공통
     ───────────────────────────────────────── */
  function openModal(modal) {
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var scroller = modal.querySelector('.modal__scroll');
    if (scroller) scroller.scrollTop = 0;
    var panel = modal.querySelector('.modal__panel');
    if (panel) {
      panel.setAttribute('tabindex', '-1');
      setTimeout(function () {
        try { panel.focus({ preventScroll: true }); } catch (e) { panel.focus(); }
      }, 60);
    }
  }
  function closeModal(modal) {
    modal.hidden = true;
    if (!$$('.modal').some(function (m) { return !m.hidden; })) {
      document.body.style.overflow = '';
    }
  }
  function anyModalOpen() {
    return $$('.modal').some(function (m) { return !m.hidden; });
  }

  function confetti() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var host = el.confetti;
    host.innerHTML = '';
    var colors = ['#34e0a1', '#8b7bff', '#ff7f9e', '#3ddc84', '#4cc9f0', '#ffd479', '#ffffff'];
    for (var i = 0; i < 72; i++) {
      var s = document.createElement('i');
      s.style.left = (Math.random() * 100) + '%';
      s.style.background = colors[i % colors.length];
      s.style.setProperty('--dx', (Math.random() * 180 - 90).toFixed(0) + 'px');
      s.style.animationDuration = (1.5 + Math.random() * 1.6).toFixed(2) + 's';
      s.style.animationDelay = (Math.random() * 0.5).toFixed(2) + 's';
      s.style.opacity = 0.65 + Math.random() * 0.35;
      s.style.width = (4 + Math.random() * 5).toFixed(0) + 'px';
      s.style.height = (8 + Math.random() * 8).toFixed(0) + 'px';
      host.appendChild(s);
    }
    setTimeout(function () { host.innerHTML = ''; }, 4200);
  }

  /* ─────────────────────────────────────────
     14. 지난 회의
     ───────────────────────────────────────── */
  function renderHistoryCount() {
    var n = readHistory().length;
    el.historyCount.textContent = String(n);
    el.historyCount.hidden = n === 0;
  }

  function renderHistory() {
    var list = readHistory();
    if (!list.length) {
      el.historyList.innerHTML = '<li class="history-empty">아직 저장된 회의가 없어요. 첫 회의를 열어 보세요.</li>';
      el.clearHistoryBtn.hidden = true;
      return;
    }
    el.clearHistoryBtn.hidden = false;
    el.historyList.innerHTML = list.map(function (item) {
      var d = new Date(item.when);
      var count = (item.result && item.result.participants) ? item.result.participants.length : 2;
      return '<li class="history-row">' +
        '<button type="button" class="history-item" data-id="' + esc(item.id) + '">' +
          '<span class="history-item__main">' +
            '<span class="history-item__topic">' + esc(item.topic) + '</span>' +
            '<span class="history-item__meta">' + dateLabel(d) + ' · ' + count + '명 · ' + item.turns + '턴</span>' +
          '</span>' +
        '</button>' +
        '<button type="button" class="history-item__del" data-del="' + esc(item.id) + '" aria-label="이 회의 삭제">✕</button>' +
      '</li>';
    }).join('');
  }

  function loadHistoryEntry(id) {
    var list = readHistory();
    var found = list.filter(function (x) { return x.id === id; })[0];
    if (!found) return;
    closeModal(el.historyModal);
    openResult(found.result, found.transcript, {});
  }

  /* ─────────────────────────────────────────
     15. 참가자 UI
     ───────────────────────────────────────── */
  function renderPeople() {
    el.people.innerHTML = PEOPLE.map(function (p) {
      return '<div class="person person--' + p.id + '" data-person="' + p.id + '">' +
        '<span class="avatar avatar--' + p.id + '" aria-hidden="true">' + esc(p.initial) + '</span>' +
        '<span class="person__meta">' +
          '<strong>' + esc(p.name) + '</strong>' +
          '<small>' + esc(p.en) + ' · ' + esc(p.role) + '</small>' +
        '</span>' +
      '</div>';
    }).join('');
    el.personMap = {};
    $$('.person', el.people).forEach(function (node) {
      el.personMap[node.getAttribute('data-person')] = node;
    });
  }

  function renderMembers() {
    el.membersEl.innerHTML = PEOPLE.map(function (p) {
      var on = state.members.indexOf(p.id) !== -1;
      return '<button type="button" class="member' + (on ? ' is-on' : '') + '" data-member="' + p.id + '" aria-pressed="' + on + '" ' +
        'title="' + esc(p.short) + '">' +
        '<span class="avatar avatar--' + p.id + ' avatar--xs" aria-hidden="true">' + esc(p.initial) + '</span>' +
        '<span class="member__meta"><strong>' + esc(p.name) + '</strong><small>' + esc(p.tag) + '</small></span>' +
        '<span class="member__check" aria-hidden="true">✓</span>' +
      '</button>';
    }).join('');
    updateStartLabel();
  }

  function updateStartLabel() {
    if (!el.startBtn) return;
    var label = el.startBtn.querySelector('span');
    if (label) label.textContent = state.members.length + '인 회의 시작';
  }

  function toggleMember(id) {
    var i = state.members.indexOf(id);
    if (i === -1) {
      state.members = ALL_IDS.filter(function (x) {
        return x === id || state.members.indexOf(x) !== -1;
      });
    } else {
      if (state.members.length <= 2) {
        toast('회의는 최소 두 명이 필요해요');
        return;
      }
      state.members = state.members.filter(function (x) { return x !== id; });
    }
    renderMembers();
    savePrefs();
    syncSeats();
  }

  /* ─────────────────────────────────────────
     16. 프롬프트 가이드
     ───────────────────────────────────────── */
  function renderGuide() {
    var cards = PEOPLE.map(function (p) {
      return '<section class="prompt-card prompt-card--' + p.id + '">' +
        '<div class="prompt-card__head">' +
          avatarHTML(p.id, 'sm') +
          '<div><strong>' + esc(p.name) + '에게</strong><small>' + esc(p.en) + ' · ' + esc(p.tag) + '</small></div>' +
          '<button type="button" class="copy-chip" data-copy="prompt-' + p.id + '">복사</button>' +
        '</div>' +
        '<pre class="prompt-body" id="prompt-' + p.id + '">' + esc(p.prompt) + '</pre>' +
      '</section>';
    }).join('');

    var host = '<section class="prompt-card prompt-card--host">' +
      '<div class="prompt-card__head">' +
        '<span class="avatar avatar--host avatar--sm" aria-hidden="true">나</span>' +
        '<div><strong>진행자(나)용</strong><small>회의를 여는 한 줄</small></div>' +
        '<button type="button" class="copy-chip" data-copy="prompt-host">복사</button>' +
      '</div>' +
      '<pre class="prompt-body" id="prompt-host">' + esc(HOST_PROMPT) + '</pre>' +
    '</section>';

    el.guideList.innerHTML = cards + host;

    $$('.copy-chip', el.guideList).forEach(function (chip) {
      chip.addEventListener('click', function () {
        var target = document.getElementById(chip.getAttribute('data-copy'));
        if (!target) return;
        var text = target.textContent;
        var done = function () { flashCopy(chip); toast('프롬프트를 복사했어요'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
        } else {
          fallbackCopy(text, done);
        }
      });
    });
  }

  /* ─────────────────────────────────────────
     17. 초기화
     ───────────────────────────────────────── */
  var CHIPS = [
    '직장인 AI 블로그 수익화',
    '피닉스 자동매매 리스크 관리',
    '크몽 전자책 기획',
    '유튜브 쇼츠 채널 키우기',
    '12월 생활비 30% 줄이기',
    '5인 AI 회의실 2탄 기획'
  ];

  function startFromInput() {
    var raw = el.topic.value.trim();
    if (!raw) {
      el.topicForm.classList.add('shake');
      setTimeout(function () { el.topicForm.classList.remove('shake'); }, 600);
      el.topic.focus();
      toast('주제를 먼저 적어 주세요');
      return;
    }
    if (state.running) return;
    var checked = $('input[name="turns"]:checked');
    state.turns = checked ? Number(checked.value) : (state.turns || 10);
    savePrefs();
    runMeeting(raw.length > 90 ? raw.slice(0, 90) : raw, state.turns, state.members.slice());
  }

  function newMeeting() {
    state.runId++;
    state.skip = true;
    state.running = false;
    state.timers.forEach(function (t) { clearTimeout(t.id); t.resolve(); });
    state.timers = [];
    el.setup.hidden = false;
    el.startBtn.disabled = false;
    el.skipBtn.hidden = true;
    el.skipBtn.disabled = false;
    resetRoom();
    el.topic.disabled = false;
    el.topic.focus();
    el.topic.select();
    el.setup.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function init() {
    el.setup = $('#setup');
    el.topicForm = $('#topicForm');
    el.topic = $('#topic');
    el.startBtn = $('#startBtn');
    el.chips = $('#chips');
    el.membersEl = $('#members');
    el.people = $('#people');
    el.room = $('#room');
    el.thread = $('#thread');
    el.roomFoot = $('#roomFoot');
    el.footNote = $('#footNote');
    el.skipBtn = $('#skipBtn');
    el.meterLabel = $('#meterLabel');
    el.meterFill = $('#meterFill');
    el.turnNow = $('#turnNow');
    el.turnTotal = $('#turnTotal');
    el.resultModal = $('#resultModal');
    el.resultTitle = $('#resultTitle');
    el.adviceTitle = $('#adviceTitle');
    el.resultTopic = $('#resultTopic');
    el.resultMeta = $('#resultMeta');
    el.verdictText = $('#verdictText');
    el.verdictSub = $('#verdictSub');
    el.roadmap = $('#roadmap');
    el.checkpoints = $('#checkpoints');
    el.dissensus = $('#dissensus');
    el.adviceList = $('#adviceList');
    el.guideModal = $('#guideModal');
    el.guideList = $('#guideList');
    el.historyModal = $('#historyModal');
    el.historyList = $('#historyList');
    el.historyCount = $('#historyCount');
    el.clearHistoryBtn = $('#clearHistoryBtn');
    el.toast = $('#toast');
    el.confetti = $('#confetti');
    el.copyBtn = $('#copyBtn');
    el.downloadBtn = $('#downloadBtn');
    el.office = $('#office');
    el.officeSub = $('#officeSub');
    el.officeSeats = $('#officeSeats');
    el.officeProgress = $('#officeProgress');
    el.officeTopic = $('#officeTopic');
    el.officeClock = $('#officeClock');
    el.motionBtn = $('#motionBtn');
    el.motionLabel = $('#motionLabel');

    renderPeople();
    EMPTY_HTML = el.thread.innerHTML;

    /* 환경 설정 복원 */
    var p = prefs();
    if (p.turns && PLANS[p.turns]) {
      $$('input[name="turns"]').forEach(function (r) { r.checked = Number(r.value) === Number(p.turns); });
      state.turns = Number(p.turns);
    }
    if (p.pace) {
      $$('input[name="pace"]').forEach(function (r) { r.checked = r.value === p.pace; });
      state.pace = p.pace;
    }
    if (Array.isArray(p.members) && p.members.length >= 2) {
      state.members = ALL_IDS.filter(function (id) { return p.members.indexOf(id) !== -1; });
      if (state.members.length < 2) state.members = ALL_IDS.slice();
    }
    renderMembers();
    el.turnTotal.textContent = String(state.turns);

    /* 오피스 뷰 · 모션 */
    renderOffice();
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    setMotion(typeof p.motion === 'boolean' ? p.motion : !reduceMotion);
    setView(p.view === 'office' ? 'office' : 'basic');
    officeHome();
    officeClockTick();
    setInterval(officeClockTick, 1000);

    $$('.viewswitch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () { setView(btn.getAttribute('data-view')); });
    });
    if (el.motionBtn) {
      el.motionBtn.addEventListener('click', function () { setMotion(!state.motion); });
    }

    /* 칩 */
    el.chips.innerHTML = CHIPS.map(function (t, i) {
      return '<button type="button" class="chip" data-i="' + i + '">' + esc(t) + '</button>';
    }).join('');

    el.chips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn || state.running) return;
      el.topic.value = CHIPS[Number(btn.getAttribute('data-i'))];
      startFromInput();
    });

    /* 참가자 토글 */
    el.membersEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.member');
      if (!btn || state.running) return;
      toggleMember(btn.getAttribute('data-member'));
    });

    /* 시작 */
    el.topicForm.addEventListener('submit', function (e) {
      e.preventDefault();
      startFromInput();
    });

    $$('input[name="turns"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.turns = Number(r.value);
        savePrefs();
        setMeter(0, state.turns, '대기 중');
      });
    });
    $$('input[name="pace"]').forEach(function (r) {
      r.addEventListener('change', function () { state.pace = r.value; savePrefs(); });
    });

    el.skipBtn.addEventListener('click', skipAll);
    $('#newMeetingBtn').addEventListener('click', newMeeting);
    $('#openMinutesBtn').addEventListener('click', function () {
      if (state.result) openResult(state.result, state.transcript, {});
    });

    /* 모달 닫기 */
    $$('[data-close]').forEach(function (b) {
      b.addEventListener('click', function () {
        var modal = b.closest('.modal');
        if (modal) closeModal(modal);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && anyModalOpen()) {
        $$('.modal').forEach(function (m) { if (!m.hidden) closeModal(m); });
      }
    });

    /* 결과 액션 */
    el.copyBtn.addEventListener('click', function () { copyMinutes(el.copyBtn); });
    el.downloadBtn.addEventListener('click', downloadMinutes);
    $('#guideFromResultBtn').addEventListener('click', function () {
      closeModal(el.resultModal);
      openModal(el.guideModal);
    });

    /* 가이드 */
    renderGuide();
    $('#guideBtn').addEventListener('click', function () { openModal(el.guideModal); });

    /* 지난 회의 */
    $('#historyBtn').addEventListener('click', function () {
      renderHistory();
      openModal(el.historyModal);
    });
    el.historyList.addEventListener('click', function (e) {
      var del = e.target.closest('[data-del]');
      if (del) {
        e.stopPropagation();
        e.preventDefault();
        var id = del.getAttribute('data-del');
        writeHistory(readHistory().filter(function (x) { return x.id !== id; }));
        renderHistory();
        renderHistoryCount();
        toast('삭제했어요');
        return;
      }
      var item = e.target.closest('.history-item');
      if (item) loadHistoryEntry(item.getAttribute('data-id'));
    });
    el.historyList.addEventListener('keydown', function (e) {
      var del = e.target.closest && e.target.closest('[data-del]');
      if (del && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        del.click();
      }
    });
    el.clearHistoryBtn.addEventListener('click', function () {
      if (!readHistory().length) return;
      if (!window.confirm('저장된 회의를 모두 지울까요? 되돌릴 수 없어요.')) return;
      writeHistory([]);
      renderHistory();
      renderHistoryCount();
      toast('모두 지웠어요');
    });

    renderHistoryCount();
    el.topic.focus();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
