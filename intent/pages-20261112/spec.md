# Spec: 2026-11-12 Pages 일괄 등록

Source: intent.md (Status: ready)

## Requirements

1. 아래 다섯 글을 Pages에만 저장한다.
   - https://normali.works/shop_view/?idx=6
   - https://yeongseon.kr/archive/3f9d86104de280c1ba6bd28584ec7ae4.html
   - https://app.notion.com/p/40f06e67232081a1826afca249c611e5
   - https://tuemarz.notion.site/AI-6-414137c926d58165b998fd64968c3ba0
   - https://shining-trapezoid-608.notion.site/craft-anything
2. 세컨드 브레인 주소는 저장하지 않는다.
3. 로컬과 운영의 제목 또는 원문 주소가 같으면 건너뛴다. 한쪽에만 있으면 중단한다.
4. 이미지는 data URL로 보인다. 파일 첨부가 있으면 data URL 링크다. 유튜브 블록은 시청 링크다.
5. 다시 실행하면 다섯 글 모두 건너뛴다.

## Design

- 웹 글은 scripts/import-pages-20261112-web.mjs 가 처리한다. 본문은 import-pages-20260907.mjs 의 영선 정리 방식을 따른다.
- 노션 글은 scripts/import-pages-20261112-notion.mjs 가 처리한다. 수집과 저장은 scripts/import-notion-kst-20261103-04.mjs 를 따른다. 맨 URL 자동 링크는 scripts/import-tuemarz-second-brain.mjs 의 인라인 코드 제외 방식을 따른다.
- 기존 이관 스크립트는 수정하지 않는다.
- 노션 공간은 글마다 다르다. 비공개 글 40f06e67은 쿠키가 필요하고, tuemarz와 craft-anything는 공개 페이지다.

## Decisions

- 제목은 노션 페이지 제목, 영선 h1, Stageshow h1, normali document title을 쓴다. 운영과 로컬에 같은 제목이 없다.
- normali는 상품 갤러리와 상세 설명만 남기고 다른 상품 카드, 장바구니, 로그인, 리뷰는 뺀다. 상세 이미지는 화면용으로 줄인 data URL이다. 59MB GIF와 세로 40600px PNG 원본은 넣지 않는다.
- AI 신입 교육 페이지의 이미지는 jpeg 12장과 png 1장이다. 한 MIME으로 고정하지 않는다.
- Craft Anything의 video 6개는 유튜브라 첨부 0개다.
- 1.5MB를 넘는 본문은 저장은 하고, 편집 화면 자동 저장 한도는 결과에서 알린다.

## Conflicts

없음.

## Acceptance

- 테스트가 추적 값 제거, 영선 홍보 제거, 인라인 코드 URL 유지, 유튜브 블록의 링크 변환을 통과한다.
- --check는 행을 넣지 않는다. 본 실행은 양쪽 저장소에 같은 id를 넣고 재실행은 skip이다.
- 저장된 JSON에 prod-files-secure, file.notion.so, X-Amz, fbclid, utm_source, mcp_token, source=copy_link가 없다.
