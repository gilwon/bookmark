// 김스듴 가이드 전체 목록과 검색·분류·정렬의 동작을 검증한다.
import assert from "node:assert/strict";
import test from "node:test";
import { getSdkGuideBody } from "../src/lib/sdk-guide-body";
import { filterSdkGuides, getSdkGuide, listSdkGuides, SDK_GUIDES_SOURCE } from "../src/lib/sdk-guides";

const FORBIDDEN_BODY_SNIPPETS = [
  "지금 다 못 읽겠다면",
  "개인정보 수집",
  "이메일 알림 받기",
  "FOR TEAMS",
  "도입 상담 요청",
  "챌린지 오픈 알림",
  "https://sdk-kim-builds.com/privacy",
  "utm_source",
  "fbclid",
];

test("저장한 가이드 136건은 고유한 출처와 유효한 메타데이터를 가진다", () => {
  const guides = listSdkGuides();
  assert.equal(guides.length, 136);
  assert.equal(new Set(guides.map((guide) => guide.slug)).size, guides.length);
  assert.equal(new Set(guides.map((guide) => guide.sourceUrl)).size, guides.length);
  for (const guide of guides) {
    assert.ok(guide.title && guide.category);
    assert.equal(typeof guide.tool, "string");
    assert.ok(guide.tags.length > 0);
    assert.ok(Number.isFinite(Date.parse(guide.publishedAt)));
    assert.equal(guide.sourceUrl, `${SDK_GUIDES_SOURCE}${guide.slug}/`);
    assert.deepEqual(Object.keys(guide).sort(), ["category", "publishedAt", "slug", "sourceUrl", "tags", "title", "tool"]);
    assert.equal(getSdkGuide(guide.slug)?.title, guide.title);
  }
  assert.equal(getSdkGuide("does-not-exist"), undefined);
});

test("제목과 태그는 대소문자·공백을 무시해 검색하고 빈 검색어는 전체를 반환한다", () => {
  const guides = listSdkGuides();
  const guide = guides[0];
  assert.ok(filterSdkGuides(guides, { query: guide.title.toUpperCase().replace(/\s/gu, "   ") }).some((item) => item.slug === guide.slug));
  assert.ok(filterSdkGuides(guides, { query: guide.tags[0].toUpperCase() }).some((item) => item.slug === guide.slug));
  assert.equal(filterSdkGuides(guides, { query: "   " }).length, guides.length);
  assert.equal(filterSdkGuides(guides, { query: "존재하지않는가이드제목123456789" }).length, 0);
});

test("카테고리와 도구와 검색어를 함께 적용하고 원본 목록을 바꾸지 않는다", () => {
  const guides = listSdkGuides();
  const before = structuredClone(guides);
  const guide = guides[0];
  const results = filterSdkGuides(guides, { category: guide.category, tool: guide.tool, query: guide.title });
  assert.deepEqual(results.map((item) => item.slug), [guide.slug]);
  assert.equal(filterSdkGuides(guides, { category: "없는 분류" }).length, 0);
  assert.equal(filterSdkGuides(guides, { tool: "없는 도구" }).length, 0);
  assert.deepEqual(guides, before);
});

test("최신순과 오래된순은 발행일을 기준으로 전체 목록을 정렬한다", () => {
  const guides = listSdkGuides();
  const before = structuredClone(guides);
  const newest = filterSdkGuides(guides);
  const oldest = filterSdkGuides(guides, { sort: "oldest" });
  for (let i = 1; i < guides.length; i++) {
    assert.ok(Date.parse(newest[i - 1].publishedAt) >= Date.parse(newest[i].publishedAt));
    assert.ok(Date.parse(oldest[i - 1].publishedAt) <= Date.parse(oldest[i].publishedAt));
  }
  assert.deepEqual(guides, before);
  assert.notEqual(listSdkGuides(), listSdkGuides());
});

test("가이드 본문은 200자 이상이고 장식 문구가 없다", () => {
  const guides = listSdkGuides();
  for (const guide of guides) {
    const body = getSdkGuideBody(guide.slug);
    assert.equal(typeof body, "string", guide.slug);
    assert.ok(body && body.length >= 200, guide.slug);
    for (const phrase of FORBIDDEN_BODY_SNIPPETS) {
      assert.equal(body?.includes(phrase), false, `${guide.slug} ${phrase}`);
    }
  }
});

test("신규 및 기존 가이드의 원문 제목과 본문 문장을 읽을 수 있다", () => {
  const guides = listSdkGuides();
  assert.equal(guides[0]?.slug, "skillspector-skill-security-check");
  assert.equal(guides[1]?.slug, "daily-ai-approval-routine");
  assert.deepEqual(guides.slice(2, 12).map((guide) => guide.slug), [
    "claude-video-skills-5",
    "claude-trial-reels-auto-publish",
    "claude-code-plugins-30-links",
    "founder-skill-ai-buyer-panel",
    "ebs-ai-isop-free-ai-guide",
    "claude-code-best-practices-3-settings",
    "fake-profit-proof-checklist",
    "unslop-claude-design-skill",
    "openjarvis-free-morning-jarvis",
    "agent-maintenance-manual-template",
  ]);
  assert.deepEqual(guides.slice(13, 19).map((guide) => guide.slug), [
    "ai-writing-proof-version-history",
    "craft-anything-clone-any-app",
    "chrome-devtools-mcp-claude-eyes",
    "app-store-compliance-pre-submit-check",
    "github-code-recap-2026",
    "minimind-600won-own-gpt",
  ]);
  assert.equal(guides[33]?.slug, "claude-code-beginner-roadmap");
  assert.equal(guides[34]?.slug, "prompt-pyramid-4-steps-template");
  assert.equal(guides[77]?.slug, "apple-design-claude-skill");
  assert.equal(guides[78]?.slug, "text-to-cad-design-by-talking");
  assert.equal(getSdkGuide("app-store-compliance-pre-submit-check")?.title, "앱스토어 제출 전 검사 — 리젝 사유 미리 잡고 클로드로 고치기");
  assert.equal(getSdkGuideBody("app-store-compliance-pre-submit-check")?.includes("출시 순서 정리"), true);
  assert.equal(getSdkGuide("daily-ai-approval-routine")?.title, "AI 자동화, 매일 점검하는 판단 순서 5단계");
  assert.equal(getSdkGuideBody("daily-ai-approval-routine")?.includes("577건"), true);
  assert.equal(
    getSdkGuide("ppt-master-editable-ppt-from-documents")?.title,
    "문서 넣으면 고칠 수 있는 PPT가 나온다 — 무료 도구 PPT Master"
  );
  assert.equal(
    getSdkGuide("vibe-coding-app-security-audit")?.title,
    "바이브코딩으로 만든 앱, 출시 전에 보안 점검하는 법 — 클라우드플레어 무료 스킬"
  );
  assert.equal(getSdkGuideBody("ppt-master-editable-ppt-from-documents")?.includes("PPT Master"), true);
  assert.equal(getSdkGuideBody("vibe-coding-app-security-audit")?.includes("45%"), true);
  assert.equal(getSdkGuide("prompt-pyramid-4-steps-template")?.title, "프롬프트 피라미드 4단계 — 복사해서 쓰는 템플릿");
  assert.equal(getSdkGuide("chatgpt-free-scheduled-tasks-morning-briefing")?.title, "무료 ChatGPT에 매일 시킬 자동화 3개: 아침 브리핑 복붙 문장과 알림 끄는 법");
  assert.equal(getSdkGuide("naver-news-api-claude-morning-briefing")?.title, "네이버 뉴스 검색 API + 클로드로 매일 아침 세 줄 뉴스 브리핑 만들기");
  assert.equal(getSdkGuide("ai-engineering-from-scratch-claude-tutor")?.publishedAt, "2026-11-03T00:00:00.000Z");
  assert.equal(getSdkGuideBody("ai-engineering-from-scratch-claude-tutor")?.includes("76,179"), true);
});

test("MCP 가이드 본문은 핵심 문구와 코드 펜스 3개를 가지고 없는 슬러그는 undefined다", () => {
  const body = getSdkGuideBody("mcp-vs-api-docs-claude-code");
  assert.ok(body);
  assert.equal(body.includes("7.4배"), true);
  assert.equal(body.includes("claude mcp list"), true);
  assert.equal(body.includes("https://www.anthropic.com/research/code-execution-with-mcp"), true);
  assert.equal(body.includes("android-tv-ads-cleanup"), false);
  assert.equal((body.match(/```/g) ?? []).length / 2, 3);
  assert.equal(getSdkGuideBody("does-not-exist"), undefined);
});
