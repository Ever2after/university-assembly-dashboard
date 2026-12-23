export const trackerUrl = 'https://koreastudentassembly.com/';

const yonhapResults = 'https://www.yna.co.kr/amp/view/AKR20261222181553004';
const yonhapToday = 'https://www.yna.co.kr/view/AKR20261223087852004';
const tonight = 'https://www.news1.kr/local/gyeonggi/6395854';

export const campuses = {
  '고려대': {
    campus: '서울', instagram: ['ku_studentunion', 'https://linktr.ee/ku.studentunion2025'],
    evidence: ['뉴스1', 'https://www.news1.kr/society/general-society/6390938'],
    result: [2201, 2166, '2026-12-18'],
    other: [['후속 대응 권한 위임', 'passed']],
  },
  '중앙대 서울': {
    name: '중앙대', campus: '서울', instagram: ['cau.run', 'https://caugsa.com/board/projects/detail/2366'],
    channels: [['총학생회 홈페이지', 'https://caugsa.com/']],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261222142600004'],
    result: [2803, 2521, '2026-12-21T23:10'], attendanceKind: '표결 참여',
  },
  '중앙대 다빈치': {
    name: '중앙대', campus: '다빈치', region: '경기 안성',
    channels: [['총학생회 홈페이지', 'https://davincisc.cau.ac.kr/contributors']],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261222002000061'],
    result: [null, null, '2026-12-22T00:15'], end: true,
    attendance: [516, null, '개의 시점'],
  },
  '부산대': {
    instagram: ['pnu_pass_', 'https://linktr.ee/pnu_pass'],
    evidence: ['조선비즈', 'https://biz.chosun.com/topics/topics_social/2026/12/22/GAHDAQ3N5RBWJLVCLEPTN6MHCY/'],
    result: [3529, 3487, '2026-12-22T01:10'],
    attendance: [3274, '2026-12-21T23:02', '개의 시점'],
  },
  '연세대': {
    campus: '신촌',
    instagram: ['yonsei_studentcouncil', 'https://m.nocutnews.co.kr/news/6624354'],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/amp/view/AKR20261222011600004'],
    result: [2780, 2714, '2026-12-22T06:17'], attendanceKind: '표결 참여',
  },
  '단국대': {
    campus: '죽전·천안 공동',
    instagram: ['dku_loud', 'https://www.instagram.com/stories/dku_loud/'],
    evidence: ['뉴스1', 'https://www.news1.kr/local/gyeonggi/6395799'],
    result: [3120, 3105, '2026-12-23'],
    attendance: [3232, '2026-12-23T00:10', '입장 마감'],
  },
  '서강대': {
    channels: [['총학생회 정족수 집계', 'https://stupendous-faun-1171b4.netlify.app/']],
    evidence: ['연합뉴스', yonhapResults], result: [1053, 958, '2026-12-22T23:42'], end: true,
    attendance: [1053, '2026-12-22T21:50', '개의 시점'],
    other: [['후속 대응 권한 위임', 'passed']],
  },
  '서울대': {
    campus: '관악', channels: [['서울대 학생기구 안내', 'https://student.snu.ac.kr/학생활동/학생자치/학생기구/']],
    evidence: ['뉴스1', 'https://www.news1.kr/society/incident-accident/6395803'],
    result: [2410, 2310, '2026-12-23T00:02'], attendanceKind: '표결 참여',
    other: [['헌법재판소의 공정·신속 심리 촉구', 'passed'], ['후속 대응 권한 위임', 'passed']],
  },
  '경희대 서울': {
    name: '경희대', campus: '서울',
    channels: [['총학생회 생중계', 'https://www.youtube.com/watch?v=urVGhA2AOnM']],
    evidence: ['연합뉴스', yonhapResults],
    attendanceEvidence: ['뉴스1 개의 보도', 'https://www.news1.kr/society/incident-accident/6395789'],
    result: [1982, 1977, '2026-12-23T01:28'], end: true,
    attendance: [2018, '2026-12-23T00:19', '개의 시점'],
    other: [['후속 대응 권한 위임', 'passed']],
  },
  '이화여대': {
    channels: [['총학생회 홈페이지', 'https://ewhastudent.com/']],
    evidence: ['뉴스1', 'https://www.news1.kr/society/incident-accident/6395803'],
    result: [1540, 1312, '2026-12-23'], attendanceKind: '표결 참여',
    other: [['후속 대응 방향', 'unknown']],
  },
  '서울시립대': {
    instagram: ['uos_season', 'https://www.uos.ac.kr/kor/html/life/campusLife/office/office.do?identified=anonymous'],
    evidence: ['연합뉴스', yonhapToday],
    result: [1975, 1935, '2026-12-23T12:26'],
    attendanceKind: '현장·서면 표결',
    quorumNote: '개의 요건: 현장 333명 이상, 현장 참석과 서면 동의 합산 833명 이상.',
  },
  '한국외대 서울': {
    name: '한국외대', campus: '서울',
    instagram: ['hufsstudent', 'https://hufsstudent.com/'],
    channels: [['총학생회 생중계', 'https://www.youtube.com/watch?v=2t-b5U_od2I']],
    attendanceEvidence: ['연합뉴스 개의 보도', yonhapToday],
    attendance: [1051, '2026-12-23T15:12', '현장 참석'],
  },
  '서울과기대': {
    instagram: ['seoultech_42', 'https://gwack2.seoultech.ac.kr/news/notice?bidx=892190&bnum=57103&cate=&do=view&profboardidx='],
    evidence: ['연합뉴스', yonhapToday],
    agenda: '중앙운영위원회 입장문 채택', agendaType: 'statement',
    result: [564, 562, '2026-12-23T14:32'], attendanceKind: '표결 참여',
  },
  '한양대': {
    campus: '서울', instagram: ['hy_stu', 'https://www.newshyu.com/news/articleView.html?idxno=1025688'],
    channels: [['총학생회 홈페이지', 'https://hystu.co.kr/']],
    evidence: ['뉴시스', 'https://mobile.newsis.com/view/NISX20261223_0003921495'],
  },
  '성균관대': {
    campus: '인사캠·자과캠 연석', instagram: ['skku_speak__hssc', 'https://student.skku.edu/student/notice2.do?articleNo=66380&mode=view'],
    attendanceEvidence: ['연합뉴스 정족수 보도', yonhapToday],
    quorumNote: '인사캠 1,004명, 자과캠 838명. 캠퍼스별 개의 요건을 각각 충족해야 합니다.',
  },
  '전남대': {
    campus: '광주', instagram: ['cnu_green', 'https://chem.jnu.ac.kr/bbs/natural/1560/828051/download.do#page=56'],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261223092100054'],
    channels: [['총회 소집 공지 · 인스타그램', 'https://www.instagram.com/p/DhPbKgyRAjr/']],
    agenda: '조희대 대법원장 탄핵소추에 대한 학생사회 공식 입장', agendaType: 'position',
  },
  '건국대': {
    campus: '서울', instagram: ['student.konkuk', 'https://student.konkuk.ac.kr/etcSNS'],
  },
  '아주대': {
    region: '경기 수원', channels: [['총학생회 홈페이지', 'https://www.ajouchong.com/']],
    evidence: ['뉴스1', tonight],
  },
  '숭실대': {
    evidence: ['파이낸셜뉴스', 'https://www.fnnews.com/news/202612222214045079'],
  },
  '경기대': {
    campus: '수원·서울 동시', evidence: ['뉴스1', tonight],
  },
  '포스텍': {
    evidence: ['연합뉴스', 'https://www.yna.co.kr/amp/view/AKR20261221169500055'],
    agenda: '대법원장 탄핵소추에 관한 논의', agendaType: 'position',
  },
  '전북대': {
    evidence: ['파이낸셜뉴스', 'https://www.fnnews.com/news/202612212151566461'],
  },
  '경북대': {
    instagram: ['knu_ch', 'https://ch.knu.ac.kr/'],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/amp/view/AKR20261221169500055'],
  },
  '제주대': {
    instagram: ['jnu_dream_2026', 'https://cms.jejunu.ac.kr/forstudent/communication/sns.htm'],
    evidence: ['뉴시스', 'https://nwww.newsis.com/view/NISX20261223_0003920717'],
  },
  '가천대': { evidence: ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261222180100061'] },
  '한밭대': { phase: 'preparing', evidence: ['충남일보', 'https://www.chungnamilbo.co.kr/news/articleView.html?idxno=928472'] },
  '한국항공대': { evidence: ['뉴스1', tonight] },
  '한남대': {
    evidence: ['주간조선', 'https://weekly.chosun.com/news/articleView.html?idxno=60919'],
    note: '사전 참가 신청이 소집 조건에 미달해 총회가 취소됐습니다.',
  },
  '인하대': {
    instagram: ['inhastudent', 'https://inhasg.or.kr/sub/notice/self_govern.asp'],
    evidence: ['아시아투데이', 'https://onelink.asiatoday.co.kr/kn/view.php?key=20261223010009467'],
  },
  '광운대': { instagram: ['kwu_studentcouncil', 'https://www.kwangwoon.ac.kr/ko/life/activity01.jsp'] },
  '국민대': {
    instagram: ['kmu_point', 'https://kmustudentcouncil.kookmin.ac.kr/kmustudentcouncil/community/comunication-comunication.do?article.offset=0&articleLimit=10&articleNo=5891128&mode=view'],
    channels: [['총학생회 홈페이지', 'https://kmustudentcouncil.kookmin.ac.kr/']],
  },
  '세종대': { instagram: ['sejong_student', 'https://en.sejong.ac.kr/kor/intro/notice4.do?articleNo=892173&mode=view'] },
  '부경대': { instagram: ['27th_selection', 'https://www.pknustudent.kr/35266642-4978-80a8-af6c-d3144fa54fc7'] },
  '충남대': {
    instagram: ['cnu_student_council', 'https://linktr.ee/2026cnu'],
    evidence: ['연합뉴스', 'https://www.yna.co.kr/view/AKR20261223071500063'],
  },
  '동국대': { evidence: ['뉴시스', 'https://www.newsis.com/view/NISX20261222_0003920188'] },
  '가톨릭대': { evidence: ['아시아투데이', 'https://onelink.asiatoday.co.kr/kn/view.php?key=20261223010009467'] },
  '한국외대 글로벌': {
    name: '한국외대', campus: '글로벌',
    evidence: ['아시아투데이', 'https://onelink.asiatoday.co.kr/kn/view.php?key=20261223010009467'],
  },
  '경희대 국제': { name: '경희대', campus: '국제' },
  '건국대 글로컬': { name: '건국대', campus: '글로컬' },
  '명지대 인문': { name: '명지대', campus: '인문' },
  '한양대 ERICA': {
    name: '한양대', campus: 'ERICA', phase: 'preparing',
    instagram: ['hanyang_erica_stu', 'https://esc.hanyang.ac.kr/-17'],
    evidence: ['뉴스1', tonight],
  },
};
