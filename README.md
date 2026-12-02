# SlowPencil × Daelongtoon — brand hub

느린연필(SlowPencil)과 대롱툰(Daelongtoon)의 공식 브랜드 허브입니다. 빌드 도구 없이 동작하는 정적 사이트이며, 방문자 정보를 수집하지 않습니다. 웹폰트도 저장소 안에 포함되어 외부 요청이 없습니다.

## 구성

```
index.html          페이지 마크업 (한국어 기본, KO/EN 전환)
styles.css          디자인 시스템과 반응형 레이아웃
app.js              언어 전환, 오늘의 퍼즐, 도서 필터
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

1. 공개 저장소를 만듭니다.

   ```bash
   git init -b main
   git add .
   git commit -m "Add SlowPencil × Daelongtoon brand hub"
   gh repo create <owner>/realslowpencil --public --source=. --remote=origin --push
   ```

2. Pages를 켭니다.

   ```bash
   gh api -X POST repos/<owner>/realslowpencil/pages \
     -f 'source[branch]=main' -f 'source[path]=/'
   ```

3. 잠시 뒤 `https://<owner>.github.io/realslowpencil/` 에서 열립니다.

저장소 이름이나 사용자 이름이 달라져도 모든 경로가 상대 경로라 그대로 동작합니다.

## 도메인 연결 (realslowpencil.com)

DNS에 GitHub Pages 주소를 가리키는 레코드를 추가한 뒤, 저장소 루트에 `CNAME` 파일을 만들고 `realslowpencil.com` 한 줄을 넣습니다. DNS가 준비되기 전에는 CNAME 파일을 추가하지 마세요.

## 콘텐츠 수정

- 책 정보와 구매 링크: `index.html`의 `.book-card` 블록
- 문구 번역: `app.js`의 `I18N.ko` / `I18N.en`
- 퍼즐: `app.js`의 `PUZZLES` (5×5 노노그램, 4×4 스도쿠)
- 색·타이포: `styles.css` 상단의 `:root` 변수
