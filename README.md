# 대학별 학생총회 현황판

2026년 12월 조희대 대법원장 탄핵소추 관련 총회의 소집 일정, 개최 여부, 참석 집계, 안건별 의결 결과를 표시합니다. 같은 대학에서 캠퍼스별로 별도 총회가 열리면 각각 셉니다. 공개 자료에서 총회를 소집했거나 추진한 대학을 추적합니다.

## 실행

Node.js 22.13 이상이 필요합니다. 이 폴더에서 아래 명령을 실행한 뒤 브라우저에서 [현황판](http://127.0.0.1:4173)을 엽니다. 패키지 설치 과정은 없습니다.

```sh
npm start
```

서버가 시작될 때 한 번, 이후 매시 00·10·20·30·40·50분에 [전국 공개 집계](https://koreastudentassembly.com/about)를 읽습니다. 화면은 서버가 보관한 자료를 확인합니다. 최근에 수집한 자료는 `.cache/state.json`에 저장되며, 출처 연결이 끊기면 직전 자료와 오류 상태를 표시합니다. 계속 자동 수집하려면 서버 프로세스가 실행 중이어야 합니다. `public/index.html`을 직접 열면 포함된 스냅샷을 검색하고 볼 수 있습니다.

## GitHub Pages 배포

이 프로젝트를 GitHub 저장소의 기본 브랜치에 올리고 **Settings → Pages → Build and deployment → Source**를 **GitHub Actions**로 설정합니다. **Actions → 학생총회 현황판 배포 → Run workflow**로 첫 배포를 시작합니다. 실행이 성공하면 Pages 환경에 접속 주소가 표시됩니다. [GitHub Pages 배포 설정](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

워크플로는 기본 브랜치에 푸시했을 때와 매시 03·13·23·33·43·53분에 실행됩니다. 공개 원본에서 최신 자료를 읽고 정적 사이트와 `dashboard.json`을 새로 게시합니다. 열어 둔 대시보드는 30초마다 게시된 자료를 확인합니다. 수집에 실패하면 이전에 게시한 사이트가 계속 제공됩니다. GitHub Actions의 예약 실행은 지연될 수 있으며 공개 저장소는 60일 동안 활동이 없으면 예약이 꺼질 수 있습니다. [GitHub Actions 예약 실행](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)

Meta 조회도 배포에서 사용하려면 저장소의 **Settings → Secrets and variables → Actions**에서 `META_ACCESS_TOKEN`을 Secret으로 추가합니다. `META_GRAPH_VERSION`과 `META_IG_USER_ID`는 Variables에 넣습니다. 수집 단계만 토큰을 사용합니다.

`npm run build:pages`로 같은 정적 배포본을 로컬의 `dist/`에 만들 수 있습니다.

## 집계 기준

- 소집 시간이 지나도 개의가 확인되기 전에는 **개의 미확인**이라고 표시합니다. 개의가 확인됐는데 폐회 시각이 확인되지 않으면 **개최 확인** 또는 **개의 확인**으로 표시합니다.
- 단계별 보드는 **개최 확인**, **현장 진행**, **개최 예정**으로 나눕니다. 현장 진행은 최근 30분 안에 현장 집계가 공개되고 의결 결과가 확인되지 않은 총회입니다. 결과 없이 집계 시각이 지난 곳은 개의 확인 여부에 따라 개최 확인 또는 이전 현장 집계로 이동합니다.
- 각 학교의 현장 집계는 출처가 제공한 시각을 붙입니다. 접수 시각만 공개된 제보에는 **접수**를 표시합니다. 현장 집계 후 30분이 지나면 최근 집계 합계에서 제외됩니다.
- 개의 기준, 현장 참석, 입장 마감, 표결 참여는 서로 구분합니다. 예를 들어 서울시립대는 현장 333명과 현장·서면 합산 833명 요건을 각각 적용하고, 성균관대는 캠퍼스별 개의 기준을 적용합니다.
- **가결** 필터는 관련 안건의 가결을 모두 보여줍니다. **규탄안 가결** 필터는 규탄 결의의 가결을 집계합니다. 서울과학기술대의 중앙운영위원회 입장문 채택은 관련 안건으로 기록합니다.
- 대학별 상세에 총학생회 공지, 관련 보도, 공식 채널을 함께 표시합니다. 언론으로 교차 확인한 결과와 개의 기준은 `data/campuses.mjs`에 기록합니다. 외부 페이지의 데이터 표현이 바뀌면 마지막 집계를 보존하며, 수집기는 `lib/source.mjs`에서 관리합니다.

## 인스타그램 게시물 확인

검증된 총학생회 계정과 근거는 **출처 및 공식 계정**에서 볼 수 있습니다. 계정까지 확인되지 않은 학교는 확보한 공식 홈페이지, 게시물 또는 보도 링크를 표시합니다.

전국 공개 집계가 총학생회 인스타그램 게시물을 인용할 때는 인원, 시각, 원문 링크를 따로 표시합니다. 생중계나 보도에서 더 최근에 기록한 인원은 최신 현장 집계에 표시됩니다.

### Meta API 연동

1. 본인이 관리하는 Instagram 비즈니스 또는 크리에이터 계정을 Facebook 페이지에 연결합니다. Meta 개발자 콘솔에서 앱을 만들고 **Instagram API setup with Facebook login**과 **Facebook Login for Business**를 설정합니다. [Meta 앱 및 페이지 설정](https://developers.facebook.com/documentation/instagram-platform/overview#develop-with-meta)
2. Graph API Explorer에서 만든 앱을 선택하고, 연결한 페이지를 관리하는 **Facebook 사용자 액세스 토큰**을 발급합니다. Business Discovery는 `instagram_basic`, `instagram_manage_insights`, `pages_read_engagement` 권한을 사용합니다. 페이지와 Instagram ID를 조회하려면 `pages_show_list`도 추가합니다. Business Manager를 통해 페이지 역할을 받은 사용자의 토큰에는 `ads_read` 또는 `ads_management` 중 하나가 추가로 필요합니다. [Explorer 안내](https://developers.facebook.com/docs/graph-api/guides/explorer/) · [Business Discovery 권한](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery#permissions)
3. Explorer에서 아래 첫 번째 GET 요청을 실행합니다. 응답에서 연결한 페이지의 `instagram_business_account.id`를 복사해 두 번째 요청의 `YOUR_IG_USER_ID`에 넣습니다. 이 ID는 본인이 관리하는 Instagram 계정의 ID이고, 전남대 핸들 `cnu_green`은 조회 대상입니다. `business_discovery.media.data`가 반환되면 해당 계정의 게시물 조회가 성공한 것입니다. [페이지 ID 조회 예제](https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api) · [Business Discovery 예제](https://developers.facebook.com/documentation/instagram-platform/instagram-api-with-facebook-login/business-discovery)

   ```text
   GET /me/accounts?fields=name,instagram_business_account
   GET /YOUR_IG_USER_ID?fields=business_discovery.username(cnu_green){media.limit(12){caption,permalink,timestamp}}
   ```

4. 프로젝트 폴더의 `.env`에 아래 세 값을 넣습니다. 새 파일은 `.env.example`을 복사해 만들 수 있습니다. 버전은 Explorer에서 테스트한 값으로 설정하고, 실제 토큰은 로컬 `.env`에만 보관합니다.

   ```dotenv
   META_GRAPH_VERSION=v27.0
   META_IG_USER_ID=YOUR_IG_USER_ID
   META_ACCESS_TOKEN=YOUR_FACEBOOK_USER_ACCESS_TOKEN
   ```

5. 서버를 다시 시작합니다. 시작 직후와 매시 10분 간격으로 계정을 조회하며, **출처 및 공식 계정**에서 계정별 상태를 확인할 수 있습니다. 게시물 API 조회가 실패하면 같은 토큰으로 Explorer의 두 번째 요청을 확인합니다. 앱 역할 계정으로 먼저 테스트하고, 외부 사용자까지 앱을 사용할 때는 Advanced Access, App Review, 비즈니스 인증 요건을 확인합니다. 장기 사용자 토큰도 만료되므로 운영 중에는 유효 기간을 확인합니다. [Meta 액세스 수준](https://developers.facebook.com/documentation/instagram-platform/overview#access-levels) · [장기 토큰 안내](https://developers.facebook.com/documentation/facebook-login/guides/access-tokens/get-long-lived)

Business Discovery로 조회 가능한 전문 계정의 최근 게시물에서 관련 문구를 확인해 원문 링크를 표시합니다. 이미지 카드와 스토리의 수치 판독은 운영자가 출처를 확인해야 합니다. 게시물 키워드는 총회 상태나 표결 결과를 변경하는 근거로 사용하지 않습니다. 한 계정의 API 조회가 실패하면 해당 계정의 직전 링크가 보존됩니다.

### 브라우저에서 직접 확인

대학 상세 화면에서 공식 계정과 인용 게시물을 브라우저의 새 탭으로 열 수 있습니다. 로그인 안내가 나오면 Instagram 화면에서 로그인한 뒤 확인할 수 있습니다. Meta는 로그인 여부와 관계없이 허가 없이 브라우저를 자동으로 조작해 Instagram 데이터를 수집하는 방식을 약관에서 제한합니다. [Instagram 이용 약관](https://srt.facebook.com/help/instagram/581066165581870)
