# 온라인 카페 (`/cafe/`)

`index.html`은 뮤즈가 만든 3D 프로토타입 `온라인 카페 3D 프로토타입.html`을 바탕으로,
2026-12-11에 실제 백엔드(동접자·주문·레시피·명예의 전당)를 붙인 파일입니다.
Three.js가 base64로 안에 들어 있어 외부 요청 없이 GitHub Pages에서 바로 뜹니다.

## 붙어 있는 백엔드

| 기능 | 화면 | API (`https://comments.realslowpencil.com`) |
| --- | --- | --- |
| 동접자 | 상단 `.presence` 칩(누르면 사람 목록), 사장님 패널 "접속 중" | `POST/GET /cafe/presence` |
| 주문 기록 | 주문 시트의 요청사항, 사장님 패널 "오늘 매출·오늘 주문·오늘 주문 목록", 레시피 시트 "오늘 주문" | `POST/GET /cafe/orders` |
| 레시피 | 아래 독 `레시피` 버튼 → 메뉴 제작법 / 시그니처 | `GET/POST /cafe/recipes` |
| 명예의 전당 | 같은 시트의 순위 + 투표, 홀 오른쪽 벽면 액자 4개 | `POST /cafe/recipes/:id/vote`, `GET /cafe/hall-of-fame` |

- 프론트 연동 코드는 `index.html`의 `initCafe()` 안 `/* 실시간 카페 연동 */` 블록(`var CAFE=...`) 하나에 모여 있습니다.
- 세션 ID는 `sessionStorage`(`rsp_cafe_sid`), 투표자 ID와 닉네임은 `localStorage`(`rsp_cafe_voter`, `rsp_cafe_nick`)에 남습니다.
- 동접자는 25초마다 하트비트를 보내고, 90초 안에 하트비트가 온 사람만 "함께 있는 사람"으로 셉니다.
- 서버가 죽어도 3D 홀·BGM·좌석 이동은 그대로 동작합니다(카페 기능만 조용히 비활성).

## 프로토타입 새 버전이 오면

1. 새 HTML을 `cafe/index.html`로 덮어씁니다.
2. 아래 네 가지를 다시 얹습니다(그 외 3D 화면·버튼·레이아웃은 손대지 않습니다).
   - `<head>`: 제목 `온라인 카페 — 느린연필`, description·og·canonical
   - `<style>` 끝: `.presence`(LIVE 칩)·`.people`·`.sheet.cafe`·`.memo` 등 연동용 규칙
   - `body`: 상단 `.topbar` 첫 자식 `.bar-left`(← 느린연필 홈), `.presence` 버튼, 독의 `레시피` 버튼,
     `peoplePanel`·`recipeSheet` 패널, 주문 시트의 `#orderMemo`
   - `initCafe()` 안: `var CAFE=...` 블록, `updatePresence()`·`placeOrder()`·`updateOwnerPanel()`·
     `setZoneUI()`·`refreshPlate()`의 연동 한 줄들, 끝의 `CAFE.start()`
3. 커밋·푸시하면 GitHub Pages가 자동 배포합니다.

## 프로토타입에서 바꾼 것

- 가짜로 채워 두던 손님 88명(자리 채움·줄 서는 손님)을 걷어냈습니다. 홀에 보이는 사람은 실제 접속자와 바리스타뿐입니다.
- 상단의 "프로토타입" 꼬리표를 `LIVE`로 바꿨습니다.
- 사장님 패널의 매출·주문 수는 실제 주문 기록에서 계산합니다.

## 홈페이지 쪽 연결

`../index.html`의 상단 메뉴(`data-i18n="nav.cafe"`)와 히어로 아래 네이비 배너(`.cafe-band`)가 `/cafe/`를 가리킵니다. 문구는 `../app.js`의 `I18N.ko/en`에 있습니다.
