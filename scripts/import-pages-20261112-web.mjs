// 노말이 Z키트, 영선 플러그인 글, Stageshow를 Pages에만 저장한다.
import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { createRequire } from "node:module";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import * as cheerio from "cheerio";
import Database from "better-sqlite3";
import TurndownService from "turndown";
import { documentStats, imageMime } from "./import-claude-eli5-page.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LOCAL_USER = "dev";
const PROD_USER = "f72e9a44-79d8-4061-a700-3ec50bb04a97";
const EDITOR_LIMIT_BYTES = 1_500_000;
const DISPLAY_IMAGE_BYTES = 1_500_000;
const TRACKING_KEY = ["fb", "clid"].join("");
const ALLOWED_IMAGE_MIME = ["image/png", "image/gif", "image/jpeg", "image/webp"];
const EXPIRED_URL_PARTS = [
  "prod-files-secure",
  "file.notion.so",
  "expirationTimestamp",
  "X-Amz",
  "blob:",
  TRACKING_KEY,
  "utm_source",
  "mcp_token",
  "source=copy_link",
];

export const NORMALI_URL = "https://normali.works/shop_view/?idx=6";
export const NORMALI_TITLE =
  "신입 직장인 업무관리 노션 템플릿 | 일 잘하는 사람의 기본, 지름길 Z키트";
export const NORMALI_GALLERY = [
  "957560a2f064e.png",
  "a5f65e71fc8a5.png",
  "4fbb89d47bff2.png",
];
export const NORMALI_DETAILS = [
  "c8241576da37a.gif",
  "f0e491771a890.png",
  "bbfc109413011.gif",
  "ec4a4195addb4.png",
  "22f2b4098a853.gif",
  "f1ed870d827a2.gif",
  "4b9c9789197cf.gif",
  "e786c0589166b.png",
  "f480bc5e2f6fa.png",
  "8eb783dd89586.gif",
  "9605ab9ffbb4d.png",
  "80b1bc532dc57.gif",
  "11678fdd4f4d1.png",
  "9b7a5a34a65ae.png",
  "a399988cf16dd.png",
];
export const NORMALI_RELATED = [
  "4ae6b2095b0a0.png",
  "8b044acb33d29.gif",
  "ecf35b371b264.png",
];

export const YEONGSEON_URL =
  "https://yeongseon.kr/archive/3f9d86104de280c1ba6bd28584ec7ae4.html";
export const YEONGSEON_TITLE = "클로드코드 미친 플러그인 top 5";
export const YEONGSEON_IMAGE_URL =
  "https://yeongseon.kr/archive/img/402d86104de280d395f0f30df8d9d8e9.png";
export const GOOGLE_DOCS_URL =
  "https://docs.google.com/document/d/1B0Y_PY7BpzkfROIn0eF26LJhosbx5h5L3K2vSpQKI2w/preview?usp=sharing";

export const STAGESHOW_URL = "https://aitrend-library.pages.dev/g/stageshow/";
export const STAGESHOW_TITLE =
  "X 디자인 총괄 스킬 Stageshow 설치부터 첫 데모까지";
export const STAGESHOW_BENJI = "https://benji.org/stageshow";
export const STAGESHOW_REPO =
  "https://github.com/benjitaylor/skills/tree/main/stageshow";
export const STAGESHOW_COMMAND =
  "npx skills add benjitaylor/skills --skill stageshow";
export const STAGESHOW_ALT_DEMO = "Stageshow 스킬로 만든 문서 앱 데모 화면";
export const STAGESHOW_ALT_CHECK = "녹화 점검 화면";

export const TARGETS = [
  {
    key: "normali",
    title: NORMALI_TITLE,
    sourceUrl: NORMALI_URL,
    images: NORMALI_GALLERY.length + NORMALI_DETAILS.length,
    attachments: 0,
  },
  {
    key: "yeongseon",
    title: YEONGSEON_TITLE,
    sourceUrl: YEONGSEON_URL,
    images: 1,
    attachments: 0,
  },
  {
    key: "stageshow",
    title: STAGESHOW_TITLE,
    sourceUrl: STAGESHOW_URL,
    images: 2,
    attachments: 0,
  },
];

const envPath = resolve(root, ".env.local");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (!match) continue;
    const key = match[1].trim();
    let value = match[2].trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = value;
  }
}

const pause = (milliseconds) =>
  new Promise((resolvePromise) => setTimeout(resolvePromise, milliseconds));

function keepsHttp(hostname) {
  const host = String(hostname ?? "").toLowerCase();
  return host === "localhost" || host === "127.0.0.1";
}

/** 유입 추적 쿼리를 빼고 localhost가 아닌 http는 https로 바꾼다. idx는 남긴다. */
export function stripTracking(url, base) {
  if (!url) return url;
  const raw = String(url);
  if (raw.startsWith("data:") || raw.startsWith("mailto:")) return raw;
  if (raw.startsWith("/api/page-attachments/")) return raw;
  try {
    const parsed = new URL(raw, base);
    if (parsed.protocol === "http:" && !keepsHttp(parsed.hostname)) {
      parsed.protocol = "https:";
    }
    for (const key of [...parsed.searchParams.keys()]) {
      const value = parsed.searchParams.get(key);
      if (
        key.startsWith("utm_") ||
        key === TRACKING_KEY ||
        key === "pvs" ||
        key === "igsh" ||
        key === "gclid" ||
        key === "mcp_token" ||
        (key === "source" && value === "copy_link") ||
        (key === "from" && ["dm", "littly", "guide"].includes(value))
      ) {
        parsed.searchParams.delete(key);
      }
    }
    if ([...parsed.searchParams.keys()].length === 0) parsed.search = "";
    return parsed.href;
  } catch {
    return raw
      .replace(/^http:\/\/(?!(?:localhost|127\.0\.0\.1)(?:[:/]|$))/i, "https://")
      .replace(
        new RegExp(
          `[?&](?:utm_[^=&#]*|${TRACKING_KEY}|pvs|igsh|gclid|mcp_token)=[^&\\s)#]*`,
          "g"
        ),
        ""
      )
      .replace(/[?&]from=(?:dm|littly|guide)(?=&|$)/g, "")
      .replace(/[?&]source=copy_link/g, "")
      .replace(/[?&]$/, "")
      .replace(/\?&/, "?");
  }
}

/** 만료 URL이나 추적 키가 없으면 true다. */
export function hasNoExpiredUrl(text) {
  const value = String(text ?? "");
  return EXPIRED_URL_PARTS.every((part) => !value.includes(part));
}

/** 제목 또는 source_url이 정확히 같으면 중복이다. */
export function isDuplicateRow(row, title, markers) {
  if (!row) return false;
  if (row.title === title) return true;
  const source = String(row.source_url ?? "");
  const list = Array.isArray(markers) ? markers : [markers];
  return list.some((marker) => marker && source === String(marker));
}

/** 양쪽이 없으면 insert, 양쪽이 있으면 skip. 한쪽만 있으면 중단한다. */
export function decideSave(local, production) {
  const hasLocal = Boolean(local);
  const hasProduction = Boolean(production);
  if (!hasLocal && !hasProduction) return "insert";
  if (hasLocal && hasProduction) return "skip";
  throw new Error("로컬과 운영 중 한쪽에만 글이 있습니다.");
}

/** 로그 문자열에 data URL, 추적 키, 토큰이 있으면 중단한다. */
export function assertLogSafe(text) {
  const value = String(text ?? "");
  const banned = [TRACKING_KEY, "mcp_token", "data:", "utm_source", "source=copy_link"];
  if (banned.some((part) => value.includes(part))) {
    throw new Error("로그에 남기면 안 되는 값이 있습니다.");
  }
  if (/cookie=/i.test(value)) {
    throw new Error("로그에 남기면 안 되는 값이 있습니다.");
  }
}

/** 편집 화면 한도를 넘어도 저장은 한다. 호출자가 결과만 본다. */
export function editorLimitNote(content) {
  const bytes = Buffer.byteLength(String(content ?? ""), "utf8");
  return {
    bytes,
    overEditorLimit: bytes > EDITOR_LIMIT_BYTES,
  };
}

/** gif, png, jpeg 바이트를 data URL로 만든다. */
export function imageDataUrl(bytes, header) {
  const data = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const mime = imageMime(data, header);
  if (!ALLOWED_IMAGE_MIME.includes(mime)) {
    throw new Error("이미지 MIME을 판별하지 못했습니다.");
  }
  return `data:${mime};base64,${Buffer.from(data).toString("base64")}`;
}

function redactUrl(url) {
  try {
    const parsed = new URL(url);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return "[url]";
  }
}

function collapse(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function plainAlt(value) {
  return collapse(String(value ?? "").replace(/\[[^\]]*]\([^)]*\)/g, " ").replace(/[\[\]]/g, " "));
}

function filenameOf(url) {
  try {
    const name = decodeURIComponent(new URL(url, NORMALI_URL).pathname.split("/").pop() || "");
    return name.split("?")[0];
  } catch {
    return "";
  }
}

function imageSrcOf(image, $) {
  return (
    $(image).attr("src") ||
    $(image).attr("data-src") ||
    $(image).attr("data-original") ||
    $(image).attr("data-lazy-src") ||
    ""
  );
}

function loadLibs() {
  const require = createRequire(import.meta.url);
  const tsx = require("tsx/cjs/api");
  tsx.register({ tsconfig: resolve(root, "tsconfig.json") });
  const { markdownToTiptapDoc } = require(resolve(root, "src/lib/markdown-to-tiptap.ts"));
  const { preparePageFindability, isMissingPageFindabilityColumn } = require(
    resolve(root, "src/lib/page-findability.ts")
  );
  return { markdownToTiptapDoc, preparePageFindability, isMissingPageFindabilityColumn };
}

function createTurndown() {
  const turndown = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
  });
  turndown.addRule("preToFence", {
    filter: "pre",
    replacement(_inner, node) {
      const text = String(node.textContent || "").replace(/^\n+/, "").replace(/\n+$/, "");
      return `\n\n\`\`\`\n${text}\n\`\`\`\n\n`;
    },
  });
  turndown.addRule("tables", {
    filter: "table",
    replacement(_content, table) {
      const html = table.outerHTML || "";
      const $table = cheerio.load(html || "<table></table>");
      const rows = [];
      $table("tr").each((_, tr) => {
        const cells = [];
        $table(tr)
          .find("th, td")
          .each((__, cell) => {
            cells.push(collapse($table(cell).text()).replace(/\|/g, "\\|"));
          });
        if (cells.length) rows.push(cells);
      });
      if (!rows.length) return "";
      const divider = rows[0].map(() => "---");
      return `\n\n${[rows[0], divider, ...rows.slice(1)]
        .map((row) => `| ${row.join(" | ")} |`)
        .join("\n")}\n\n`;
    },
  });
  return turndown;
}

function cleanWebMarkdown(markdown, base) {
  return String(markdown ?? "")
    .replace(/\\([\[\]\.])/g, "$1")
    .replace(/\]\((\/[^)]+)\)/g, (_, path) => `](${stripTracking(path, base)})`)
    .replace(/https?:\/\/[^\s)]+/g, (url) => stripTracking(url, base))
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function finalizeMarkdown(parts, base) {
  return cleanWebMarkdown(parts.filter(Boolean).join("\n\n"), base)
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, "\n\n![$1]($2)\n\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function sourceQuote(label, url) {
  return `> 원문. [${label}](${stripTracking(url)})`;
}

function isOtherShop(url) {
  try {
    const parsed = new URL(url, NORMALI_URL);
    if (!parsed.pathname.includes("shop_view")) return false;
    return parsed.searchParams.get("idx") !== "6";
  } catch {
    return /shop_view/i.test(String(url));
  }
}

function dropChrome($, root) {
  root.find("script, style, noscript, iframe").remove();
  root
    .find(
      ".buy_btns, ._btn_cart, ._btn_buy, ._qna, ._qna_wrap, .detail_qna_wrap, .detail_qna_wrap_mobile, #prod_detail_review_target, #prod_detail_review_target_mobile, #prod_detail_qna_target"
    )
    .remove();
  root.find("a, button").each((_, el) => {
    const node = $(el);
    const href = node.attr("href") || "";
    const text = collapse(node.text());
    if (href.startsWith("javascript:")) {
      const images = node.find("img");
      if (images.length) node.replaceWith(images);
      else node.remove();
      return;
    }
    if (["장바구니", "로그인", "리뷰", "Q&A", "상품문의"].includes(text)) node.remove();
  });
}

async function mapImages($, root, base, resolveImage) {
  const images = [...root.find("img").toArray()];
  for (const image of images) {
    const current = imageSrcOf(image, $);
    if (!current || current.startsWith("javascript:")) {
      $(image).remove();
      continue;
    }
    let next = current;
    if (!current.startsWith("data:")) {
      const absolute = stripTracking(current, base);
      next = resolveImage ? await resolveImage(absolute) : absolute;
    }
    if (String(next).startsWith("data:") && !String(next).startsWith("data:image/")) {
      throw new Error("이미지가 data URL이 아닙니다.");
    }
    $(image).attr("src", next);
    $(image).attr("alt", plainAlt($(image).attr("alt")));
    $(image).removeAttr("srcset");
    $(image).removeAttr("data-src");
    $(image).removeAttr("data-original");
    $(image).removeAttr("data-lazy-src");
  }
}

function keepNamedImage(src, names) {
  const name = filenameOf(src);
  if (!name || NORMALI_RELATED.includes(name)) return false;
  return names.includes(name);
}

/** 상품 갤러리와 상세 설명만 마크다운으로 만든다. */
export async function parseNormaliHtml(html, options = {}) {
  const sourceUrl = stripTracking(options.sourceUrl || NORMALI_URL);
  const resolveImage = options.resolveImage;
  const $ = cheerio.load(html);
  const title = collapse($("title").first().text()) || NORMALI_TITLE;
  const gallery = $("#prod_image_list");
  if (!gallery.length) throw new Error("상품 갤러리를 찾지 못했습니다.");
  const detailHtml = $("#prodDetailPC").html();
  if (!detailHtml) throw new Error("상품 설명을 찾지 못했습니다.");
  const galleryDoc = cheerio.load("<div id='keep'></div>");
  const galleryRoot = galleryDoc("#keep");
  const seenGallery = new Set();
  gallery.find("img").each((_, image) => {
    const src = imageSrcOf(image, $);
    const name = filenameOf(src);
    if (!keepNamedImage(src, NORMALI_GALLERY) || seenGallery.has(name)) return;
    seenGallery.add(name);
    const copy = galleryDoc("<img>");
    copy.attr("src", src);
    copy.attr("alt", $(image).attr("alt") || "");
    galleryRoot.append(galleryDoc("<p></p>").append(copy));
  });
  const detailDoc = cheerio.load(`<div id="keep">${detailHtml}</div>`);
  const detailRoot = detailDoc("#keep");
  dropChrome(detailDoc, detailRoot);
  detailRoot.find("a[href]").each((_, link) => {
    const node = detailDoc(link);
    const href = node.attr("href") || "";
    if (!href || href.startsWith("javascript:")) return;
    const absolute = stripTracking(href, sourceUrl);
    if (isOtherShop(absolute)) {
      node.remove();
      return;
    }
    node.attr("href", absolute);
  });
  const seenDetail = new Set();
  detailRoot.find("img").each((_, image) => {
    const src = imageSrcOf(image, detailDoc);
    const name = filenameOf(src);
    if (!keepNamedImage(src, NORMALI_DETAILS) || seenDetail.has(name)) {
      detailDoc(image).remove();
      return;
    }
    seenDetail.add(name);
  });
  await mapImages(galleryDoc, galleryRoot, sourceUrl, resolveImage);
  await mapImages(detailDoc, detailRoot, sourceUrl, resolveImage);
  const markdown = finalizeMarkdown(
    [
      `# ${title}`,
      sourceQuote("노말이", sourceUrl),
      createTurndown().turndown(galleryRoot.html() || ""),
      createTurndown().turndown(detailRoot.html() || ""),
    ],
    sourceUrl
  );
  return { title, markdown };
}

function cleanYeongseonArticle($, article) {
  article.find("aside.promo a.bm").each((_, el) => {
    $(el).insertBefore($(el).closest("aside.promo"));
  });
  article.find("ul.chips, nav.rel, .cta, aside.promo").remove();
  article.find("aside.note").each((_, el) => {
    const node = $(el);
    if (!node.text().includes("D-DAY")) return;
    let next = node.next();
    node.remove();
    while (next.length) {
      const current = next;
      next = current.next();
      current.remove();
    }
  });
  article.find("script, style, noscript").remove();
  article.find("figure.doc a").each((_, link) => {
    const node = $(link);
    const image = node.find("img").first();
    if (image.length) node.replaceWith(image);
  });
}

function dropYeongseonPromo($, article) {
  article.find("a[href]").each((_, link) => {
    const href = $(link).attr("href") || "";
    if (/bit\.ly\/4ceB2Xu|open\.kakao\.com|cafeptthumb/i.test(href)) $(link).remove();
  });
  article.find("img").each((_, image) => {
    if (/cafeptthumb/i.test(imageSrcOf(image, $))) $(image).remove();
  });
}

/** article.wrap만 남기고 홍보와 추적 값을 뺀다. */
export async function parseYeongseonHtml(html, options = {}) {
  const sourceUrl = stripTracking(options.sourceUrl || YEONGSEON_URL);
  const $ = cheerio.load(html);
  const article = $("article.wrap").first();
  if (!article.length) throw new Error("본문 영역을 찾지 못했습니다.");
  const title = collapse(article.find("h1").first().text()) || YEONGSEON_TITLE;
  cleanYeongseonArticle($, article);
  dropYeongseonPromo($, article);
  article.find("h1").first().remove();
  article.find("a[href]").each((_, link) => {
    const href = $(link).attr("href") || "";
    if (!href || href.startsWith("data:") || href.startsWith("mailto:")) return;
    $(link).attr("href", stripTracking(href, sourceUrl));
  });
  await mapImages($, article, sourceUrl, options.resolveImage);
  const markdown = finalizeMarkdown(
    [
      `# ${title}`,
      sourceQuote("신영선 자료", sourceUrl),
      createTurndown().turndown(article.html() || ""),
    ],
    sourceUrl
  );
  return { title, markdown };
}

/** 인스타 팔로우 블록을 빼고 기존 data URL 이미지는 유지한다. */
export async function parseStageshowHtml(html, options = {}) {
  const sourceUrl = stripTracking(options.sourceUrl || STAGESHOW_URL);
  const $ = cheerio.load(html);
  const page = $("div.page").first();
  if (!page.length) throw new Error("본문 영역을 찾지 못했습니다.");
  const title = collapse(page.find("h1").first().text()) || STAGESHOW_TITLE;
  page.find("h1").first().remove();
  page.find(".cta, script, style, noscript").remove();
  page.find("a[href*='instagram.com/ai.trend.kr']").remove();
  page.find("a[href]").each((_, link) => {
    const href = $(link).attr("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:")) {
      if (href.startsWith("#")) $(link).attr("href", stripTracking(href, sourceUrl));
      return;
    }
    if (href.startsWith("data:")) return;
    $(link).attr("href", stripTracking(href, sourceUrl));
  });
  await mapImages($, page, sourceUrl, options.resolveImage);
  const markdown = finalizeMarkdown(
    [
      `# ${title}`,
      sourceQuote("Stageshow", sourceUrl),
      createTurndown().turndown(page.html() || ""),
    ],
    sourceUrl
  );
  return { title, markdown };
}

function visibleText(value) {
  return String(value ?? "").replace(/data:image\/[a-z0-9.+-]+;base64,[a-z0-9+/=]+/gi, "");
}

function assertClean(spec, markdown, content) {
  const visible = `${visibleText(markdown)}\n${visibleText(content)}`;
  if (!hasNoExpiredUrl(visible)) throw new Error("만료 URL이 본문에 남아 있습니다.");
  if (visible.includes("source=copy_link")) {
    throw new Error("source=copy_link가 본문에 남아 있습니다.");
  }
  if (spec.key === "normali") {
    if (!markdown.includes("총 19개 템플릿")) throw new Error("상품 설명 문구가 없습니다.");
    for (const name of [...NORMALI_RELATED, "javascript:", "fbq(", "idx=20"]) {
      if (visible.includes(name)) throw new Error(`빼야 할 값이 남아 있습니다. ${name}`);
    }
    if (!markdown.includes("idx=6")) throw new Error("상품 번호가 없습니다.");
  }
  if (spec.key === "yeongseon") {
    if (!markdown.includes(GOOGLE_DOCS_URL)) throw new Error("가이드 문서 주소가 없습니다.");
    for (const part of [
      "open.kakao.com",
      "이어서 볼 것",
      "bit.ly/4ceB2Xu",
      "이메일로 받아",
      "D-DAY",
      "cafeptthumb",
    ]) {
      if (visible.includes(part)) throw new Error(`빼야 할 값이 남아 있습니다. ${part}`);
    }
  }
  if (spec.key === "stageshow") {
    if (!markdown.includes(STAGESHOW_COMMAND)) throw new Error("설치 명령이 없습니다.");
    if (!markdown.includes(STAGESHOW_BENJI) || !markdown.includes(STAGESHOW_REPO)) {
      throw new Error("제작자 링크가 없습니다.");
    }
    if (!markdown.includes(STAGESHOW_ALT_DEMO) || !markdown.includes(STAGESHOW_ALT_CHECK)) {
      throw new Error("이미지 설명이 없습니다.");
    }
    if (visible.includes("instagram.com/ai.trend.kr")) {
      throw new Error("인스타 팔로우 주소가 남아 있습니다.");
    }
  }
}

/** 아임웹 원본은 너비를 제한한 최적화 주소로 바꾼다. 이미 너비가 있으면 그대로 둔다. */
export function imwebDisplayUrl(url, width = 480) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "cdn.imweb.me" && parsed.hostname !== "cdn-optimized.imweb.me") {
      return url;
    }
    if (parsed.hostname === "cdn-optimized.imweb.me" && parsed.searchParams.has("w")) return url;
    parsed.hostname = "cdn-optimized.imweb.me";
    parsed.searchParams.set("w", String(width));
    return parsed.href;
  } catch {
    return url;
  }
}

function isAnimatedImage(bytes, header) {
  const type = String(header ?? "").toLowerCase();
  if (type.includes("gif") || type.includes("webp")) return true;
  if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return true;
  return Buffer.from(bytes.subarray(0, 4)).toString("ascii") === "RIFF";
}

/** 큰 정지 이미지를 화면 너비 jpeg로 줄인다. 움짤은 건드리지 않는다. */
function shrinkStillImage(bytes) {
  const dir = mkdtempSync(join(tmpdir(), "page-img-"));
  const input = join(dir, "in.bin");
  const output = join(dir, "out.jpg");
  try {
    writeFileSync(input, bytes);
    const result = spawnSync(
      "ffmpeg",
      [
        "-y",
        "-i",
        input,
        "-vf",
        "scale='min(800,iw)':-1",
        "-q:v",
        "12",
        "-frames:v",
        "1",
        "-update",
        "1",
        output,
      ],
      { stdio: "ignore" }
    );
    if (result.status !== 0 || !existsSync(output)) return null;
    const next = readFileSync(output);
    if (!next.length || next.length >= bytes.length) return null;
    return next;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: { "user-agent": "Mozilla/5.0", referer: redactUrl(url) },
  });
  if (!response.ok) throw new Error(`원문 HTTP ${response.status}. ${redactUrl(url)}`);
  return response.text();
}

async function fetchImageBytes(url, referer) {
  let lastStatus = 0;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const response = await fetch(url, {
        headers: { "user-agent": "Mozilla/5.0", referer: redactUrl(referer || url) },
      });
      lastStatus = response.status;
      if (response.ok) {
        return {
          bytes: new Uint8Array(await response.arrayBuffer()),
          header: response.headers.get("content-type"),
        };
      }
      if (response.status < 500 && response.status !== 429) break;
    } catch (error) {
      if (attempt === 2) throw error;
    }
    await pause(400 * (attempt + 1));
  }
  throw new Error(`이미지 HTTP ${lastStatus}. ${redactUrl(url)}`);
}

async function downloadImage(url, referer) {
  let target = imwebDisplayUrl(url, 480);
  let { bytes, header } = await fetchImageBytes(target, referer);
  if (bytes.length > DISPLAY_IMAGE_BYTES) {
    const narrower = imwebDisplayUrl(url, 320);
    if (narrower !== target) {
      const next = await fetchImageBytes(narrower, referer);
      if (next.bytes.length < bytes.length) {
        bytes = next.bytes;
        header = next.header;
      }
    }
  }
  if (bytes.length > DISPLAY_IMAGE_BYTES && !isAnimatedImage(bytes, header)) {
    const shrunk = shrinkStillImage(bytes);
    if (shrunk) {
      bytes = shrunk;
      header = "image/jpeg";
    }
  }
  return imageDataUrl(bytes, header);
}

async function buildTarget(spec) {
  const sourceUrl = stripTracking(spec.sourceUrl);
  const html = await fetchText(sourceUrl);
  const resolveImage = (url) => downloadImage(url, sourceUrl);
  const parsed =
    spec.key === "normali"
      ? await parseNormaliHtml(html, { sourceUrl, resolveImage })
      : spec.key === "yeongseon"
        ? await parseYeongseonHtml(html, { sourceUrl, resolveImage })
        : await parseStageshowHtml(html, { sourceUrl, resolveImage });
  if (parsed.title !== spec.title) throw new Error(`페이지 제목이 다릅니다. ${spec.key}`);
  return { ...parsed, sourceUrl };
}

function sqliteHasFindability(db) {
  const names = db
    .prepare("PRAGMA table_info(custom_pages)")
    .all()
    .map((column) => column.name);
  return ["tags", "source_url", "search_text", "is_favorite"].every((name) => names.includes(name));
}

function pageColumns(db) {
  return db
    .prepare("PRAGMA table_info(custom_pages)")
    .all()
    .map((column) => column.name);
}

function findLocalPage(db, title, markers) {
  const columns = pageColumns(db);
  const fields = ["id", "title", "content"];
  if (columns.includes("source_url")) fields.push("source_url");
  const select = fields.join(", ");
  const byTitle = db
    .prepare(`SELECT ${select} FROM custom_pages WHERE user_id = ? AND title = ?`)
    .get(LOCAL_USER, title);
  if (isDuplicateRow(byTitle, title, markers)) return byTitle;
  if (columns.includes("source_url")) {
    for (const marker of markers) {
      if (!marker) continue;
      const row = db
        .prepare(
          `SELECT ${select} FROM custom_pages WHERE user_id = ? AND source_url = ? LIMIT 1`
        )
        .get(LOCAL_USER, marker);
      if (isDuplicateRow(row, title, markers)) return row;
    }
  }
  return null;
}

function findabilityOf(libs, page) {
  const found = libs.preparePageFindability({
    title: page.title,
    content: page.content,
    existingSourceUrl: page.sourceUrl,
  });
  return {
    tags: JSON.stringify(found.tags ?? []),
    sourceUrl: found.sourceUrl || page.sourceUrl,
    searchText: found.searchText ?? "",
  };
}

function importLocal(page, markers, libs) {
  const db = new Database(resolve(root, "data/mymark.db"));
  const result = { pages: 0, pageSkips: 0, pageId: page.id };
  const existing = findLocalPage(db, page.title, markers);
  if (existing) {
    result.pageSkips += 1;
    result.pageId = existing.id;
    db.close();
    return result;
  }
  const found = findabilityOf(libs, page);
  if (sqliteHasFindability(db)) {
    db.prepare(
      `INSERT INTO custom_pages (
         id, user_id, title, content, tags, source_url, search_text, is_favorite, created_at, updated_at
       ) VALUES (?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
    ).run(
      page.id,
      LOCAL_USER,
      page.title,
      page.content,
      found.tags,
      found.sourceUrl,
      found.searchText,
      page.created_at,
      page.updated_at
    );
  } else {
    db.prepare(
      `INSERT INTO custom_pages (id, user_id, title, content, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(page.id, LOCAL_USER, page.title, page.content, page.created_at, page.updated_at);
  }
  result.pages += 1;
  db.close();
  return result;
}

async function findProductionPage(supabase, title, sourceUrl) {
  const byTitle = await supabase
    .from("custom_pages")
    .select("id, title")
    .eq("user_id", PROD_USER)
    .eq("title", title)
    .limit(1);
  if (byTitle.error) throw byTitle.error;
  if (byTitle.data?.[0]) return byTitle.data[0];
  if (!sourceUrl) return null;
  const bySource = await supabase
    .from("custom_pages")
    .select("id, title")
    .eq("user_id", PROD_USER)
    .eq("source_url", sourceUrl)
    .limit(1);
  if (bySource.error) {
    if (!/source_url/i.test(bySource.error.message)) throw bySource.error;
    return null;
  }
  return bySource.data?.[0] ?? null;
}

async function importProduction(page, libs) {
  for (const key of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"]) {
    if (!process.env[key]) throw new Error(`필수 환경변수 누락. ${key}`);
  }
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } }
  );
  const result = { pages: 0, pageSkips: 0, pageId: page.id };
  const existing = await findProductionPage(supabase, page.title, page.sourceUrl);
  if (existing) {
    result.pageSkips += 1;
    result.pageId = existing.id;
    return result;
  }
  const found = findabilityOf(libs, page);
  const row = {
    id: page.id,
    user_id: PROD_USER,
    title: page.title,
    content: page.content,
    tags: found.tags,
    source_url: found.sourceUrl,
    search_text: found.searchText,
    is_favorite: 0,
    created_at: page.created_at,
    updated_at: page.updated_at,
  };
  const inserted = await supabase.from("custom_pages").insert(row);
  if (inserted.error) {
    const missing =
      libs.isMissingPageFindabilityColumn(inserted.error.message) ||
      /(tags|source_url|search_text|is_favorite)/i.test(inserted.error.message);
    if (!missing) throw inserted.error;
    const retry = await supabase.from("custom_pages").insert({
      id: page.id,
      user_id: PROD_USER,
      title: page.title,
      content: page.content,
      created_at: page.created_at,
      updated_at: page.updated_at,
    });
    if (retry.error) throw retry.error;
  }
  result.pages += 1;
  return result;
}

function pageAction(result) {
  if (result.pages) return "insert";
  return "skip";
}

async function persist(spec, content, extra, libs) {
  const now = new Date().toISOString();
  const sourceUrl = stripTracking(spec.sourceUrl);
  const record = {
    id: randomUUID(),
    title: spec.title,
    content,
    sourceUrl,
    created_at: now,
    updated_at: now,
  };
  const local = importLocal(record, [sourceUrl], libs);
  record.id = local.pageId;
  let production;
  try {
    production = await importProduction(record, libs);
  } catch (error) {
    // 이번 실행에서 넣은 로컬 행만 지운다. 원래 있던 행은 남긴다.
    if (local.pages === 1) {
      const db = new Database(resolve(root, "data/mymark.db"));
      db.prepare("DELETE FROM custom_pages WHERE id = ? AND user_id = ?").run(record.id, LOCAL_USER);
      db.close();
    }
    throw error;
  }
  const pageId = production.pageId || local.pageId;
  return {
    ...extra,
    pageId,
    path: `/pages/${pageId}`,
    local: { action: pageAction(local), pages: local.pages, pageSkips: local.pageSkips },
    production: {
      action: pageAction(production),
      pages: production.pages,
      pageSkips: production.pageSkips,
    },
  };
}

async function savedOnBothSides(spec) {
  const sourceUrl = stripTracking(spec.sourceUrl);
  const db = new Database(resolve(root, "data/mymark.db"), { readonly: true });
  let local = null;
  try {
    local = findLocalPage(db, spec.title, [sourceUrl]);
  } finally {
    db.close();
  }
  for (const key of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"]) {
    if (!process.env[key]) throw new Error(`필수 환경변수 누락. ${key}`);
  }
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } }
  );
  const production = await findProductionPage(supabase, spec.title, sourceUrl);
  const decision = decideSave(local, production);
  if (decision === "insert") return null;
  return {
    key: spec.key,
    pageTitle: spec.title,
    pageId: local.id,
    path: `/pages/${local.id}`,
    local: { action: "skip", pages: 0, pageSkips: 1 },
    production: { action: "skip", pages: 0, pageSkips: 1 },
  };
}

async function importTarget(spec, checkOnly, libs) {
  const built = await buildTarget(spec);
  const content = JSON.stringify(libs.markdownToTiptapDoc(built.markdown));
  const stats = documentStats(content);
  assertClean(spec, built.markdown, content);
  if (stats.images !== spec.images) throw new Error(`이미지 수가 다릅니다. ${spec.key}`);
  if (stats.attachments !== spec.attachments) throw new Error(`첨부 수가 다릅니다. ${spec.key}`);
  const limit = editorLimitNote(content);
  const extra = {
    key: spec.key,
    pageTitle: built.title,
    images: stats.images,
    attachments: stats.attachments,
    links: stats.links,
    codes: stats.codes,
    tables: stats.tables,
    bytes: limit.bytes,
    overEditorLimit: limit.overEditorLimit,
    hash: createHash("sha256").update(content).digest("hex"),
  };
  if (checkOnly) return extra;
  return persist(spec, content, extra, libs);
}

function emit(value) {
  const output = JSON.stringify(value, null, 2);
  assertLogSafe(output);
  console.log(output);
}

async function main() {
  const checkOnly = process.argv.includes("--check");
  const libs = loadLibs();
  const results = [];
  for (const target of TARGETS) {
    if (!checkOnly) {
      const saved = await savedOnBothSides(target);
      if (saved) {
        results.push(saved);
        continue;
      }
    }
    results.push(await importTarget(target, checkOnly, libs));
  }
  if (checkOnly) {
    emit({ results });
    return;
  }
  const summary = {
    local: { pages: 0, pageSkips: 0 },
    production: { pages: 0, pageSkips: 0 },
    results,
  };
  for (const item of results) {
    summary.local.pages += item.local?.pages ?? 0;
    summary.local.pageSkips += item.local?.pageSkips ?? 0;
    summary.production.pages += item.production?.pages ?? 0;
    summary.production.pageSkips += item.production?.pageSkips ?? 0;
  }
  emit(summary);
}

const isDirect = process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1]);
if (isDirect) await main();
