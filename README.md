# YOOLAB STUDIO — Portfolio v3 · Warm Ivory Editorial (`yoolab-studio.github.io`)

1. **내용은 `data/portfolio.json`만 수정하세요.** `meta`에 스튜디오 이름, 한 줄 제목, 소개 문장, 이메일(`yoolab.studio@gmail.com`, 이메일만 — 휴대폰 번호 금지)이 들어 있고, `sections[].items[]` 항목 하나가 카드 하나가 됩니다. HTML은 고칠 필요가 없습니다.
2. **항목 필드**: `id`, `title`, `description`(1줄 핵심 카피), `tag`, `status`(+ 선택 `statusLabel`), `price`, `meta`, `url`(`null` = 아직 링크 없음, 예: 크몽 심사 중), `linkLabel`, `image`(`./assets/…` WebP), `alt`, 선택 `aspect`(`"4/3"`, 기본은 16:10), `featured`(테라코타 테두리 강조), `updated`.
3. **이미지 규칙**: `assets/` 폴더에 WebP로 두고, 16:10(1600×1000) 또는 4:3(1600×1200)으로 미리 맞춰 `object-fit: cover`에서도 내용이 잘리지 않게 합니다. 실제 공개 가능한 이미지(라이브 페이지 캡처, 현재 상품 표지, 승인작)만 쓰고, 구 가격 문구(`LAUNCH9`·`$9`)·개인정보·미승인 스톡은 금지합니다.
4. **규칙**: 판매 중·승인된 항목만(미승인 스톡, 내부 문서, 디스코드·드라이브 링크, 개인 연락처 금지). 외부 링크는 새 탭으로 열고 `rel="noopener"`만 사용합니다(다른 리퍼러 지시어 없음).
5. **배포**: `main`에 커밋·푸시하면 GitHub Pages가 저장소 루트를 자동으로 제공합니다(`index.html`, `styles.css`, `app.js`, `data/portfolio.json`, `assets/*.webp`, `favicon.svg`, `og-image.png`).
6. **디자인·언어(2026-12-23 v3)**: ③ 웜 아이보리 에디토리얼 팔레트(`#FAF7F2` 바탕 · 잉크 `#1F1D1A` · 세이지 `#46594A` · 테라코타 `#A84A26`), 세리프 제목 + 산세리프 본문. 한국어가 기본이며 상단 `EN` 버튼이 `https://yoolabstudio.com/`로 이동합니다. QR 목표 주소 `https://yoolab-studio.github.io/`는 바뀌지 않습니다.
7. **로컬 미리보기**: 이 폴더에서 `python3 -m http.server 8000` 실행 후 `http://localhost:8000/` 열기(내용은 `fetch('./data/portfolio.json', { cache: 'no-store' })`로 불러옵니다).
