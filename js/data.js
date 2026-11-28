/* ============================================================
   KIMART HQ · 작전 데이터
   부서를 늘리려면 DIVISIONS 배열에 항목 하나만 추가하면 됩니다.
   (spot 은 일러스트 위 배지 위치 — x/y 는 이미지 대비 %)
   ============================================================ */

const HQ_META = {
  title: 'KIMART HQ',
  subtitle: 'CLASSIFIED OPS',
  org: '걱정본부 통합 작전 상황실',
  stage: { no: 1, total: 4, name: '블로그 키우기 — 애드포스트 승인이 목표' },
  deadline: {
    date: '2026-12-10',
    label: '못산템 판매 1건 마감',
    note: '이날까지 판매 1건이면 네이버페이 100만 원 이벤트 자동 응모'
  },
  adpost: {
    target: 50,
    updated: '2026-11-29 공개 글 기준',
    blogs: [
      { name: '모카', count: 25, today: 0, nbToday: 0, nbTotal: 34 },
      { name: '호야', count: 3, today: 0, nbToday: 0, nbTotal: 16 },
      { name: '테디', count: 33, today: 0, nbToday: 0, nbTotal: 13 }
    ]
  },
  hotTopics: {
    month: '12월',
    topics: [
      '📌 11/30 불오징어집 실물 후기 (모카) — 출시 당일',
      '📌 12/9 헬로키티 하트 티라미수 2종 (모카)',
      '📌 12월 중순 딸기 샌드위치·디저트 (모카)',
      '🔥 [SNS] 심폐소생술 순서·주의사항 (호야)',
      '🔥 [실측1픽] 12월 편의점 1+1·와인 (모카)',
      '🔥 [실측] 12월 공모주 13곳·연말정산 (테디)'
    ]
  },
  drafts: {
    updated: '2026-11-29 새벽 점검 기준',
    blogs: [
      { name: '모카', count: 2 },
      { name: '호야', count: 0 },
      { name: '테디', count: 1 }
    ]
  },
  motsantem: {
    sales: 0,
    target: 1,
    actions: [
      '컬렉션을 먹거리·살림템 위주로 교체 (뷰티 3종 정리)',
      '벌집 샤워타올 후기 글 (테디) + 샵 링크 연결 — 임시저장 완료, 발행 대기',
      '불닭·비비고 만두 세트 글 (모카) + 샵 링크 연결',
      '인스타·스레드에 못산템 컬렉션 소개 올리기',
      '클립마다 쇼핑 커넥트 태그 달기 (가리비 클립 완료)'
    ]
  },
  signal: {
    lamp: 'yellow',
    text: 'D-11(못산템 0/1) · 불오징어집 클립 제작 완료 (앱 게시 대기) · 호야 중성지방·단백뇨 글 조립 중'
  }
};

/* ---------- 작전 국 (최대 8개까지 확장 가능) ---------- */
const DIVISIONS = [
  {
    id: 'div-01',
    code: 'DIV-01',
    num: '01',
    name: '지휘통제국',
    pinLabel: '피클 · 지휘실',
    avatar: 'assets/agent_pickle.png?v=13',
    agentState: 'sleeping',
    en: 'Command & Briefing',
    emblem: '🛡️',
    status: '가동 중',
    spot: { x: 52, y: 65 },
    summary: '06:00 아침 브리핑 · Drive 인수인계 24h 요약 · 크레딧/스케줄 통제',
    goal: '매일 06:00 통합 브리핑으로 하루 작전을 개시하고, 3교대 인수인계의 최근 24시간 변경분을 작성자까지 확인해 놓치지 않습니다. 크레딧과 스케줄은 이 국에서 한 줄로 통제합니다.',
    tasks: [
      { text: '06:00 아침 통합 브리핑 발송', done: true },
      { text: 'Google Drive 3교대 통합 인수인계 · 최근 24시간 변경분(작성자 포함) 확인', done: true },
      { text: '오늘 크레딧 잔량 · 요원 배치 · 스케줄 점검', done: true },
      '긴급 마감(못산템 12/10) 카운트 확인'
    ],
    agents: ['피클부장', '원장님'],
    times: ['00:00 자정 초기화', '06:00 아침 브리핑', '11:30 · 19:00 수치 갱신', '12:30 · 18:30 · 22:50 막내 감시', '23:00 하루 마무리'],
    links: []
  },
  {
    id: 'div-02',
    code: 'DIV-02',
    num: '02',
    name: '블로그작전국',
    pinLabel: '뮤즈 · 블로그',
    avatar: 'assets/agent_muse.png?v=13',
    agentState: 'sleeping',
    en: 'Blog Ops',
    emblem: '✍️',
    status: '가동 중',
    spot: { x: 15, y: 64 },
    summary: '🎯 미션: 모카 일 방문자 500명+ 유지 (현재 ~200명) · 테디(살림 주2회) · 호야(건강, 공개 글 3개) · 크리에이터샵 D-11',
    goal: '🎯 단기 미션: 모카 일 방문자 최소 500명대 유지! 검색어 앞배치+담백한 실속 제목과 신선도 회전판(월초/시즌/SNS 화제 비틀기), 실사 3장+로 3계정 성장.',
    tasks: [
      '🎯 미션: 모카 일 방문자 200 → 최소 500명대 유지',
      { text: '1p 빈집 실측 · 상위 30선 후킹 DB 반영', done: true },
      { text: '모카의 한입노트 — 치킨데이·홍가리비·프로필 샵 링크 연결', done: true },
      '클래식 노트 — 직장인 생활혜택·살림템 (주 2회)',
      { text: '호야 요산 글 발행 완료 (11/28 밤, 원장님 발행)', done: true },
      { text: '11/28 이웃추가 — 모카 30곳 · 호야 40곳 · 테디 8곳 (댓글 전부, 공감 원복분 재시도 안 함)', done: true },
      '크리에이터샵 못산템 컬렉션 링크 노출 (12/10까지 판매 1건)',
      '농심 불오징어집 (11/30 이마트 선출시) — 임시저장 완료 · 이미지 삽입만 남음'
    ],
    agents: ['뮤즈요원', '피클부장', '원장님'],
    times: ['18:00 이웃추가 · 공감 · 댓글', '22:30 블로그 사전 준비'],
    links: [
      { label: '크리에이터샵 · 모카의 한입노트', url: 'https://cshop.naver.com/mokashop' }
    ],
    progress: { label: '오늘 블로그 목표', value: 0, max: 3, unit: '편' }
  },
  {
    id: 'div-03',
    code: 'DIV-03',
    num: '03',
    name: 'K-Zen 미디어국',
    pinLabel: '피클 · K-Zen',
    avatar: 'assets/agent_pickle.png?v=13',
    agentState: 'sleeping',
    en: 'SNS & Reels',
    emblem: '🪷',
    status: '가동 중',
    spot: { x: 74, y: 62 },
    summary: '@kzen.note · 인스타 카드뉴스/릴스 · 틱톡 · 스레드 · 07:00/11:30/20:00 · Flow 50종 루프',
    goal: '하루 3타임(07:00 · 11:30 · 20:00)에 맞춰 불교 명언 카드뉴스와 9:16 릴스, 한영 병기 틱톡, 스레드로 같은 자산을 다른 결로 흘려보냅니다. 50종 라이브러리를 매일 4컷씩 채웁니다.',
    tasks: [
      '07:00 / 11:30 / 20:00 3타임 발행',
      '카드뉴스 · 인스타 릴스(9:16) · 틱톡(한영 병기) · 스레드 확장',
      '10:30 Google Flow 4컷 알람 · 50종 루프 라이브러리',
      '정규 BGM 5곡 로테이션',
      '21:00 다음날 시안 확정'
    ],
    agents: ['피클부장', '뮤즈요원', '원장님'],
    times: ['07:00 · 11:30 · 20:00 발행', '10:30 Flow 4컷', '21:00 다음날 시안'],
    links: [{ label: '인스타그램 @kzen.note', url: 'https://www.instagram.com/kzen.note/' }],
    progress: { label: '오늘 3타임 발행', value: 0, max: 3, unit: '편', sub: 'Flow 루프 누적 4/50종' }
  },
  {
    id: 'div-04',
    code: 'DIV-04',
    num: '04',
    name: '유튜브국',
    pinLabel: '잼민 · 유튜브',
    avatar: 'assets/agent_jammin.png?v=13',
    agentState: 'sleeping',
    en: 'YouTube Shorts/Long',
    emblem: '🎬',
    status: '준비 중',
    spot: { x: 85, y: 91 },
    summary: '막대인간 기이 역사 쇼츠 · 무림 롱폼(파일럿) · 12/10 이후 본격 가동',
    goal: '3단계 영상·달러 수익의 몸통입니다. 막대인간 50종 캐릭터로 기이 역사 쇼츠를 굴리고, 무림 롱폼은 파일럿 주제를 정해 한 편을 끝까지 뽑아본 뒤 확장을 정합니다.',
    tasks: [
      '막대인간 기이 역사 쇼츠 — 50종 캐릭터 · 채널명 확정 후 정규 가동',
      '무림 롱폼 — 파일럿 4번 호위무사 추천, 원장님 결정 대기',
      '대본 → 렌더링 → 검수 순서로 조립'
    ],
    agents: ['잼민이사원', '피클부장'],
    times: ['12/10 이후 본격 가동'],
    links: []
  },
  {
    id: 'div-06',
    code: 'DIV-06',
    num: '06',
    name: '네이버 클립국',
    pinLabel: '피클 · 클립',
    avatar: 'assets/agent_pickle.png?v=13',
    agentState: 'sleeping',
    en: 'Naver Clip',
    emblem: '🎞️',
    status: '가동 중',
    spot: { x: 50, y: 92 },
    summary: '1호 타인의 폰 등록 · 2호 맥도날드 초안(등록 대기) · 12월 선플 캠페인',
    goal: '네이버 피드 자동재생 노출과 브랜드커넥트 수익화를 위한 24초 클립 트랙입니다. 블로그 인기 소재와 묶어 빠르게 등록합니다.',
    tasks: [
      { text: '1호 〈타인의 폰〉 클립 등록 완료', done: true },
      { text: '가리비 클립 게시 완료 (11/28, 뮤즈 제작 · 원장님 앱 게시 · 쇼핑 커넥트 통영 홍가리비 태그 연결)', done: true },
      '2호 맥도날드 24초 초안(draft/2085773) 최종 등록 버튼',
      '12/01 00:00 네이버 클립 선플 캠페인 오픈 확인'
    ],
    agents: ['피클부장', '원장님'],
    times: ['12/01 00:00 선플 캠페인 알림'],
    links: [],
    progress: { label: '클립 등록 현황', value: 0, max: 2, unit: '건' }
  },
  {
    id: 'div-05',
    code: 'DIV-05',
    num: '05',
    name: '리워드·설문국',
    pinLabel: '어사이드 · 리워드',
    avatar: 'assets/agent_aside.png?v=13',
    agentState: 'sleeping',
    en: 'Rewards & Field',
    emblem: '🎁',
    status: '가동 중',
    spot: { x: 16, y: 91 },
    summary: '08:00 출석체크 · 1분 웹 퀴즈 · 소형 체험단 · PC Aside 카카오 체험단 & 국내 설문',
    goal: '매일 08:00 출석과 1분 웹 퀴즈로 기본 포인트를 챙기고, 소형·지역 체험단과 국내 웹 설문은 장기 플랜으로 붙여 둡니다. 앱 전용 조작은 원장님 손이 필요합니다.',
    tasks: [
      { text: '08:00 출석체크', done: true },
      '1분 웹 퀴즈 · 기프티콘 응모',
      '소형 · 지역 체험단 신청',
      { text: 'PC Aside 카카오 선물하기 체험단 1차 신청 완료', done: true },
      '국내 설문 패널 조사 — 피클 보고 대기 (11/29까지)'
    ],
    agents: ['피클부장', 'Aside(PC)', '원장님'],
    times: ['08:00 출석체크 · 1분 퀴즈'],
    links: [],
    progress: { label: '오늘 리워드·체험단', value: 0, max: 2, unit: '건' }
  }
];

/* ---------- 대기실 · 휴게실 ---------- */
const ROOMS = [
  {
    id: 'room-ready',
    code: 'ROOM-A',
    name: '에이전트 대기실',
    en: 'Ready Room',
    emblem: '🛋️',
    status: '대기 중',
    spot: { x: 20, y: 42 },
    summary: '원장님 · 피클부장 · 뮤즈요원 · 잼민이사원 · 예비 요원 슬롯',
    goal: '오늘 투입되는 요원과 대기 중인 요원을 한눈에 봅니다. 새 요원은 슬롯을 하나 더 열면 바로 합류합니다.',
    roster: [
      { name: '원장님', role: '총괄 컨펌 · 발행 버튼 · QR/로그인 승인 · Flow 1일 4컷', state: '상시' },
      { name: '피클부장', role: '1p 실측 · 원고 검수 · 실사 이미지 · 렌더링 · 에디터 조립 · 이웃/댓글', state: '투입' },
      { name: '뮤즈요원', role: '블로그 원고(v4) · 릴스/스레드 카피 · 상위 30선 후킹', state: '투입' },
      { name: '잼민이사원', role: '막대인간 · 무림 롱폼 · 네이버 클립 대본', state: '대기' },
      { name: '막내사원', role: '슬랙 상주 봇 — 채널 요약 · 제목/태그 후보 · 사람체 검수 · 자료 분류 (뮤즈가 운영)', state: '투입' }
    ]
  },
  {
    id: 'room-lounge',
    code: 'ROOM-B',
    name: '성과달성 TF · 아이디어실',
    en: 'Growth TF & Ideas',
    emblem: '🎯',
    status: '가동 중',
    spot: { x: 84, y: 29 },
    summary: '장기목표(1~4단계) 수익화 · 모카 500+ · 12/10 못산템 · 인스타 · Aside 연동 TF',
    goal: '4단계 장기 로드맵과 단기 미션(모카 500+·못산템 첫 판매·인스타/스레드·Aside 연결)이 다른 대화에 묻히지 않도록 진척도를 재차 체크하는 TF실입니다.',
    tasks: [
      '🎯 모카 일 방문자 200 → 최소 500명대 유지',
      '🛒 12/10 못산템 첫 판매 1건 달성 (D-11)',
      '📱 인스타·릴스·스레드 알고리즘 다지기 (secret_deal.zip · kimart0 · crazy_deal_cat)',
      '🔗 인스타·스레드·릴스·틱톡 프로필/소개·판매링크·크리에이터샵 연결 세팅',
      '🤖 PC Aside 슬랙 #일반([Aside보고]) 연결 & 인스타 고반응 수집 연동'
    ],
    goto: 'lounge'
  }
];

/* ---------- 매일 자동 가동 스케줄 ---------- */
const SCHEDULE = [
  { t: '00:00', title: '상황실 자정 초기화', div: 'div-01', mode: '자동', note: '오늘 발행·이웃 오늘분·부서 오늘 진행·오늘 한 일 리셋 (누적 수치는 유지)' },
  { t: '06:00', title: '아침 통합 브리핑', div: 'div-01', mode: '자동', note: '출시 캘린더 스캔 · 피드 하트 점검 포함' },
  { t: '07:00', title: 'K-Zen 1타임 발행', div: 'div-03', mode: '예약', note: '카드뉴스 · 릴스' },
  { t: '08:00', title: '출석체크 · 1분 웹 퀴즈', div: 'div-05', mode: '자동', note: '앱 전용 조작은 원장님' },
  { t: '10:30', title: 'Flow 4컷 생성 알람', div: 'div-03', mode: '원장님', note: '50종 중 4/50 확보' },
  { t: '11:30', title: '상황실 수치 갱신', div: 'div-01', mode: '자동', note: '블로그 글 수 · 서로이웃 실측 반영' },
  { t: '11:30', title: 'K-Zen 2타임 발행', div: 'div-03', mode: '예약', note: '틱톡 한영 병기' },
  { t: '12:30', title: '막내 채널 감시 요약', div: 'div-01', mode: '자동', note: '전 채널 오전 상황 요약 → #일반' },
  { t: '18:30', title: '막내 채널 감시 요약', div: 'div-01', mode: '자동', note: '전 채널 오후 상황 요약 → #일반' },
  { t: '19:00', title: '상황실 수치 갱신', div: 'div-01', mode: '자동', note: '블로그 글 수 · 서로이웃 실측 반영' },
  { t: '20:00', title: 'K-Zen 3타임 발행', div: 'div-03', mode: '예약', note: '릴스 · 스레드' },
  { t: '21:00', title: 'K-Zen 다음날 시안 확정', div: 'div-03', mode: '자동', note: '카드 3장 + 캡션' },
  { t: '22:30', title: '블로그 사전 준비', div: 'div-02', mode: '자동', note: '실측 · 원고 · 조립 · 임시저장' },
  { t: '22:50', title: '막내 채널 감시 요약', div: 'div-01', mode: '자동', note: '전 채널 하루 요약 → #일반' },
  { t: '23:00', title: '하루 마무리 · 상황실 전달', div: 'div-01', mode: '자동', note: '오늘 점검 후 상황실 반영 · #일반 보고' },
  { t: '상시', title: '막내봇 슬랙 상주', div: 'div-01', mode: '자동', note: '멘션 응대 · 상황실 수치 안내' },
  { t: '상시', title: '이웃추가 · 공감 · 댓글', div: 'div-02', mode: '세션', note: '블로그 조립 세션에 붙여 실행 (계정당 하루 40곳 상한)' }
];

/* ---------- 4단계 마스터 로드맵 ---------- */
const ROADMAP = [
  {
    stage: 1,
    name: '기반 구축 & 첫 수익화',
    when: '지금 ~ 연말',
    state: 'now',
    points: [
      '블로그 3계정 성장 (애드포스트 승인 목표)',
      '크리에이터샵 못산템 · 12/10 100만 원 이벤트',
      '인스타·틱톡·릴스·스레드 하루 3타임',
      '체험단 · 포인트 · 설문 장기 플랜'
    ]
  },
  {
    stage: 2,
    name: '광고·제휴 수익 확장',
    when: '애드포스트 승인 후',
    state: 'next',
    points: [
      '애드포스트 광고 수익 개시',
      '쿠팡 파트너스 딥링크 · 판매 인센티브',
      '네이버 클립 · 브랜드 커넥트 수익화'
    ]
  },
  {
    stage: 3,
    name: '영상·달러 수익 확장',
    when: '2단계 안정화 후',
    state: 'later',
    points: [
      '막대인간 기이 역사 쇼츠 정규 가동',
      '무림 롱폼 채널 제작',
      'K-Zen 저장·팔로워 기반 달러 보너스'
    ]
  },
  {
    stage: 4,
    name: '자체 자산 (바이브코딩)',
    when: '장기',
    state: 'later',
    points: ['앱·게임 직접 개발 및 배포']
  }
];
