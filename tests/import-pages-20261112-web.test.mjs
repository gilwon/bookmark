// 2026-11-12 웹 글 정리 함수를 네트워크 없이 검증한다
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  GOOGLE_DOCS_URL,
  NORMALI_DETAILS,
  NORMALI_GALLERY,
  NORMALI_TITLE,
  NORMALI_URL,
  STAGESHOW_ALT_CHECK,
  STAGESHOW_ALT_DEMO,
  STAGESHOW_BENJI,
  STAGESHOW_COMMAND,
  STAGESHOW_REPO,
  STAGESHOW_TITLE,
  STAGESHOW_URL,
  YEONGSEON_IMAGE_URL,
  YEONGSEON_TITLE,
  YEONGSEON_URL,
  assertLogSafe,
  decideSave,
  editorLimitNote,
  imageDataUrl,
  imwebDisplayUrl,
  isDuplicateRow,
  parseNormaliHtml,
  parseStageshowHtml,
  parseYeongseonHtml,
  stripTracking,
} from "../scripts/import-pages-20261112-web.mjs";

const SCRIPT_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../scripts/import-pages-20261112-web.mjs"
);

const DATA_PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJ";
const DATA_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
const DATA_DEMO = "data:image/jpeg;base64,/9j/4AAQDEMO";
const DATA_CHECK = "data:image/jpeg;base64,/9j/4AAQCHECK";
const RELATED = ["4ae6b2095b0a0.png", "8b044acb33d29.gif", "ecf35b371b264.png"];
const CDN = "https://cdn.imweb.me/upload/S20230207139c4298e3402";
const OPT = "https://cdn-optimized.imweb.me/upload/S20230207139c4298e3402";

const NORMALI_FIXTURE = `<!doctype html>
<html><head><title>${NORMALI_TITLE}</title></head><body>
  <h1>일잘러 노션 템플릿 Z키트</h1>
  <a href="javascript:void(0)">로그인</a>
  <script>fbq('track', 'PageView');</script>
  <div id="prod_image_list">
    ${NORMALI_GALLERY.map(
      (name, index) =>
        `<img src="${OPT}/${name}?w=750${index === 0 ? "&utm_source=shop&fbclid=abc" : ""}" alt="갤러리">`
    ).join("")}
    <img src="${OPT}/${RELATED[1]}?w=800" alt="관련">
    <img src="${OPT}/${RELATED[2]}" alt="관련">
  </div>
  <template id="prodDetailPC">
    <p>총 <span>19개 템플릿</span>과 전자책으로 업무 마스터 하세요</p>
    ${NORMALI_DETAILS.map(
      (name, index) =>
        `<p><img src="${CDN}/${name}${index === 0 ? "?utm_source=detail&fbclid=zzz&from=guide" : ""}" alt="상세"></p>`
    ).join("")}
    <p><img src="${CDN}/${RELATED[0]}" alt="관련 상품"></p>
    <a href="javascript:void(0)">장바구니</a>
    <button>로그인</button>
    <div class="detail_qna_wrap">Q&A</div>
    <div id="prod_detail_review_target">리뷰</div>
    <a href="/shop_view/?idx=20&utm_source=rel">다른 상품</a>
    <a href="https://normali.works/shop_view/?idx=6&utm_medium=share">이 상품</a>
    <script>fbq('track', 'ViewContent');</script>
  </template>
  <template id="prodDetailMobile">
    <p>모바일 복제 총 19개 템플릿</p>
    <img src="${CDN}/${NORMALI_DETAILS[0]}" alt="복제">
  </template>
  <a href="/shop_view/?idx=20">카드</a>
</body></html>`;

const YEONGSEON_FIXTURE = `<!doctype html>
<html><head><title>${YEONGSEON_TITLE} · 신영선 자료</title></head><body>
  <article class="wrap">
    <ul class="chips"><li>에이나우</li><li>기본 과정</li></ul>
    <h1>${YEONGSEON_TITLE}</h1>
    <p class="sum">이거는 무조건 설치하세요.</p>
    <aside class="note">10배 더 빠르게 흡수하는 방법</aside>
    <figure class="doc">
      <a href="${GOOGLE_DOCS_URL}&amp;fbclid=IwAR123&amp;utm_source=share">
        <img src="img/402d86104de280d395f0f30df8d9d8e9.png" alt="가이드 [열기](https://evil.example) ] 첫 장">
      </a>
    </figure>
    <p class="dl"><a href="${GOOGLE_DOCS_URL}&amp;utm_medium=social">문서 열기</a></p>
    <aside class="promo">
      <a href="https://open.kakao.com/o/gooW0TBi">오픈채팅</a>
      <a class="bm" href="https://bit.ly/4ceB2Xu?fbclid=abc">카페</a>
      <img src="https://cafeptthumb-phinf.pstatic.net/preview.png" alt="">
    </aside>
    <nav class="rel"><h2>이어서 볼 것</h2><a href="3f9d.html">다른 글</a></nav>
    <div class="cta"><p>이런 자료를 이메일로 받아보시겠습니까?</p></div>
    <aside class="note">[D-DAY 7일]</aside>
    <p>유일한 클로드코드 무료 강의가 곧 시작됩니다.</p>
  </article>
</body></html>`;

const STAGESHOW_FIXTURE = `<!doctype html>
<html><head><title>다른 제목</title></head><body>
  <div class="page">
    <h1>${STAGESHOW_TITLE}</h1>
    <figure class="media">
      <img src="${DATA_DEMO}" alt="${STAGESHOW_ALT_DEMO} [자세히](https://evil.example) 더보기">
    </figure>
    <figure class="media">
      <img src="${DATA_CHECK}" alt="${STAGESHOW_ALT_CHECK}. 프레임 6번">
    </figure>
    <div class="prompt"><code>${STAGESHOW_COMMAND}</code></div>
    <a href="${STAGESHOW_BENJI}?mcp_token=sekrit&amp;fbclid=abc">제작자</a>
    <a href="${STAGESHOW_REPO}?utm_source=share">저장소</a>
    <div class="cta">
      <a href="https://www.instagram.com/ai.trend.kr/?fbclid=zzz">@ai.trend.kr</a>
    </div>
  </div>
  <script>document.addEventListener("click", function () {})</script>
</body></html>`;

function imageLines(markdown) {
  return markdown
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("!["));
}

test("스크립트 첫 줄은 한글 역할 주석이다", () => {
  const source = readFileSync(SCRIPT_PATH, "utf8");
  assert.equal(source.split("\n")[0], "// 노말이 Z키트, 영선 플러그인 글, Stageshow를 Pages에만 저장한다.");
  assert.equal(source.includes('from("prompts")'), false);
  assert.equal(source.includes('.from("custom_pages").update'), false);
  assert.equal(/\.update\(\s*\{/.test(source), false);
  assert.equal(source.includes("UPDATE custom_pages"), false);
  assert.equal(source.includes("DELETE FROM custom_pages"), true);
  assert.equal(source.includes('LOCAL_USER = "dev"'), true);
  assert.equal(source.includes('PROD_USER = "f72e9a44-79d8-4061-a700-3ec50bb04a97"'), true);
  assert.equal(/console\.log\(\s*process\.env/.test(source), false);
  const persist = source.slice(source.indexOf("async function persist"), source.indexOf("async function savedOnBothSides"));
  assert.equal(persist.includes("1_500_000"), false);
  assert.equal(persist.includes("created_at: now"), true);
  assert.equal(persist.includes("updated_at: now"), true);
  assert.equal(source.includes("if (checkOnly) return extra;"), true);
});

test("stripTracking은 추적 값만 빼고 idx와 localhost는 남긴다", () => {
  assert.equal(
    stripTracking(`${NORMALI_URL}&utm_source=share&fbclid=abc&from=dm&gclid=1`),
    NORMALI_URL
  );
  assert.equal(stripTracking("http://normali.works/shop_view/?idx=6"), NORMALI_URL);
  assert.equal(stripTracking(`${GOOGLE_DOCS_URL}&fbclid=IwAR&utm_medium=social`), GOOGLE_DOCS_URL);
  assert.equal(stripTracking(GOOGLE_DOCS_URL).includes("usp=sharing"), true);
  assert.equal(stripTracking("http://localhost:3000/health?utm_source=x"), "http://localhost:3000/health");
  assert.equal(stripTracking("http://127.0.0.1/keep?fbclid=a"), "http://127.0.0.1/keep");
  assert.equal(stripTracking("http://example.com/a?from=littly&pvs=1"), "https://example.com/a");
  assert.equal(stripTracking("https://example.com/a?from=newsletter&igsh=1"), "https://example.com/a?from=newsletter");
  assert.equal(stripTracking(`${STAGESHOW_BENJI}?mcp_token=sekrit&fbclid=abc`), STAGESHOW_BENJI);
  assert.equal(stripTracking("https://example.com/a?source=copy_link#part"), "https://example.com/a#part");
  assert.equal(stripTracking(DATA_PNG), DATA_PNG);
  assert.equal(stripTracking(`${STAGESHOW_URL}?from=guide`), STAGESHOW_URL);
});

test("아임웹 원본만 화면용 너비로 바꾼다", () => {
  assert.equal(
    imwebDisplayUrl("https://cdn.imweb.me/upload/S20230207139c4298e3402/c8241576da37a.gif"),
    "https://cdn-optimized.imweb.me/upload/S20230207139c4298e3402/c8241576da37a.gif?w=480"
  );
  assert.equal(
    imwebDisplayUrl("https://cdn-optimized.imweb.me/upload/S20230207139c4298e3402/957560a2f064e.png?w=750"),
    "https://cdn-optimized.imweb.me/upload/S20230207139c4298e3402/957560a2f064e.png?w=750"
  );
  assert.equal(imwebDisplayUrl(YEONGSEON_IMAGE_URL), YEONGSEON_IMAGE_URL);
});

test("저장 판정은 제목이나 원문 주소가 같을 때만 skip이다", () => {
  assert.equal(decideSave(null, null), "insert");
  assert.equal(decideSave({ id: "a" }, { id: "b" }), "skip");
  assert.throws(() => decideSave({ id: "a" }, null), /한쪽에만/);
  assert.throws(() => decideSave(null, { id: "b" }), /한쪽에만/);
  assert.equal(
    isDuplicateRow({ title: NORMALI_TITLE, source_url: "https://example.com" }, NORMALI_TITLE, [NORMALI_URL]),
    true
  );
  assert.equal(
    isDuplicateRow({ title: "다른 제목", source_url: YEONGSEON_URL }, YEONGSEON_TITLE, [YEONGSEON_URL]),
    true
  );
  assert.equal(
    isDuplicateRow({ title: "다른 제목", source_url: "https://example.com", content: YEONGSEON_URL }, YEONGSEON_TITLE, [YEONGSEON_URL]),
    false
  );
  assert.equal(isDuplicateRow({ title: "Z키트", source_url: "" }, NORMALI_TITLE, [NORMALI_URL]), false);
});

test("imageDataUrl은 png, gif, jpeg를 허용한다", () => {
  const png = Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  const gif = Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x01, 0x00]);
  const jpeg = Uint8Array.from([0xff, 0xd8, 0xff, 0xd9]);
  assert.equal(imageDataUrl(png, "application/octet-stream").startsWith("data:image/png;base64,"), true);
  assert.equal(imageDataUrl(gif, "application/octet-stream").startsWith("data:image/gif;base64,"), true);
  assert.equal(imageDataUrl(jpeg, "image/jpg").startsWith("data:image/jpeg;base64,"), true);
  assert.throws(() => imageDataUrl(Uint8Array.from([0x3c, 0x68, 0x74, 0x6d, 0x6c]), "text/html"));
});

test("큰 본문도 편집 한도 표시만 하고 insert를 막지 않는다", () => {
  assert.equal(editorLimitNote("a".repeat(10)).overEditorLimit, false);
  assert.equal(editorLimitNote("a".repeat(1_500_001)).overEditorLimit, true);
  assertLogSafe('{"results":[{"pages":1}]}');
  assert.throws(() => assertLogSafe("mcp_token=sekrit"));
  assert.throws(() => assertLogSafe("fbclid=IwAR"));
  assert.throws(() => assertLogSafe(DATA_PNG));
  assert.throws(() => assertLogSafe("cookie=session"));
});

test("parseNormaliHtml은 갤러리와 상세만 data URL로 남긴다", async () => {
  const seen = [];
  const parsed = await parseNormaliHtml(NORMALI_FIXTURE, {
    resolveImage: async (url) => {
      seen.push(url);
      assert.equal(url.includes("fbclid"), false);
      assert.equal(url.includes("utm_"), false);
      assert.equal(url.includes("from=guide"), false);
      return url.includes(".gif") ? DATA_GIF : DATA_PNG;
    },
  });
  assert.equal(parsed.title, NORMALI_TITLE);
  assert.equal(parsed.markdown.startsWith(`# ${NORMALI_TITLE}`), true);
  assert.equal(parsed.markdown.includes("일잘러 노션 템플릿 Z키트"), false);
  assert.equal(parsed.markdown.includes("총 19개 템플릿"), true);
  assert.equal(parsed.markdown.includes("idx=6"), true);
  assert.equal(parsed.markdown.includes("idx=20"), false);
  assert.equal(parsed.markdown.includes(DATA_GIF), true);
  assert.equal(parsed.markdown.includes(DATA_PNG), true);
  assert.equal(parsed.markdown.includes("javascript:"), false);
  assert.equal(parsed.markdown.includes("fbq("), false);
  assert.equal(parsed.markdown.includes("장바구니"), false);
  assert.equal(parsed.markdown.includes("로그인"), false);
  assert.equal(parsed.markdown.includes("리뷰"), false);
  assert.equal(parsed.markdown.includes("Q&A"), false);
  assert.equal(parsed.markdown.includes("모바일 복제"), false);
  for (const name of RELATED) assert.equal(seen.some((url) => url.includes(name)), false, name);
  for (const name of [...NORMALI_GALLERY, ...NORMALI_DETAILS]) {
    assert.equal(seen.some((url) => url.includes(name)), true, name);
  }
  assert.equal(seen.length, 18);
  const lines = imageLines(parsed.markdown);
  assert.equal(lines.length, 18);
  for (const line of lines) {
    assert.match(line, /^!\[[^\]]*\]\(data:image\/(?:png|gif|jpeg);base64,[^)]+\)$/);
    assert.equal(line.includes("]("), true);
    assert.equal(/\[[^\]]*\]\(https?:/.test(line), false);
  }
});

test("parseYeongseonHtml은 가이드와 문서만 남긴다", async () => {
  const seen = [];
  const parsed = await parseYeongseonHtml(YEONGSEON_FIXTURE, {
    resolveImage: async (url) => {
      seen.push(url);
      return DATA_PNG;
    },
  });
  assert.equal(parsed.title, YEONGSEON_TITLE);
  assert.equal(parsed.markdown.includes("이거는 무조건 설치하세요."), true);
  assert.equal(parsed.markdown.includes("10배 더 빠르게 흡수하는 방법"), true);
  assert.equal(parsed.markdown.includes(GOOGLE_DOCS_URL), true);
  assert.equal(parsed.markdown.includes("usp=sharing"), true);
  assert.deepEqual(seen, [YEONGSEON_IMAGE_URL]);
  const lines = imageLines(parsed.markdown);
  assert.equal(lines.length, 1);
  assert.equal(lines[0].includes(DATA_PNG), true);
  assert.equal(lines[0].includes("]"), true);
  assert.equal(lines[0].includes("evil.example"), false);
  assert.equal(/\[[^\]]+\]\(https?:\/\/evil\.example\)/.test(lines[0]), false);
  for (const part of ["open.kakao.com", "이어서 볼 것", "bit.ly/4ceB2Xu", "이메일로 받아", "D-DAY", "cafeptthumb", "fbclid", "에이나우", "유일한 클로드코드 무료 강의"]) {
    assert.equal(parsed.markdown.includes(part), false, part);
  }
});

test("parseStageshowHtml은 기존 jpeg data URL을 다시 받지 않는다", async () => {
  const seen = [];
  const parsed = await parseStageshowHtml(STAGESHOW_FIXTURE, {
    resolveImage: async (url) => {
      seen.push(url);
      return DATA_PNG;
    },
  });
  assert.equal(parsed.title, STAGESHOW_TITLE);
  assert.deepEqual(seen, []);
  assert.equal(parsed.markdown.includes(STAGESHOW_COMMAND), true);
  assert.equal(parsed.markdown.includes(STAGESHOW_BENJI), true);
  assert.equal(parsed.markdown.includes(STAGESHOW_REPO), true);
  assert.equal(parsed.markdown.includes("mcp_token"), false);
  assert.equal(parsed.markdown.includes("fbclid"), false);
  assert.equal(parsed.markdown.includes("utm_source"), false);
  assert.equal(parsed.markdown.includes("instagram.com/ai.trend.kr"), false);
  assert.equal(parsed.markdown.includes("@ai.trend.kr"), false);
  const lines = imageLines(parsed.markdown);
  assert.equal(lines.length, 2);
  assert.equal(lines[0].startsWith(`![${STAGESHOW_ALT_DEMO}`), true);
  assert.equal(lines[1].startsWith(`![${STAGESHOW_ALT_CHECK}`), true);
  assert.equal(lines[0].includes(DATA_DEMO), true);
  assert.equal(lines[1].includes(DATA_CHECK), true);
  assert.equal(lines[0].includes("evil.example"), false);
  for (const line of lines) {
    assert.equal(line.includes("](") && line.slice(line.indexOf("](") + 2).includes("]"), false);
  }
});
