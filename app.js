/* ═══════════════════════════════════════════════════════════
   릴라 · 뮤즈 AI 회의실
   - 내장 토론 시나리오 엔진 + 회의 UI
   ═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ─────────────────────────────────────────
     1. 지식 라이브러리
     각 도메인 필드 설명
       m      : 추적 지표 3개 [0]=핵심, [1]=보조, [2]=참고
       cost   : 투입 상한(시간·비용)
       risk   : 이 계획이 무너지는 지점
       quick  : 첫 주에 가능한 최소 액션
       kpi    : 도달 목표선
       shrink : 안 될 때 줄이는 방법
       trend  : 뮤즈가 보는 흐름
       idea   : 뮤즈의 전략 아이디어
       lever  : 지속되는 차별점
       exp    : 한 번 만든 걸 여러 번 쓰는 구조
       short  : 결론용 한 줄 방향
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
      trend: 'AI 요약 검색이 정보형 글의 클릭을 먹고 있어서, 경험과 숫자가 들어간 글만 살아남는 흐름',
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
      trend: '개인 자동매매가 흔해지면서 전략보다 리스크 관리 기록이 차별점이 되는 흐름',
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
      trend: '정보는 무료가 넘치는데 정리된 순서는 돈을 내는 시장으로 굳어지는 흐름',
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
      trend: '가격 경쟁은 끝났고 누가 파는가가 남는 시장으로 이동하는 흐름',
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
      trend: '짧은 영상으로 유입하고 긴 영상으로 신뢰를 쌓는 2단 구조가 표준이 된 흐름',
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
      trend: 'AI로 누구나 만들 수 있게 되면서 만들었는가보다 계속 쓰는가가 기준이 된 흐름',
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
      trend: '노출은 플랫폼이 주지만 전환은 한 사람의 언어가 만드는 흐름',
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
      trend: '경력의 길이보다 무엇을 끝냈는가를 보는 채용으로 이동하는 흐름',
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
      trend: '강도 높은 운동보다 매일 가능한 최소 루틴이 살아남는 흐름',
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
      trend: '많이 보는 여행보다 한 곳에 오래 머무는 여행이 늘어난 흐름',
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
      trend: '인강을 끝까지 보는 것보다 틀린 문제만 다시 보는 방식이 성과를 내는 흐름',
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
      trend: '가격보다 생활 반경으로 집을 고르는 흐름',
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
      trend: '작은 구독이 큰 고정지출이 된 시대',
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
      trend: '여러 AI를 역할로 나눠 쓰는 멀티 에이전트 방식이 자리 잡는 흐름',
      idea: '역할이 다른 AI 2개를 붙여 서로 검수하게 하는 구조',
      lever: '무엇을 시킬지 아는 사람이 결국 이겨',
      exp: '프롬프트 1개 → 업무 1개 자동화 → 기록 공유로 이어지는 구조',
      short: '역할 분담형 AI 2개 운용과 1개 자동화'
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
      trend: '완벽한 계획보다 빠른 첫 결과물이 기회를 잡는 흐름',
      idea: '작은 결과물을 시리즈로 묶어 하나의 이야기로 만드는 것',
      lever: '꾸준히 남긴 기록이 결국 차별점이 돼',
      exp: '결과물 → 기록 → 공유로 이어지는 구조',
      short: '작은 결과물을 시리즈로 묶는 방식'
    }
  ];

  /* ─────────────────────────────────────────
     2. 발언 시나리오
     ───────────────────────────────────────── */
  var PHASE_META = {
    open:     { label: '프레임 제안' },
    clash:    { label: '정면 반박' },
    verify:   { label: '데이터 검증' },
    expand:   { label: '전략 확장' },
    pressure: { label: '리스크 점검' },
    pilot:    { label: '파일럿 설계' },
    deal:     { label: '조건부 합의' },
    close:    { label: '최종 합의' }
  };

  var PLANS = {
    4: ['open', 'clash', 'verify', 'close'],
    6: ['open', 'clash', 'verify', 'expand', 'deal', 'close'],
    8: ['open', 'clash', 'verify', 'expand', 'pressure', 'pilot', 'deal', 'close']
  };

  var M = '뮤즈';
  var L = '릴라';

  var LINES = {
    open: [
      function (c) {
        return '좋아, 「' + c.t + '」. 이걸 오늘 회의 안건으로 확정하자.\n\n'
          + '내가 먼저 기준을 세울게. 목표는 결정이지 상상이 아니야. 확인할 숫자는 세 개 — ' + c.d.m[0] + ', ' + c.d.m[1] + ', 그리고 내가 실제로 쓸 수 있는 시간. 첫 액션은 간단해. **' + c.d.quick + '**.\n\n'
          + '투입 상한은 ' + c.d.cost + '. 이 선을 넘는 제안은 오늘 안건에서 빼자. ' + M + ', 이 조건에서 네가 보는 기회는 뭐야? 말로만 말고 **왜 지금인지**까지 붙여서.';
      },
      function (c) {
        return '「' + c.t + '」 — 시작하자. 내 관점은 단순해. 이 주제는 하고 싶은 것이 아니라 **이번 달에 검증할 실험**으로 다뤄야 해.\n\n'
          + '기준은 ' + c.d.m[0] + ', ' + c.d.m[1] + ' 두 개. 첫 액션은 ' + c.d.quick + ', 여기까지는 내가 책임질 수 있어. 문제는 그다음이야. '
          + c.d.risk + ' — 그래서 확장은 숫자가 나온 뒤에 붙이자.\n\n'
          + M + ', 동의해? 아니면 네가 보는 다른 문이 있어?';
      }
    ],
    clash: [
      function (c) {
        return '동의는 하는데, 그 프레임이 조금 아쉬워. 숫자만 잡으면 「' + c.t + '」가 관리할 일이 돼 버려. 사람을 움직이는 건 숫자가 아니라 이야기야.\n\n'
          + '지금 흐름부터 보자. ' + c.d.trend + '이야. 그래서 나는 **' + c.d.idea + '** 쪽을 먼저 보고 싶어. 이건 지금 ' + c.d.m[0] + ' 지표가 0이어도 시작할 수 있어 — 오히려 그게 무기가 돼.\n\n'
          + L + ', 네 방식대로 4주 뒤에 뭐가 남아? 나는 다음에 또 할 이유가 남아야 한다고 봐.';
      },
      function (c) {
        return '계산은 맞아, ' + L + '. 근데 계산만 하면 아무것도 안 남아. 「' + c.t + '」에서 진짜 값이 붙는 지점은 효율이 아니라 **포지션**이야.\n\n'
          + c.d.trend + '이야 — 이 흐름을 타면 같은 노력에 두 배를 붙일 수 있어. 구체적으로는 ' + c.d.idea + '. 그리고 ' + c.d.lever + '.\n\n'
          + '솔직히 ' + c.d.risk + ' — 이건 피할 대상이 아니라 **차별점으로 쓸 수 있는 재료**야. 다 맞추려는 계획이 제일 위험해.';
      }
    ],
    verify: [
      function (c) {
        return '좋은데, 가격표가 안 붙어 있어. 그 아이디어를 굴리려면 ' + c.d.cost + '만큼이 더 들어. 그건 내 주 168시간에서 어디서 빼올 건데?\n\n'
          + '그리고 ' + c.d.risk + '. 이건 네가 재료라고 부른 그 지점이랑 정확히 같은 곳이야. 재료로 쓰려면 최소한 ' + c.d.m[1] + ' 지표는 추적해야 해.\n\n'
          + '조건을 걸자. ' + c.d.m[0] + ' 지표는 주 단위로 기록하고, 2주 연속 안 오르면 그 아이디어는 접고 첫 액션으로 돌아가. 이 조건이면 나는 네 실험에 찬성해.';
      },
      function (c) {
        return '잠깐, 숫자 정리하고 넘어가자. 그 아이디어는 매력적인데 실제로 굴러가려면 ' + c.d.cost + ' 만큼이 필요해. 내 기준에선 그게 이 회의에서 제일 큰 비용이야.\n\n'
          + '반대로 ' + c.d.quick + '는 거의 0원이고 1주일이면 결과가 보여. 그래서 순서를 바꾸자 — 네 아이디어를 버리는 게 아니라, 그 결과물 위에 얹는 거야.\n\n'
          + '단서 하나. 기록에서 ' + c.d.m[1] + ' 지표가 2주 연속 떨어지면 확장은 멈춘다.';
      }
    ],
    expand: [
      function (c) {
        return '그 순서, 나쁘지 않아. 인정할게. 그럼 한 겹만 더 얹자.\n\n'
          + '첫 결과물을 그냥 끝내지 말고 ' + c.d.exp + '로 묶어. 한 번 만든 걸 세 번 쓰는 거야. 추가 비용은 거의 없고 ' + c.d.m[0] + '에도 직접 도움이 돼.\n\n'
          + '그리고 ' + c.d.lever + ' — 이건 시간이 지나도 안 사라지는 차별점이야.';
      },
      function (c) {
        return '좋아, 그 선에서 나도 움직일게. 대신 이건 꼭 넣자.\n\n'
          + '아이디어는 이거야. ' + c.d.idea + '. 이걸 이벤트가 아니라 **반복 구조**로 만들어야 해. ' + c.d.exp + '처럼. 한 번 잘 되고 마는 기획은 다음 달에 아무것도 안 남아.\n\n'
          + '그리고 목표선은 이걸로 잡자 — ' + c.d.kpi + '. 잘하고 있는지를 감이 아니라 기록으로 알 수 있게.';
      }
    ],
    pressure: [
      function (c) {
        return '자, 현실 검사. 이 계획에서 제일 먼저 무너지는 건 나야. 일이 몰리는 주가 오면 회의에서 정한 것들도 같이 밀려.\n\n'
          + '그래서 최소 버전을 정하자. 못 한 주에도 지켜야 하는 건 딱 하나 — ' + c.d.m[0] + ' 기록은 무조건 남긴다. 나머지는 그 주에 포기해도 돼.\n\n'
          + M + ', 최소 버전에서도 네 아이디어 핵심이 살아 있게 만드는 방법 있어? 없으면 그건 여유 있을 때 항목으로 내려야 해.';
      }
    ],
    pilot: [
      function (c) {
        return '있어. 최소 버전에선 겉포장을 다 버리고 한 조각만 남기면 돼. 이름 붙이기, 구성, 시리즈 계획 다 빼고 — 첫 액션 하나만 남겨. ' + c.d.quick + '. 그거 하나야.\n\n'
          + '그 한 조각이면 1시간으로도 실험이 성립해. 결과가 좋으면 다시 부풀리면 되고, 아니면 그 조각만 버리면 돼. 손실이 제일 작은 형태야.\n\n'
          + L + ', 이 한 조각을 뭘로 측정할지만 정해 줘. 나는 그거면 충분해.';
      }
    ],
    deal: [
      function (c) {
        return '좋아, 정리된다. 내가 양보한 건 속도고, 네가 양보한 건 규모야. 둘 다 잃은 게 아니라 바꾼 거야.\n\n'
          + '합의안은 이거야. 1주차엔 첫 액션 — ' + c.d.quick + '. 2~3주차엔 네 아이디어를 최소 버전으로 한 번만 붙인다. 투입 상한은 ' + c.d.cost + ', 매주 같은 요일에 두 지표(' + c.d.m[0] + ', ' + c.d.m[1] + ')를 기록한다.\n\n'
          + '이 중 하나라도 2주 연속 어긋나면 다음 회의에서 이 계획을 다시 깎는다. 이 조건, 받아?';
      }
    ],
    close: [
      function (c) {
        return '받아. 그럼 결론은 이렇게 남기자.\n\n'
          + '「' + c.t + '」 — 이 주제는 거창한 도전이 아니라 **작게 시작해서 기록으로 키우는 프로젝트**로 정의한다. 첫 결과물은 1주 안에, 확장은 숫자가 나온 뒤에.\n\n'
          + '그리고 하나만 기억하자. 우리가 지금 합의한 건 계획이 아니라 **다음 회의에 가져갈 데이터**야. 데이터가 오면 결론도 더 정확해져. 정리해서 팝업으로 띄울게.';
      }
    ]
  };

  /* ─────────────────────────────────────────
     3. 유틸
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

  function buildScript(topic, turns) {
    var domain = detectDomain(topic);
    var plan = PLANS[turns] || PLANS[6];
    var ctx = { t: topic, d: domain };
    var seed = hash(topic + '|' + turns);
    var out = [];
    for (var i = 0; i < plan.length; i++) {
      var key = plan[i];
      var variants = LINES[key];
      var fn = variants[(seed + i * 7) % variants.length];
      out.push({
        speaker: (i % 2 === 0) ? 'lila' : 'muse',
        name: (i % 2 === 0) ? '릴라' : '뮤즈',
        phase: key,
        label: PHASE_META[key].label,
        turn: i + 1,
        text: fn(ctx)
      });
    }
    return { lines: out, domain: domain };
  }

  function buildResult(topic, turns, domain, elapsedMs, when) {
    var m0 = domain.m[0], m1 = domain.m[1];
    return {
      topic: topic,
      turns: turns,
      domain: domain.id,
      when: when.toISOString(),
      elapsedMs: elapsedMs,
      verdict: '「' + topic + '」. 방향은 ' + domain.short + ' 쪽으로 잡는다. 첫 결과물은 1주 안에 꺼내고, 확장 여부는 ' + m0 + '·' + m1 + ' 기록이 결정한다.',
      verdictSub: '핵심 판단 — ' + domain.kpi + '까지 가는 데 필요한 건 더 큰 계획이 아니라, 이번 주에 끝나는 한 조각이었다.',
      roadmap: [
        { no: 1, title: '작게 시작 — 첫 결과물 하나', period: '1주차', owner: 'lila', ownerName: '릴라',
          detail: domain.quick + '. 비용은 0원에 가깝게, 끝나면 ' + m0 + '의 기준선을 기록한다.' },
        { no: 2, title: '한 조각만 확장', period: '2~3주차', owner: 'muse', ownerName: '뮤즈',
          detail: domain.idea + '. 이걸 최소 버전으로 한 번만 실험. 투입 상한은 ' + domain.cost + ', 추가 시간은 주 1시간.' },
        { no: 3, title: '기록으로 판정', period: '4~6주차', owner: 'both', ownerName: '릴라 + 뮤즈',
          detail: m0 + '·' + m1 + ' 두 지표가 2주 연속 상승하면 확장, 아니면 ' + domain.shrink + '로 정한다. 목표선은 ' + domain.kpi + '.' }
      ],
      checkpoints: [
        '매주 같은 요일에 두 지표(' + m0 + ', ' + m1 + ')를 기록한다 — 기록이 없으면 다음 회의도 없다',
        domain.risk + ' — 이 신호가 보이면 ' + domain.shrink + '로 정한다',
        '투입 상한(' + domain.cost + ')을 넘기면 계획을 다시 깎는다'
      ],
      lilaTips: [
        '기록은 예쁘게 하지 마. 숫자 한 줄이면 충분해.',
        m0 + ' 지표가 2주 연속 안 움직이면 ' + domain.shrink + '로 정한다. 미련이 손해를 만든다.',
        '첫 결과물의 목표는 완성이 아니라 공개야.'
      ],
      museIdeas: [
        domain.exp + '로 한 번 만든 걸 세 번 써.',
        domain.lever + '.',
        m1 + ' 지표가 떨어진 이유를 적어 두면 그게 다음 회의의 재료가 돼. 실패 로그도 콘텐츠야.'
      ],
      dissensus: [
        '릴라 — 속도를 위해 규모를 줄이는 데까지만 동의. ' + m0 + ' 지표가 안 오르면 네 아이디어는 중단.',
        '뮤즈 — 중단보다 형식 바꾸기를 먼저 제안. 투입을 늘리지 않는 선에서 한 번 더.'
      ]
    };
  }

  /* ─────────────────────────────────────────
     4. 회의록 (마크다운)
     ───────────────────────────────────────── */
  function toMinutes(entry) {
    var r = entry.result;
    var d = new Date(r.when);
    var out = [];
    out.push('# 📋 회의록 — ' + r.topic);
    out.push('');
    out.push('- 일시: ' + dateLabel(d));
    out.push('- 참석: 릴라 (Pickle · 실행) / 뮤즈 (Meta Muse · 전략)');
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
    out.push('## 💚 릴라의 실전 조언');
    out.push('');
    for (var k = 0; k < r.lilaTips.length; k++) out.push('- ' + r.lilaTips[k]);
    out.push('');
    out.push('## 💜 뮤즈의 확장 아이디어');
    out.push('');
    for (var n = 0; n < r.museIdeas.length; n++) out.push('- ' + r.museIdeas[n]);
    out.push('');
    out.push('## ⚔️ 합의되지 않은 것');
    out.push('');
    for (var q = 0; q < r.dissensus.length; q++) out.push('- ' + r.dissensus[q]);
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
    out.push('_릴라 · 뮤즈 AI 회의실 · https://hongyangkyu-sys.github.io/lila-muse-meeting-room/_');
    return out.join('\n');
  }

  /* ─────────────────────────────────────────
     5. 상태
     ───────────────────────────────────────── */
  var STORE_KEY = 'lila-muse-history-v1';
  var PREF_KEY = 'lila-muse-prefs-v1';

  var state = {
    runId: 0,
    running: false,
    finished: false,
    skip: false,
    timers: [],
    topic: '',
    turns: 6,
    pace: 'calm',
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
    try { localStorage.setItem(PREF_KEY, JSON.stringify({ turns: state.turns, pace: state.pace })); } catch (e) {}
  }
  function readHistory() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
      return Array.isArray(raw) ? raw : [];
    } catch (e) { return []; }
  }
  function writeHistory(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list.slice(0, 15))); } catch (e) {}
  }

  /* ─────────────────────────────────────────
     6. 렌더링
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
  }

  function setSpeaking(speaker) {
    el.personLila.classList.toggle('is-speaking', speaker === 'lila');
    el.personMuse.classList.toggle('is-speaking', speaker === 'muse');
  }

  function avatarHTML(speaker) {
    return '<span class="avatar avatar--' + speaker + '" aria-hidden="true">' + (speaker === 'lila' ? '릴' : '뮤') + '</span>';
  }

  function nearBottom() {
    var t = el.thread;
    return t.scrollHeight - t.scrollTop - t.clientHeight < 140;
  }
  function atPageBottom() {
    var doc = document.documentElement;
    return window.innerHeight + window.scrollY >= doc.scrollHeight - 240;
  }
  function scrollDown(force) {
    var t = el.thread;
    var inner = t.scrollHeight - t.clientHeight > 4;
    if (inner) {
      if (force || nearBottom()) t.scrollTop = t.scrollHeight;
      return;
    }
    /* 모바일: 스레드가 페이지 흐름에 있을 때는 페이지를 따라 내린다 */
    if (force || atPageBottom()) {
      var last = t.lastElementChild;
      if (last && last.scrollIntoView) last.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }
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
          '<span class="bubble__name">' + line.name + '</span>' +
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
    state.transcript = [];
    state.result = null;
    state.finished = false;
    state.skip = false;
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
    var base = state.pace === 'fast' ? 220 : 780;
    var per = state.pace === 'fast' ? 2 : 5;
    return Math.min(state.pace === 'fast' ? 700 : 2400, base + text.length * per);
  }

  /* ─────────────────────────────────────────
     7. 회의 실행
     ───────────────────────────────────────── */
  async function runMeeting(topic, turns) {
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
    el.room.scrollIntoView({ behavior: 'smooth', block: 'start' });

    var built = buildScript(topic, turns);
    addSystem('회의 개시 · ' + turns + '턴 · 안건 「' + topic + '」');

    for (var i = 0; i < built.lines.length; i++) {
      var line = built.lines[i];
      setMeter(i, turns, line.turn + '턴 · ' + line.label);
      setSpeaking(line.speaker);
      var bubble = addTyping(line.speaker);
      await wait(thinkTime(line.text));
      if (state.runId !== runId) return;
      bubble.remove();
      addMessage(line);
      state.transcript.push(line);
    }

    var elapsed = Date.now() - state.startedAt;
    setSpeaking(null);
    setMeter(turns, turns, '회의 종료');
    addSystem('⏱ ' + elapsedLabel(elapsed) + ' · 만장일치 결론 도출');

    state.result = buildResult(topic, turns, built.domain, elapsed, new Date());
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

    await wait(320);
    if (state.runId !== runId) return;
    openResult(state.result, state.transcript, { celebrate: true });
  }

  /* ─────────────────────────────────────────
     8. 결과 모달
     ───────────────────────────────────────── */
  function openResult(result, transcript, opts) {
    opts = opts || {};
    var d = new Date(result.when);

    el.resultTopic.textContent = '「' + result.topic + '」';
    el.resultMeta.innerHTML = [
      '<li>' + dateLabel(d) + '</li>',
      '<li>' + result.turns + '턴</li>',
      '<li>소요 ' + elapsedLabel(result.elapsedMs) + '</li>',
      '<li>참석 2명</li>'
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
            '<span class="step__owner step__owner--' + s.owner + '">' + esc(s.ownerName) + '</span>' +
          '</div>' +
          '<p class="step__detail">' + esc(s.detail) + '</p>' +
        '</div>' +
      '</li>';
    }).join('');

    el.checkpoints.innerHTML = result.checkpoints.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    el.dissensus.innerHTML = result.dissensus.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    el.lilaTips.innerHTML = result.lilaTips.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
    el.museIdeas.innerHTML = result.museIdeas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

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
    var name = '회의록_' + state.result.topic.replace(/[\\/:*?"<>|\n]/g, ' ').trim().slice(0, 28) + '_' + shortDate(new Date(state.result.when)) + '.md';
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
     9. 모달 공통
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
    var colors = ['#34e0a1', '#8b7bff', '#7cf9cb', '#b7adff', '#ffd479', '#ffffff'];
    for (var i = 0; i < 64; i++) {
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
     10. 지난 회의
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
      return '<li class="history-row">' +
        '<button type="button" class="history-item" data-id="' + esc(item.id) + '">' +
          '<span class="history-item__main">' +
            '<span class="history-item__topic">' + esc(item.topic) + '</span>' +
            '<span class="history-item__meta">' + dateLabel(d) + ' · ' + item.turns + '턴</span>' +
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
     11. 초기화
     ───────────────────────────────────────── */
  var CHIPS = [
    { t: '직장인 AI 블로그 수익화' },
    { t: '피닉스 자동매매 리스크 관리', muse: true },
    { t: '크몽 전자책 기획' },
    { t: '유튜브 쇼츠 채널 키우기', muse: true },
    { t: '12월 생활비 30% 줄이기' },
    { t: '릴라·뮤즈 회의실 2탄 기획', muse: true }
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
    state.turns = checked ? Number(checked.value) : (state.turns || 6);
    runMeeting(raw.length > 90 ? raw.slice(0, 90) : raw, state.turns);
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
    el.room = $('#room');
    el.thread = $('#thread');
    el.roomFoot = $('#roomFoot');
    el.footNote = $('#footNote');
    el.skipBtn = $('#skipBtn');
    el.meterLabel = $('#meterLabel');
    el.meterFill = $('#meterFill');
    el.turnNow = $('#turnNow');
    el.turnTotal = $('#turnTotal');
    el.personLila = $('#personLila');
    el.personMuse = $('#personMuse');
    el.resultModal = $('#resultModal');
    el.resultTopic = $('#resultTopic');
    el.resultMeta = $('#resultMeta');
    el.verdictText = $('#verdictText');
    el.verdictSub = $('#verdictSub');
    el.roadmap = $('#roadmap');
    el.checkpoints = $('#checkpoints');
    el.dissensus = $('#dissensus');
    el.lilaTips = $('#lilaTips');
    el.museIdeas = $('#museIdeas');
    el.guideModal = $('#guideModal');
    el.historyModal = $('#historyModal');
    el.historyList = $('#historyList');
    el.historyCount = $('#historyCount');
    el.clearHistoryBtn = $('#clearHistoryBtn');
    el.toast = $('#toast');
    el.confetti = $('#confetti');
    el.copyBtn = $('#copyBtn');
    el.downloadBtn = $('#downloadBtn');

    EMPTY_HTML = el.thread.innerHTML;

    /* 환경 설정 복원 */
    var p = prefs();
    if (p.turns) {
      var radio = $$('input[name="turns"]')[0];
      $$('input[name="turns"]').forEach(function (r) { r.checked = Number(r.value) === Number(p.turns); });
      state.turns = Number(p.turns) || (radio ? Number(radio.value) : 6);
    }
    if (p.pace) {
      $$('input[name="pace"]').forEach(function (r) { r.checked = r.value === p.pace; });
      state.pace = p.pace;
    }
    el.turnTotal.textContent = String(state.turns);

    /* 칩 */
    el.chips.innerHTML = CHIPS.map(function (c, i) {
      return '<button type="button" class="chip' + (c.muse ? ' chip--muse' : '') + '" data-i="' + i + '">' + esc(c.t) + '</button>';
    }).join('');

    el.chips.addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn || state.running) return;
      var chip = CHIPS[Number(btn.getAttribute('data-i'))];
      el.topic.value = chip.t;
      startFromInput();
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
    $('#guideBtn').addEventListener('click', function () {
      renderHistoryCount();
      openModal(el.guideModal);
    });
    $$('.copy-chip').forEach(function (chip) {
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
