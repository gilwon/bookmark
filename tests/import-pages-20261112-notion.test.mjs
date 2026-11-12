// 2026-11-12 Pages 노션 이관을 네트워크 없이 검증한다.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { buildMarkdown } from "../scripts/import-claude-eli5-page.mjs";
import {
  SOURCE_URL,
  TARGETS,
  autolinkBareUrls,
  isDuplicateRow,
  preprocessBlocks,
  stripTracking,
} from "../scripts/import-pages-20261112-notion.mjs";

const SCRIPT_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../scripts/import-pages-20261112-notion.mjs"
);
const GMAIL_SCOPE = "https://www.googleapis.com/auth/gmail.readonly";

test("스크립트 첫 줄은 한글 역할 주석이다", () => {
  const source = readFileSync(SCRIPT_PATH, "utf8");
  assert.equal(
    source.split("\n")[0],
    "// 펠릭스 프롬프트, AI 신입 교육, Craft Anything을 Pages에만 저장한다."
  );
  assert.equal(source.includes("crypto.hash"), false);
  assert.equal(source.includes("tmp/notion-kst-20260920/cookies.txt"), true);
  assert.equal(source.includes("token_v2"), false);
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
  const pageId = "41344844-7329-81ea-9a1a-d4c3a1c45371";
  const videoId = "vid";
  const dirty =
    "https://www.youtube.com/watch?v=dQw4w9WgXcQ&source=copy_link&utm_source=share";
  const blocks = new Map([
    [
      pageId,
      {
        id: pageId,
        type: "page",
        content: [videoId],
        properties: { title: [["Craft"]] },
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
    pageId,
    "https://shining-trapezoid-608.notion.site/craft-anything",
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

test("source=copy_link는 source URL에서 빠진다", () => {
  const dirty = `${SOURCE_URL}?source=copy_link&utm_source=share&fbclid=IwAR123`;
  const cleaned = stripTracking(dirty);
  assert.equal(cleaned, SOURCE_URL);
  assert.equal(cleaned.includes("source=copy_link"), false);
  assert.equal(cleaned.includes("utm_source"), false);
  assert.equal(cleaned.includes("fbclid"), false);
});

test("같은 제목은 skip이다", () => {
  const spec = TARGETS[0];
  assert.equal(
    isDuplicateRow(
      { title: spec.title, source_url: "https://example.com/other" },
      spec.title,
      [spec.sourceUrl]
    ),
    true
  );
  assert.equal(
    isDuplicateRow(
      { title: `${spec.title} 메모`, source_url: "https://example.com/other" },
      spec.title,
      [spec.sourceUrl]
    ),
    false
  );
  assert.equal(
    isDuplicateRow(
      { title: "다른 글", source_url: stripTracking(`${spec.sourceUrl}?source=copy_link`) },
      spec.title,
      [stripTracking(spec.sourceUrl)]
    ),
    true
  );
});
