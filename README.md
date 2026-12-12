# SlowPencil × Daelongtoon — brand hub

느린연필(SlowPencil)과 대롱툰(Daelongtoon)의 공식 브랜드 허브입니다. 빌드 도구 없이 동작하는 정적 사이트이며, 웹폰트도 저장소 안에 포함되어 외부 요청이 없습니다. 예외는 "독자 한마디"(`#comments`)뿐이며, 이 코너는 댓글을 남길 때 닉네임과 내용만 Cloudflare Worker(`comments.realslowpencil.com`)로 보내 저장합니다.

## 공개 주소

- 사이트: https://realslowpencil-maker.github.io/
- 저장소: https://github.com/realslowpencil-maker/realslowpencil-maker.github.io
- 배포: GitHub Pages 자동 배포 (main 브랜치 / 루트, `.nojekyll` 포함)

## 구성

```
index.html          페이지 마크업 (한국어 기본, KO/EN 전환)
styles.css          디자인 시스템과 반응형 레이아웃
comments.css        독자 한마디(#comments) 섹션 스타일
comments.js         독자 한마디 — 조회·등록·공식 답글 표시
visits.js           TODAY / TOTAL 방문자 카운터 — 조회·오늘 첫 방문 집계
theme.css           순백+딥 네이비 색상 토큰
app.js              언어 전환, 오늘의 퍼즐, 도서 필터
cafe/index.html     온라인 카페 (/cafe/) — Three.js를 내장한 단일 HTML, 외부 요청 없음
assets/covers/      도서 표지 이미지
assets/goods/       굿즈·스티커 이미지
assets/favicon.svg  파비콘
```

## 로컬에서 보기

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## GitHub Pages에 올리기

이 저장소는 `realslowpencil-maker/realslowpencil-maker.github.io` 로 이미 배포되어 있고, `<계정>.github.io` 이름의 저장소라 Pages가 자동으로 켜집니다. 변경 사항은 `main` 에 푸시하면 1~2분 안에 반영됩니다.

```bash
git add -A
git commit -m "Update site"
git push
```

새 저장소로 옮길 때는 아래처럼 합니다.

```bash
git init -b main
git add .
git commit -m "Add SlowPencil × Daelongtoon brand hub"
gh repo create <owner>/<owner>.github.io --public --source=. --remote=origin --push
```

`<owner>.github.io` 가 아닌 이름(예: `realslowpencil`)으로 만들면 Settings > Pages 에서 `main` / 루트를 직접 지정해야 하고, 주소는 `https://<owner>.github.io/<repo>/` 가 됩니다. 모든 경로가 상대 경로라 어느 쪽이든 그대로 동작합니다.

## 도메인 연결 (realslowpencil.com)

DNS에 GitHub Pages 주소를 가리키는 레코드를 추가한 뒤, 저장소 루트에 `CNAME` 파일을 만들고 `realslowpencil.com` 한 줄을 넣습니다. DNS가 준비되기 전에는 CNAME 파일을 추가하지 마세요.

## 콘텐츠 수정

- 책 정보와 구매 링크: `index.html`의 `.book-card` 블록
- 문구 번역: `app.js`의 `I18N.ko` / `I18N.en` (댓글 문구는 `comments.js`의 `STR`)
- 퍼즐: `app.js`의 `PUZZLES` (5×5 노노그램, 4×4 스도쿠)
- 색·타이포: `styles.css` 상단의 `:root` 변수
- `comments.js`를 고치면 `index.html`의 `comments.js?v=` 버전을 올려 캐시를 끊습니다.

## 방문자 카운터 (TODAY / TOTAL)

- 히어로 왼쪽 맨 위의 네이비 배지(`#hitCounter`)에 `TODAY 000 | TOTAL 0000`을 보여 줍니다.
- 값은 `https://comments.realslowpencil.com/visits`(KST 기준, Durable Object 저장)에서 가져옵니다.
  같은 방문자는 IP+UA 해시로 하루 한 번만 세고, 브라우저는 `localStorage`의 `rsp_visit_day`로
  같은 날 두 번 요청하지 않습니다. 서버가 죽으면 배지는 `???`로 조용히 멈춥니다.
- `visits.js`를 고치면 `index.html`의 `visits.js?v=` 버전을 올려 캐시를 끊습니다.

## 독자 한마디 (댓글창)

- 주소: `https://comments.realslowpencil.com` (Cloudflare Worker + KV, 무료 플랜)
- `GET /comments`, `POST /comments`, `POST /reply`(관리자 키 `X-Admin-Key`), `PATCH`/`DELETE`(숨김·삭제)
- 스팸 방지: honeypot, 본문 800자·닉네임 24자 제한, 15초 간격·1시간 8건 rate limit, 스팸 단어 필터
- 운영·배포 방법은 워크스페이스 `work/realslowpencil-comments/README.md` 참고
