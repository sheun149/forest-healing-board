/*
 * 산림치유 공고 보드 데이터
 * - 매일 09:00 자동 갱신 시 이 파일의 baseDate 와 items 만 바꾸면 됩니다.
 * - index.html 은 window.FH_DATA.items / window.FH_DATA.baseDate 를 읽습니다.
 */
window.FH_DATA = {
  baseDate: '2027-01-01',
  items: [
    /* ================= 교수 초빙 (4) ================= */
    { id:'jeonbuk-p', cat:'professor', region:'jeolla', status:'open', rank:1, dday:'D-3', tone:'red',
      heading:'전북대학교 농업생명과학대학 초빙교원 1차 (산림환경과학과)',
      sub:'농업생명과학대학 초빙교원 1차 · 산림환경과학과 4명 등',
      rowTitle:'전북대학교 농업생명과학대학 초빙교원 1차',
      rowSub:'산림환경과학과 4명 등 · 초빙교원 1차',
      period:'~ 2027.01.04 18:00',
      dlLabel:'마감', dlValue:'2027.01.04 18:00',
      facts:[
        ['지역','전라'],
        ['소속','농업생명과학대학'],
        ['모집','초빙교원 1차 · 산림환경과학과 4명 등'],
        ['마감','2027.01.04 18:00']
      ],
      url:'https://jobs.ac.kr/recruit-detail/2017538', source:'JOBS.ac.kr' },

    { id:'cheongam', cat:'professor', region:'jeolla', status:'open', rank:2, dday:'D-4', tone:'amber',
      heading:'청암대학교 앵커사업단 연구교원 (정원산업·치유산업)',
      sub:'정원산업·치유산업 분야 1명 · 산림학·치유농업학 등 석사 이상',
      rowTitle:'청암대학교 앵커사업단 연구교원 (정원·치유산업)',
      rowSub:'정원산업·치유산업 1명 · 산림학·치유농업학 등 석사↑',
      period:'~ 2027.01.05 17:00',
      dlLabel:'마감', dlValue:'2027.01.05 17:00',
      facts:[
        ['지역','전라'],
        ['사업','앵커사업단 연구교원'],
        ['분야','정원산업·치유산업 분야 1명'],
        ['자격','산림학·치유농업학 등 석사 이상'],
        ['마감','2027.01.05 17:00']
      ],
      url:'https://jobs.ac.kr/recruit-detail/2016109', source:'JOBS.ac.kr' },

    { id:'dgu', cat:'professor', region:'gyeongsang', status:'open', rank:3, dday:'D-5', tone:'amber',
      heading:'대구한의대학교 치유산업학과 정년트랙 전임교원',
      sub:'치유산업학과 정년트랙 전임교원 1명 · 박사 이상 (우대: 강의경력 3년 이상)',
      rowTitle:'대구한의대학교 치유산업학과 정년트랙 전임교원',
      rowSub:'1명 · 박사↑ · 우대: 강의경력 3년↑',
      period:'2026.12.23 ~ 2027.01.06 12:00',
      dlLabel:'접수기간', dlValue:'2026.12.23 ~ 2027.01.06 12:00',
      facts:[
        ['지역','경상'],
        ['학과','치유산업학과'],
        ['채용인원','정년트랙 전임교원 1명'],
        ['자격요건','박사 이상 (우대: 강의경력 3년 이상)'],
        ['접수기간','2026.12.23 ~ 2027.01.06 12:00']
      ],
      url:'https://www.jinhakpro.com/recruit/52244', source:'진학프로' },

    { id:'jj', cat:'professor', region:'jeolla', status:'closed', rank:15,
      heading:'전주기전대학 산림치유과 초빙·겸임교원 (2027-1학기)',
      sub:'2027-1학기 산림치유과 초빙 1명·겸임 2명',
      rowTitle:'전주기전대학 산림치유과 초빙·겸임교원',
      rowSub:'2027-1학기 · 초빙 1명 · 겸임 2명',
      period:'2026.11.30 ~ 2026.12.11',
      dlLabel:'접수기간', dlValue:'2026.11.30 ~ 2026.12.11',
      facts:[
        ['지역','전라'],
        ['학과','산림치유과'],
        ['모집','초빙 1명 · 겸임 2명'],
        ['접수기간','2026.11.30 ~ 2026.12.11']
      ],
      url:'https://www.jinhakpro.com/recruit/50521', source:'진학프로' },

    /* ================= 강사 초빙 (3) ================= */
    { id:'jeonbuk-l', cat:'lecturer', region:'jeolla', status:'open', rank:4, dday:'D-3', tone:'red',
      heading:'전북대학교 농업생명과학대학 강사 1차',
      sub:'농업생명과학대학 강사 1차 · 산림환경과학과 2명·목재응용과학과 1명',
      rowTitle:'전북대학교 농업생명과학대학 강사 1차',
      rowSub:'산림환경과학과 2명 · 목재응용과학과 1명',
      period:'~ 2027.01.04 18:00',
      dlLabel:'마감', dlValue:'2027.01.04 18:00',
      facts:[
        ['지역','전라'],
        ['소속','농업생명과학대학'],
        ['모집','산림환경과학과 2명 · 목재응용과학과 1명'],
        ['마감','2027.01.04 18:00']
      ],
      url:'https://tiokorea.com/p/38915', source:'티오코리아' },

    { id:'jeonbuk-eco', cat:'lecturer', region:'jeolla', status:'open', rank:4.5, dday:'D-3', tone:'red',
      heading:'전북대학교 환경생명자원대학 강사·겸임교원 1차 (생태조경디자인학과)',
      sub:'생태조경디자인학과 강사 2명·겸임교원 2명 (2027-1학기)',
      rowTitle:'전북대학교 생태조경디자인학과 강사·겸임 1차',
      rowSub:'강사 2명 · 겸임 2명 · 박사↑ (석사+경력 4년↑)',
      period:'2026.12.28 ~ 2027.01.04 18:00',
      dlLabel:'접수기간', dlValue:'2026.12.28 ~ 2027.01.04 18:00',
      facts:[
        ['지역','전라'],
        ['소속','환경생명자원대학 생태조경디자인학과'],
        ['모집','강사 2명 · 겸임교원 2명'],
        ['자격','박사학위 소지자 (석사는 경력 4년 이상 예외)'],
        ['접수기간','2026.12.28 ~ 2027.01.04 18:00']
      ],
      url:'https://www.jinhakpro.com/recruit/52487', source:'진학프로' },

    { id:'chungbuk', cat:'lecturer', region:'chungcheong', status:'open', rank:5, dday:'D-4', tone:'amber',
      heading:'충북대학교 2027-1학기 강사 공개채용',
      sub:'118개 분야 128명 (일반 100·교원대체 28·학문후속세대 10)',
      rowTitle:'충북대학교 2027-1학기 강사 공개채용',
      rowSub:'118개 분야 128명 (일반 100·교원대체 28·학문후속세대 10)',
      period:'2026.12.30 09:00 ~ 2027.01.05 18:00',
      dlLabel:'접수기간', dlValue:'2026.12.30 09:00 ~ 2027.01.05 18:00',
      facts:[
        ['지역','충청'],
        ['채용분야','118개 분야 128명 (일반 100·교원대체 28·학문후속세대 10)'],
        ['접수기간','2026.12.30 09:00 ~ 2027.01.05 18:00'],
        ['안내','세부 분야는 학교 첨부파일(zip)/KORUS에서 직접 확인 필요']
      ],
      url:'https://www.cbnu.ac.kr/www/selectBbsNttView.do?key=817&bbsNo=8&nttNo=172735', source:'충북대 채용 게시판' },

    /* ================= 센터·현장 (13) ================= */
    { id:'nowon-center', cat:'center', region:'capital', status:'open', rank:5.5, dday:'D-4', tone:'amber',
      heading:'[수도권] 서울 노원구 산림치유센터 시간선택제임기제 공무원',
      sub:'마급(9급 상당) 1명 · 센터 이용객 관리·행정·정원·시설 유지',
      rowTitle:'[수도권] 서울 노원구 산림치유센터 임기제 (운영관리)',
      rowSub:'마급 1명 · 방문/우편 등기(18시 도착분)',
      period:'2026.12.30 ~ 2027.01.05 18:00',
      dlLabel:'접수기간', dlValue:'2026.12.30 ~ 2027.01.05 18:00',
      facts:[
        ['지역','서울 노원구'],
        ['기관','서울특별시 노원구 산림치유센터'],
        ['모집','시간선택제임기제 마급 1명 (운영관리)'],
        ['자격','관련 실무경력 1년 이상 또는 관련 분야 고졸 이상'],
        ['접수방법','방문 또는 우편 등기 (마감일 18시 도착분 · 문의 02-2116-0547)']
      ],
      url:'https://www.gojobs.go.kr/apmView.do?empmnsn=402937', source:'나라일터' },

    { id:'anyang-forest', cat:'center', region:'capital', status:'open', rank:6.5, dday:'D-7', tone:'',
      heading:'[수도권] 안양시 2027년 산림관리분야 기간제근로자',
      sub:'유아숲체험원 2명 · 안양수목원 4명 · 산림재난대응단 3명',
      rowTitle:'[수도권] 안양시 산림관리분야 기간제 (9명)',
      rowSub:'유아숲 2 · 안양수목원 4 · 산림재난 3 · 1/7~1/8 접수',
      period:'2027.01.07 09:00 ~ 2027.01.08 18:00',
      dlLabel:'접수기간', dlValue:'2027.01.07 09:00 ~ 2027.01.08 18:00',
      facts:[
        ['지역','경기 안양시'],
        ['모집','유아숲체험원 2명 · 안양수목원 4명 · 산림재난대응단 3명'],
        ['접수기간','2027.01.07 09:00 ~ 2027.01.08 18:00'],
        ['문의','안양시청 정원도시과 산림휴양팀 031-8045-2613']
      ],
      url:'https://m.anyang.go.kr/5060/selectBbsNttView.do?bbsNo=2064&key=4973&nttNo=466610', source:'안양시청' },

    { id:'pinokio', cat:'center', region:'gangwon', status:'open', rank:6, dday:'D-9', tone:'',
      heading:'[강원] 피노키오숲영농조합법인 산림복지전문가',
      sub:'원주·홍천·횡성·춘천·평창 · 산림복지전문가(치유 1급 등)',
      rowTitle:'[강원] 피노키오숲영농조합법인 산림복지전문가',
      rowSub:'원주·홍천·횡성·춘천·평창 · 치유 1급 등',
      period:'2026.12.14 ~ 2027.01.10',
      dlLabel:'접수기간', dlValue:'2026.12.14 ~ 2027.01.10',
      facts:[
        ['지역','원주·홍천·횡성·춘천·평창'],
        ['모집','산림복지전문가 (치유 1급 등)'],
        ['접수기간','2026.12.14 ~ 2027.01.10']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261212003&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'lifeforest', cat:'center', region:'capital', status:'open', rank:7, dday:'D-14', tone:'',
      heading:'[수도권] 생명의치유숲 산림교육전문가·산림치유지도사',
      sub:'서울·경기 · 산림교육전문가·산림치유지도사',
      rowTitle:'[수도권] 생명의치유숲 산림교육전문가·산림치유지도사',
      rowSub:'서울·경기 · 산림교육전문가·산림치유지도사',
      period:'2026.12.18 ~ 2027.01.15',
      dlLabel:'접수기간', dlValue:'2026.12.18 ~ 2027.01.15',
      facts:[
        ['지역','서울·경기'],
        ['모집','산림교육전문가·산림치유지도사'],
        ['접수기간','2026.12.18 ~ 2027.01.15']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261218001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'gyeonggi', cat:'center', region:'capital', status:'open', rank:8,
      heading:'[수도권] 경기남부권(성남·수원 인근)·영주 산림치유지도사',
      sub:'산림치유지도사 1·2급 (경력무관 환영)',
      rowTitle:'[수도권] 경기남부권(성남·수원 인근)·영주 산림치유지도사',
      rowSub:'산림치유지도사 1·2급 · 경력무관 환영',
      period:'등록 2026.12.19',
      dlLabel:'등록일', dlValue:'2026.12.19',
      facts:[
        ['지역','경기남부권(성남·수원 인근) · 영주'],
        ['자격','산림치유지도사 1·2급 (경력무관 환영)'],
        ['등록일','2026.12.19']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261219001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'onsup', cat:'center', region:'chungcheong', status:'open', rank:9,
      heading:'[충청] 온숲 산림치유지도사 1급 1명·2급 2명',
      sub:'충남 천안·계룡 · 산림치유지도사 1급 1명·2급 2명',
      rowTitle:'[충청] 온숲 산림치유지도사 1급·2급',
      rowSub:'충남 천안·계룡 · 1급 1명 · 2급 2명',
      period:'등록 2026.12.26',
      dlLabel:'등록일', dlValue:'2026.12.26',
      facts:[
        ['지역','충남 천안·계룡'],
        ['모집','산림치유지도사 1급 1명 · 2급 2명'],
        ['등록일','2026.12.26']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261226001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'goesan', cat:'center', region:'chungcheong', status:'always', rank:10,
      heading:'[충청] 괴산군 성불산자연휴양림 치유의 숲 산림치유지도사 2급',
      sub:'2급 1명 · 경력불문 · 월 기본급 245.7만 원',
      rowTitle:'[충청] 괴산군 성불산자연휴양림 치유의 숲 산림치유지도사 2급',
      rowSub:'2급 1명 · 경력불문 · 월 기본급 245.7만 원',
      period:'채용 시까지',
      dlLabel:'채용기간', dlValue:'채용 시까지',
      facts:[
        ['지역','충청'],
        ['기관','괴산군 성불산자연휴양림 치유의 숲'],
        ['모집','산림치유지도사 2급 1명'],
        ['자격','경력불문'],
        ['급여','월 기본급 245.7만 원'],
        ['채용기간','채용 시까지']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261208001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'soolno', cat:'center', region:'capital', status:'always', rank:11,
      heading:'[수도권] 숲노리누리 파트너 강사',
      sub:'서울 · 파트너 강사(상근·비상근)',
      rowTitle:'[수도권] 숲노리누리 파트너 강사',
      rowSub:'서울 · 파트너 강사(상근·비상근)',
      period:'상시 · 등록 2026.12.01',
      dlLabel:'등록일', dlValue:'2026.12.01',
      facts:[
        ['지역','서울'],
        ['모집','파트너 강사 (상근·비상근)'],
        ['등록일','2026.12.01'],
        ['비고','상시 모집']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261201003&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'didim', cat:'center', region:'capital', status:'closed', rank:12,
      heading:'[수도권] ㈜디딤돌이엔씨 포천 치유의 숲 산림치유지도사',
      sub:'경기 포천 · 2급 (1급 가능, 일급 94,500원 참고)',
      rowTitle:'[수도권] ㈜디딤돌이엔씨 포천 치유의 숲 산림치유지도사',
      rowSub:'경기 포천 · 2급 (1급 가능 · 일급 94,500원)',
      period:'~ 2026.12.20',
      dlLabel:'마감', dlValue:'2026.12.20',
      facts:[
        ['지역','경기 포천'],
        ['모집','산림치유지도사 2급 (1급 가능)'],
        ['참고','일급 94,500원'],
        ['마감','2026.12.20']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261209001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'danyang', cat:'center', region:'chungcheong', status:'closed', rank:13,
      heading:'[충청] 단양군 소선암 치유의 숲 산림치유지도사',
      sub:'1급 1명·2급 3명 기간제',
      rowTitle:'[충청] 단양군 소선암 치유의 숲 산림치유지도사',
      rowSub:'1급 1명 · 2급 3명 · 기간제',
      period:'2026.12.11 ~ 2026.12.18',
      dlLabel:'접수기간', dlValue:'2026.12.11 ~ 2026.12.18',
      facts:[
        ['지역','충청 단양군'],
        ['모집','산림치유지도사 1급 1명 · 2급 3명 (기간제)'],
        ['접수기간','2026.12.11 ~ 2026.12.18']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261211003&brdTpCd=002', source:'산림복지 전문업 지원 시스템' },

    { id:'jeju', cat:'center', region:'jeju', status:'closed', rank:14,
      heading:'[제주] 숲내음 제주 산림치유지도사',
      sub:'제주 치유의 숲 · 2급 (1급 115,500 / 2급 94,500원 일급 참고)',
      rowTitle:'[제주] 숲내음 제주 산림치유지도사',
      rowSub:'제주 치유의 숲 · 2급 · 일급 94,500원',
      period:'2026.12.02 ~ 2026.12.12',
      dlLabel:'접수기간', dlValue:'2026.12.02 ~ 2026.12.12',
      facts:[
        ['지역','제주'],
        ['모집','산림치유지도사 2급'],
        ['참고','일급 1급 115,500원 · 2급 94,500원'],
        ['접수기간','2026.12.02 ~ 2026.12.12']
      ],
      url:'https://forestjobs.fowi.or.kr/jobs/board/boardDetailView.do?brdSeq=20261202001&brdTpCd=005', source:'산림복지 전문업 지원 시스템' },

    { id:'yongin', cat:'center', region:'capital', status:'closed', rank:16,
      heading:'[수도권] 용인산림교육센터 산림치유지도사',
      sub:'용인시 기간제 · 산림치유지도사 3명',
      rowTitle:'[수도권] 용인산림교육센터 산림치유지도사',
      rowSub:'용인시 기간제 · 산림치유지도사 3명',
      period:'2026.11.26 ~ 2026.12.02',
      dlLabel:'접수기간', dlValue:'2026.11.26 ~ 2026.12.02',
      facts:[
        ['지역','경기 용인'],
        ['기관','용인산림교육센터'],
        ['모집','산림치유지도사 3명 (용인시 기간제)'],
        ['접수기간','2026.11.26 ~ 2026.12.02']
      ],
      url:'https://www.yongin.go.kr/user/bbs/BD_selectBbs.do?q_bbsCode=1211&q_bbscttSn=20261125102945309', source:'용인시' },

    { id:'fowi', cat:'center', region:'chungcheong', status:'closed', rank:17,
      heading:'[충청] 국립산림치유원 (한국산림복지진흥원) 육아휴직 대체',
      sub:'충북·경북 · 육아휴직 대체(운영원 1·2급) 사례',
      rowTitle:'[충청] 국립산림치유원 육아휴직 대체 (운영원 1·2급)',
      rowSub:'충북·경북 · 육아휴직 대체 사례',
      period:'2026.03.05 ~ 2026.03.20',
      dlLabel:'접수기간', dlValue:'2026.03.05 ~ 2026.03.20',
      facts:[
        ['지역','충북·경북'],
        ['기관','국립산림치유원 (한국산림복지진흥원)'],
        ['모집','육아휴직 대체 (운영원 1·2급)'],
        ['접수기간','2026.03.05 ~ 2026.03.20']
      ],
      url:'https://job.alio.go.kr/mobile2021/recruit/recruitView.do?idx=297484', source:'잡알리오' }
  ]
};
