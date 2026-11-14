// 인스타 콘텐츠 자동화 3단계 이관을 네트워크 없이 검증한다.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { buildMarkdown } from "../scripts/import-claude-eli5-page.mjs";
import {
  TARGETS,
  autolinkBareUrls,
  preprocessBlocks,
} from "../scripts/import-exultant-instagram-3.mjs";

const SCRIPT_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../scripts/import-exultant-instagram-3.mjs"
);
const GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.readonly";
const PAGE_ID = "3c091cb2-3c4d-81ac-8615-f74ae861c373";

test("스크립트 첫 줄은 한글 역할 주석이다", () => {
  const source = readFileSync(SCRIPT_PATH, "utf8");
  assert.equal(
    source.split("\n")[0],
    "// 인스타 콘텐츠 자동화 3단계 글을 Pages에만 저장한다."
  );
  assert.equal(source.includes("crypto.hash"), false);
  assert.equal(source.includes("tmp/notion-kst-20260920/cookies.txt"), true);
  assert.equal(source.includes("token_v2"), false);
  assert.equal(source.includes('from("prompts")'), false);
});

test("인라인 코드 안 gmail 주소는 링크가 되지 않는다", () => {
  const source = `권한 \`${GMAIL_SCOPE}\` 끝`;
  assert.equal(autolinkBareUrls(source), source);
});

test("백틱 앞의 맨 URL은 그 앞에서 끊긴다", () => {
  const source = "참고 https://example.com/path`다음코드`";
  const out = autolinkBareUrls(source);
  assert.equal(
    out,
    "참고 [https://example.com/path](https://example.com/path)`다음코드`"
  );
  assert.equal(out.includes("path`다음코드`"), false);
});

test("유튜브 video 블록은 마크다운 링크가 되고 data:video가 생기지 않는다", () => {
  const videoId = "vid";
  const dirty =
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&source=copy_link&utm_source=share";
  const blocks = new Map([
    [
      PAGE_ID,
      {
        id: PAGE_ID,
        type: "page",
        content: [videoId],
        properties: { title: [["클로드"]] },
      },
    ],
    [
      videoId,
      {
        id: videoId,
        type: "video",
        content: [],
        properties: {
          source: [[dirty]],
          title: [["시청"]],
        },
        format: { display_source: dirty },
      },
    ],
  ]);
  preprocessBlocks(blocks);
  assert.equal(blocks.get(videoId).type, "text");
  assert.equal(
    [...blocks.values()].filter((block) => block.type === "video").length,
    0
  );
  const built = buildMarkdown(
    blocks,
    PAGE_ID,
    "https://app.notion.com/p/47eb256827ac83d4958801a495fc4388",
    new Map(),
    new Map()
  );
  assert.equal(
    built.markdown.includes(
      "[시청](https://www.youtube.com/watch?v=dQw4w9WgXcQ)"
    ),
    true
  );
  assert.equal(built.markdown.includes("data:video"), false);
  assert.equal(built.markdown.includes("source=copy_link"), false);
  assert.equal(built.markdown.includes("utm_source"), false);
});

test("대상은 인스타 콘텐츠 자동화 한 페이지다", () => {
  assert.equal(TARGETS.length, 1);
  const spec = TARGETS[0];
  assert.equal(spec.hex, "3c091cb23c4d81ac8615f74ae861c373");
  assert.equal(
    spec.sourceUrl,
    "https://exultant-principle-9c5.notion.site/3-3c091cb23c4d81ac8615f74ae861c373"
  );
  assert.deepEqual(
    spec.imageExpect.map((item) => ({ file: item.file, bytes: item.bytes })),
    []
  );
});
