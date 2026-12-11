# 온라인 카페 (`/cafe/`)

`index.html`은 뮤즈가 만든 3D 프로토타입 `온라인 카페 3D 프로토타입.html`을 그대로 배치한 파일입니다. Three.js가 base64로 안에 들어 있어 외부 요청이 없고, 빌드 없이 GitHub Pages에서 바로 뜹니다.

## 프로토타입 새 버전이 오면

1. 새 HTML을 `cafe/index.html`로 덮어씁니다.
2. 아래 세 가지만 다시 얹습니다(그 외 3D 화면·버튼·레이아웃은 손대지 않습니다).
   - `<head>`: 제목 `온라인 카페 — 느린연필`, description·og·canonical
   - `<style>`의 `.presence .proto` 규칙 뒤: `.bar-left`·`.backlink` 규칙
   - `body`의 `.topbar` 첫 자식: `.bar-left` 감싸개와 `← 느린연필 홈` 링크(plate는 그 안으로)
3. 커밋·푸시하면 GitHub Pages가 자동 배포합니다.

## 홈페이지 쪽 연결

`../index.html`의 상단 메뉴(`data-i18n="nav.cafe"`)와 히어로 아래 네이비 배너(`.cafe-band`)가 `/cafe/`를 가리킵니다. 문구는 `../app.js`의 `I18N.ko/en`에 있습니다.
