/* ============================================================
   KIMART HQ · 작전 데이터
   부서를 늘리려면 DIVISIONS 배열에 항목 하나만 추가하면 됩니다.
   (spot 은 일러스트 위 배지 위치 — x/y 는 이미지 대비 %)
   ============================================================ */

const HQ_META = {
  title: 'KIMART HQ',
  subtitle: 'CLASSIFIED OPS',
  org: '걱정본부 통합 작전 상황실',
  stage: { no: 2, total: 4, name: '모카 애드포스트 승인 완료 🎉 — 다음은 일 방문자 500+ · 테디/호야 승인' },
  deadline: {
    date: '2026-12-10',
    label: '못산템 판매 1건 마감 — 0/1로 종료',
    note: '네이버페이 100만 원 이벤트 응모 조건(판매 1건)은 12/10 판매 0건으로 종료 · 스마트스토어는 구매안전서비스 → 통신판매업 신고 단계'
  },
  adpost: {
    target: 50,
    updated: '2026-12-11 06:05 공개 글 기준',
    blogs: [
      { name: '모카', count: 57, today: 0, nbToday: 0, nbTotal: 197, approved: true },
      { name: '호야', count: 25, today: 0, nbToday: 0, nbTotal: 90 },
      { name: '테디', count: 40, today: 0, nbToday: 0, nbTotal: 80 }
    ]
  },
  hotTopics: {
    month: '12월',
    updatedAt: '12/11 11:00 기준',
    topics: [
      '📌 12/11 롯데리아 스노우치즈 양념감자 2,900원 — 오늘 출시, 겨울 한정 (모카 09:29 임시저장 · 이미지 보강 대기 · 발행 12:00)',
      '📌 12/3 GS25 비타500 에너지 (2,300원) · 딸기 페스티벌 7종 (모카)',
      '📌 12/9 헬로키티 하트 티라미수 · 세븐일레븐 감자 2종 (모카)',
      '📌 12월 중순 딸기 샌드위치·디저트 · 연말정산/겨울수치 (모카·호야)',
      '🔥 [1p 볼륨 254 · 24h 19 · 벽1] 노브랜드 프로틴드링크 초코 980원 (모카 · 12/6 출시 D-0)',
      '🔥 [1p 볼륨 1000 · 24h 62 · 벽0] GS25 크리스마스 케이크·와인 (모카 · 미니 3,900원 · 예약 12/15까지)',
      '🔥 [1p 볼륨 1000 · 24h 126 · 벽0] 12월 자동차세 2기분 카드 할인 (테디 · 납부 12/16~31)'
    ]
  },
  radar: {
    updated: '12/2',
    items: [
      { blog: '호야', title: '혈당 올리는 의외의 음식 1위, 매일 먹는 이거였어요', why: '위키트리 화제 기사 · 혈당 상수 수요', url: 'https://m.wikitree.co.kr/articles/1175926', src: '위키트리' },
      { blog: '모카', title: '공복에 먹으면 살찌는 간식, 식후로 바꾸면 달라질까?', why: '전문가 경고 기사 · 다이어트 식습관 결', url: 'https://kormedi.com/2904583/?utm_source=2904669&utm_medium=related_news', src: '코메디닷컴' },
      { blog: '테디', title: '난방비 아끼는 부분난방템, 수면양말 검색 4.9배 뛴 이유', why: '오늘의집 데이터 · 3일 전 기사, 검색량 72%↑', url: 'https://www.mk.co.kr/news/business/12220761', src: '매일경제' },
      { blog: '모카', title: '그릭요거트 당류 10배 차이, 다이어트용 고르는 기준은?', why: '소비자원 17개 제품 시험 · 공장 소재와 연결', url: 'https://www.healthcox.com/greek-yogurt-diet-nutrition-guide-2026', src: '헬스콕스' }
    ]
  },
  drafts: {
    updated: '2026-12-11 11:00 기준 · 모카 9편(12/9 6편 + 12/10 Muse 출시 1편 + 농할상품권 v3 23:30 + 롯데리아 09:29) · 호야 3편 · 테디 0편(12/5 전량 삭제 이후 신규 없음)',
    blogs: [
      { name: '모카', count: 9 },
      { name: '호야', count: 3 },
      { name: '테디', count: 0 }
    ]
  },
  motsantem: {
    sales: 0,
    target: 1,
    actions: [
      '컬렉션을 먹거리·살림템 위주로 교체 (뷰티 3종 정리)',
      '벌집 샤워타올 후기 글 (테디) 발행 완료 (11/29) — 샵 링크 연결됨',
      '돼지불백 글 (모카) 발행 완료 (11/30) — 샵 링크 포함',
      '불닭·비비고 만두 세트 글 (모카) + 샵 링크 연결',
      '인스타·스레드 못산템 컬렉션 소개 (반응 저조로 보류)',
      '클립마다 쇼핑 커넥트 태그 달기 (가리비 클립 완료)',
      '실사 촬영 가능한 먹거리·살림템 역으로 샵에 등록 추진 (불오징어집·신라면·윈드피아는 풀 미입점)',
      '12/9 세븐일레븐 감자 신상 2종 오픈 → 못산템 컬렉션 등록',
      '12/9 헬로키티 하트 티라미수 2종 오픈 → 못산템 컬렉션 등록',
      '스마트스토어 못산템 개설 완료 (12/4 저녁 · smartstore.naver.com/gotaway) — 사업자등록증 발급 완료 (12/7) · 사업자 전환 승인 완료 (12/9)',
      '스마트스토어 못산템 사업자 전환 승인 완료 (12/9) — 구매안전서비스 이용확인증 발급 → 통신판매업 신고 → 스토어 신고번호 등록 순으로 진행',
      '해외구매대행 초안 패키지 4품목 제작 대기 (주말 · 피클 21:38 오더 — 스탠리×포켓몬·애쉬포드·베어리스타·치이카와)',
      'AI 모델 숏폼 #1 앤커 A1664 12초 릴스 — 3색(화이트·블랙·민트그린) 로켓 판매·12/11 실측 65,900원(+4,000) 확인, 뮤즈 final_v3에 자막·음량·공정위만 얹는 final_v2 11:10 (새 렌더 0 · 업로드 금지)',
      'AI 모델 숏폼 #2 욕실·탁상 미니 온풍기 16초 — 6컷 PASS 후 final_v1.mp4 16.000초 조립 완료(10:12), 클로드 판정 미수신·원장님 업로드 승인 대기',
      'AI 모델 숏폼 #3 실리콘 수세미 14초 — 6컷 전부 PASS(09:47) → final_v1.mp4 15.000초 조립 완료(10:12), 클로드 조건부 PASS·원장님 육안 확인·업로드 승인 대기',
      '못산템 첫 판매 이벤트 12/10 0/1로 종료 — 판매 없음 (스마트스토어 다음 단계: 구매안전서비스 → 통신판매업 신고)'
    ]
  },
  signal: {
    lamp: 'yellow',
    text: '🟡 주의 · 못산템 12/10 마감 0/1(판매 없음) · AI모델 #2 온풍기 16.000초·#3 수세미 15.000초 조립 완료(클로드 판정·원장님 업로드 승인 대기) · #1 앤커 65,900원 안내·final_v2 11:10 · 모카 롯데리아 09:29 임시저장(이미지 보강·발행 12:00) · 호야1 원고 11:15 · 12/12 아침 일괄 규칙 확정 · 틱톡 12/12(토) 10:17까지 정지'
  },
  todayTodos: {
    note: '오늘(12/11) 원장님 직접 처리 몫과 요원 진행 현황입니다. 못산템 첫 판매는 12/10 0/1로 끝났고, 모카 롯데리아는 09:29 임시저장까지 갔습니다. 숏폼은 #2 온풍기·#3 수세미 조립본이 나와 클로드 판정과 원장님 업로드 승인만 남았습니다.',
    tasks: [
      { text: '[원장님] 블로그 규칙 롤백 (04:20) — 12/10 17:00 이후 변경 전부 취소 · 모카 1,600자 이내·기존 프롬프트 v4, 교육 v1은 v1.1(1,600자판)로 대체', done: true },
      { text: '[원장님] 새벽 05:07 모카 소재 수집은 유지 — 편의점 신상·콜라보·한정판 4개 후보 → 07:30까지 제출 → G-BLOG PASS → 임시저장 (발행은 원장님)', done: true },
      { text: '[뮤즈] 모카 농할상품권 v3 임시저장 완료 (12/10 23:30 · 제목 정정) — G-BLOG 35/43 후 형식 6개 수정본', done: true },
      { text: '[뮤즈] 12/11 모카 소재 후보 4개 게시 (05:10) → 롯데리아 스노우치즈 양념감자 원고 06:01 제출 — G-BLOG 판정 대기', done: true },
      { text: '[뮤즈] AI모델 #1 앤커 final_v2 (11:10) — final_v3 컷 그대로 + 자막 크게·음량 -14 LUFS·TP -1·공정위 상단/엔딩·캡션 첫 2줄, 가격은 65,900원(12/11 기준) 또는 삭제 · 새 렌더 0', done: false },
      { text: '[클로드] AI모델 #3 수세미 판정 — 조건부 PASS(10:59) · 캡션 태그 잘림 지적은 피클신입 md5 대조로 온전 확인 · 원장님 육안 확인 후 업로드 승인', done: false },
      { text: '[클로드] AI모델 #2 온풍기 판정 미수신 — 10:59 회신 본문에 #2 판정 누락, 재판정 대기 (final_v1 16.000초)', done: false },
      { text: '[원장님] 제작 표준 v2 확정 (04:33) — 시작 이미지는 나노바나나 장면 사진만 · 모델이 직접 제품 사용 + 제품 클로즈업 · 컷당 1.5~2초 · 목소리 5번 Thoughtful Terrace', done: true },
      { text: '[피클부장] #2 욕실·탁상 미니 온풍기 0단계 완료 (05:58) — 후보 3개·추천 솔리드 S-P1500 41,900원(로켓) · 드라이브 q_heater_D/product/', done: true },
      { text: '[피클부장] #3 실리콘 수세미 0단계 완료 (05:56) — 에이홈즈 6,080원·2개입(로켓) · q_scrubber_D/product/ · 상세페이지 차단으로 장점 문구 미확인', done: true },
      { text: '[원장님] #2·#3 나노바나나 모델 D 장면 3장 → 피클부장 I2V 6컷씩 납품·전부 PASS (#3 09:38 · #2 6컷 PASS)', done: true },
      { text: '[피클-신입] #2·#3 조립 완료 — 뮤즈 v3 음성 반영 final_v1 (16.000초 / 15.000초 · 10:12)', done: true },
      { text: '[경고] 틱톡 @secret_deal.zip 48시간 정지 — 12/12(토) 10:17까지 발행·팔로우·좋아요·댓글·로그인 전면 중단', done: false },
      { text: '[뮤즈] 인스타 @jip.tem_ 코멧 샤워기 게시물 쿠팡 파트너스 고지 누락 적발 (12/10 12:00 발행분) — 본문 고지 문구 추가 필요', done: false },
      { text: '[원장님] 소셜비즈 회신(12/10 17:06) — 링크 주소 맞교환 불가(30일 1회 변경·기존 주소 재사용 불가) · 두 주소 폐기 후 새 주소 발급 방향 결정 필요', done: false },
      { text: '[뮤즈] 홈마블 H80 @jip.tem_ 노선 확정 — 12/11 12:00 인스타 칸 (틱톡 14:00은 정지 중)', done: false },
      { text: '[뮤즈] 인스타 21:00 KPI 보고 — 12/10 미결(비즈니스 스위트 리디렉션 오류) · 쿠키 삭제 금지, 다른 진입 경로 필요', done: false },
      { text: '[원장님] 스마트스토어 구매안전서비스 이용확인증 → 통신판매업 신고 → 스토어 신고번호 등록', done: false },
      { text: '[원장님] 던킨 피너츠 토트백 발행 — 12/14 2차 굿즈 예약 종료 전 필요', done: false },
      { text: '[테디] 6일째 휴업 (최신 12/5 16:31 · 공개 40편) — 재개 소재·오더 필요', done: false },
      { text: '[피클-신입] 12/10 체험단·설문 +15건 보고 — 대장 210행(피클-신입 15·부이 1) · 부이 15:30 회차 0건', done: true },
      { text: '[뮤즈] 롯데리아 스노우치즈 양념감자 v3 조건부 PASS(09:07) → 09:29 임시저장 완료 — 롯데잇츠 공식 제품컷 이미지 보강 대기 (발행 12:00)', done: true },
      { text: '[피클-신입] 12/11 응모 — 마감 25건 중 19건 처리 (제출 8·부분 6·넘김 5) + 중복 2 · 미착수 4 · 네이버 로그인 보안 확인 창에 막힘', done: true },
      { text: '[원장님] 오늘 적용 규칙 — 모카 길이 1,500~1,600자(09:18) · 평일 모카 2편·호야 2편(07:05) · 테디 12/18쯤 재개', done: true },
      { text: '[원장님] 12/12부터 아침 일괄 규칙 — 블로그 06:30 원고 4편(이미지 5장 이상)·08:00 PASS, 인스타 05:30 피클부장 컷·06:00 조립 (렌더링 컷당 1회·FAIL만 재렌더)', done: true },
      { text: '[실측] 12/11 06:05 공개 — 모카 57편(이웃 197) · 테디 40편(80) · 호야 25편(90) · 오늘 발행 0편', done: true },
      { text: '[원장님] 틱톡 해제(12/12 10:17) 후 PC 틱톡 스튜디오 묶음 예약 — 첫 주 하루 2건(10:00·18:00)', done: false },
      { text: '[미업로드] 어제 오더 필립스 보풀제거기·애슐리 찜닭 — 드라이브만, 인스타·틱톡 게시 없음 (틱톡 정지)', done: false },
      { text: '[원장님] 호야 스킨 교체·방문자 위젯, 테디 스킨 교체 — 승인 대기 지속', done: false }
    ],
    times: [
      '00:00 자정 초기화 완료 (v278)',
      '04:20 블로그 규칙 롤백 · 04:33 제작 표준 v2 확정',
      '05:56 #3 수세미 · 05:58 #2 온풍기 0단계 완료 · 06:01 모카 원고 제출',
      '06:00 아침 브리핑 · 06:00 주간 수치 갱신 (v279) · 06:05 공개 실측 · 06:00 정기 동기화 (v283)',
      '09:18 모카 1,500~1,600자 · 09:29 롯데리아 임시저장 · 10:12 #2·#3 조립 완료 · 10:59 #3 조건부 PASS',
      '11:00 정기 동기화 (v284) · 17:00 상황실 진척 갱신 (예정)',
      '12:30 · 18:30 · 22:50 막내 채널 요약 (예정)',
      '22:00 하루 마무리 점검 (예정)'
    ]
  }
};

/* ---------- 체험단 · 포인트 현황판 (하단 [체험단] 탭) ----------
   신청 건은 일일이 나열하지 않고 건수만 집계합니다.
   당첨 → 리뷰 대기 → 리뷰 완료만 추적 목록에 남깁니다. */
const HQ_EXPERIENCE = {
  updated: '12/11 11:00 기준 · 화면 대장 201행 (12/10 신규 16행) · 팀 집계 누적 210건 · 12/11 마감 25건 중 19건 처리 (제출 8 · 부분 6 · 넘김 5) + 중복 2 · 미착수 4',
  kpi: [
    {
      key: 'apps',
      label: '누적 신청 (체험단·설문)',
      value: '201',
      unit: '건',
      sub: '화면 목록 201행 · 12/10 신규 16행(피클-신입 15 — 인문360 재제출·환경산업기술원·송파구·기후에너지환경부·넥센타이어·강남구·건강증진개발원·경북농민사관학교·대법원 + 롯데캐슬·횡성군·산청군·서울대공원·온비드·NH농협카드 · 부이 1 — 한국장애인개발원) · 팀 집계 누적 210건',
      tone: 'cyan'
    },
    {
      key: 'wins',
      label: '당첨 (진행 중)',
      value: '1',
      unit: '건',
      sub: '카카오 제주 콜드브루 · 12/2 출고',
      tone: 'gold'
    },
    {
      key: 'reviews',
      label: '리뷰 대기 / 완료',
      value: '0 / 1',
      unit: '',
      sub: '제주 콜드브루 후기 작성 완료',
      tone: 'ok'
    },
    {
      key: 'points',
      label: '포인트 적립 누계',
      value: '5,857',
      unit: '원',
      sub: '쿠파스 누계 · 추가 연동 합산',
      tone: 'ok'
    }
  ],
  /* 실제 신청·응모 대장(공공 웹설문·퀴즈 notes + 무료체험단 notes) 기준, 최신순.
     개인정보(실명·연락처·이메일·계정 ID·파일 경로)는 넣지 않습니다. */
  applications: [
    { date: '12-10', channel: 'SNS 이벤트', title: '롯데캐슬 부탁캐요 EP.02 · 댓글·구독 인증 캡처 + 구글폼', prize: '롯데상품권 1만원 (10명)', resultDate: '12/17', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '횡성군 · 유튜브·인스타 구독 인증 + 왈라폼', prize: '배민 5,000원 (400명)', resultDate: '12/11', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '산청군 문장 완성 · 인스타 팔로우 캡처 + 리스토베이 폼', prize: '배민 1만원 (50명)', resultDate: '12/15', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: '설문·퀴즈', title: '서울대공원 · 만족도 설문 41문항', prize: '배민 1만원 (70명)', resultDate: '미표기', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: '설문·퀴즈', title: '온비드 · 숨은 단어 판독 + 구글폼', prize: '배민 5,000원 (20명)', resultDate: '12/17', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: 'NH농협카드 · 인스타 팔로우·좋아요·정답 댓글', prize: '쿠팡이츠 1만원 (50명)', resultDate: '미표기', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: '설문·퀴즈', title: '한국문화예술교육진흥원 인문360 · 콘텐츠·채널 만족도 조사 (12/10 재제출)', prize: '문화상품권 5천원 (60명)', resultDate: '12월 중 개별', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '한국환경산업기술원 · 유튜브 구독·좋아요·댓글 + 네이버폼 OX', prize: '커피 쿠폰', resultDate: '미표기', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: '설문·퀴즈', title: '서울 송파구(송파TV) · 게시물 좋아요 + 구글폼 15문항', prize: '마샬 스피커 (53명)', resultDate: '12/14', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '기후에너지환경부 · 좋아요 + 구글폼 6페이지', prize: '네이버페이', resultDate: '미표기', status: '제출 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '넥센타이어 · 댓글·팔로우 이벤트', prize: '배민 1만원 (20명)', resultDate: '12/16', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '서울 강남구 · 댓글·팔로우 이벤트', prize: '커피 5천원 (30명)', resultDate: '미확인', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '한국건강증진개발원 · 댓글·팔로우 이벤트', prize: 'GS25 5천원 (20명)', resultDate: '미확인', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '경북농민사관학교 · 댓글·팔로우 이벤트', prize: '배민 5천원 (20명)', resultDate: '미확인', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: 'SNS 이벤트', title: '대법원 · 댓글·팔로우 이벤트', prize: '네이버페이 5만원 외', resultDate: '12/14', status: '응모 완료', agent: '피클-신입' },
    { date: '12-10', channel: '공공 설문', title: '한국장애인개발원 · 2026 인지도 설문조사 이벤트', prize: '배민 1만원권 (50명)', resultDate: '12월 중 개별', status: '응모 완료', agent: '부이' },
    { date: '12-08', channel: '설문·퀴즈', title: '한국문화예술교육진흥원 인문360 · 콘텐츠·채널 만족도 조사', prize: '문화상품권 5천원 (60명)', resultDate: '12월 중 개별', status: '제출 완료', agent: '피클' },
    { date: '12-08', channel: '설문·퀴즈', title: '부산 연제구 · 연제퀴즈 371호 (정답 도서관)', prize: '우편 발송 상품', resultDate: '개별', status: '제출 완료', agent: '피클' },
    { date: '12-08', channel: '설문·퀴즈', title: '국립국어원 · 2026 인공지능 말평 이용자 만족도 조사', prize: '네이버페이 포인트 (선착순)', resultDate: '선착순', status: '제출 완료', agent: '피클' },
    { date: '12-08', channel: '설문·퀴즈', title: '통계청 방송통계포털 · 12월 OX 퀴즈 (정답 O)', prize: '온라인상품권 3만 1명·치킨 3명·커피 200명', resultDate: '12/23', status: '응모 완료', agent: '피클' },
    { date: '12-07', channel: 'SNS 이벤트', title: '고양생활문화센터 · BBQ 치킨 인스타 댓글 이벤트 (정답 생활문화의 달인)', prize: 'BBQ 치킨', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: 'SSAFY · 인스타 팔로우 커피 쿠폰 이벤트', prize: '커피 쿠폰', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '방송미디어통신위원회 · SNS 커피 이벤트 (네이버폼 13문항)', prize: '커피', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '국립수산물품질관리원 · SNS 만족도 설문 (네이버폼 45문항)', prize: '네이버페이', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '버추얼 새만금 · 배민 2만원 이벤트 (구글폼 7문항)', prize: '배민 2만원', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '부산콘서트홀 · 배민 상품권 이벤트 (구글폼 6문항)', prize: '배민 상품권', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '비스타트업 · CJ 기프트카드 이벤트 (구글폼 7페이지)', prize: 'CJ 기프트카드', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '서울교통공사 · 커피 이벤트 (구글폼 6페이지)', prize: '커피', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '충남 어디까지 가봤니 · 2026 SNS 만족도 조사 (같은 조사 재제출)', prize: '올리브영 1만원', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '군포시 · 유튜브 채널 만족도 이벤트 (구독 인증샷)', prize: '치킨 세트', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '오산시 · 유튜브 구독 커피 이벤트 (인증샷 2장)', prize: '커피', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '대구문화예술진흥원 · 아츠랜드 구독 배민 상품권 이벤트', prize: '배민 상품권', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '수원시 · 겨울 명소 추천 치킨 이벤트', prize: '치킨', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '한국산림재난안전기술공단 · SNS 만족도 설문 (구글폼 2페이지)', prize: '투썸 케이크', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '한국산업기술진흥원 · i-Tube 만족도 조사 (구글폼 6페이지)', prize: '치킨', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '한국저작권위원회 · 네이버페이 이벤트 (네이버폼)', prize: '네이버페이', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '남한산성역사문화관 · SNS 만족도 설문 (네이버폼 2페이지)', prize: '케이크·커피', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '과학기술정보통신부 · relab 정책소통 설문 (10문항)', prize: '커피 상품권', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '경기도 봉공이 · 캐릭터 만족도 설문 (네이버폼 6페이지)', prize: '아이스박스 케이크 등', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: 'SNS 이벤트', title: '한국산림복지진흥원 · 네이버페이 이벤트 (왈라폼 22문항)', prize: '네이버페이', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '설문·퀴즈', title: '한국에너지정보문화재단 · E2U 퀴즈·만족도 조사', prize: '맥북 네오 등 (313명)', resultDate: '12/18', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '종로문화재단 · 2026 홍보채널 만족도 조사', prize: '모바일 쿠폰 (100명)', resultDate: '12/15', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '한국건설기술인협회 · 건설현장 워크웨어 선호도 설문', prize: '커피 기프티콘', resultDate: '12/10', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '교육부 · 행복한교육 2026 겨울호 빈칸 퀴즈', prize: '모바일 상품권', resultDate: '12/31', status: '응모 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '수원시립미술관 · 하반기 홈페이지 만족도 설문', prize: '커피 기프티콘 (20명)', resultDate: '12/18', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: "CMF HOW'S · 사용자 만족도 조사 2026", prize: '투썸 아메리카노 (70명)', resultDate: '12/07', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '국가정보원 · 제695회 추리퀴즈 「마시멜로를 굽는 밤」', prize: '추첨 (경품 미공지)', resultDate: '12/08', status: '응모 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '서울시전자상거래센터 · 홈페이지 이용만족도 조사', prize: '추첨 (경품 미공지)', resultDate: '12/17', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '소방청 · 2026 공식 SNS 채널 만족도 조사', prize: '네이버페이 1만원·메가커피 5천원 (590명)', resultDate: '12/21', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '설문·퀴즈', title: '국립중앙도서관 · 커피음료 교환권 설문 (svIdx 840)', prize: '커피음료 교환권', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '체험단', title: '경북나드리 · 에어팟 프로 3', prize: '에어팟 프로 3', resultDate: '미확인', status: '제출 완료', agent: '피클-신입' },
    { date: '12-07', channel: '공모', title: '제주중앙여자중학교 새 교명 — 중앙누리중학교', prize: '발표 2027-01-11 이후 개별 통지', resultDate: '2027-01-11 이후', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '공모', title: '제1회 기프트하다 슬로건 — 「주문은 한 번에, 마음은 오래」', prize: '발표 2027-01-15', resultDate: '2027-01-15', status: '제출 완료', agent: '피클' },
    { date: '12-07', channel: '공모', title: '제1회 기프트하다 슬로건 — 「고르는 건 쉽게, 담는 건 정성껏」', prize: '발표 2027-01-15', resultDate: '2027-01-15', status: '제출 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '포천시 · 2026년 10대 뉴스 선정 및 시민 의견 수렴 설문', prize: 'CU 모바일 1만원 (100명)', resultDate: '12/10', status: '제출 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '국립환경과학원 · 대표홈페이지 서비스 만족도 조사', prize: '기프티콘 (50명)', resultDate: '12/13', status: '제출 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '대구교통공사 · 2026 경영성과 설명회 시민 설문조사', prize: '모바일상품권 1만원 (20명)', resultDate: '12/06', status: '제출 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '서울역사박물관 · 2026 SNS 만족도 조사 이벤트', prize: '경품 미공지 (추첨)', resultDate: '12/16', status: '응모 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '서울 강북구 · 2026 강북구 캐릭터 선호도 조사', prize: '모바일 상품권 1만원 (150명)', resultDate: '12/16', status: '응모 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: 'KOICA · 2026 SNS 설문조사 이벤트', prize: '투썸 라떼·케이크 (52명)', resultDate: '12/14', status: '응모 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '국무총리실 · 2026 소통채널 만족도 조사', prize: '네이버페이 1만원 (550명)', resultDate: '12/15', status: '응모 완료', agent: '피클' },
    { date: '12-06', channel: '설문·퀴즈', title: '광주 광산구 · 2026 SNS 채널 만족도 조사', prize: '배달앱 1만원 (100명)', resultDate: '12/15', status: '응모 완료', agent: '피클' },
    { date: '12-06', channel: '체험단', title: '레뷰 · [상쾌환] 함량UP신제품상쾌환PLUS 10개입', prize: '본품 무료 (100명 모집)', resultDate: '12/11', status: '신청 완료', agent: '피클' },
    { date: '12-06', channel: '체험단', title: '레뷰 · 본투로드 매쉬코일매트 1+2열 (그랜저HG HF155 블랙)', prize: '본품 무료 (10명 모집)', resultDate: '12/10', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '체험단', title: '스타일씨 · 커먼해빗 인덕션 클리닝 페이스트', prize: '본품 무료 (30명 모집)', resultDate: '12/10', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '체험단', title: '스타일씨 · 페리덤 덴토락 구강 유산균 껌', prize: '본품 무료 (5명 모집)', resultDate: '12/11', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '체험단', title: '스타일씨 · 닥터X 정담김 코끼리 와우 미니롤', prize: '본품 무료 (5명 모집)', resultDate: '12/11', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '체험단', title: '링블 · 텐션업 에너지 트위스트샷', prize: '본품 무료 (20명 모집)', resultDate: '12/09', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '체험단', title: '링블 · 미니 가습기 휴미디 2차 (차량용)', prize: '본품 무료 (3명 모집)', resultDate: '12/10', status: '신청 완료', agent: '피클' },
    { date: '12-05', channel: '공공 퀴즈', title: '금융감독원 · FFSZINE 독자 퀴즈 (정답 관계중독·스미싱)', prize: '커피 기프티콘 1만원 5명', resultDate: '미확인', status: '제출 완료', agent: '원장님' },
    { date: '12-05', channel: '공공 이벤트', title: '교육부 · 청년의 오늘이 더 빛날 수 있도록 공익캠페인', prize: '아메리카노 100명', resultDate: '12/31', status: '제출 완료', agent: '원장님' },
    { date: '12-05', channel: '공공 투표', title: '서울시·다음 · 2026 서울 인플루언서 어워즈 온라인 투표', prize: '커피 쿠폰 500명', resultDate: '12/10', status: '제출 완료', agent: '피클' },
    { date: '12-05', channel: '공공 퀴즈', title: '한국고용정보원 · 사이버진로교육센터 이모지 퀴즈', prize: '컴포즈 아아 600명', resultDate: '12/09', status: '제출 완료', agent: '피클' },
    { date: '12-05', channel: '공공 설문', title: '한국과학창의재단 · 2026 사이언스타임즈 하반기 만족도 조사', prize: '모바일 기프티콘 100명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-05', channel: '공공 설문', title: '한국건강증진개발원 · 2026 홈페이지 사용자 만족도', prize: '경품 미확인', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-05', channel: '공공 이벤트', title: '국민체육진흥공단 · KSPO 핵심가치 유형테스트 인증', prize: '커피 5천원 200명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-05', channel: '공공 퀴즈', title: '경기도 · 나의 경기도 핫 뉴스레터 숨은 글자 퀴즈(2주차) + 뉴스레터 구독 완료', prize: '네이버페이 5천원 200명', resultDate: '12/30', status: '제출 완료', agent: '피클·원장님' },
    { date: '12-05', channel: '공공 설문', title: '연수문화재단 · 2026 고객 만족도 조사', prize: '폴딩 매트·다이어리 50명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '경기도농수산진흥원 · 2026년 홍보 효과 설문조사', prize: '아메리카노 50명', resultDate: '12/16', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '김포문화재단 · 2026 문화G기 시민 만족도 조사', prize: '스타벅스 1만원 40명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '충청남도 · 충남관광 2026 SNS 만족도 조사', prize: '올리브영 1만원 30명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '전통시장육성재단 · 2026 청년상인 홍보 설문조사', prize: '온누리 10만·메가커피 100명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '광주교통공사 · 혁신ESG 시민투표', prize: '음료교환권 120명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '서울교통공사 · 교통약자·임산부 배려석 설문', prize: '올리브영 5천원', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '서울 노원구 · 마음건강 4행시', prize: '간식 쿠폰 200명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '하남시 · 청정하남 12월 독자퀴즈', prize: '기프티콘', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '삼척시 · SNS 해맞이 명소 퀴즈', prize: '네이버페이 5천원 135명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '대전 동구 · 가오도서관 이용자 만족도', prize: '독서키트 등', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '서울 마포구 · 내고장마포 만족도', prize: '모바일상품권 50명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '국민연금공단 · 웹진 OX퀴즈', prize: '편의점 1만원 15명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '국민연금공단 · 웹진 초성퀴즈', prize: '편의점 1만원 15명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '해양환경공단 · 온라인 교육센터 만족도', prize: '커피 90·케이크 10', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '광주 광산구 · 광산뮤직ON 시민의견수렴', prize: '커피 1만원 150명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '경기도박물관 · 온라인 홍보 만족도', prize: '컴포즈 카페라떼', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국석유공사 · 하반기 SNS 만족도', prize: '편의점 5천원 120명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국해양과학기술원 · KIOST SNS채널 만족도', prize: '올리브영 3만·배민 5천', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공모전', title: '인사혁신처 · 국민추천제 첫 문장 공모', prize: '최우수 10만×2·우수 5만×3 + 참여자 커피 1만원', resultDate: '2027년 1월 중', status: '제출 완료', agent: '부이' },    { date: '12-04', channel: '공공 설문', title: '부산항만공사 · 북항 재개발사업 국민체감도 설문', prize: '커피 쿠폰 50명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '인천관광공사 · BEST CONTENT AWARDS 투표', prize: '미공지', resultDate: '12/18', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '안양시 · 2026 시민이 뽑은 안양시 10대 뉴스', prize: '메가커피 50명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국출판문화산업진흥원 · 2026년 〈출판N〉 독자 만족도', prize: '커피 선착순 600명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '광명시 · 2026 광명시 10대 뉴스 선정 설문', prize: '커피 500명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '경상북도문화관광공사 · 경북 웰니스 힐링 관광지 투표', prize: '에어팟 프로3·올리브영 5만·상품권', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '파주시 · 출판도시 기본계획 수립·타당성조사 설문', prize: '선착순 커피 650명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국환경산업기술원 · 2026년 홈페이지 사용자 만족도', prize: '샴푸 세트 160명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '서울디자인재단 · 2026 DDP 재난·안전 의식 설문', prize: '없음', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국문학번역원 · 2026 하반기 대표 웹사이트 만족도', prize: '배민 1만원 50명', resultDate: '12/22', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '국립박물관문화재단 · 2026년도 뉴스레터 만족도 조사', prize: '기프티콘', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공모전', title: '고용노동부 · AI 시대 녹서 질문 제안 이벤트', prize: '최우수 50만·우수 30만·장려 5만', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '국가철도공단 · 〈철길로 미래로〉 독자 만족도 조사', prize: '기프티콘 1만원', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '광주광역정신건강복지센터 · 홈페이지 이용자 만족도', prize: '올리브영 5천원 60명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '독서IN · 2026 홈페이지 이용자 만족도 조사', prize: '메가커피 50명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '인천 계양구 · 함께 만드는 계양 관광 설문', prize: '네이버페이 1만원 100명+투썸 200명', resultDate: '12/21', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '질병관리청 · 2026년 SNS 채널 만족도 조사', prize: '네이버페이 1만원 50명', resultDate: '12/18', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공모전', title: '복권기금 아이디어 공모전', prize: '공모 심사형', resultDate: '미공지', status: '제출 완료', agent: '부이' },
    { date: '12-04', channel: '공모전', title: '2026 국가시범도시 AI 아이디어·기술 공모전 (Track 01)', prize: '트랙01 100만', resultDate: '미공지', status: '제출 완료', agent: '부이' },
    { date: '12-04', channel: '공공 설문', title: '성평등가족부 · 2026년도 대표 누리집 이용 만족도 조사', prize: '커피·제과 상품권 1만원 300명', resultDate: '12/24', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '대한민국 정부 · 〈모두의 카드〉 정책 홍보 캠페인 설문', prize: '백화점 3만원 5명·치킨 10명·커피 85명', resultDate: '12/18', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '인천교통공사 · 경영성과 BEST 10 선호도 조사', prize: '스타벅스 1만원권 10명', resultDate: '12/09', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '재정경제부 · 월급방위대 직장인 생계비 경감 의견수렴', prize: '커피 1만원 30명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '통영시 · 대표 명품 수산물 설문조사', prize: '스타벅스 5천원 100명', resultDate: '12/23', status: '제출 완료', agent: '피클' },
    { date: '12-04', channel: '공공 설문', title: '한국문화원연합회 · 2026 지역N문화 만족도 조사', prize: '이디야 100명·카카오 3만원 10명', resultDate: '12/18', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 투표', title: '부천시 · 10대 뉴스 투표', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '부천시 · 시정홍보 인지도 설문', prize: '메가MGC커피 메가 꿀 조합 세트 30명', resultDate: '12/11', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '안양시 · 우리안양 소식지 설문', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '축산물품질평가원 · 홍보 만족도', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 퀴즈', title: '서초구 · 12월호 통계 퀴즈', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 퀴즈', title: '대덕구 · 십자말풀이', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '서울 중구 · 충무로프렌즈', prize: '경품 미확인', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 퀴즈', title: '연제구 · 11월 분리배출 올바로 알기 SNS 퀴즈', prize: '문화상품권 (품목·인원 미확인)', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '금산군 · 공식 SNS 만족도 조사', prize: '삼동이 캘린더·스티커 세트 200명', resultDate: '12/10', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '광진구시설관리공단 · 뉴미디어 만족도 조사', prize: '스타벅스 모바일 커피 상품권 50명', resultDate: '개별 안내', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '용인시산업진흥원 · SNS채널 이용 만족도 조사', prize: '3단 자동 양우산 20명', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '지역문화진흥원 · 누리집·뉴스레터 이용자 만족도 조사', prize: '커피 기프티콘 500명', resultDate: '미확인', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공모', title: '한국식품산업클러스터진흥원 · 영문 명칭 대국민 공모', prize: '커피 기프티콘 (우수 5만원·참여상 5천원 상당)', resultDate: '12월 말', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공모', title: '단종문화제 추진위 · 제60회 단종문화제 슬로건 공모', prize: '상금 총 200만원', resultDate: '12/24', status: '제출 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '대한민국 정부 · 어르신 정책 홍보 캠페인 설문', prize: '상품권 1만원 10명 · 베이커리 5천원 20명 · 편의점 2천원 150명', resultDate: '마감 12/06', status: '응모 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '대구오페라하우스 · SNS 만족도 조사', prize: '배민 상품권 1만원 10명 · 커피 기프티콘 30명', resultDate: '마감 12/13', status: '응모 완료', agent: '부이' },
    { date: '12-03', channel: 'SNS 이벤트', title: '식품의약품안전처 · 김장 꿀팁 인스타 댓글 이벤트', prize: '경품 미확인', resultDate: '12/08 발표', status: '응모 완료', agent: '부이' },
    { date: '12-03', channel: '공모', title: '기프트하다 · 슬로건 공모 (이메일 제출)', prize: '경품 미확인', resultDate: '마감 12/31', status: '제출 완료', agent: '부이' },
    { date: '12-07', channel: '공모', title: '신안 1004섬 분재정원 · 새 이름 공모 (이메일 제출)', prize: '경품 미확인', resultDate: '마감 12/23', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '부산관광공사 · 올 겨울 부산처방전 이벤트', prize: '부산 온기 꾸러미 150명', resultDate: '마감 2027/01/04', status: '응모 완료', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '식약처 · 튼튼먹거리 매장 설문', prize: '편의점 쿠폰 5천원 600명', resultDate: '미공지', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '충남문화포털 · 이용자 만족도 조사', prize: '투썸 커피 기프티콘 460명', resultDate: '12/15', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '강원문화재단 · 2026 고객만족도 조사', prize: '커피 쿠폰 100명', resultDate: '12/11', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 퀴즈', title: '한국쌀산업연합회 · 2026 쌀력고사 듣기평가', prize: '네이버페이 5천원 1,000명', resultDate: '12/17 이후', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '국립해양박물관 · SNS 만족도 설문', prize: '커피 쿠폰 100명', resultDate: '미공지', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '행정안전부 · 착한가격업소·홈페이지 만족도 조사', prize: '편의점 5천원 100명', resultDate: '미공지', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '유니세프한국위원회 · SNS 설문조사 이벤트', prize: '이디야 핫초콜릿 50명 · 곰돌이 키링&달력 30명', resultDate: '12/15 이후', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '전주소통협력센터 · 활성화 설문조사', prize: '전주 일러스트 2027 탁상달력 100명', resultDate: '12/09', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '한국환경산업기술원 · 환경보건포털 콘텐츠 추천 이벤트', prize: '배스킨라빈스 파인트 100명', resultDate: '12/07', status: '응모 완료', agent: '뮤즈' },
    { date: '12-03', channel: '공공 설문', title: '한국원자력통제기술원 · 뉴스레터 만족도', prize: 'BHC 3만 · 교보 2만 · 네이버페이 1만', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '방송미디어통신위원회 · 2026 정책홍보 만족도', prize: '커피 1만원 80명', resultDate: '12/14', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '원자력안전정보공유포털 · 홍보 콘텐츠 설문', prize: '올리브영 1만원 100명', resultDate: '12/09', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '국립농업박물관 · 누리집 콘텐츠 만족도', prize: '네이버페이 1만원 15명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '한국양성평등교육진흥원 · 기관 인지도 조사', prize: '네이버페이 1만원 100명', resultDate: '12/15', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '행정안전부 · 대표 홈페이지 이용자 만족도', prize: '커피 1만원 200명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '서산시 · SNS 채널 만족도 (24문항)', prize: '네이버페이 1만원 100명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '국립현대미술관 · 뉴스레터 뮤클리 2026 설문', prize: '아티제 1만원 63명', resultDate: '12/14', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '한국농수산식품유통공사(aT) · 중장기경영전략 2차', prize: '커피쿠폰 100명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '경기아트센터 · SNS 채널 이용자 만족도', prize: '메가커피 195 · 굽네치킨 5', resultDate: '12/23', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '남양주시 · 연말 정산 EVENT', prize: '네이버페이 5천원 40명', resultDate: '12/09', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 퀴즈', title: '용산구 · 자치이음 페스타 우승팀 맞히기', prize: '커피 5천원 100명', resultDate: '발표회 후 7일', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 설문', title: '마리나정보화시스템 · 누리집 만족도 설문', prize: '음료 6천원 100명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 퀴즈', title: '김해시 · 람사르센터 유치 기념 자연환경보전 퀴즈', prize: '공고 경품', resultDate: '12/07', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 투표', title: '광진구시설관리공단 · 고객 VOC 우수사례 투표', prize: '모바일 커피 교환권', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-03', channel: '공공 투표', title: '광진구시설관리공단 · 적극행정 우수사례 투표', prize: '모바일 커피 교환권', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '전주시 · 전주다움 웹진 구독 이벤트', prize: '커피 기프티콘 50명', resultDate: '12/11', status: '구독 신청', agent: '피클' },
    { date: '12-02', channel: '공공 퀴즈', title: '전주시 · 12월 전주다움 퀴즈', prize: '에어프라이어 1명 · 아메리카노 10명', resultDate: '12월 중', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '질병관리청 · 국민 제안 캠페인 건강 궁금증 톡', prize: '커피 2만원권 50명', resultDate: '12/16', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '한국관광공사 · 야간관광 테마관 운영 만족도', prize: '올리브영 3만원 3명 포함 103명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '환경부 · 탄소중립포인트 제도 만족도', prize: '온누리상품권 5천원 100명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '문화체육관광부 국민소통실 · 2026 정부 디지털 소통 온라인 평가', prize: '디지털 온누리 3만원 50명 · 커피 450명', resultDate: '12/17', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '문체부·한국문화관광연구원 · 문화셈터·국가승인통계 이용자 만족도', prize: '올리브영 1만원 50명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '통일부 · 2026년 북한정보포털 설문조사', prize: '모바일 상품권 300명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-02', channel: '공공 설문', title: '국민연금공단 · 2026년 홈페이지 만족도 조사', prize: '블루투스 무선이어폰 100명', resultDate: '12/14', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '인천항만공사 · 2026년 홈페이지 이용자 만족도 조사', prize: '스타벅스 커피 기프티콘 200명', resultDate: '12/17 일괄발송', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '인천국제공항공사 · 2027년 사회공헌 전략 대국민 설문조사', prize: '1만원 상당 기프티콘 300명', resultDate: '12월 중', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '온라인행정심판 · 2026년 이용자 만족도 조사', prize: '1만원 상당 모바일 기프티콘 100명', resultDate: '미공지', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '국립중앙도서관 · 2026 하반기 대표 누리집 만족도 설문', prize: '커피 기프티콘 100명', resultDate: '12/14', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '정책브리핑(문체부) · 뉴스레터 구독 + 만족도 이벤트', prize: '5만원 10명 · 2만원 80명 · 커피 200명', resultDate: '12/09', status: '응모 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '경기관광공사 · 경기관광 플랫폼 이용 만족도 조사', prize: '여기어때 5만원 50명 · 컴포즈커피 500명', resultDate: '12/09', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '옥천군 · 관광브랜드 개발을 위한 의견 수렴', prize: '아메리카노 200명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '행정안전부 가뭄정보포털 · 이용자 만족도 조사', prize: '버즈4 프로 1명 · 에어팟5 2명 · 스타벅스 1만원 100명', resultDate: '12/14', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '강서구 · 2026 SNS 만족도 조사 이벤트', prize: '커피 기프티콘 150명', resultDate: '12/17', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 퀴즈', title: '정보통신정책연구원 · 인공지능 윤리 소통채널 퀴즈', prize: '올리브영·네이버페이 1만원 200명', resultDate: '12/08', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '보건복지부 · 신청주의 개선 정책 브랜드 명칭 공모', prize: '3만원 100명', resultDate: '미확인', status: '응모 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '전쟁기념관 · 2026 독자 의견 설문조사', prize: '배달의민족 5만원 10명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 퀴즈', title: '광산구 · 지속가능 일자리 시민참여 정책 퀴즈', prize: '1만원 교환권 200명', resultDate: '미확인', status: '제출 완료', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: '서초구 · 2026 서초 10대 뉴스 투표', prize: '커피 기프티콘 300명', resultDate: '12/18', status: '제출 미확정', agent: '피클' },
    { date: '12-01', channel: '공공 설문', title: 'EBS · 2026 고객만족도 설문조사 이벤트', prize: '네이버페이 5,000원 400명', resultDate: '2027-01-13~19', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 설문', title: '원주시 · 2026년 누리집 만족도 설문조사', prize: '커피 기프티콘 50명', resultDate: '12/15', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 설문', title: '울산광역시 · 2026 시정 베스트5 시민 설문조사', prize: '모바일 상품권 100명', resultDate: '12/16 예정', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 설문', title: '대구도시개발공사 · 청아람 소식지 만족도 조사', prize: '1만원 상당 기프티콘 100명', resultDate: '홈페이지 공지', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 설문', title: '산림청 · 2026 I LOVE WOOD 대국민 설문조사', prize: 'GS25 모바일 상품권 5,000원 100명', resultDate: '별도 공지', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 퀴즈', title: '성평등가족부 · 11월 청소년 아르바이트 퀴즈', prize: '커피&제과 1만원 10명 · 제과 5천원 80명', resultDate: '12/04', status: '제출 완료', agent: '피클' },
    { date: '11-30', channel: '공공 퀴즈', title: '보건복지데이터포털 · 11월 퀴즈 이벤트', prize: '커피 기프티콘 100명', resultDate: '12/11', status: '제출 완료', agent: '피클' },
    { date: '11-27', channel: '체험단', title: '카카오 선물하기 체험단 · 제주 콜드브루 더치커피 500ml × 2병', prize: '본품 무료 (5명 모집)', resultDate: '11/30 발표', status: '당첨', agent: '피클' },
    { date: '11-26', channel: '공공 퀴즈', title: '포천시 · 공공기관 캐릭터 퀴즈', prize: '올리브영 1만원권 100명', resultDate: '12/01 → 12/02 재확인', status: '제출 완료', agent: '피클' },
    { date: '11-26', channel: '공공 퀴즈', title: '행정안전부 · 지진안전 11월 퀴즈', prize: '경품 미확인', resultDate: '12/04', status: '제출 완료', agent: '피클' },
    { date: '11-07', channel: '체험단', title: '네이버 무료체험 · 배드스킨 콜라겐 3X 액티브 캡슐 앰플 30ml', prize: '본품 무료 (24,900원 상당 · 50명 모집)', resultDate: '11/17 발표', status: '미당첨', agent: '피클' }
  ],
  /* 보류 건 (중복 응모 방지용 표시, 신청 건수에 미포함) */
  onHold: [
    { date: '12-03', channel: '공공 설문', title: '정책브리핑 · 뉴스레터 설문 (부이 확인 중)', prize: '-', resultDate: '접수 확인 불가 · 사용자 확인 대기', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공모', title: '아산시 · 시민참여 플랫폼 이름 공모', prize: '-', resultDate: '로그인 필요 · 사용자 제출 예정', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공모', title: '전북연구원 · 도민정책 아이디어 공모', prize: '-', resultDate: '사용자 제출 예정 · 마감 12/08', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '우체국보험 · 설문', prize: '-', resultDate: '온라인 고객 한정 · 건너뜀', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '모두의 광장 · 만족도', prize: '-', resultDate: '로그인 필요', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공모', title: '경찰청 · 인권주간 슬로건', prize: '-', resultDate: '이미지 제작 필요', status: '보류', agent: '부이' },
    { date: '12-03', channel: '공공 설문', title: '한국세라믹기술원 · 안전제안', prize: '-', resultDate: '조기 마감', status: '보류', agent: '부이' },
  ],
  /* 진행 중 당첨 건 */
  wins: [
    {
      channel: '카카오 선물하기 체험단',
      title: '제주 콜드브루 더치커피 500ml × 2병',
      wonAt: '11/30 확인',
      ship: '12/2 출고 예정',
      receipt: '배송 추적 대기 (출고 후 확인)',
      review: '후기 작성 완료 (12/3)',
      next: '리뷰 미션 완료 (마감 12/17 대비 조기 완료)'
    }
  ],
  winsPending: [
    { channel: '공공 퀴즈', title: '포천시 · 공공기관 캐릭터 퀴즈 (올리브영 1만원 100명)', when: '12/01 발표 → 12/02 14:00 재확인' },
    { channel: '공공 퀴즈', title: '행정안전부 · 지진안전 11월 퀴즈', when: '12/04 발표 예정' }
  ],
  /* 리뷰 대기 / 완료 */
  reviews: {
    waiting: [],
    done: [
      {
        channel: '카카오 체험단',
        title: '제주 콜드브루 더치커피 500ml × 2병',
        when: '12/03 후기 작성 완료',
        due: '마감 12/17 대비 조기 완료'
      }
    ],
    guide: [
      '카카오 체험단은 수령 후 정해진 기간 안에 후기를 남겨야 합니다. 기한을 넘기면 이후 체험단 신청이 제한될 수 있어요.',
      '정확한 마감일은 상품과 함께 오는 안내문에서 확인하고, 수령 즉시 대장에 날짜를 적어 둡니다.',
      '공공 설문·퀴즈는 당첨 시 기프티콘 발송만 있고 후기 작성 의무는 없습니다.'
    ]
  },
  /* 포인트 적립 누계 */
  points: {
    total: '5,857',
    rows: [
      { name: '쿠파스', amount: '5,857원', note: '누계 적립 (출금 가능분은 사이트에서 확인)', tone: 'ok' },
      { name: '외부 체험단 플랫폼', amount: '0원', note: '레뷰 계정 연결 완료(잔액 0원) · 강남맛집 등 미연결 — 연동 대기 중', tone: 'warn' }
    ],
    note: '외부 체험단 계정을 연결하면 사이트별 잔액을 합산해 이 카드에 반영합니다.'
  },
  routine: [
    { t: '매일 10:00', name: '공공 설문·포인트', tone: 'cyan' },
    { t: '월·수·금 14:00', name: '카카오 체험단 신청', tone: 'gold' }
  ],
  items: [
    {
      cat: '카카오 체험단',
      title: '제주 콜드브루 더치커피 500ml × 2병',
      when: '12/3 후기 완료 (마감 12/17)',
      status: '리뷰 완료',
      tone: 'ok'
    },
    {
      cat: '공공 퀴즈',
      title: '포천시 공공기관 캐릭터 퀴즈 (올리브영 1만원)',
      when: '12/2 14:00 발표 재확인',
      resultDate: '12/02',
      status: '발표 대기',
      tone: 'cyan'
    },
    {
      cat: '공공 퀴즈',
      title: '행정안전부 지진안전 11월 퀴즈',
      when: '12/4 발표 예정',
      resultDate: '12/04',
      status: '발표 대기',
      tone: 'cyan'
    }
  ],
  done: [],
  doneEmpty: '리뷰를 완료하면 여기에 기록됩니다',
  note: '외부 체험단은 레뷰 계정 연결 완료(12/5) · 신청·당첨 건은 확인분만 집계합니다. 강남맛집 등은 미연결.'
};

/* ---------- 월간 당첨 성과 보드 (#exp 상단, v165) ----------
   이번 달 목표·실적과 응모 페이스, 발표일 타임라인을 한 패널에 모읍니다.
   · 당첨이 확인되면 아래 wins 배열에 한 줄만 추가하면 됩니다.
     { date: '12/09', channel: '공공 퀴즈', title: '…', value: 10000 }
     → 건수는 배열 길이로, 누적 금액은 value 합으로 자동 카운트업됩니다.
   · 응모 건수·발표일 타임라인은 HQ_EXPERIENCE.applications 대장에서 자동 집계합니다.
   · 개인정보(실명·연락처·계정 ID)는 넣지 않습니다. */
const HQ_WIN_TRACKER = {
  month: '2026-12',
  monthLabel: '12월',
  updated: '12/6 07:30 기준',
  goal: {
    min: 10,
    max: 15,
    note: '설문·퀴즈 7~12건 + 배송형 체험단 2~4건',
    parts: [
      { key: 'survey', label: '설문·퀴즈', min: 7, max: 12, tone: 'cyan' },
      { key: 'trial', label: '배송형 체험단', min: 2, max: 4, tone: 'gold' }
    ]
  },
  pace: {
    label: '12월 응모 페이스',
    appsMin: 150,
    appsMax: 300,
    note: '월 150~300건 응모 페이스 기준'
  },
  /* 이번 달(12월) 당첨 대장 — 여기 한 줄 추가 = 1건 카운트 + 금액 합산 */
  wins: [],
  /* 직전 당첨 참고 (이번 달 집계에는 넣지 않음) */
  lastWin: { date: '11/30', channel: '카카오 체험단', title: '제주 콜드브루 더치커피 500ml × 2병' },
  timeline: {
    title: '발표일 타임라인',
    days: 14,
    max: 5,
    note: '응모 대장의 발표일을 가까운 순으로 묶은 요약입니다(발표일 미공지 건 제외).'
  },
  emptyNote: '아직 이번 달 당첨 소식은 없습니다. 발표일이 오면 대장에서 확인해 바로 반영합니다.'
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
    agentState: 'working',
    stateNote: '11:00 정기 동기화 (v284) · 클로드 판정·원장님 업로드 승인 추적',
    en: 'Command & Briefing',
    emblem: '🛡️',
    status: '가동 중',
    spot: { x: 50, y: 21 },
    summary: '06:00 아침 브리핑 · Drive 인수인계 24h 요약 · 크레딧/스케줄 통제',
    goal: '매일 06:00 통합 브리핑으로 하루 작전을 개시하고, 3교대 인수인계의 최근 24시간 변경분을 작성자까지 확인해 놓치지 않습니다. 크레딧과 스케줄은 이 국에서 한 줄로 통제합니다.',
    tasks: [
      { text: '06:00 아침 통합 브리핑 발송', done: true },
      { text: 'Google Drive 3교대 통합 인수인계 · 최근 24시간 변경분(작성자 포함) 확인', done: true },
      { text: '오늘 크레딧 잔량 · 요원 배치 · 스케줄 점검', done: true },
      { text: '막내 봇 다운 3회 복구 (12:25·12:35·18:25/18:35) — 12:30 요약 지연·중복, 18:30 요약 5분 지연', done: true },
      { text: '막내 자가복구 훅 가동 완료 — 3분 간격 자동 복구, 실증 테스트 통과 (13:01)', done: true },
      '막내 봇 반복 중단 원인 점검 (12:30·18:30 요약 지연·중복 발생)',
      { text: '긴급 마감 못산템 카운트 확인 — 12/10 D-0 · 판매 0/1', done: true },
      { text: '12/3 상황실 수치 갱신 3회 완료 (06:00·11:00·17:00 실측 · 모카 37·호야 11·테디 36)', done: true },
      { text: '12/3 하루 마무리 점검 완료 (22:00)', done: true },
      { text: '12/4 상황실 수치 갱신 완료 (06:00·11:00·17:00 실측 + 22:00 마무리 실측 · 모카 39·테디 38·호야 13 · 오늘 발행 5편)', done: true },
      { text: '12/4 하루 마무리 점검 완료 (22:00)', done: true },
      { text: '12/5 상황실 수치 갱신 완료 (06:00·11:00·17:00 실측 + 22:00 마무리 실측 · 모카 43·테디 40·호야 15 · 오늘 발행 8편)', done: true },
      { text: '12/5 하루 마무리 점검 완료 (22:00)', done: true },
      { text: '12/6 상황실 수치 갱신 완료 (06:00·11:00·19:00 실측 + 22:00 마무리 실측 · 모카 47·테디 40·호야 16 · 오늘 발행 4편)', done: true },
      { text: '12/6 하루 마무리 점검 완료 (22:00)', done: true },
      { text: '12/7 상황실 수치 갱신 완료 (06:00·19:00 실측 + 22:00 마무리 실측 · 모카 50·테디 40·호야 19 · 오늘 발행 6편)', done: true },
      { text: '12/7 하루 마무리 점검 완료 (22:00)', done: true },
      { text: '12/8 집중 모드 설문·퀴즈 4건 대장 반영 (누적 185건)', done: true },
      { text: '12/9 하루 마무리 점검 완료 (블로그 5편 발행 · 스마트스토어 못산템 사업자 전환 승인 확인)', done: true },
      { text: '12/10 자정 초기화 · 06:00 아침 브리핑 · 06:10 전 채널 비로그인 실측 완료', done: true },
      { text: '12/10 17:00 상황실 진척 갱신 (v274) — 인스타·틱톡 예약 전환, 블로그 G-BLOG 게이트·저품질 회복 2주, 숏폼 V16~V21 반영', done: true },
      { text: '12/11 04:20 블로그 규칙 롤백 반영 — 12/10 17:00 이후 변경 취소, 교육 v1 → v1.1(1,600자판) 교체 확인', done: true },
      { text: '12/11 06:00 정기 동기화 (v283) — 모카 57·테디 40·호야 25 실측, AI모델 #1 검수 대기·#2/#3 0단계 완료, 틱톡 정지 유지 반영', done: true },
      { text: '12/11 11:00 정기 동기화 (v284) — #2 온풍기·#3 수세미 조립 완료·판정 대기, #1 앤커 65,900원·final_v2 11:10, 롯데리아 09:29 임시저장, 12/12 아침 일괄 규칙 반영', done: true }
    ],
    agents: ['피클부장', '원장님'],
    times: ['00:00 자정 초기화', '06:00 아침 브리핑', '11:00 · 17:00 수치 갱신', '12:30 · 18:30 · 22:50 막내 감시', '22:00 하루 마무리'],
    links: []
  },
  {
    id: 'div-02',
    code: 'DIV-02',
    num: '02',
    name: '블로그작전국',
    pinLabel: '뮤즈 · 블로그',
    avatar: 'assets/agent_muse.png?v=13',
    agentState: 'working',
    stateNote: '호야1 공복혈당 원고 11:15 · 롯데리아 이미지 보강 지연 — 발행 12:00',
    en: 'Blog Ops',
    emblem: '✍️',
    status: '가동 중',
    spot: { x: 16.5, y: 47 },
    summary: '🎯 미션: 모카 일 방문자 500명+ 유지 (현재 ~200명) · 발행은 원장님만 · G-BLOG PASS 후 임시저장 · 롯데리아 09:29 임시저장 · 모카 길이 1,500~1,600자 · 12/12부터 아침 4편 일괄(06:30)',
    goal: '🎯 단기 미션: 모카 일 방문자 최소 500명대 유지! 검색어 앞배치+담백한 실속 제목과 신선도 회전판(월초/시즌/SNS 화제 비틀기), 실사 3장+로 3계정 성장.',
    tasks: [
      '🎯 미션: 모카 일 방문자 200 → 최소 500명대 유지',
      { text: '1p 빈집 실측 · 상위 30선 후킹 DB 반영', done: true },
      { text: '모카의 한입노트 — 치킨데이·홍가리비·프로필 샵 링크 연결', done: true },
      '클래식 노트 — 직장인 생활혜택·살림템 (주 2회)',
      { text: '호야 요산 글 발행 완료 (11/28 밤, 원장님 발행)', done: true },
      { text: '11/28 이웃추가 — 모카 30곳 · 호야 40곳 · 테디 8곳 (댓글 전부, 공감 원복분 재시도 안 함)', done: true },
      { text: '11/29 발행 5편 — 모카 신라면·불오징어집·치킨데이 · 테디 벌집 샤워타올 · 호야 단백뇨', done: true },
      { text: '11/29 임시저장 5편 — 모카 감자·편의점 · 테디 털슬리퍼·공모주 · 호야 중성지방', done: true },
      { text: '11/29 이웃 신청 70곳 — 모카 20 · 테디 20 · 호야 30 (제한·경고 없음)', done: true },
      '크리에이터샵 못산템 컬렉션 링크 노출 (12/10까지 판매 1건)',
      { text: '11/30 발행 5편 — 모카 두쫀쿠·감말랭이·돼지불백 · 테디 공모주 · 호야 중성지방', done: true },
      { text: '11/30 임시저장 4편 — 모카 메가커피·스타벅스 · 호야 요산·헌혈', done: true },
      { text: '12/1 임시저장 9편 완료 — 모카 맥도날드·이디야 · 호야 LDH·잔기침 3편 · 테디 트리·쉰냄새 · 클리오 회식 게임', done: true },
      { text: '12/1 원장님 직접 발행 4편 — 모카 이디야(15:21) · 호야 ESR(07:30)·LDH(18:26) · 테디 쉰냄새(20:31)', done: true },
      { text: '12/1 테디 이웃 신청 6곳 완료 (댓글 전부 · 제한·경고 없음)', done: true },
      { text: '블로그 절대법칙 v3 확정 · 호야 3대 기준 확정 · 슬랙 #블로그 등록', done: true },
      { text: '모카 방향 전환 확정 — 다이어트·건강 효능 계열 (소신있는라이프 벤치마킹)', done: true },
      { text: '모카 공장 프로그램 v1~v6 배포 (factory/) · 그릭요거트 실전 패키지 1편 제작 완료', done: true },
      { text: '호야 기존 임시저장 5편 삭제 + 새 글 3편 임시저장·복원 검수·지적 수정 완료', done: true },
      { text: '티스토리 클리오 1편 원장님 직접 발행 · 2편 회식 게임 임시저장 완료', done: true },
      '12/2 호야 잔기침 글 — 공장 발행 신호 접수됨(01:10) · 네이버 공개 목록에서는 미확인, 06:00·22:00 실측 모두 불일치 지속',
      { text: '12/2 모카 자색양파 글 임시저장 완료 (19:46 · Env2+QR 로그인 성공)', done: true },
      { text: '12/2 모카 닭가슴살 글 임시저장 완료 (20:28)', done: true },
      { text: '12/2 모카 콤부차 글 원장님 직접 발행 완료 (오늘 모카 발행 2편)', done: true },
      { text: '12/2 호야 손발이 얼음장(수족냉증 차) 글 발행 확인 (~20시 · 오늘 호야 발행 2편)', done: true },
      { text: '12/2 모카 바나나·양배추 원고+이미지 패키지 완성 — 다음 로그인 세션에 3편 묶음 임시저장 예정', done: true },
      { text: '모카 제목 방침 변경 완료 — 칼로리 앞배치 축소, 반전·손실회피 후킹 앞배치 (바나나·양배추 제목 교체 완료)', done: true },
      { text: '12/2 클리오 신규 5편 임시저장 완료 (연말정산·크리스마스·난방비·동파·졸업입학 · 카테고리 생활정보/시즌 문구 신설)', done: true },
      '네이버 로그인 운영 방침 — Environment 1 환경 차단 확인, 앞으로 네이버 작업은 Environment 2 + QR 방식 기본',
      { text: '12/2 모카 그릭요거트 글 원장님 직접 발행 완료 (10:55)', done: true },
      '12/2 모카 간헐적 단식·바나나·양배추 3편 — 원장님 직접 교체로 전환 (12/3 결정 · 진행 대기)',
      '호야 잔기침 글 발행 기록과 공개 실측 불일치 지속 — 22:00 목록 확인 시 오늘 발행 2편(공복 커피·손발이 얼음장)만 확인됨',
      '호야 공복 커피 글 검색비허용 — 원장님 PC에서 검색 허용 변경 예정 (완료 미확인)',
      '모카 하루 3포스팅 계획 — 창고 잔량 57개(약 19일치), 주 2회 배치 비축 운영 제안',
      '부이 급상승 보고 11-29 이후 중단 — 원인 확인 필요 (05:30 수집·13:00 보고 모두 없음)',
      '클리오 인용 박스 중앙 정렬 미적용 3편(난방비·동파·졸업입학) — 발행 전 수정 필요',
      '클리오 송별회 멘트 제목 3점 — 발행 전 제목 재작업 필요',
      '호야 의학노트쌤 흡수 후보 5개 — 원장님 결정 대기',
      '모카 신규 5건 원고 — 실측·실사용 대기 (빽다방·GS25 로로·바나나 라떼·글라스락·수세미 거치대)',
      '호야 다음 소재 — 차 편중 지적 반영, 식재료·행동 소재로 다양화',
      '모카 다이어트 전환 세부 실행안 (블로그명·기존 글·샵 연계) 미정',
      '농심 불오징어집·신라면 해물&어묵 실물 후기 — 보류 (원장님 결정, 편의점 갈 때 다시 논의)',
      { text: '12/3 모카 자색양파·닭가슴살 임시저장 교체 + 자색양파 교정 완료 (태그 11개 재확인)', done: true },
      { text: '12/3 모카 신규 10편 패키지 완성 + 6편 임시저장 완료 (애사비·올리브오일·거꾸로·대체당·차전자피·견과류)', done: true },
      { text: '12/3 모카 저당 소스·자색양파 원장님 직접 발행 (오늘 모카 2편 · 전체 37개)', done: true },
      { text: '12/3 호야 NMN·아플라톡신 패키지 + 임시저장 완료 (태그 8개 재확인)', done: true },
      { text: '12/3 호야 귀리밥 원장님 직접 발행 (오늘 호야 1편 · 전체 11개)', done: true },
      { text: '12/3 소신식 강조·분량 기준 확정 · 양 공장 반영 (v94) · 호야 커버 라벨 제거 (v118)', done: true },
      { text: '12/3 냄새 케어 소재 5개 호야 창고 입고 (증상 축 75→80)', done: true },
      { text: '12/4 응급 4건 패키지 완성 + 임시저장 3편 (길리안·일루미네이션·헬로키티) · 길리안·헬로키티 원장님 직접 발행', done: true },
      { text: '12/4 테디 5편 임시저장 완료 (종규·사이버펑크·최저임금·[앱]·[IT]) · 에픽 원장님 직접 발행', done: true },
      { text: '12/4 모카 이웃 작업 완료 — 오전 3곳(신청 2) + 저녁 20곳(신청 16)', done: true },
      { text: '12/4 테디 이웃 신청 9곳 완료 (에픽 세션)', done: true },
      { text: '12/4 모카 조회수 통계 검토 완료 + 소재 우선순위 중간안 확정 · 식재료 3편 패키지 삭제', done: true },
      { text: '12/4 호야 NMN·잔기침 원장님 직접 발행 (오늘 호야 2편 · 전체 13개)', done: true },
      '간헐적 단식·바나나·양배추 교체 + 고구마·녹차 신규 저장 — 원장님 직접 진행 대기',
      '콤부차 수정 재입력 대기 (패키지 보존)',
      { text: '테디 종규 테스트 임시저장 완료 — 발행 보류 (공식 이미지 보완 대기)', done: true },
      '클리오 공장 — 글 10편 끝난 뒤',
      { text: '휘태커스 초콜릿 원고 패키지 제작 (키워드 발굴 1차)', done: false },
      { text: '코스트코 온라인몰 원고 패키지 제작 (키워드 발굴 1차)', done: false },
      { text: '투썸 크리스마스 케이크 원고 패키지 제작 (키워드 발굴 1차)', done: false },
      { text: '메가커피 컵어묵탕 원고 패키지 제작 (키워드 발굴 후속)', done: false },
      { text: '우지커피 티라미수 원고 패키지 제작 (키워드 발굴 후속)', done: false },
      { text: '12/5 모카 임시저장 7편 완료 (차백도·성시경 칼면·최자·롯데·아침고요·성시경 다이어트·[부업] 1편) · 오늘 발행 4편 · 전체 43개', done: true },
      { text: '12/5 테디 임시저장 6편 완료 (모토·슬립·졸로·One UI·레퀴엠·GTA6) · 이웃 10곳 완료 · 오늘 발행 2편 · 전체 40개', done: true },
      { text: '12/5 호야 패키지 6편 완성 + 임시저장 5편 (알부민·HPV·눈 떨림·입 냄새·코피) · 이웃 10곳 완료 · 오늘 발행 2편 · 전체 15개', done: true },
      { text: '12/5 절대규칙 통합본 완성 · 네이버 공식 진단·가이드 모카 절 반영 · 소재 제안 절대규칙 + 품질 기준 확정', done: true },
      { text: '12/5 네이버 검색광고 API 로컬 연동 성공 · 황금 키워드 주간 발굴 크론 등록 (매주 월요일)', done: true },
      { text: '12/5 모카 이웃 신청 7곳 완료 · 호야 이웃 10곳 완료', done: true },
      { text: '12/6 모카 임시저장 8편 조립 완료 · 발행 3편 (미에로·어묵탕·리센느) · 전체 47개 · 이웃 39곳 · 투썸·저당밥솥 내일 발행 대기', done: true },
      { text: '12/6 호야 임시저장 3편 (RSV·HPV·손목터널) · 발행 1편 (RSV) · 전체 16개 · 사진·커버 교체·이웃은 재로그인 후 진행', done: true },
      { text: '[원장님] 모카·호야 임시저장 전량 직접 삭제 (과거 버리고 새 출발) — 로컬 원고 패키지 보존, 필요 시 재조립 가능', done: true },
      '테디 One UI 8.5 임시저장본 삭제 — 다음 테디 세션 때 (1년 묵은 소식으로 폐기 결정)',
      '모카 이웃 작업 · 카테고리 이름 변경 (이번에는 안 놓쳐 → 신상·상품리뷰) — 세션 중단으로 미완료',
      '테디 스킨 교체 (미니멀리즘) — 원장님 승인 대기',
      '테디 모토 워치 발행 전 판매 상태 재확인 (수리엔 판매중지 표시)',
      '호야 알부민 글 식약처 카드뉴스 저작권 확인 (발행 전)',
      '모카 발행글 새 규칙 일괄 수정 여부 — 미정 (임시저장분은 원장님 직접 삭제 소멸)',
      { text: '12/10 모카 2편·테디 2편 오더 접수 (GS25 에드워드 리·롯데마트 윈터 / KT 냅냅·연말 휴무·택배 마감) — 임시저장까지', done: false },
      { text: '12/10 클리오 티스토리 임시저장 5편 (새해 인사말·공휴일·연말정산·실내 습도·김서림) — PC 원장님 세션 · 발행 안 함', done: true },
      { text: '12/10 오하요 푸딩 카페라떼 — 08:00 슬롯 미발행 (원장님 발행 대기)', done: false },
      '테디 블로그 5일째 휴업 (최신 12/5 16:31) — 12/10 오더 2편으로 재개',
      { text: '12/9 하루 발행 5편 (모카 3·호야 2) · 모카 임시저장 3편 확보', done: true },
      { text: '12/10 모카 Muse 한국 출시 임시저장(11:52) + 공식 이미지 8장 보완(12:13) — G-BLOG FAIL 26/35 재작업 대기', done: false },
      { text: '12/10 클리오 5편 [뮤즈원고] 제출(13:10) → 전부 FAIL — 이미지 5장·태그 7~11·내부링크·keyword_volume·서식 보완', done: false },
      { text: '12/10 블로그 발행·예약발행 전면 금지(원장님만) — 4개 블로그 예약·자동발행 작업 0건 확인', done: true },
      { text: '12/10 G-BLOG 품질·서식 게이트 가동 — keyword_volume·이미지 유형 4칸·형광펜/색 기호·22자 줄바꿈 (13:08~13:31)', done: true },
      { text: '12/10 저품질 회복 2주 — 블로그당 하루 최대 1개 · 본문 겹침 35% 초과 FAIL · AI 상투문구 0개 (16:22)', done: true },
      { text: '12/10 모카 농할상품권 v3 임시저장 완료 (23:30 · 형식 6개 수정본) — G-BLOG 35/43 이후', done: true },
      { text: '12/11 04:20 블로그 규칙 롤백 — 12/10 17:00 이후 변경 전부 취소 · 1,600자 이내·프롬프트 v4, 교육 v1.1(1,600자판) 저장', done: true },
      { text: '12/11 06:01 모카 롯데리아 스노우치즈 양념감자 [뮤즈원고] 제출 → v3 조건부 PASS(09:07) → 09:29 임시저장 완료', done: true },
      { text: '[미완] 롯데리아 이미지 보강 — 롯데잇츠 공식 제품컷만·출처 표 (10:30 마감 지남 · 발행 12:00)', done: false },
      { text: '[미완] 호야1 공복혈당 원고 1,300~1,600자 — 공식 출처·"진단·처방 아님" 한 줄·숫자 제목 (09:30 마감 → 11:15)', done: false },
      { text: '12/11 07:05 발행 편수 — 평일 모카 2편(08:00·18:00)·호야 2편, 주말 모카 3편 · 테디 12/18쯤 재개 · 같은 블로그 4시간 간격', done: true },
      { text: '12/11 09:18 모카 길이 1,500~1,600자(공백 포함, 1,600 초과 FAIL) — 다음 글부터 적용', done: true },
      { text: '12/11 09:57 12/12부터 블로그 아침 일괄 — 06:30 원고 4편(편당 이미지 5장 이상·출처 표·자가검수 표) → 06:35 1차 판정 → 07:20 수정 → 08:00 PASS', done: true },
    ],
    agents: ['뮤즈요원', '피클부장', '원장님'],
    times: ['18:00 이웃추가 · 공감 · 댓글', '22:30 블로그 사전 준비'],
    links: [
      { label: '크리에이터샵 · 모카의 한입노트', url: 'https://cshop.naver.com/mokashop' }
    ],
    progress: { label: '오늘 블로그 목표', value: 0, max: 2, unit: '편' }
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
    status: '보류',
    spot: { x: 83.5, y: 47 },
    summary: '⏸️ 인스타·틱톡 발행 중단 (성과 미달) · 스레드(냥팩트)는 피클부장이 운영·보관',
    goal: '12-07 원장님 결정으로 K-Zen 인스타·틱톡 사업은 보류입니다. 성과가 나오지 않아 하루 3타임 발행과 Flow 50종 루프를 멈췄고, 매일 18:30 Flow 알림도 일시 정지했습니다. 같은 자산을 쓰는 스레드(냥팩트)만 피클부장이 운영·보관하고, 재개 여부는 원장님이 정합니다.',
    tasks: [
      '⏸️ 인스타 카드뉴스·릴스 · 틱톡 발행 중단 (12-07 보류)',
      '18:30 Google Flow 4컷 알림 일시 정지 완료',
      '스레드(냥팩트)는 피클부장이 운영·보관',
      { text: '스레드 @crazy_deal_cat 팔로워 265 (변동 없음 · 12/10 06:10 비로그인 확인)', done: true },
      '재개는 원장님 판단'
    ],
    agents: ['피클부장', '원장님'],
    times: ['보류 · 정규 발행 없음'],
    links: [{ label: '인스타그램 @kzen.note', url: 'https://www.instagram.com/kzen.note/' }],
    progress: { label: 'Flow 라이브러리 보존', value: 10, max: 50, unit: '종', sub: 'Flow 10/50종 보존 · 보류 중' }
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
    spot: { x: 73, y: 64.5 },
    summary: '해외 타겟 수면용 역사 다큐 채널 (본진) · 엔디미온 1편 나레이션 14분 53초 완성 · 무림 롱폼 보류',
    goal: '해외 타겟 수면용 역사 다큐 채널이 본진입니다. 엔디미온 1편 대본·나레이션이 나왔고, 다크 페이퍼컷 비주얼로 스틸을 붙여 파일럿을 마치는 게 다음 단계입니다. 무림 롱폼은 보류, 막대인간 기이 역사 쇼츠는 채널명 확정 후 정규 가동합니다.',
    tasks: [
      { text: '수면 채널 1편 엔디미온 대본 완성 (영어 약 3,600단어 · 28분 분량)', done: true },
      { text: '엔디미온 나레이션 완성 (14분 53초 · 대본 2,128단어 실측 — 목표 길이보다 짧음, 2편부터 4,000단어+)', done: true },
      { text: '스파이더맨·캐빈 캐롤 영상 제목·설명 작성 완료 (#복사기 전송)', done: true },
      { text: '게임 플레이리스트 채널 첫 영상 게시 (원장님 직접 · Content ID 주장 5건, 채널 영향·경고 아님 확인)', done: true },
      { text: '스파이더맨 크리스마스 플레이리스트 Content ID 클레임 5→9건 증가 — 원장님께 알림 완료 (스트라이크 아님, 채널 영향 없음)', done: true },
      '수면 채널 다크 페이퍼컷 스틸 6~8컷 + 영상 조립 (채널명 확정 후)',
      '수면 채널 본인 목소리 클론 — 원장님 녹음 파일 대기 (브루 등록 음성 영어 테스트가 1순위 대안)',
      '막대인간 기이 역사 쇼츠 — 50종 캐릭터 · 채널명 확정 후 정규 가동',
      '무림 롱폼 — 보류 확정 (영어 무협 전환안 제거)',
      '쇼츠 노래 교체 작업 — 12/2 진행 예정'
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
    spot: { x: 50, y: 80 },
    summary: '1호 타인의 폰 등록 · 2호 맥도날드 초안(등록 대기) · 12월 선플 캠페인',
    goal: '네이버 피드 자동재생 노출과 브랜드커넥트 수익화를 위한 24초 클립 트랙입니다. 블로그 인기 소재와 묶어 빠르게 등록합니다.',
    tasks: [
      { text: '1호 〈타인의 폰〉 클립 등록 완료', done: true },
      { text: '가리비 클립 게시 완료 (11/28, 183회 · 통합검색 98.2% · 쇼핑 커넥트 연결)', done: true },
      { text: '벌집 샤워글로브 18초 실사 클립 게시 완료 (11/29 · 쇼핑 커넥트 연결)', done: true },
      { text: '고구마·그릭요거트 클립 2편 제작 완료 (12/4 · 소개글+해시태그 5개 · 폰 앱 업로드 대기)', done: true },
      { text: '불오징어집 출시 예고 클립 16초 게시 완료 (11/29)', done: true },
      '2호 맥도날드 24초 초안(draft/2085773) 최종 등록 버튼',
      '감말랭이 클립 제작 (실물 사진 15장 — 글 발행 완료 11/30)',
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
    agentState: 'working',
    stateNote: '12/11 응모 제출 8·부분 6 — 네이버 로그인 보안 벽 대기',
    en: 'Rewards & Field',
    emblem: '🎁',
    status: '가동 중',
    spot: { x: 27, y: 64.5 },
    summary: '08:00 출석체크 · 월수금 14:00 카카오 체험단(Aside) · 1분 웹 퀴즈 · 당첨 확인',
    goal: '매일 08:00 출석과 1분 웹 퀴즈로 기본 포인트를 챙기고, 월·수·금 14:00에 카카오 선물하기 체험단(PC Aside) 신청 여부와 당첨 발표를 체크합니다.',
    tasks: [
      { text: '08:00 출석체크', done: true },
      '카카오 선물하기 체험단 — 사용자가 Aside로 직접 완료, 뮤즈 범위에서 제외 (12/3 결정)',
      '공공 퀴즈 · 기프티콘 이벤트 (주 1회 목요일 · PC Aside)',
      { text: '공공 퀴즈·설문 6건 완료 · 매일 14시 루틴 등록 (피클 보고 22:18)', done: true },
      { text: '의료서비스경험조사 퀴즈 정답 확인 (④ 2017년)', done: true },
      { text: '12/1 오전 공공 설문 4건 완료 (인천항만·인천공항·행정심판·EBS)', done: true },
      { text: '12/1 오후 14시 공공 설문·퀴즈 10건 완료 (피클 보고 21:55)', done: true },
      { text: '12/3 공공 설문·퀴즈 응모 누적 59건 (오늘 +25건 대장 반영 · 설문 57 · 체험단 2)', done: true },
      { text: '12/4 체험단·설문·공모전 누적 119건 (오늘 +40건 · 피클 36·부이 4 · 피클 밤 집중 14건 + 인사혁신처 제출 포함)', done: true },
      { text: '12/6 체험단·설문 +10건 (피클 10 — 레뷰 2·공공 설문 8) · 누적 147건', done: true },
      { text: '12/8 집중 모드 설문·퀴즈 +4건 (인문360·연제퀴즈·국립국어원 AI말평·방송통계포털 OX) · 누적 185건', done: true },
      { text: '12/10 응모 +16건 (피클-신입 15 · 부이 1 — 한국장애인개발원) · 대장 210건 · 부이 15:30 회차 0건', done: true },
      { text: '12/11 06:00 대장 210건 재확인 — 12/10 신규 16행(보고 기준 +15건) · 추가 응모 없음', done: true },
      { text: '12/11 응모 — 제출 8건(가스안전공사·도로교통공단·KOICA·삼우종합건축·발명진흥회·LG헬로비전·베이비시오나·미세먼지센터) · 부분 6건 · 넘김 5건 · 미착수 4건', done: true },
      { text: '네이버 로그인 요구 3건(충북자치경찰위·부산진구·한국야쿠르트) 제출 불가 — 로그인 화면 자체가 보안 확인 창으로 막힘', done: false },
      { text: '레뷰 [상쾌환] PLUS 발표(12/11) 확인 미완 — 마이페이지 경로 재확인 필요', done: false },
      { text: '12/7 체험단·설문·공모전 +34건 (피클 12 — 설문·퀴즈 9 + 네이밍·슬로건 3 · 피클-신입 22 — 핫딜헌터 낮 2 + 야간 20) · 누적 181건', done: true },
      { text: '12/7 밤 핫딜헌터 라운드 제출 20건 (피클-신입 · 인스타 댓글형 13·유튜브 3·설문 폼 6) · 사후 대조에서 같은 폼 재제출 2건 확인(충남관광·국립중앙도서관) · 누적 181건', done: true },
      '당첨 발표·리뷰 마감 확인 (포천시 12/01 14:00 · 지진안전 12/04)',
      '국가유산진흥원 설문 — 숫자 확인 단계 대기 (마감 12/6)',
      '부이 보고 10건 — 대장과 중복 다수, 미검증이라 미반영 (내일 확인 필요)',
      '1분 웹 퀴즈 · 기프티콘 응모',
      { text: '국내 설문 패널 4종 비교·약관 리스크 보고 완료 (직접 시 엠브레인만)', done: true }
    ],
    agents: ['피클부장', 'Aside(PC)', '원장님'],
    times: ['08:00 출석체크', '월·수·금 14:00 카카오 체험단'],
    links: [],
    progress: { label: '오늘 리워드·체험단', value: 8, max: 40, unit: '건' }
  }
];

/* ---------- 대기실 · 아이디어실 ---------- */
const ROOMS = [
  {
    id: 'room-ready',
    code: 'ROOM-A',
    name: '에이전트 대기실',
    en: 'Ready Room',
    emblem: '🛋️',
    status: '대기 중',
    spot: { x: 27, y: 27 },
    summary: '원장님 · 피클부장 · 뮤즈요원 · 잼민이사원 · 예비 요원 슬롯',
    goal: '오늘 투입되는 요원과 대기 중인 요원을 한눈에 봅니다. 새 요원은 슬롯을 하나 더 열면 바로 합류합니다.',
    roster: [
      { name: '원장님', role: '총괄 컨펌 · 발행 버튼 · QR/로그인 승인 · Flow 4컷(보류)', state: '상시' },
      { name: '피클부장', role: '1p 실측 · 원고 검수 · 실사 이미지 · 렌더링 · 에디터 조립 · 이웃/댓글', state: '투입' },
      { name: '뮤즈요원', role: '블로그 원고(v4) · 릴스/스레드 카피 · 상위 30선 후킹', state: '투입' },
      { name: '잼민이사원', role: '막대인간 · 무림 롱폼 · 네이버 클립 대본', state: '대기' },
      { name: '막내사원', role: '슬랙 상주 봇 — 채널 요약 · 제목/태그 후보 · 사람체 검수 · 자료 분류 (뮤즈가 운영)', state: '투입' },
      { name: '부이요원', role: '매일 05:30 데이터랩 수집 · 13:00 급상승/SNS 핫 주제 → #블로그 보고', state: '투입' }
    ]
  },
  {
    id: 'room-lounge',
    code: 'ROOM-B',
    name: '성과달성 TF · 아이디어실',
    en: 'Growth TF & Ideas',
    emblem: '🎯',
    status: '가동 중',
    spot: { x: 73, y: 27 },
    summary: '장기목표(1~4단계) 수익화 · 모카 500+ · 12/10 못산템 · 인스타 · Aside 연동 TF',
    goal: '4단계 장기 로드맵과 단기 미션(모카 500+·못산템 첫 판매·인스타/스레드·Aside 연결)이 다른 대화에 묻히지 않도록 진척도를 재차 체크하는 TF실입니다.',
    tasks: [
      '🎯 모카 일 방문자 200 → 최소 500명대 유지',
      '🛒 12/10 못산템 첫 판매 1건 (D-0) — 사업자 전환 승인 완료(12/9) · 구매안전서비스→통신판매업 신고 대기',
      '📱 @mot.san.tem 8명/3건 · @jip.tem_ 4명/2건 · 틱톡 @secret_deal.zip 3명/16건(정지 중) · 스레드 @crazy_deal_cat 265명 (12/11 06:05 공개 실측)',
      '⚖️ 소셜비즈 링크 주소 맞교환 불가 회신(12/10 17:06) — 30일 1회 변경·기존 주소 재사용 불가, 두 주소 폐기 후 새 주소만 가능',
      '🛡️ 계정 안전 엔진 — 인스타는 PC 비즈니스 스위트 예약 발행, 틱톡은 12/12(토) 10:17 해제 후 PC 스튜디오 묶음 예약 · VPS 웹 로그인 중단 유지',
      '📈 인스타 노출 목표 — 영상 1개 평균 1주 500 / 2주 1,000 / 4주 3,000 · 댓글 키워드 「링크」 통일 · 매일 21:00 KPI 보고',
      '📉 블로그 저품질 회복 2주 — 블로그당 하루 1개 · G-BLOG PASS 후 임시저장 · 발행은 원장님만',
      '🔗 인스타·스레드·릴스·틱톡 프로필/소개·판매링크·크리에이터샵 연결 세팅',
      '🤖 PC Aside 슬랙 #일반([Aside보고]) 연결 & 인스타 고반응 수집 연동'
    ]
  }
];

/* ---------- IT 사업부 (테디 게임·IT 축 전용) ---------- */
const IT_DIVISION = {
  opened: '2026-12-02',
  summary: '테디 블로그 게임·IT 축 전용 구역 — 모카·호야와 섞지 않고 따로 운영합니다.',
  categories: ['공식 스토어 할인', '무료게임', '스팀 할인', '신규 기대작', '판매 분석'],
  items: [
    { state: 'done', label: '개설', title: '테디 게임·IT 축 개설 (2026-12-02 결정)', note: '소재 카테고리 — 공식 스토어 할인 · 무료게임 · 스팀 할인 · 신규 기대작 · 판매 분석' },
    { state: 'done', label: '원고', title: '종규(검은 신화) 연습 원고 완료', note: '대기작 소개 연습 원고 — 출시일·가격·플랫폼 미정은 미정으로 표기, 공식 자료 기반' },
    { state: 'done', label: '조사', title: '국내외 벤치마킹 조사 완료', note: 'BIONIC 게임로그 · 마니꿀게임 · Deku Deals 등 — 역대 최저가 배지 · 종료일 표기 · 출시 캘린더 운영 이식' },
    { state: 'done', label: '완료', title: '첫 시범 수집 — 할인·대기작 후보 (2026-12-03)', note: '스팀·PS 스토어 공식 기준 후보 정리 완료 (It Takes Two -80% 등) · 산출물 teddy-game-topics-2026-12-03.md' },
    { state: 'next', label: '예정', title: '게임 공장(데이터 축적) 설계', note: '게임 DB에 정가 · 할인 이력 · 역대 최저가 · 출시일을 쌓아 공장과 연동' }
  ]
};

/* ---------- 매일 자동 가동 스케줄 ---------- */
const SCHEDULE = [
  { t: '00:00', title: '상황실 자정 초기화', div: 'div-01', mode: '자동', note: '오늘 발행·이웃 오늘분·부서 오늘 진행·오늘 한 일 리셋 (누적 수치는 유지)' },
  { t: '06:00', title: '아침 통합 브리핑', div: 'div-01', mode: '자동', note: '출시 캘린더 스캔 · 피드 하트 점검 포함' },
  { t: '10:00', title: '고단가 공공 설문·포인트', div: 'div-05', mode: '자동', note: '전주·전국 고단가 우선 (08시 출첵 일시정지)' },
  { t: '12:35', title: '막내 채널 감시 요약', div: 'div-01', mode: '자동', note: '전 채널 상황 요약 → #일반 (하루 1회)' },
  { t: '13:00', title: '핫이슈 체크', div: 'div-01', mode: '자동', note: '급상승 키워드 · 방문자 · 지금 뜨는 것 갱신' },
  { t: '19:00', title: '상황실 수치 갱신', div: 'div-01', mode: '자동', note: '블로그 글 수 · 서로이웃 · 방문자 · 지금 뜨는 것 실측 반영' },
  { t: '22:30', title: '블로그 사전 준비', div: 'div-02', mode: '자동', note: '실측 · 원고 · 조립 · 임시저장' },
  { t: '22:00', title: '하루 마무리 · 상황실 전달', div: 'div-01', mode: '자동', note: '오늘 점검 후 상황실 반영 · #일반 보고' },
  { t: '상시', title: '막내봇 슬랙 상주', div: 'div-01', mode: '자동', note: '멘션 응대 · 상황실 수치 안내' },
  { t: '상시', title: '이웃추가 · 공감 · 댓글', div: 'div-02', mode: '세션', note: '계정당 하루 10곳 · 당일 새 글 2개+ · 템플릿 금지' }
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
      '스레드(냥팩트) 운영 — K-Zen 인스타·틱톡은 보류',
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
      'K-Zen 재개 시 저장·팔로워 기반 달러 보너스 (현재 보류)'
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

/* ============================================================
   HQ_GAUGES · 게이지 3종 + 지금 뜨는 것 + 주간 검색량 (개편안 B, v176)
   - 검색량은 검색광고 API 실측. 순위·AI 인용·홈판 노출은 주간 점검 때 수동 갱신.
   - 쿠파스는 큰 가전·고가 제품만 가능 (coupas: true). 불가한 건 표기하지 않음.
   ============================================================ */
const HQ_GAUGES = {
  updated: '2026-12-11 13:00 점심 핫이슈 체크',
  accounts: {
    '모카': {
      visit: { value: 14, goal: 1000, posts: 57, neighbors: 197 },
      adpost: { value: 1768, note: '오늘 수익 집계 전' },
      rank: { inCnt: 4, total: 15, ai: null, home: null, period: '11월 30일(월) ~ 12월 6일(일)', posts: [
        { title: '12월 4일 나온 투어스 병, 미에로화이바 겨울 에디션은 뭐가 다를까요?', keyword: '투어스 미에로화이바', rank: 1 },
        { title: '차백도 X NCT 재민 굿즈, 음료 3잔이면 포토홀더까지 받아요', keyword: '차백도 NCT 재민 굿즈', rank: 4 },
        { title: '이디야 대추 수정과 4,500원, 커피 말고 뭐 마시지?', keyword: '이디야 대추 수정과', rank: 5 },
        { title: '추운 겨울, 어묵탕 10,680원이면 충분할까요? (삼진어묵 7종+스프)', keyword: '삼진어묵 어묵탕', rank: 10 },
        { title: '2주 만에 15만 개 팔린 성시경 라면 2탄, 육개장칼면 12월 중순 나와요', keyword: '성시경 라면', rank: 11 },
        { title: '콤부차 한 병에 각설탕 5개? 당 확인이 먼저예요', keyword: '콤부차 다이어트', rank: 12 },
        { title: '편의점 4,900원 휘태커스, 뭐가 다를까요? (싸게 사는 채널은 따로 있어요)', keyword: '휘태커스', rank: 0 },
        { title: '오색별빛정원전, 밤 9시에 끝나는 줄 알았죠? 토요일은 23시까지예요', keyword: '오색별빛정원전', rank: 0 },
        { title: '신제품 최자 해장 와퍼, 패티 2장에 반숙까지 넣고 1월 5일까지만 판매', keyword: '최자 해장 와퍼', rank: 0 },
        { title: '8분 만에 품절된 스타벅스 헬로키티 2차, 머그 30,000원부터예요', keyword: '스타벅스 헬로키티 2차', rank: 0 },
        { title: '"길리안 4,300원 그냥 드시게요?" 배라 12월 이달의 맛 600원 더블업', keyword: '배라 길리안', rank: 0 },
        { title: '케첩까지 저당으로 바꾸는 시대, 앞면 말고 뒷면 이것부터 보세요', keyword: '케첩 저당', rank: 0 },
        { title: '자색양파 100g에 40kcal, 그런데 껍질 버리면 손해인 이유', keyword: '자색양파 다이어트', rank: 0 },
        { title: '그릭요거트, 다이어트에 좋다는데 왜 살이 안 빠질까?', keyword: '그릭요거트 다이어트', rank: 0 },
        { title: '티니핑 크리스마스 씰 GS25 3,000원, 12월 1일부터 사면 기부돼요', keyword: '티니핑 크리스마스 씰 (검색비허용 글)', rank: 0 }
      ] },
      hot: [
        { name: '롯데리아 스노우치즈 양념감자', tag: 'D-day', mood: '단발성', vol: '확인 중', stars: 4 },
        { name: '맥도날드 치이카와 해피밀 토이', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 4 },
        { name: '이마트24 유물Z 잉어왔수다', tag: 'D-day', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '이마트24 겨울 딸기 디저트 5종', tag: 'D-day', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '세븐일레븐 오하요 저지우유푸딩 카페라떼', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '메가MGC 꿀홍삼차', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '해태 어드벤트 캘린더', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '롯데마트 윈터 페스타', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: 'GS25 로로멜로 딸기 요거트 타르트', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: 'CU 음mmm! 와인 2종(리슬링·피노누아)', tag: 'D+1', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: 'GS25 에드워드 리 도시락·통다리', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 4 },
        { name: '로로멜로 딸기꾸덕바', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '로로멜로 레어치즈타르트', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: 'CU 딸기그릭크래커', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '세븐일레븐 덮픽한돈제육덮밥', tag: 'D+2', mood: '지속 가능', vol: '확인 중', stars: 3 },
        { name: '세븐일레븐 헬로키티 하트 티라미수 2종', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '세븐일레븐 수제쫀득감자볼·감자모짜치즈스틱', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 2 },
        { name: '메가MGC 깨먹 케이크 세트', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 2 },
        { name: '롯데호텔 파스퇴르 우유 케이크', tag: 'D+2', mood: '단발성', vol: '확인 중', stars: 2 },
        { name: 'GS25 딸기 디저트(복심이 샌드위치 등)', tag: 'D+3', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '로로멜로 떠먹는 딸기 케이크', tag: 'D+3', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '세븐일레븐 성시경 라면 2탄 육개장칼면', tag: 'D-5', mood: '단발성', vol: '확인 중', stars: 4 }
      ],
      weekly: {
        period: '11월 30일(월) ~ 12월 6일(일)',
        keywords: [
          { name: '맥도날드신메뉴', empty: true, mood: '단발성', vol: '19,960', stars: 5 },
          { name: '저당밥솥', mood: '지속 가능', vol: '24,190', stars: 5, coupas: true },
          { name: '스타벅스신메뉴', empty: true, mood: '단발성', vol: '6,880', stars: 4 },
          { name: '뚜레쥬르할인', mood: '지속 가능', vol: '29,400', stars: 3 },
          { name: '성수카페', mood: '지속 가능', vol: '29,820', stars: 3 }
        ]
      }
    },
    '테디': {
      visit: { value: 11, goal: 1000, posts: 40, neighbors: 80 },
      adpost: { value: null, note: '애드포스트 심사 중' },
      rank: null, hot: [
        { name: 'KT 냅냅 5G 무제한', tag: 'D+3', mood: '단발성', vol: '확인 중', stars: 3 },
        { name: '연말 택배 마감·증시 휴장', tag: 'D-11', mood: '단발성', vol: '확인 중', stars: 3 }
      ], weekly: null
    },
    '호야': {
      visit: { value: 7, goal: 1000, posts: 25, neighbors: 90 },
      adpost: { value: null, note: '애드포스트 심사 중' },
      rank: null,
      hot: [
        { name: '독감 고위험군 예방접종', tag: 'D+1', mood: '단발성', vol: '83,600', stars: 4 },
        { name: '국가건강검진 연말 마감', tag: 'D-21', mood: '단발성', vol: '76,600', stars: 4 },
        { name: '비타민D 수치', tag: '겨울 부족', mood: '지속 가능', vol: '99,500', stars: 4 },
        { name: '대상포진 예방접종', tag: '상수 수요', mood: '지속 가능', vol: '103,300', stars: 3 },
        { name: '독감검사', tag: '유행 중', mood: '단발성', vol: '20,020', stars: 3 }
      ],
      weekly: null
    }
  }
};

/* ============================================================
   HQ_LIVE · 자비스 작업 모니터 (v195)
   - 뮤즈가 블로그 작업을 진행할 때마다 단계·진행률·로그를 갱신.
   - stages: 기획 → 원고 → 이미지 → 조립 → 임시저장 (stage는 0~4 인덱스)
   - state: run(작업 중) · wait(대기) · done(완료)
   ============================================================ */
const HQ_LIVE = {
  updated: '2026-12-11 11:00',
  stages: ['기획', '원고', '이미지', '조립', '임시저장'],
  jobs: [
    { acct: '블로그', title: 'G-BLOG — 규칙 롤백(04:20) 후 모카 롯데리아 원고 판정', stage: 3, pct: 90, state: 'wait', note: 'v3 조건부 PASS(09:07) → 09:29 임시저장 완료 · 남은 건 롯데잇츠 공식 제품컷 이미지 보강(10:30 마감 지남) · 발행 12:00 원장님' },
    { acct: '숏폼', title: 'AI모델 #1 — 앤커 맥고 슬림 A1664 12초 릴스 (q005 대체)', stage: 3, pct: 92, state: 'run', note: '3색(화이트·블랙·민트그린) 로켓 판매·12/11 실측 65,900원(+4,000) 확인(09:26) · 원장님 10:17 지시대로 뮤즈 final_v3에 자막 크게·음량 -14 LUFS·공정위 상단/엔딩·캡션 첫 2줄만 얹는 final_v2 → 11:10 (새 렌더 0 · PASS 전 업로드 금지)' },
    { acct: '숏폼', title: 'AI모델 #2 — 욕실·탁상 미니 온풍기 × 모델 D 16초', stage: 3, pct: 95, state: 'wait', note: '6컷 PASS → 뮤즈 v3 음성 반영해 final_v1.mp4 16.000초 조립 완료(10:12, q_heater_D/final/) · 클로드 판정 미수신(10:59 회신에 #2 판정 누락) · 원장님 업로드 승인 대기' },
    { acct: '숏폼', title: 'AI모델 #3 — 실리콘 수세미 × 모델 D 14초', stage: 3, pct: 95, state: 'wait', note: 'v3 6컷 전부 PASS(09:47) → final_v1.mp4 15.000초 조립 완료(10:12, q_scrubber_D/final/) · 클로드 조건부 PASS(10:59) · 캡션 태그 잘림 지적은 md5 대조로 온전 확인 · 원장님 육안 확인·업로드 승인 대기' },
    { acct: '숏폼', title: '#1-B 선행분 — 나레이션·자막·엔딩카드·캡션·키워드', stage: 4, pct: 100, state: 'done', note: 'narration.wav 12.000초 48kHz · 자막 7컷(컷 경계 고정) · 엔딩카드 「링크」+「AI 모델」 표기 · caption.txt(#AI모델) · dm_keyword=링크 · sync_check(0.024~0.055초) · q_anker_ai_model/final/ 업로드 (21:56)' },
    { acct: '숏폼', title: '코멧 정수 필터 샤워기 — @jip.tem_ 릴스', stage: 4, pct: 100, state: 'done', note: '12:00 공개 게시 완료 · 첫 댓글 쿠팡 링크 · 캡션 DM 키워드 「샤워」 · 틱톡은 정지 중이라 미게시' },
    { acct: '숏폼', title: '틱톡 @secret_deal.zip — 48시간 정지 중', stage: 0, pct: 0, state: 'wait', note: '슬라이더 인증(봇 확인) 10:17 발생 → 12/12(토) 10:17까지 발행·팔로우·좋아요·댓글·로그인 전면 중단 · 해제 후 PC 틱톡 스튜디오 묶음 예약(첫 주 하루 2건 · 최대 10일 앞)' },
    { acct: '숏폼', title: '홈플래닛 무선 핸디 청소기 — 인스타 릴스 · 틱톡 발행', stage: 4, pct: 100, state: 'done', note: '@mot.san.tem 08:54 발행(캡션 DM 키워드 「청소」·첫 댓글) · 틱톡 10:17 발행(첫 댓글 포함·슬라이더 인증으로 10:00보다 17분 지연)' },
    { acct: '숏폼', title: '기게시 글 본문 DM 안내 교체 3건', stage: 4, pct: 100, state: 'done', note: '성에제거기(「성에」)·타이어 공기압 주입기(「공기압」) · 샤워 글러브(「샤워」) — 링크는 첫 댓글 안내로 교체 완료' },
    { acct: '숏폼', title: '앤커(충전)·홈마블(청소) 새 DM 규칙 재출력 2편', stage: 4, pct: 100, state: 'done', note: '08:00 새 규칙 반영 — 가격 줄 삭제·DM 키워드 줄 교체 · 18.13초 · 1080×1920 30fps · -15.0 LUFS · 드라이브 교체 (08:26)' },
    { acct: '숏폼', title: '벤치마킹 v3 4편 — 2글자 DM 키워드 재출력', stage: 4, pct: 100, state: 'done', note: '배수구 클리너 「주방」 · 욕실화 「욕실」 · 호텔수건 「수건」 · 계란말이팬 「계란」 — 엔딩 자막·TTS·캡션·dm_keyword 교체 · 드라이브 8종 재업로드·익명 다운로드 검증 (07:02~07:07)' },
    { acct: '호야', title: '감마지티피 — 회식 다음 간수치 재면 안 되는 이유', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/9 20:38 · 원장님 직접 발행) · 원고 5편 중 2편째 발행' },
    { acct: '호야', title: '독감검사 음성 — 10명 중 2~4명은 위음성', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/9 07:09 · 원장님 직접 발행) · 원고 5편 중 1편째 발행' },
    { acct: '모카', title: '스타벅스 헬로키티 글 보완 (리유저블컵 2차)', stage: 4, pct: 100, state: 'done', note: '보완 문단 추가·수정 저장 완료 · 보완 전 순위 두 검색어 모두 10위 밖 · 이웃 19곳 완료 — 세션 종료 게이트 충족' },
    { acct: '호야', title: '국가건강검진 연말 마감', stage: 4, pct: 100, state: 'done', note: '임시저장 완료 (08:22) · 이웃 11곳까지 완료 · 발행 완료 (12/7) — 세션 종료 게이트 충족' },
    { acct: '호야', title: '비타민D 수치', stage: 4, pct: 100, state: 'done', note: '임시저장 완료 (08:42) · 이웃 11곳까지 완료 · 발행 완료 (12/7) — 세션 종료 게이트 충족' },
    { acct: '모카', title: '투썸 크리스마스 케이크', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/7 · 오늘 모카 3편 중 1편)' },
    { acct: '모카', title: '할리스×리센느 케이크 세트 (리센느가 할리스 광고에 왜 계속 나올까요?)', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/9 13:14 · 원장님 직접 발행) · 사진 9장·태그 10개·내부링크 확인 · 이웃 12곳 완료' },
    { acct: '모카', title: '던킨 피너츠 토트백 5,900원, 매장에서 사면 총얼마일까요?', stage: 4, pct: 100, state: 'done', note: '임시저장 완료 (12/9 11:28) · 태그 10개·대표 이미지·내부링크 확인 · 21:00 발행 슬롯 미발행 — 12/14 예약 종료 전 발행 필요' },
    { acct: '모카', title: '280만 개 팔린 오하요 푸딩, 카페라떼는 뭐가 다를까요', stage: 4, pct: 100, state: 'done', note: '임시저장 완료 (12/9 11:56) · 12/10 출시 선점 글 · 태그 10개·내부링크 2건 확인' },
    { acct: '모카', title: '저당밥솥 판매 링크 교체 (품절 → 판매 중 419,000원)', stage: 4, pct: 100, state: 'done', note: '발행글 링크를 판매 중 판매처 파트너스 링크로 교체·공개 화면 연결 확인 (12/9 12:56)' },
    { acct: '숏폼', title: '성에제거기 숏폼 — 틱톡·인스타 릴스 발행', stage: 4, pct: 100, state: 'done', note: '틱톡·인스타 게시 완료 (12/9 10:48) · 첫 댓글 쿠팡 링크 등록 · 인스타 댓글 고정 완료 · 프로필 링크는 앱에서 추가 필요' },
    { acct: '모카', title: '저당밥솥', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/8 11:49 · 오늘 모카 2편 중 1편)' },
    { acct: '모카', title: '투모로우바이투게더 GS25 맵달반반샌드', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/7 21:00 · 제목에서 3,900원 제외 — 새 제목 가격 규칙)' },
    { acct: '모카', title: '해각포 (먹는 법 3종)', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/9 07:08)' },
    { acct: '모카', title: '차전자피 먹는 순서 3단계', stage: 4, pct: 100, state: 'done', note: '임시저장 완료 (20:41)' },
    { acct: '모카', title: '미니쉘 1,700원 재출시', stage: 4, pct: 100, state: 'done', note: '발행 완료 (12/9 19:48 · 원장님 직접 발행) · 임시저장 완료 (12/8 21:08)' },
    { acct: '호야', title: '원고 5편 임시저장 (TSH·A/B형 독감·타미플루·간수치·독감검사 음성)', stage: 4, pct: 100, state: 'done', note: '임시저장 5편 완료 · 이웃 20곳 완료 (우루사·슈우슈우·알로하 서로이웃 성립) — 세션 종료 게이트 충족 · 이 중 독감검사 음성(12/9 07:09)·감마지티피(12/9 20:38) 발행 완료, 잔여 3편 임시저장 상태' },
    { acct: '호야', title: '검진 글 내부링크·깨진 사진 수정', stage: 0, pct: 50, state: 'wait', note: '내부링크 3개 확인 완료 — 표시 제목과 일치하는 글이 없어 미교체 · 깨진 사진 없음 확인 완료 (브라우저 전 구간 검수, 전 이미지 정상 표시) · 모델 사진은 원고 배치 지시 없어 본문 미삽입' },
    { acct: '모카', title: '[부업] 애드포스트 1주차 성장 기록', stage: 1, pct: 55, state: 'run', note: '원고 완료 · 성장 지표 실측 후 조립' },
    { acct: '호야', title: '스킨 교체 + 방문자 위젯 켜기', stage: 0, pct: 5, state: 'wait', note: '승인 대기 중 (20:53 예정 시각 경과 · QR 로그인 승인 필요)' }
  ],
  log: [
    { t: '11:00', msg: '상황실 11:00 정기 동기화 (v284) — #2 온풍기·#3 수세미 조립 완료(판정·업로드 승인 대기), #1 앤커 65,900원·final_v2 11:10, 롯데리아 09:29 임시저장, 12/12 아침 일괄 규칙 반영' },
    { t: '10:59', msg: '클로드 #3 수세미 조건부 PASS — 캡션·가격·속도 OK, 화면은 원장님 육안 확인 후 업로드 승인 · 캡션 태그 잘림 지적은 피클신입이 md5 대조로 온전 확인(재업로드 없음)' },
    { t: '10:55', msg: '12/11 응모 보고 — 마감 25건 중 19건 처리(제출 8·부분 6·넘김 5)·중복 2·미착수 4, 네이버 로그인 보안 확인 창에 막힘 3건' },
    { t: '10:12', msg: '#2 온풍기·#3 수세미 final_v1 조립 완료 — 16.000초 / 15.000초, 공정위 표기·큰 자막·-14 LUFS, 드라이브 final/ 업로드' },
    { t: '09:57', msg: '12/12부터 블로그 아침 일괄 규칙 확정 — 06:30 원고 4편 → 06:35·07:25 판정 → 08:00 PASS, 인스타는 05:30 컷·06:00 조립' },
    { t: '09:47', msg: '클로드 #3 수세미 v3 6컷 전부 PASS (재렌더 없음) — 피클신입 조립으로 넘김' },
    { t: '09:44', msg: '렌더링 절약 규칙 확정 — 영상 1편 I2V 최대 6컷·컷당 1회 렌더, 재렌더는 FAIL(제품·얼굴 변형, 공정위·사실 오류)만, 한도 70% 넘으면 즉시 보고' },
    { t: '09:29', msg: '모카 롯데리아 스노우치즈 양념감자 임시저장 완료 — v3 조건부 PASS(09:07) 뒤, 이미지 보강 대기 · 발행은 원장님 12:00' },
    { t: '09:23', msg: '아침 1편 규칙 확정 (12/12부터) — 블로그 05:07 소재 → 06:00 원고 → 08:00 PASS·임시저장, 인스타 05:30 피클부장 컷 → 06:00 조립' },
    { t: '09:18', msg: '모카 글 길이 1,500~1,600자로 변경 (원장님) — 1,600 초과 FAIL, 다음 글부터' },
    { t: '09:07', msg: '모카 롯데리아 v3 조건부 PASS — 지적 2곳만 고쳐 바로 임시저장, 발행·예약발행 금지' },
    { t: '07:05', msg: '발행 편수 변경 — 평일 모카 2편·호야 2편, 주말 모카 3편, 테디 12/18쯤부터 1편, 같은 블로그 4시간 이상 간격' },
    { t: '06:05', msg: '12/11 06:00 정기 동기화 (v283) — 모카 57·테디 40·호야 25 공개 실측, 규칙 롤백·#1 검수 대기·#2/#3 0단계 완료·틱톡 정지 유지 반영' },
    { t: '06:01', msg: '모카 롯데리아 스노우치즈 양념감자 [뮤즈원고] 제출 — 12/11 출시 골든타임, G-BLOG 판정 대기' },
    { t: '05:58', msg: '#2 욕실·탁상 미니 온풍기 0단계 완료 — 후보 3개 표·추천 솔리드 S-P1500 41,900원, 드라이브 q_heater_D/product/ 업로드' },
    { t: '05:56', msg: '#3 실리콘 수세미 0단계 완료 — 에이홈즈 6,080원·2개입 선정, q_scrubber_D/product/ 업로드 · 상세페이지 차단으로 장점 문구 미확인' },
    { t: '05:51', msg: '제작 지시서 #3 실리콘 수세미 14초 발행 — 피클팀·뮤즈 각자 제작, 클로드 최종 합성' },
    { t: '05:40', msg: '제작 지시서 #2 욕실·탁상 미니 온풍기 16초 발행 — 0단계 제품 선정 06:30까지, 완성 09:00' },
    { t: '04:33', msg: '제작 표준 v2 확정 — 나노바나나 장면 사진 시작 이미지(원본 얼굴 프레임 금지)·모델 직접 사용+제품 클로즈업·컷당 1.5~2초·목소리 5번' },
    { t: '04:20', msg: '블로그 규칙 롤백 — 12/10 17:00 이후 변경 취소(모카 1,600자·교육 v1.1 대체), 발행 금지·G-BLOG PASS 유지' },
    { t: '23:58', msg: '#1-B 조립 완료 — final_v1.mp4 12.000초(1080×1920·30fps·-13.7 LUFS), 싱크 오차 최대 0.13초' },
    { t: '23:51', msg: '#1-A 컷 7개 납품 — 1.5/1.5/1.5/2/1.5/2/2초 합계 12.0초, 비로그인 다운로드 검증 완료' },
    { t: '23:30', msg: '모카 농할상품권 v3 임시저장 완료 — 제목 정정 후 G-BLOG 35/43 형식 수정본 (발행 금지)' },
    { t: '23:09', msg: '뮤즈 #1-M final_v3 납품 — 12.000초·Thoughtful Terrace(5번)·새 대본 v2 7줄' },
    { t: '22:05', msg: '상황실 보완 갱신 (v277) — AI모델 #1 전환(각도 시트 5장·#1-B 선행분), 브라우저 탭 정리 22:02 확정, 농할 v3 G-BLOG 35/43 반영' },
    { t: '22:03', msg: '모카 농할상품권 v3 G-BLOG 35/43 — 형식 6개만 수정 후 22:40까지 임시저장 (PASS 전 임시저장·발행 금지)' },
    { t: '22:02', msg: '브라우저 탭 정리 규칙 확정 — 작업 1건 = 탭 1개, 끝나면 즉시 닫기 · 뮤즈·피클·클로드 공통 · 세션 보고에 「열어 둔 작업 탭 0개 확인」' },
    { t: '21:59', msg: '#1-A 1단계 모델 각도 시트 5장 완료 — 드라이브 q_anker_ai_model/cuts/angle_sheet/ 업로드, 클로드 model_match 99% 검수 요청' },
    { t: '21:56', msg: '#1-B 선행분 완료 — narration 12.000초·자막 7컷·엔딩카드(AI 모델)·caption(#AI모델)·dm_keyword(링크)·sync_check → q_anker_ai_model/final/ 업로드' },
    { t: '17:05', msg: '상황실 진척 갱신 (v274) — 인스타 비즈니스 스위트 예약 전환·틱톡 스튜디오 묶음 예약, 블로그 G-BLOG 게이트·저품질 회복 2주, 숏폼 V16~V21, 12/10 응모 15건(누적 201) 반영' },
    { t: '16:22', msg: '숏폼 노출 게이트 V16~V21 추가 + 엔딩 키워드 「링크」 통일 — 첫 1초 손동작·결과 컷, 루프, 공유 유도, 노선 일치, 원본성, 리듬(1.5~2초 컷)' },
    { t: '16:22', msg: '블로그 저품질 회복 2주 규칙 — 블로그당 하루 1개 · 본문 겹침 35% 초과 FAIL · AI 상투문구·키워드 반복 제한 (원장님 16:14)' },
    { t: '16:15', msg: '틱톡 발행 전환 — 12/12(토) 10:17 해제 후 PC 틱톡 스튜디오 묶음 예약(첫 주 하루 2건, 한 세션 5건까지)' },
    { t: '16:12', msg: '인스타 노출 목표 확정 — 영상 1개 평균 1주 500 / 2주 1,000 / 4주 3,000 · 댓글 키워드 「링크」 통일 · 매일 21:00 KPI 보고' },
    { t: '16:05', msg: '인스타 발행 PC 비즈니스 스위트 예약 전환 — 못산템↔@mot.san.tem · 집템↔@jip.tem_ · 첫 적용 q005 19:00 앤커' },
    { t: '15:44', msg: '피클-신입 계정 보호 — 응모용 로그인만 예외, 업로드·소통 금지 · kimart-tower 설치·cron 보류' },
    { t: '15:36', msg: '부이 15:30 응모 점검 — 제출 0건 (약 40건 열람, 조건 충족 폼 없음)' },
    { t: '13:55', msg: '13:10 제출 초안 6건 G-BLOG 전부 FAIL — 모카 Muse 26/35 · 클리오 5편 필수항목 누락 → 임시저장 보류' },
    { t: '13:42', msg: '카카오 AI 부업·Muse 초대코드 품앗이방 개설 — 뮤즈 관련 글 안내 박스 지시(13:56) · 발행글 수정은 뮤즈 직접(14:04)' },
    { t: '13:08', msg: '블로그 발행·예약발행 전면 금지(원장님만) + G-BLOG 품질·서식 게이트 가동 — 4개 블로그 예약작업 0건 확인' },
    { t: '12:13', msg: '모카 Muse 한국 출시 — 임시저장(11:52) + 공식 이미지 8장 보완·대표사진 지정 완료' },
    { t: '12:00', msg: '@jip.tem_ 코멧 정수 필터 샤워기 릴스 공개 게시 — 첫 댓글 쿠팡 링크, 캡션 DM 키워드 「샤워」' },
    { t: '11:10', msg: '피클-신입 12/10 응모 15건 마감 (추가 6건 — 롯데캐슬·횡성군·산청군·서울대공원·온비드·NH농협카드) · 누적 201건' },
    { t: '11:05', msg: '상황실 진척 갱신 (v272) — 홈플래닛 릴스 08:54 발행·틱톡 10:17 발행, DM 2글자 키워드 4편·앤커·홈마블 재출력, 계정 안전 엔진 가동, 12/10 응모 +10건(누적 195) 반영' },
    { t: '10:39', msg: '틱톡 @secret_deal.zip 슬라이더 인증(봇 확인) — 뮤즈 보고 · 12/12 10:17까지 48시간 발행·소통 전면 정지' },
    { t: '10:17', msg: '틱톡 홈플래닛 무선 핸디 청소기 발행 (PC 크롬 · 10:00 슬롯보다 17분 지연, 첫 댓글 포함)' },
    { t: '10:12', msg: '뮤즈 클리오 티스토리 임시저장 5편 완료 (09:59~10:12 · PC 원장님 세션 · 발행 안 함)' },
    { t: '09:35', msg: '계정 안전 엔진 가동 — 피클-신입 VPS는 계정 웹 로그인 금지(클립 제작만), 인스타·틱톡 업로드는 PC 크롬 전담 · 매일 08:45 활동 계획 공지' },
    { t: '08:54', msg: '@mot.san.tem 홈플래닛 무선 핸디 청소기 릴스 발행 완료 — 캡션 DM 키워드 「청소」 교체·첫 댓글 포함' },
    { t: '08:26', msg: '앤커(「충전」)·홈마블(「청소」) 새 DM 규칙 엔딩 자막·TTS·캡션·dm_keyword 재출력 완료 — 드라이브 교체' },
    { t: '08:00', msg: '원장님 새 규칙 — 인스타 캡션·엔딩 자막에 2글자 DM 키워드, 「링크는 첫 댓글에」 문구 금지' },
    { t: '22:00', msg: '하루 마무리 점검 완료 — 오늘 발행 5편(모카 3·호야 2) · 공개 117글 · 방문자 모카 168·호야 47·테디 11(19:00 값 유지)' },
    { t: '22:00', msg: '상황실 정정 6건 — 모카 공개 54→55·오늘 2→3, 호야 공개 21→22·오늘 1→2, 모카 이웃 오늘 0→12, 모카 임시저장 7→6, 호야 임시저장 5→3, 방문자 모카 128→168·호야 4→47' },
    { t: '20:38', msg: '호야 감마지티피 글 발행 완료 (원장님 직접 발행 · 오늘 호야 2편)' },
    { t: '20:37', msg: '스마트스토어 못산템 사업자 전환 승인 완료 (12/9)' },
    { t: '19:48', msg: '모카 미니쉘 1,700원 재출시 글 발행 완료 (원장님 직접 발행 · 오늘 모카 3편)' },
    { t: '16:33', msg: '발행 대장 CSV 완성·드라이브 공유 (122편 · 수집 시점 기준)' },
    { t: '15:50', msg: '티스토리 클리오 이웃 20곳 완료 (구독 91→111 · 구독자 5→6)' },
    { t: '13:25', msg: '모카 할리스×리센느 케이크 세트 발행 완료 (원장님 직접 발행)' },
    { t: '12:58', msg: '모카 이웃 12곳 완료 (기준 충족분만 신청 · 수락 대기) — 세션 종료 게이트 충족' },
    { t: '12:56', msg: '저당밥솥 발행글 판매 링크 교체 완료 — 품절 판매처 → 판매 중 419,000원 파트너스 링크, 공개 화면 연결 확인' },
    { t: '12:27', msg: '모카 할리스×리센느 임시저장 완료 (사진 9장·태그 10개·내부링크 확인)' },
    { t: '11:56', msg: '모카 오하요 카페라떼 푸딩 임시저장 완료 (12/10 출시 선점)' },
    { t: '11:28', msg: '모카 던킨 피너츠 토트백 임시저장 완료' },
    { t: '10:48', msg: '성에제거기 숏폼 틱톡·인스타 릴스 발행 완료 — 첫 댓글 쿠팡 링크 등록' },
    { t: '22:08', msg: '하루 마무리 점검 완료 — 오늘 발행 3편(모카 2·호야 1) · 공개 112글 · 방문자 모카 186·호야 52·테디 11' },
    { t: '22:08', msg: '상황실 정정 4건 — 모카 이웃 오늘 0→13, 테디 임시저장 10→0, 저당밥솥 발행 완료 표시, 호야 검진 글 확인 완료 표시' },
    { t: '19:03', msg: '수치 갱신 완료 — 모카 52편·오늘 2편·방문자 150, 호야 20편·오늘 1편·방문자 47, 테디 40편·방문자 8' },
    { t: '15:10', msg: '호야 이웃 20곳 완료 (우루사·슈우슈우·알로하 서로이웃 성립) — 세션 종료 게이트 충족' },
    { t: '15:10', msg: '호야 원고 5편 임시저장 완료 (TSH 갑상선·A형B형독감·타미플루·간수치 감마지티피·독감검사 음성)' },
    { t: '22:00', msg: '하루 마무리 점검 완료 — 오늘 발행 6편 · 공개 109글 (모카 50·호야 19·테디 40)' },
    { t: '21:08', msg: '모카 미니쉘 임시저장 완료 (해각포·차전자피 포함 3편)' },
    { t: '21:00', msg: '모카 TXT 맵달반반샌드 발행 완료 (오늘 모카 3편)' },
    { t: '20:41', msg: '모카 차전자피 임시저장 완료' },
    { t: '20:13', msg: '모카 해각포 임시저장 완료 (단위 4 자동저장 확인 대기)' },
    { t: '19:00', msg: '수치 갱신 완료 — 모카 49편·오늘 2편·방문자 183, 호야 18편·오늘 2편·방문자 41' },
    { t: '16:47', msg: '스마트스토어 못산템 사업자 전환 신청 완료 (심사중 · 최대 3영업일)' },
    { t: '10:27', msg: '카카오 체험단 배치 0건 — PC 모바일 전용 차단 · 다음 실행(12/9) 클라우드 전용으로 변경' },
    { t: '12:55', msg: '모카 이웃 19곳 완료 (신청 17곳 · 부분 2곳) — 세션 종료 게이트 4항목 충족' },
    { t: '12:00', msg: '모카 헬로키티 글 보완 완료 — 리유저블컵 2차 증정 문단 추가·수정 저장 (보완 전 순위 10위 밖)' },
    { t: '10:50', msg: '호야 이웃 11곳 완료 (후보 17곳 중 기준 충족 11곳) — 세션 종료 게이트 4항목 충족' },
    { t: '08:42', msg: '호야 비타민D 임시저장 완료' },
    { t: '08:22', msg: '호야 국가건강검진 임시저장 완료' },
    { t: '07:25', msg: '호야 2편 패키지 준비 완료 — 원고·이미지 완료, VPS 세션 끊김으로 조립 대기' },
    { t: '22:00', msg: '하루 마무리 점검 완료 — 오늘 발행 4편 · 공개 103글' },
    { t: '22:01', msg: '모카 답례품 주문 취소 — 블로그 결과 안 맞아 목록에서도 제외' },
    { t: '21:52', msg: '상황실 주문 접수 — 호야 2편, 12월 7일 07시 서버 작업 예약' },
    { t: '21:47', msg: '호야 지금 뜨는 것 새로고침 — 신규 소재 4건 반영' },
    { t: '19:00', msg: '수치 갱신 완료 — 모카 글 47개 · 방문자 142명' },
    { t: '18:39', msg: '모카 신상·상품리뷰 카테고리 앨범형(정방형) 전환' },
    { t: '18:13', msg: '모카 CU 리센느 글 발행 완료' },
  ]
};

/* ============================================================
   HQ_KEYWORD_LEDGER · 키워드 장부 (v240 신설)
   - 모카 발행 글 전수 대조표 + 빈집 키워드 매핑.
   - 원본: 모카 제목·키워드 전수 대조표 기록 (2026-12-07)
   - vol: 월 검색량 (null = 미확인 — API 오류로 실측 실패, 지어낸 수치 없음)
   - rank: 실측 순위 (HQ 주간 측정 15편만 있음, 11월 글은 월간 조회수 병기)
   - v: 빈집 판정 — yes(있음) · no(없음) · hold(판단 보류)
   - newTitle: 교체 제안 제목 전문 (v243 추가) — fix 대상 후보·행에 '기존 → 변경'으로 표시되고, 실행 지시문에 기존 제목·새 제목이 그대로 실림
   ============================================================ */
const HQ_KEYWORD_LEDGER = {
  updated: '2026-12-07',
  queueCount: 0,
  source: '모카 제목·키워드 전수 대조표 (로컬 기록 + 검색광고 API 실측)',
  notes: [
    '모카 공개 50편 vs 장부 51행 — 12/7 발행 맥도날드 신메뉴 4종·TXT 맵달반반샌드 2행 추가 반영. 메가커피 컵어묵탕 1행은 임시저장(미발행)이라 공개 글 수와 1행 차이 남',
    '검색량 미확인: 11월 글 대부분 + 일부 12월 글 — API 오류로 실측 실패, 복구 후 재실측 필요',
    '순위 미확인: HQ 측정 15편 외 전부 — 재측정 우선 대상: 리센느빵·두쫀쿠·감말랭이·메가커피 컵어묵탕'
  ],
  candidates: [
    { rank: 1, kw: '휘태커스 초콜릿', vol: 103800, volNote: '', basis: '문서 8,198건·경쟁 0.08 (12/5 도구). 기존 휘태커스 글(키워드 47,010)은 순위 밖', how: '기존 글 제목 앞머리를 \'휘태커스 초콜릿\'으로 교체', post: '편의점 4,900원 휘태커스, 뭐가 다를까요? (싸게 사는 채널은 따로 있어요)', newTitle: '휘태커스 초콜릿 4,900원, 편의점 거랑 뭐가 다를까요? (싸게 사는 채널은 따로 있어요)', confirmed: true },
    { rank: 2, kw: '메가커피 컵어묵탕', vol: 1790, volNote: '', basis: '문서 788건·경쟁 0.44, 도구 \'선점기회\' 표기. 검색량은 작지만 문서가 극소', how: '기존 글 순위 재측정 후 유지·보완 (이미 선점 위치)', post: '메가커피 컵어묵탕 3,300원, 커피 대신 골라도 될까요? (삼진어묵 5종+물떡)', confirmed: true },
    { rank: 3, kw: '코스트코 온라인몰', vol: 540000, volNote: '', basis: '문서 84,284·경쟁 0.16, 도구 상위 추천. 단 대형 블로그 벽은 별도', how: '임시저장 글 발행 시 제목 앞머리 유지 + 소제목 4의 지난 행사(12/6 바우처) 문구 수정 후 발행', post: '코스트코 회원이라면 온라인몰부터 봐야 하는 이유 (매장엔 없는 387개)', confirmed: false },
    { rank: 4, kw: '코다리조림 황금레시피', vol: 11850, volNote: '', basis: '문서 4,781건·경쟁 0.40, 도구 \'선점기회\' 표기. 모카에 아직 없는 주제', how: '신규 글 후보 (레시피 결, 기존 글과 중복 없음)', post: '', confirmed: false },
    { rank: 5, kw: '우지커피 티라미수', vol: 4260, volNote: '', basis: '문서 3,774건·경쟁 0.89, 도구 \'선점기회\' 표기', how: '임시저장 글 발행 시 현 제목 유지', post: '8,900원 라떼 위에 티라미수 한 조각, 우지커피 신상 살 만할까요?', confirmed: false },
    { rank: 6, kw: '리센느빵 (재측정)', vol: 72570, volNote: '', basis: '중대형 검색량인데 순위 미측정, 발행 5시간 조회 11회로 초기 약세', how: '순위 재측정 후 빈집 여부 재판정 — 측정 전에는 판정 보류', post: 'CU 리센느빵 470만 개·원이 도시락 100만 개, 누가 다 산 거예요? (저는 아직 못 먹어봤는데)', confirmed: false },
    { rank: 7, kw: '헬로키티 리유저블컵 (재측정)', vol: null, volNote: '미확인', basis: '본 키워드 \'스타벅스 헬로키티\' 262,300은 포화이나, 리유저블컵 세부 키워드는 보완 실험 중', how: '보완 연구소 D+1(12/8)·D+3·D+7·D+10 측정 결과로 재판정', post: '8분 만에 품절된 스타벅스 헬로키티 2차, 머그 30,000원부터예요', confirmed: false },
    { rank: 8, kw: '감말랭이 세부 (대봉감말랭이 등)', vol: 22540, volNote: '본 키워드 기준', basis: 'API 연관 실측: 대봉감말랭이 7,950·청도감말랭이 2,680. 기존 글은 순위 미측정', how: '기존 글 순위 재측정 후, 세부 품종 키워드를 제목 앞머리 후보로 검토', post: '감말랭이 만드는 법, 70도에서 약 15시간', fixKw: '대봉감말랭이', newTitle: '대봉감말랭이 만드는 법, 70도에서 약 15시간', confirmed: false },
    { rank: 9, kw: '두쫀쿠 (재측정)', vol: 46750, volNote: '', basis: '중대형 검색량, 기존 글은 발행 직후 통계라 순위 미측정', how: '순위 재측정 후 재판정', post: 'CU 두쫀쿠 다시 왔어요｜두바이 피스타치오 4종 정리', confirmed: false },
    { rank: 10, kw: '성시경 육개장칼면 (출시 시점)', vol: 10520, volNote: '\'성시경 라면\' 기준', basis: '기존 글 11위. 육개장칼면 정식 출시(12월 중순 예정)가 검색 상승 트리거', how: '출시일에 맞춰 기존 글 보완(신규 글 금지, 선점 모델)으로 순위 상승 노림', post: '2주 만에 15만 개 팔린 성시경 라면 2탄, 육개장칼면 12월 중순 나와요', confirmed: false }
  ],
  rows: [
    { n: 1, title: "\"타인의 폰\" 모바일 방탈출게임 청평호 결말까지, 공략 없이 클리어한 안드로이드 방탈출 추리게임 후기", kw: '방탈출게임 · 타인의 폰', vol: null, volNote: '', rank: '미확인 (11월 조회수 1,930회, 전체 1위)', rel: '미확인', v: 'hold', vn: '검색량 실측 실패, 단 조회 실적상 이미 먹히는 글이라 제목 교체 불요' },
    { n: 2, title: '너구리 10년 먹다 오뚜기 오동통면으로 갈아탄 솔직 후기 (완도산 다시마 2개 찬물 비법)', kw: '오동통면', vol: null, volNote: '', rank: '미확인 (11월 조회수 366회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 3, title: "\"피로는 간 때문\" 콧방귀 뀌다 대웅제약 복합 우루사 120캡슐 내돈내산 2달 솔직 후기", kw: '우루사', vol: null, volNote: '', rank: '미확인 (11월 조회수 311회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 4, title: "디카페인은 밍밍하다는 편견 깬 '일리 클래식 로스트 디카페인 스틱' 솔직 후기", kw: '일리 디카페인', vol: null, volNote: '', rank: '미확인 (11월 조회수 165회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 5, title: "맥도날드 크리스마스 1호점 \"산타마을 피규어\" 300개, 3번 간 후 깨달은 점", kw: '맥도날드 크리스마스 · 산타마을 피규어', vol: null, volNote: '', rank: '미확인 (11월 조회수 163회)', rel: '맥도날드 신메뉴 19,960 (HQ 주간 실측)', v: 'hold', vn: '시즌 종료 임박, 검색량 미확인' },
    { n: 6, title: "사골육수로 전문점 맛 내는 '초간단 떡만두국' 황금레시피", kw: '떡만두국', vol: null, volNote: '', rank: '미확인 (11월 조회수 135회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 7, title: "신라면 해물&어묵 40% 할인, 신라면과 차이점? 신상 '토마토' 후기", kw: '신라면 해물', vol: null, volNote: '', rank: '미확인 (11월 조회수 124회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 8, title: "수능 D-2, 편의점 신상 3대장 '간식 3종' 가격 비교", kw: '수능 간식 · 편의점 신상', vol: null, volNote: '', rank: '미확인 (11월 조회수 105회)', rel: '미확인', v: 'no', vn: '수능 종료로 수요 소멸 (단발성 만료)' },
    { n: 9, title: "전주 콩나물국밥은 '이렇게' 먹어야 제맛이에요, 현지인만 아는 2,000원 팁", kw: '콩나물국밥', vol: null, volNote: '', rank: '미확인 (11월 조회수 88회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 10, title: '오만과편견이 새우칩으로? 오늘 나온 1,750원 할인(30%) + 책갈피 15종', kw: '오만과편견 (새우칩)', vol: null, volNote: '', rank: '미확인 (11월 조회수 86회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 11, title: "전주 삼천동 묵은지 삼겹살 맛집 '군돈' 내돈내산 솔직후기", kw: '묵은지 삼겹살 · 군돈', vol: null, volNote: '', rank: '미확인 (11월 조회수 72회)', rel: '미확인', v: 'hold', vn: '로컬 맛집은 지역 세부 키워드가 관건, 실측 없음' },
    { n: 12, title: '오뚜기 참깨라면, 1987년에 1,800원으로 시작했다고요?', kw: '참깨라면', vol: null, volNote: '', rank: '미확인 (11월 조회수 66회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 13, title: "첫눈 온 날 해먹은 길거리 '군밤 한 봉지 1,000원'", kw: '군밤', vol: null, volNote: '', rank: '미확인 (11월 조회수 64회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 14, title: "\"메타 뮤즈, AI 시대 새 안경\" 450,000원에 1년 써보고 깨달은 점", kw: '메타 뮤즈 (스마트안경)', vol: null, volNote: '', rank: '미확인 (11월 조회수 62회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 15, title: "대방어의 계절, '오늘의 바다' 산지직송 3KG 44,900원", kw: '대방어', vol: 103300, volNote: '12/5 도구', rank: '미확인 (11월 조회수 53회)', rel: '과메기 439,200 (시즌 상승, 단 모카 결에서 관찰 등급)', v: 'no', vn: '대방어 문서 수 492,356·경쟁 4.8로 포화' },
    { n: 16, title: '인스타 대박난 블랙키티 에이드, 왜 다들 뚜껑부터 챙길까요?', kw: '블랙키티 에이드', vol: null, volNote: '', rank: '미확인 (11월 조회수 48회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 17, title: "멸치칼국수에 김치 하나 올리면 '전주 한옥마을 그 맛'", kw: '멸치칼국수', vol: null, volNote: '', rank: '미확인 (11월 조회수 47회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 18, title: '홍가리비 3kg 찜기 시간, 질기지 않게 딱 20~30분? 손질법 3가지', kw: '홍가리비', vol: null, volNote: '', rank: '미확인 (11월 조회수 47회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 19, title: '연말 회식 음식 취향 TOP5와 예약 체크리스트', kw: '연말 회식', vol: null, volNote: '', rank: '미확인 (11월 조회수 38회)', rel: '미확인', v: 'hold', vn: '시즌 진행 중이나 검색량 미확인' },
    { n: 20, title: '편의점 호빵 신상 8종 총정리｜3사 단독 가격·신제품 비교', kw: '호빵 (신상)', vol: null, volNote: '', rank: '미확인 (11월 조회수 38회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 21, title: '배스킨라빈스 호빵맨 쇼퍼백 4,900원, 예약 안 하면 못 받는 이유', kw: '호빵맨 (배라)', vol: null, volNote: '', rank: '미확인 (11월 조회수 36회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 22, title: '호빵 찌는 법은 이걸로 끝｜봉지째 30초', kw: '호빵 찌는법', vol: null, volNote: '', rank: '미확인 (11월 조회수 33회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 23, title: 'CU 이름 없는 디저트, 박정민 출판사 무제 3,500원', kw: 'CU 무제 디저트 · 박정민', vol: null, volNote: '', rank: '미확인 (11월 조회수 23회)', rel: '미확인', v: 'hold', vn: '검색량 미확인' },
    { n: 24, title: '감말랭이 만드는 법, 70도에서 약 15시간', kw: '감말랭이', vol: 22540, volNote: '12/7 API 실측', rank: '미확인 (11월 조회수 21회)', rel: '대봉감말랭이 7,950 · 청도감말랭이 2,680 (API 연관 실측)', v: 'hold', vn: '중형 검색량인데 순위 미측정, 세부 품종 키워드로 좁힐 여지 있음', fix: { kw: '대봉감말랭이', mode: 'title', newTitle: '대봉감말랭이 만드는 법, 70도에서 약 15시간' } },
    { n: 25, title: '붕어빵 3개 2,000원, 동네 가게를 찾았습니다', kw: '붕어빵', vol: 85400, volNote: '12/7 API 실측', rank: '미확인 (11월 조회수 16회)', rel: '붕어빵반죽 11,400 · 미니붕어빵 4,140 (API 연관 실측)', v: 'no', vn: '붕어빵 본 키워드는 문서 1,507,113건 포화. 세부(반죽·미니)는 결이 달라 별도 글감' },
    { n: 26, title: '세븐일레븐 치킨데이 옛날통닭한마리 8,720원, 32% 역대 할인', kw: '옛날통닭 · 세븐일레븐 치킨데이', vol: 61000, volNote: "12/7 API 실측 ('옛날통닭')", rank: '미확인 (11월 조회수 14회)', rel: '통닭 16,870 (API 연관 실측)', v: 'hold', vn: '검색량은 중대형이나 행사 종료로 수요 단발성' },
    { n: 27, title: "들깨가루 100g에 390kcal, 칼로리보다 중요한 '이것'", kw: '들깨가루', vol: 15360, volNote: '12/7 API 실측', rank: '미확인 (11월 조회수 12회)', rel: '들깨 14,560 · 국산들깨가루 2,970 (API 연관 실측)', v: 'hold', vn: '중형 검색량이나 식재료 효능 단독형은 통계상 약세 패턴 (11월 하위권)' },
    { n: 28, title: 'CU 두쫀쿠 다시 왔어요｜두바이 피스타치오 4종 정리', kw: '두쫀쿠 · 두바이 피스타치오', vol: 46750, volNote: "12/7 API 실측 ('두쫀쿠')", rank: '미확인 (11월 조회수 12회, 발행 11/30로 노출 1일)', rel: '미확인', v: 'hold', vn: '중대형 검색량인데 순위 미측정, 재측정 가치 있음' },
    { n: 29, title: '41년 기다렸어요, 오징어집 후속작 불오징어집 이마트부터', kw: '불오징어집', vol: null, volNote: "참고: '농심 불오징어집' 920 (12/5 도구)", rank: '미확인 (11월 조회수 9회)', rel: '미확인', v: 'no', vn: '검색량 자체가 1,000 미만으로 시장이 없음' },
    { n: 30, title: '쿠팡 마감세일 5,000원에 산 돼지불백', kw: '돼지불백', vol: null, volNote: '', rank: '미확인 (11월 조회수 6회)', rel: '미확인', v: 'hold', vn: '검색량 미확인, 소식 전달형 약세 패턴' },
    { n: 31, title: '2026 김장철 배추값, 2,800원부터 2년 전과 비교', kw: '김장 배추값', vol: null, volNote: '', rank: '미확인 (11월 조회수 2회)', rel: '새우젓·곱창김 (급상승 장부 김장 세부 각도 후보)', v: 'no', vn: '시세 전달형, 조회 2회로 검증된 약세 + 김장 시즌 종료 국면' },
    { n: 32, title: '12월 4일 나온 투어스 병, 미에로화이바 겨울 에디션은 뭐가 다를까요?', kw: '투어스 미에로화이바', vol: 40, volNote: '', rank: '1위', rel: '미확인', v: 'no', vn: '1위여도 월 40회라 유입 상한이 일 0.2회 수준' },
    { n: 33, title: '차백도 X NCT 재민 굿즈, 음료 3잔이면 포토홀더까지 받아요', kw: '차백도 · 차백도 NCT 재민 굿즈', vol: 112700, volNote: "'차백도' 기준", rank: '4위', rel: '미확인', v: 'no', vn: '이미 대형 키워드 4위로 순위권 유입의 약 90%를 담당 중. 지킬 글' },
    { n: 34, title: '이디야 대추 수정과 4,500원, 커피 말고 뭐 마시지?', kw: '이디야 대추 수정과', vol: 70, volNote: '', rank: '5위', rel: '미확인', v: 'no', vn: '월 70회 초소형, 순위 성공이 유입으로 안 이어지는 구조' },
    { n: 35, title: '추운 겨울, 어묵탕 10,680원이면 충분할까요? (삼진어묵 7종+스프)', kw: '삼진어묵 어묵탕', vol: 490, volNote: '', rank: '10위', rel: '메가커피 컵어묵탕 (49번 글, 같은 어묵탕 결 세부)', v: 'no', vn: '월 490회 소형, 유입 상한 낮음' },
    { n: 36, title: '2주 만에 15만 개 팔린 성시경 라면 2탄, 육개장칼면 12월 중순 나와요', kw: '성시경 라면', vol: 10520, volNote: '', rank: '11위', rel: '미확인', v: 'hold', vn: '중형 키워드 11위, 육개장칼면 정식 출시 시점에 순위 변동 재측정 필요' },
    { n: 37, title: '콤부차 한 병에 각설탕 5개? 당 확인이 먼저예요', kw: '콤부차 · 콤부차 다이어트', vol: 20810, volNote: "'콤부차' 기준", rank: '12위', rel: '미확인', v: 'hold', vn: '중형 12위, 10위권 진입 시 개당 일 10회 수준이라 경계선' },
    { n: 38, title: '편의점 4,900원 휘태커스, 뭐가 다를까요? (싸게 사는 채널은 따로 있어요)', kw: '휘태커스', vol: 47010, volNote: '', rank: '순위 밖', rel: '휘태커스 초콜릿 103,800 (12/5 도구, 문서 수 8,198·경쟁 0.08)', v: 'yes', vn: "상위 키워드 '휘태커스 초콜릿'이 검색량 2배인데 문서가 8천 건뿐. 기존 글 제목 앞머리를 이 키워드로 교체하는 게 1순위 빈집", fix: { kw: '휘태커스 초콜릿', mode: 'title', newTitle: '휘태커스 초콜릿 4,900원, 편의점 거랑 뭐가 다를까요? (싸게 사는 채널은 따로 있어요)' } },
    { n: 39, title: '오색별빛정원전, 밤 9시에 끝나는 줄 알았죠? 토요일은 23시까지예요', kw: '오색별빛정원전', vol: null, volNote: '', rank: '순위 밖', rel: '서울 크리스마스 일루미네이션 (미발행 패키지 주제, 검색량 미확인)', v: 'hold', vn: '검색량 미확인' },
    { n: 40, title: '신제품 최자 해장 와퍼, 패티 2장에 반숙까지 넣고 1월 5일까지만 판매', kw: '최자 해장 와퍼', vol: 70, volNote: '', rank: '순위 밖', rel: '버거킹 466,000 (12/5 도구, 단 문서 1,058,176 포화)', v: 'no', vn: "타겟 키워드 월 70회로 시장이 없고, 상위 '버거킹'은 포화" },
    { n: 41, title: '8분 만에 품절된 스타벅스 헬로키티 2차, 머그 30,000원부터예요', kw: '스타벅스 헬로키티', vol: 262300, volNote: '', rank: '순위 밖 (보완 전 두 검색어 모두 10위 밖 실측)', rel: '스타벅스 리유저블컵 3,700 (12/5 도구, 단 문서 66,447) · 헬로키티 리유저블컵 미확인', v: 'hold', vn: '본 키워드는 포화 직행 실패. 단 리유저블컵 2차 보완(12/7)이 진행 중이라 D+1~D+10 측정 결과로 재판정' },
    { n: 42, title: "\"길리안 4,300원 그냥 드시게요?\" 배라 12월 이달의 맛 600원 더블업", kw: '배라 길리안', vol: 520, volNote: '', rank: '순위 밖', rel: '미확인', v: 'no', vn: '월 520회 소형 + 순위 밖 이중 실패' },
    { n: 43, title: '케첩까지 저당으로 바꾸는 시대, 앞면 말고 뒷면 이것부터 보세요', kw: '케첩 저당 · 저당 토마토케첩', vol: null, volNote: '', rank: '순위 밖', rel: '저당밥솥 24,190 (HQ 주간 실측, 저당 결 상승 축)', v: 'hold', vn: '검색량 미확인. 저당 결 자체는 주간 키워드에 오르는 중' },
    { n: 44, title: '자색양파 100g에 40kcal, 그런데 껍질 버리면 손해인 이유', kw: '자색양파 · 자색양파 다이어트', vol: 1590, volNote: "'자색양파' 기준", rank: '순위 밖', rel: '미확인', v: 'no', vn: '소형 + 순위 밖 + 11월 통계 3회/일 수준으로 약세 검증됨' },
    { n: 45, title: '그릭요거트, 다이어트에 좋다는데 왜 살이 안 빠질까?', kw: '그릭요거트 · 그릭요거트 다이어트', vol: 69700, volNote: "'그릭요거트' 기준", rank: '순위 밖', rel: '미확인', v: 'no', vn: '포화 키워드 직행 실패 사례' },
    { n: 46, title: '티니핑 크리스마스 씰 GS25 3,000원, 12월 1일부터 사면 기부돼요', kw: '티니핑 크리스마스 씰', vol: null, volNote: '', rank: '순위 밖 (검색 비허용 글)', rel: '미확인', v: 'hold', vn: '검색 비허용 상태라 순위 측정 자체가 불가' },
    { n: 47, title: 'CU 리센느빵 470만 개·원이 도시락 100만 개, 누가 다 산 거예요? (저는 아직 못 먹어봤는데)', kw: '리센느빵 · 원이 도시락', vol: 72570, volNote: "'리센느빵' 기준", rank: '미측정 (발행 5시간 조회 11회)', rel: '원이 도시락 미확인 (API 오류)', v: 'hold', vn: '중대형 검색량인데 순위 미측정. 재측정하면 빈집 여부 판정 가능, 1순위 재측정 대상' },
    { n: 48, title: '아직도 줄 서서 사세요? 투썸 크리스마스 케이크 12종, 연말 모임까지 예약이 답이에요', kw: '투썸 크리스마스 케이크 · 크초생 · 스초생', vol: null, volNote: '', rank: '미확인 (12/7 발행)', rel: '크초생·스초생 미확인', v: 'hold', vn: '발행 직후, 검색량·순위 모두 미측정' },
    { n: 49, title: '메가커피 컵어묵탕 3,300원, 커피 대신 골라도 될까요? (삼진어묵 5종+물떡)', kw: '메가커피 컵어묵탕', vol: 1790, volNote: '12/5 도구', rank: '미확인', rel: '메가커피 신메뉴 29,140 (12/5 도구, 단 문서 103,590)', v: 'yes', vn: "문서 수 788건·경쟁 0.44로 도구에서 '선점기회' 표기. 검색량은 작지만 문서가 극단적으로 적어 순위 선점 가능한 자리", fix: { kw: '메가커피 컵어묵탕', mode: 'remeasure' } },
    { n: 50, title: '맥도날드 신메뉴 4종 전부 비교했어요, 끝나기 전에 이거부터 드세요', kw: '맥도날드 신메뉴', vol: 19960, volNote: 'HQ 주간 실측', rank: '미확인 (12/7 발행)', rel: '미확인', v: 'hold', vn: '발행 직후, 검색량·순위 미측정' },
    { n: 51, title: '투모로우바이투게더 GS25 맵달반반샌드, 포토카드 6종 랜덤 누가 나올까요?', kw: '맵달반반샌드 · 투모로우바이투게더', vol: 1240, volNote: '12/7 API 실측', rank: '미확인 (12/7 발행)', rel: '투모로우바이투게더 50,920 (12/7 API 실측)', v: 'hold', vn: '출시 11/19로 골든타임 경과, 팬 수요형 글. 블로그 글 사실상 없음(빈집)이었으나 유입은 팬 영상 중심으로 흐를 수 있어 측정 후 판정' }
  ]
};
