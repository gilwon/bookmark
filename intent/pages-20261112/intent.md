# Intent: 2026-11-12 Pages 일괄 등록

Status: ready

## Problem

붙여 넣은 주소 7개 중 아직 Pages에 없는 글이 있다. 이미지, 본문 링크, 첨부파일이 보이게 저장해야 한다.

## Proposed outcome

없는 글만 custom_pages에 로컬 user dev와 운영 사용자에 같은 id로 들어간다. 제목이나 추적 값을 뺀 원문 주소가 같으면 건너뛰고 기존 행은 고치지 않는다.

## Affected users and systems

Pages 편집 화면과 custom_pages. Prompts 표는 쓰지 않는다.

## Constraints

- 원문 주소에서 utm, fbclid, mcp_token, source=copy_link를 뺀다. normali의 idx=6은 남긴다.
- 세컨드 브레인 https://tuemarz.notion.site/6-413137c926d581f89dcdee2ff2c1b30c 는 이미 /pages/8945cc8a-c341-4ffd-b7bf-e6676aaf15f2 라 건너뛴다.
- 영선 글은 카카오 홍보, 이어서 볼 것, 뉴스레터를 빼되 가이드 이미지와 문서 링크는 남긴다.
- Stageshow의 인스타 팔로우 문구는 빼되 제작자 페이지와 저장소 링크는 남긴다.
- 노션 안쪽 페이지는 링크로만 남긴다. 유튜브 영상 블록은 파일로 받지 않고 시청 링크로 남긴다.
- 쿠키와 서명 주소는 출력하거나 커밋하지 않는다.

## Open questions

없음.
