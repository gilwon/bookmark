// 제목 없는 카피 백필 대상과 스킵 규칙을 네트워크 없이 검증한다
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  TARGETS,
  nextPatch,
  tagsAreEmpty,
} from "../scripts/backfill-copy-titles-tags.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SCRIPT_PATH = resolve(root, "scripts/backfill-copy-titles-tags.mjs");

test("스크립트 첫 줄은 한글 역할 주석이다", () => {
  const source = readFileSync(SCRIPT_PATH, "utf8");
  assert.equal(
    source.split("\n")[0],
    "// 제목 없는 카피에 본문 기준 제목과 태그를 채운다"
  );
});

test("대상 168건은 id가 겹치지 않고 태그는 2~3개다", () => {
  assert.equal(TARGETS.length, 168);
  const ids = TARGETS.map((item) => item.id);
  assert.equal(new Set(ids).size, 168);
  for (const item of TARGETS) {
    assert.equal(item.id.length, 36);
    assert.ok(item.title.trim().length > 0, item.id);
    assert.equal(item.title.endsWith(":"), false, item.title);
    assert.match(item.title, /[가-힣]/);
    assert.equal(/^\d+[./]/.test(item.title), false, item.title);
    assert.equal(item.title.startsWith("—"), false, item.title);
    assert.ok(item.tags.length >= 2 && item.tags.length <= 3, item.title);
    assert.ok(item.phrase.length > 4, item.id);
  }
});

test("태그가 이미 있으면 덮어쓰지 않는다", () => {
  const target = TARGETS[0];
  assert.equal(tagsAreEmpty("[]"), true);
  assert.equal(tagsAreEmpty("null"), true);
  assert.equal(tagsAreEmpty([]), true);
  assert.equal(tagsAreEmpty("[\"툴\"]"), false);
  assert.deepEqual(
    nextPatch(null, target),
    { action: "missing" }
  );
  assert.equal(
    nextPatch({ body: "다른 본문", tags: "[]" }, target).action,
    "mismatch"
  );
  assert.equal(
    nextPatch(
      { body: `앞 ${target.phrase} 뒤`, tags: "[\"툴\"]" },
      target
    ).action,
    "skip"
  );
  const update = nextPatch(
    { body: `앞 ${target.phrase} 뒤`, tags: "[]" },
    target
  );
  assert.equal(update.action, "update");
  assert.equal(update.title, target.title);
  assert.equal(update.tags, JSON.stringify(target.tags));
});

test("본문 첫 줄이 제목이던 신규 4건의 제목과 태그를 정한다", () => {
  const expected = {
    "a513f878-83bd-4152-bc52-64853748bfcb": {
      title: "비개발자용 사이트 중간 점검 체크리스트",
      tags: ["SEO", "설정"],
    },
    "ed6d8d3c-ab67-43da-83cd-fab88c9f5cc0": {
      title: "플러터 앱 출시 자동화 프롬프트 4개",
      tags: ["프롬프트", "자동화"],
    },
    "2079628e-74c3-4039-b0d9-0df50a9a7e1f": {
      title: "인형집 스킨케어 캐릭터 3D 웹앱 프롬프트",
      tags: ["프롬프트", "디자인"],
    },
    "03786b49-e66b-4b40-a22b-3cc44eaa38e8": {
      title: "항공권 최저가 잡는 ChatGPT 프롬프트 5개",
      tags: ["GPT", "프롬프트"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 4);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 신규 7건의 제목과 태그를 정한다", () => {
  const expected = {
    "6bf20b16-892b-416e-ab39-07fcd28ac5f6": {
      title: "검색 상위 블로그 만드는 ChatGPT 질문 7개",
      tags: ["블로그", "SEO", "GPT"],
    },
    "94b84130-2832-4246-93e0-4600c9db2c2e": {
      title: "코덱스 주간 한도를 맥 메뉴바에 띄우기",
      tags: ["코덱스", "아스트라"],
    },
    "fd8d9dd4-119d-4700-bc64-b0e699d33a14": {
      title: "종목 분석 ChatGPT 프롬프트 7개",
      tags: ["금융", "프롬프트"],
    },
    "589845c8-103f-42a5-bd64-920430947ffc": {
      title: "클로드 워크플로 사령탑 설정",
      tags: ["클로드", "설정"],
    },
    "2af6a590-0f85-43c1-bef1-3972a913fa58": {
      title: "영어 학습 서비스 만드는 프롬프트 4개",
      tags: ["프롬프트", "자동화"],
    },
    "6302b64b-cb3e-4f70-ac94-7930fb8a1cb9": {
      title: "여러 에이전트에 팀 표준을 맞추는 teamai-cli",
      tags: ["툴", "에이전트"],
    },
    "2c9725c2-b4cd-49cc-8ee0-2ca57fbf080d": {
      title: "슬래시 명령어 20개",
      tags: ["프롬프트", "설정"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 7);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 신규 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "a76f91d8-bff2-4fc3-8b1c-a3fed3e0e1f2": {
      title: "클로드 디자인할 때 볼 레퍼런스 3곳",
      tags: ["클로드", "디자인", "레퍼런스"],
    },
    "02991010-ffb5-4326-92e7-019b4346a874": {
      title: "PRD부터 아스트라 구현까지 프롬프트 6개",
      tags: ["아스트라", "프롬프트"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 신규 6건의 제목과 태그를 정한다", () => {
  const expected = {
    "4fb88054-562c-40bd-83f5-70d71d449187": {
      title: "아스트라 콘티와 Gemini Omni로 영상 만들기",
      tags: ["아스트라", "프롬프트"],
    },
    "3dc11988-4a90-4861-89c7-26211a62f929": {
      title: "Appllama MCP로 칼로리 추적 앱 만들기",
      tags: ["MCP", "디자인", "프롬프트"],
    },
    "096ca6b0-a2f7-432b-8b9a-114bc208cf99": {
      title: "바이브코딩 앱 UI 참고 사이트 4곳",
      tags: ["디자인", "레퍼런스"],
    },
    "7a563e6c-26fd-40f3-83b9-09ed5194a988": {
      title: "코딩 에이전트에 6단계를 심는 agent-skills",
      tags: ["스킬", "에이전트"],
    },
    "068143ac-747d-4941-9fbe-93b2cb6c7649": {
      title: "면접 준비 회사 분석 프롬프트 6개",
      tags: ["프롬프트", "학습"],
    },
    "37ce3e8f-5fcf-4d79-9d29-b84f14a0eb7a": {
      title: "웹사이트 배포 전 확인 체크리스트",
      tags: ["SEO", "설정"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 6);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 신규 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "eeb94cc1-5567-4c45-b937-ecf135514c28": {
      title: "그록봇으로 돈 버는 프롬프트 30개",
      tags: ["그록", "프롬프트"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("그록봇 팁 목록 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "0c8bacb8-69b2-48dc-9c1e-67d3c9dd641e": {
      title: "그록봇을 제대로 쓰는 팁 20개",
      tags: ["그록", "설정"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 신규 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "d6a587a3-064a-4437-8aef-44b55f6d55fe": {
      title: "코드를 제대로 뽑는 지시 3가지",
      tags: ["프롬프트", "설정"],
    },
    "d4f1ccd0-64c4-4a07-930c-067a8f1e56f1": {
      title: "Jev와 그록봇을 7분에 붙이는 셋업",
      tags: ["그록", "에이전트"],
    },
    "8f56a901-ce0b-423e-ba13-6ad7e4db369f": {
      title: "앱 배포 전 보안 체크리스트",
      tags: ["보안", "설정"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
  }
});

test("본문 첫 줄이 제목이던 json-render 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "76b9e0da-c327-4a68-9e1f-bdb95766a073": {
      title: "바이브 코더가 json-render에 열광하는 이유 4가지",
      tags: ["디자인", "툴"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.equal(item.title.endsWith(":"), false);
    assert.notEqual(
      item.title,
      "바이브 코더들이 json-render에 열광하는 4가지 이유:"
    );
  }
});

test("포폴 특징과 pdfcn 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "9fd6c617-d172-4c53-b4fc-d5610a9aa76b": {
      title: "올해 본 네카라쿠배 합격 포트폴리오 특징 10가지",
      tags: ["디자인", "학습"],
    },
    "35077dec-bdb4-4654-9213-93a6a90bc808": {
      title: "shadcn pdfcn이 PDF 생성을 바꾼 이유 5가지",
      tags: ["디자인", "툴"],
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.equal(item.title.endsWith(":"), false);
  }
});

test("점성술·Opus 지시·템플릿 4건의 제목과 태그를 정한다", () => {
  const expected = {
    "a6e91369-0610-4ddc-9f0b-fc8136e5d6d9": {
      title: "점성술 개인 분석 프롬프트 7개",
      tags: ["프롬프트", "학습"],
      raw: "1. 내 운세 분석 시작하기",
    },
    "ab1da4be-169d-4d16-8f4a-b7d60abd0a63": {
      title: "Opus 5.5 지시 정리 프롬프트",
      tags: ["클로드", "프롬프트"],
      raw: "Claude Coders: 이 Opus 5.5 지시 정리 프롬프트를 *지금* 실행하세요.",
    },
    "3b155af0-b3e5-4f1c-9b11-20cf4358f6d3": {
      title: "Claude Code 템플릿 라이브러리가 필수인 이유 4가지",
      tags: ["클로드", "툴"],
      raw: "Claude Code 템플릿 라이브러리(aitmpl.com)가 필수인 이유:",
    },
    "60fe3729-e84d-41a1-a091-4b4d68e21423": {
      title: "Opus 5.5 지침을 점검하고 반영하는 4단계",
      tags: ["클로드", "설정"],
      raw: "① 전역부터 점검하세요.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 4);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 Opus 토큰 절약 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "9f13cc5b-b622-4a7c-a6b0-954ae53463b1"
  );
  assert.ok(item);
  assert.equal(item.title, "Opus 5.5 토큰 낭비를 줄이는 4단계");
  assert.deepEqual(item.tags, ["클로드", "설정"]);
  assert.equal(item.title.endsWith(":"), false);
  assert.notEqual(
    item.title,
    "Opus 5.5가 토큰을 낭비하지 않도록 하려면 다음 4단계를 따르세요:"
  );
});

test("오늘 추가된 Fable 어드바이저 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "7ae9b357-e2c2-4370-ac11-a4f2292c7ee5"
  );
  assert.ok(item);
  assert.equal(item.title, "Fable을 Opus 5.5 어드바이저로 두는 설정");
  assert.deepEqual(item.tags, ["클로드", "설정"]);
  assert.equal(item.title.endsWith(":"), false);
  assert.equal(/^\d+[./]/.test(item.title), false);
});

test("오늘 추가된 카피 6건의 제목과 태그를 정한다", () => {
  const expected = {
    "8aef3817-fe9f-4c1d-a542-78dd99c6b0d6": {
      title: "블로그 광고 수익 구조를 만드는 질문 7개",
      tags: ["블로그", "프롬프트"],
      raw: "1/ 고단가 키워드부터 뽑기",
    },
    "c89c87f9-fd49-45c0-a657-f93b578e86b2": {
      title: "Aside로 글을 시간마다 올리게 하는 셋업",
      tags: ["자동화", "설정"],
      raw: "1. Claude나 chatgpt나 gemini 구독",
    },
    "576fd63e-3f84-4d0b-843f-cf3a2bf06b4f": {
      title: "클로드 코드 상태 표시줄 디자인 프롬프트 5종",
      tags: ["클로드", "디자인"],
      raw: "클로드코드 쓰시는 분들!! 제가 예전부터 많이 썼었던..",
    },
    "6eb902b1-5269-4ff2-a25b-8e59142aeac8": {
      title: "속도 제한 뒤에도 클로드를 쓰는 low-priority",
      tags: ["클로드", "설정"],
      raw: "속도 제한에 도달한 후에도 Claude를 사용할 수 있습니다.",
    },
    "76372086-a6a2-43a7-a444-24fe6a0590a5": {
      title: "바이브코딩에 쓰는 클로드 코드 명령어 정리",
      tags: ["클로드", "설정"],
      raw: "[클로드 Opus 5.5 출시기념]",
    },
    "8c10b2b4-c0e3-4b01-b63e-f916a03447e9": {
      title: "Opus 5.5로 UI 모션을 코드로 만드는 프롬프트",
      tags: ["클로드", "디자인"],
      raw: "opus 5.5는 모션 디자인에서 정말 미쳤어",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 6);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 검색·감사·출시 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "52dff1ba-6e9e-407a-bfde-86281e0c5279": {
      title: "검색 비교에서 Typesense가 OpenSearch를 앞섰다",
      tags: ["툴", "후기"],
      raw: "바이브코딩하다 검색 기능을 넣으면, 생각보다 일이 커집니다.",
    },
    "7bfc97c1-3c1c-491e-8716-813803a5d75c": {
      title: "낡은 지시를 씻는 prompt-audit",
      tags: ["클로드", "프롬프트"],
      raw: "・세션 내에서 /doctor prompt-audit(또는 /checkup prompt-audit)를 실행하기만 하면, CLAUDE.md나 skills, agents 내의 세대 지연된 프롬프트(과도한 검증 지시나 불필요한 스텝 바이 스텝 지정 등)를 통째로 감사",
    },
    "e73d3a38-144c-4842-a75e-5bc3ddd07526": {
      title: "출시 전 바이브코딩 사이트를 고치는 말 20가지",
      tags: ["클로드", "설정"],
      raw: "Claude에게 당신의 vibecoded 웹사이트를 수정해달라고 말할 20가지 사항.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
    assert.equal(item.title.endsWith(":"), false);
  }
});

test("오늘 추가된 Ollaya 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "a19ad09f-57b9-4dd2-a934-e8e6a50e9763"
  );
  assert.ok(item);
  assert.equal(item.title, "로컬 의사결정 모델 Ollaya가 가벼운 이유 5가지");
  assert.deepEqual(item.tags, ["툴", "에이전트"]);
  assert.equal(item.title.endsWith(":"), false);
  assert.notEqual(
    item.title,
    "해커뉴스에서 난리 난 'Ollaya(ollaya.dev)'가 역대급인 이유:"
  );
});

test("어제·오늘 추가된 블로그·대시보드·Muse 4건의 제목과 태그를 정한다", () => {
  const expected = {
    "737967b0-c4de-48cc-a5a9-7813a8f234fe": {
      title: "애드센스 글을 검색용으로 잡는 프롬프트 5개",
      tags: ["블로그", "프롬프트"],
      raw: "AI에 붙여넣으면",
    },
    "75b8cd5a-4a98-4e0a-836f-6761a5a9eb7f": {
      title: "긴 작업 전에 HTML 진행 대시보드를 붙이는 설정",
      tags: ["클로드", "에이전트"],
      raw: "Opus 5.5가 긴 작업을 독립적으로 실행할 때마다, 먼저 이렇게 빠른 𝗛𝗧𝗠𝗟 𝗱𝗮𝘀𝗵𝗯𝗼𝗮𝗿𝗱를 vibe-code 하도록 하세요.",
    },
    "84f52d99-1e8d-4c72-bf31-99c42add84e0": {
      title: "노션 키워드를 네이버 초안으로 보내는 Muse 6단계",
      tags: ["블로그", "자동화"],
      raw: "노션에 적어둔 키워드를",
    },
    "73f7923b-49bb-464f-853b-65748dddb6c0": {
      title: "Muse 전담 비서 프롬프트 12개",
      tags: ["프롬프트", "에이전트"],
      raw: "Muse에 이 프롬프트를 넣으면",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 4);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
    assert.equal(item.title.endsWith(":"), false);
  }
});

test("오늘 추가된 OpenMuse 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "849a36c8-f5c5-4199-899a-cb4269b9e6b7"
  );
  assert.ok(item);
  assert.equal(item.title, "서버에 올려 쓰는 오픈소스 비서 OpenMuse");
  assert.deepEqual(item.tags, ["에이전트", "툴"]);
  assert.notEqual(
    item.title,
    "직접 서버에 설치해 사용하는 오픈소스 개인 AI 비서 OpenMuse가 공개됐습니다."
  );
});

test("오늘 추가된 사주 사이트 프롬프트 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "d3cf2f44-fcc3-4704-a48e-01f1bb0d73b8"
  );
  assert.ok(item);
  assert.equal(item.title, "사주 사이트를 만들어 결제까지 붙이는 프롬프트 6개");
  assert.deepEqual(item.tags, ["프롬프트", "SEO", "세일즈"]);
  assert.equal(/^\d+[./]/.test(item.title), false);
  assert.notEqual(item.title, "1. 사주 만세력 엔진 빌드 및 원페이지 서비스 제작");
});

test("오늘 추가된 Fable 5.1 어드바이저 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "a29207d4-9d94-493e-8c59-8174618a6391"
  );
  assert.ok(item);
  assert.equal(item.title, "Fable 5.1을 Opus 5.5 어드바이저로 두는 설정");
  assert.deepEqual(item.tags, ["클로드", "설정"]);
  assert.equal(item.title.endsWith(":"), false);
  assert.notEqual(
    item.title,
    "Claude 코드 팁: Opus 5.5가 주 모델이 되면, Fable 5.1을 유휴 상태로 두지 마세요."
  );
});

test("오늘 추가된 Mods·페이퍼컷·Fincept 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "6d7def0f-1cd7-4b82-8dad-ee49fe64cadb": {
      title: "Claude Mods와 커밋 전 verify가 들어온 변경 4가지",
      tags: ["클로드", "설정"],
      raw: "Claude Code가 드디어 플러그인으로 내부 동작까지 손대는 Claude Mods를 열었습니다.",
    },
    "5e8d1cb6-dadc-417f-952b-bf9f139e0b42": {
      title: "디저트 카페 메뉴용 페이퍼컷 일러스트 프롬프트",
      tags: ["디자인", "프롬프트"],
      raw: "Layered paper-cut illustration of [디저트 카페 메뉴]",
    },
    "9cac5c52-ddce-4384-8537-43c248a5e160": {
      title: "초보자가 Fincept Terminal을 설치하는 안내 프롬프트",
      tags: ["프롬프트", "설정"],
      raw: "아래는 프롬프트입니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.equal(item.title.includes(expected[item.id].raw), false);
  }
});

test("어제·오늘 추가된 지침·모델·수익 7건의 제목과 태그를 정한다", () => {
  const expected = {
    "130c355c-cdf8-4b7f-96c4-5e9588b11e9c": {
      title: "팀에서 AGENTS.md를 관리하는 규칙 5가지",
      tags: ["에이전트", "설정"],
      raw: "IT대기업에서 http://AGENTS.md 관리하는 규칙 5가지",
    },
    "2cd8de9f-acae-4277-b9d9-849bf585a34f": {
      title: "Sonnet 5.5에게 잡일을 맡기고 Fable을 두는 설정",
      tags: ["클로드", "설정"],
      raw: "Claude Code에 대한 Anthropic의 공식 팁: Sonnet 5.5가 할 수 있는 작업에 Opus 5.5를 낭비하지 마세요. Fable 5.1이 유휴 상태로 있는 동안",
    },
    "3fbd6361-45cf-4bfe-aa7e-3ba1a03bef3b": {
      title: "놓친 정보를 짚는 You should Know 플러그인",
      tags: ["클로드", "설정"],
      raw: "Claude Code에 새로운 플러그인을 추가합니다: You should Know.",
    },
    "ee12a5b6-02b5-44e3-a48c-35463bb47bbb": {
      title: "모델 출력을 글보다 영상으로 받는 팁",
      tags: ["프롬프트", "학습"],
      raw: "우리는 언어 모델의 출력을 이해하려고 훨씬 더 많은 시간을 할애하게 될 것입니다. 몇 가지 생각, 팁 & 트릭:",
    },
    "14668855-5943-43b4-99e7-a08957ede788": {
      title: "NotebookLM으로 문서를 읽고 토큰을 아끼는 연결",
      tags: ["클로드", "MCP"],
      raw: "🚨 이제 Claude Code는 단 한 토큰도 소비하지 않고 전체 문서를 읽을 수 있습니다.",
    },
    "00d65258-09e8-4a76-b952-0709ccc64011": {
      title: "LLM 글을 통제 언어와 영상으로 받는 팁",
      tags: ["프롬프트", "학습"],
      raw: "바이브코딩 창시자가 추천하는 LLM 결과물 꿀팁",
    },
    "6b46b2b7-7b0e-4ead-8f46-14aa05f31fcf": {
      title: "Aside로 뉴스 글을 쓰고 쇼핑을 붙이는 순서",
      tags: ["블로그", "자동화"],
      raw: "뭐라도 하는법",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 7);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
    assert.equal(item.title.endsWith(":"), false);
  }
});

test("오늘 추가된 Opus 70시간 운영 팁 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "9dc09107-fde6-4349-b4b2-9f7f7fb277ba"
  );
  assert.ok(item);
  assert.equal(item.title, "Opus 5.5를 70시간 쓴 운영 팁");
  assert.deepEqual(item.tags, ["클로드", "설정"]);
  assert.equal(item.title.endsWith(":"), false);
  assert.notEqual(
    item.title,
    "Claude Code 안에서 Opus 5.5와 함께 70시간 이상을 보냈습니다... 여기 이걸 최대한 활용하는 방법이 있어요:"
  );
});

test("오늘 추가된 세션·OptMem·스킬 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "1d4776fd-b9de-4ad1-bedd-c7eff1dc3f08": {
      title: "클로드 코드 세션끼리 메시지를 받는 설정",
      tags: ["클로드", "설정"],
      raw: "클로드 코드 세션끼리 서로 대화가 되는 거 오늘 처음 알았다;;",
    },
    "744832ba-2dba-4bd1-b0ec-322c2230b277": {
      title: "클로드에 OptMem 기억을 붙일 때 주의할 4가지",
      tags: ["클로드", "설정"],
      raw: "Claude Code·Codex에 영구 기억을 붙이는 OptMem, 써보기 전에 알아둘 4가지.",
    },
    "b88bcf3d-18ba-4d71-a561-0acb6eac234c": {
      title: "깃허브 스타 순 클로드 코드 스킬 모음",
      tags: ["클로드", "스킬"],
      raw: "클로드 코드 스킬,",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
    assert.equal(item.title.endsWith(":"), false);
  }
});

test("오늘 추가된 모델 분담·리뷰·Inbox 5건의 제목과 태그를 정한다", () => {
  const expected = {
    "e6a8525c-8cb0-4efa-b973-b593830dfecc": {
      title: "Sonnet·Haiku·Opus를 나눠 쓰는 클로드 시작",
      tags: ["클로드", "설정"],
      raw: "Anthropic이 Claude Code를 활용한 최고의 팁 중 하나를 방금 공유했습니다.",
    },
    "849a8cdd-c8fe-422a-b647-9e7d7be192a7": {
      title: "Codex Auto-review를 켜기 전에 볼 숫자 3개",
      tags: ["코덱스", "설정"],
      raw: "Codex Auto-review가 무료가 되자 다들 \"승인 지옥 끝났다\"며 켜고 있습니다.",
    },
    "ac5ec223-71ff-48a0-bfe5-8bc517712337": {
      title: "세션의 미해결 항목을 모으는 Inbox 모드",
      tags: ["클로드", "설정"],
      raw: "Inbox라는 이름의 Claude 코드 모드를 만들었습니다. 이 모드는 세션 중에 발생하는 모든 미해결 질문, 작업, 발견 사항을 수집하고 정리하여 쉽게 처리할 수 있도록 합니다.",
    },
    "f77275bb-83bf-4be1-9b66-ed46b4edf6c5": {
      title: "Haiku 5.5 autocompact를 100K로 두는 설정",
      tags: ["클로드", "설정"],
      raw: "API 과금에 가입되어 있다면, Haiku 5.5의 autocompact 창을 100K로 설정하여 더 저렴한 토큰 가격 등급을 유지할 수 있습니다! 모델별로 저장되므로 이 설정은 Haiku(하위 에이전트 포함)에만 적용됩니다.",
    },
    "7ceb3da0-bedb-4b02-91f5-25ad210374ca": {
      title: "여러 에이전트 스킬을 한곳에서 나누는 Skills Manager",
      tags: ["스킬", "설정"],
      raw: "코딩 에이전트를 여러 개 굴리는 사람이 챙겨둘 스킬 관리 기능 4가지.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 5);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 메일·모션·effort 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "013bc2b8-b7b0-4b3c-b331-f0190726242e": {
      title: "Cloudflare에 도메인 메일함을 세우는 Mailflare",
      tags: ["툴", "설정"],
      raw: "도메인 메일함 하나 쓰려고 사용자마다 매달 구독료 내는 게 부담이었다면, 내 Cloudflare 계정에 직접 세우는 방법이 있습니다.",
    },
    "f90ccc42-239e-47db-bf37-07991b020764": {
      title: "Opus 5.5로 모션을 코드로 만드는 스킬 20개",
      tags: ["클로드", "스킬"],
      raw: "🔥 Opus 5.5와 Claude Code에서 활용하는 모션 스킬",
    },
    "ab58cb48-73c9-4b74-81ea-297a82afec23": {
      title: "서브에이전트 effort를 맡길 때마다 정하는 설정",
      tags: ["클로드", "설정"],
      raw: "클로드코드 소소한? 팁? 하나 공유드립니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 가게 검색 스킬 1건의 제목과 태그를 정한다", () => {
  const item = TARGETS.find(
    (row) => row.id === "899c4bbe-8346-4e16-b9de-67ee838327bc"
  );
  assert.ok(item);
  assert.equal(item.title, "가게 사이트 검색을 손보는 클로드 스킬 3개");
  assert.deepEqual(item.tags, ["클로드", "SEO"]);
  assert.notEqual(
    item.title,
    "내 가게 사이트가 검색에 안 걸릴 때 손봐 주는 클로드 코드 스킬 3개를 읽어 봤어요."
  );
});

test("어제와 오늘 추가된 카피 6건의 제목과 태그를 정한다", () => {
  const expected = {
    "0ee45187-c2df-4871-9e01-abded1ce0f37": {
      title: "설계부터 검수까지 맡기는 클로드 스킬 10개",
      tags: ["클로드", "스킬"],
      raw: "AI만으로도 개발자처럼 코딩하게 도와주는 클로드 스킬 10개",
    },
    "49a539f7-b604-47a0-ae51-c4529487db8b": {
      title: "유휴 클로드 세션을 캐시 만료 전에 압축하는 설정",
      tags: ["클로드", "설정"],
      raw: "Claude Code 세션에서 오래 떠난 후 돌아오면 비용이 들곤 했습니다. 이제 그게 바뀌었습니다.",
    },
    "24435ba3-7313-4316-82ff-8f2ffeaf684c": {
      title: "레거시 동작을 증명하며 고치는 클로드 플러그인",
      tags: ["클로드", "툴"],
      raw: "Anthropic이 코드 현대화 v1.0.0을 출시했습니다. 이는 레거시 코드베이스를 현대화하기 위한 Claude Code 플러그인입니다.",
    },
    "d5f0c51b-8e98-4eda-bcb6-a90c0924ec86": {
      title: "웹디자인에 쓰는 레퍼런스 사이트 14곳",
      tags: ["디자인", "레퍼런스"],
      raw: "🎨 웹디자인 레퍼런스",
    },
    "9008cacc-3961-4c0a-9f80-d4bfebd3bcb2": {
      title: "클로드 코드 2.1.299와 2.1.300에서 챙길 설정 4가지",
      tags: ["클로드", "설정"],
      raw: "Claude Code 하루 두 번 업데이트, 278개 항목 중 매일 쓰는 사람이 챙길 건 4가지입니다.",
    },
    "131d6913-13e0-46c3-a5cf-43172e63f5fa": {
      title: "GPT 아스트라로 상세페이지를 뽑는 프롬프트 3개",
      tags: ["아스트라", "프롬프트"],
      raw: "미리캔버스/캔바 쓰는 분, 없으시죠?",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 6);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 카피 10건의 제목과 태그를 정한다", () => {
  const expected = {
    "b03b0a0a-7c56-47c7-a420-ea6a802efda3": {
      title: "better-claude에서 깔 클로드 플러그인 3개",
      tags: ["클로드", "설정"],
      raw: "Install these Claude Code plugins from the better-claude marketplace (github.com/midudev/better-claude) by running:",
    },
    "ebf3318e-07e7-444a-aeb6-0e4ec305ec01": {
      title: "에이전트 작업을 코드부터 검토까지 쌓는 순서",
      tags: ["에이전트", "설정"],
      raw: "에이전트의 작업을 더 신뢰하려면 어떻게 하시나요? 이 포스트/링크를 복사해서 @bot이나 에이전트에게 주세요!",
    },
    "9eab422f-3b2a-480e-9dc7-1993abc8d030": {
      title: "에이전트에게 일을 시키는 말 세 단계",
      tags: ["프롬프트", "에이전트"],
      raw: "나의 AI 에이전트 제자(=말모님...ㅋㅋ)에게 오늘 알려준 스킬",
    },
    "cc8e0550-61b6-4da7-ac11-dfb0615328d2": {
      title: "개발자들 사이에 도는 무료 프로그램 10개",
      tags: ["툴", "학습"],
      raw: "수백 시간, 혹은 수천만 원을 아껴줄 수 있는 글입니다.",
    },
    "a071c2fa-c18d-4953-adeb-881aa7eda606": {
      title: "클로드에 붙이는 플러그인 5개",
      tags: ["클로드", "툴"],
      raw: "클로드 사기 플러그인 TOP 5",
    },
    "cb9738aa-df8b-4db6-bf2a-e08ef7c420c0": {
      title: "네이버 블로그 수익 글을 뽑는 프롬프트 3개",
      tags: ["블로그", "프롬프트"],
      raw: "1. 크리에이터 어드바이저 리서치 및 메뉴얼 세팅",
    },
    "6daa8e1f-6545-47ce-a7e3-05e584dfc126": {
      title: "클로드 재시도가 사용량 한도에 묶이지 않게 하는 설정",
      tags: ["클로드", "설정"],
      raw: "먼 사용량 한도에서 무한 대기하지 않게",
    },
    "14b7a803-39b9-48a4-b915-e7126d43e2b2": {
      title: "서버비 없이 두는 Astro·Cloudflare·EmDash",
      tags: ["툴", "설정"],
      raw: "월 서버비 0원으로 운영하는 풀스택 CMS 웹사이트 만들기",
    },
    "c5a30afe-f698-4690-93ed-481d2172d55c": {
      title: "아임웹에 픽셀과 분석을 붙이는 Aside 프롬프트",
      tags: ["자동화", "SEO"],
      raw: "Aside 브라우저 열고 아래 프롬프트 던짐.",
    },
    "67ba0ea5-1cb9-4496-9110-5b6f01e3bbca": {
      title: "레포 전체를 맵으로 읽는 Graphify",
      tags: ["툴", "에이전트"],
      raw: "이제는 존나 위험해지고 있어: 이제 한 명령어만으로 어떤 레포든 역설계할 수 있어 - YC 지원을 받은 도구로, 127k 스타를 받은 이 도구가 전체 코드베이스를 매핑하고, 당신의 에이전트는 파일을 읽는 대신 그 맵을 걷는다",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 10);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("이번 주 추가된 카피 5건의 제목과 태그를 정한다", () => {
  const expected = {
    "b2905a07-d3ae-4d01-addf-aea82485d3f7": {
      title: "Graphify로 레포를 역설계하는 설치 7단계",
      tags: ["툴", "에이전트"],
      raw: "이제 한 명령어만으로 어떤 레포든 역설계할 수 있어 - YC 지원을 받은 도구로, 127k 스타를 받은 이 도구가 전체 코드베이스를 매핑하고, 당신의 에이전트는 파일을 읽는 대신 그 맵을 걷는다",
    },
    "f68f35a2-221a-4781-bbb7-79915d5393ea": {
      title: "바이브코딩 백엔드를 검사하는 보안 도구 4가지",
      tags: ["보안", "툴"],
      raw: "아무리 바이브코딩으로 백엔드를 구성했다고 하더라도.. 할 건 해야지..",
    },
    "89db8e30-5595-450d-b8e4-c6248b1d8e20": {
      title: "컴파일된 앱을 뜯는 REA가 공식 스킬이 됐다",
      tags: ["MCP", "스킬"],
      raw: "30만 스타의 리버스엔지니어 MCP,",
    },
    "1bc19079-222e-4145-9346-fbc7dce8cc5d": {
      title: "옵시디언 노트가 클로드의 프로젝트 기억을 맡는다",
      tags: ["클로드", "툴"],
      raw: "Claude Code한테 매번 프로젝트 배경부터 다시 설명하느라 답답했다면, 이제 옵시디언 볼트가 대신 기억합니다.",
    },
    "6404c944-0531-4fba-b648-dfc586e51ddd": {
      title: "AI 서비스 기획에 트립와이어를 거는 프롬프트",
      tags: ["프롬프트", "클로드"],
      raw: "AI 서비스 기획하면 트립와이어 반드시 써라",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 5);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
    assert.equal(item.title.endsWith(":"), false);
    assert.match(item.title, /[가-힣]/);
  }
});

test("어제와 오늘 추가된 카피 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "46c8ae4b-18be-4452-925b-a34daa73e0b4": {
      title: "CPU와 메모리를 잡아먹는 앱을 찾는 프롬프트",
      tags: ["프롬프트", "클로드", "코덱스"],
      raw: "오늘은 Claude나 Codex에게 이 프롬프트를 보낸 뒤 일과를 시작해보세요.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 카피 4건의 제목과 태그를 정한다", () => {
  const expected = {
    "f5c22690-a474-4f21-b217-e896c7b9c2a0": {
      title: "클로드에 깔린 구성을 한눈에 보는 /stack",
      tags: ["클로드", "설정"],
      raw: "모든 Claude Code 사용자들은 /stack을 설치해야 합니다... 진심으로요!",
    },
    "2383777e-9453-4529-88be-569a0955c027": {
      title: "검색 노출 5갈래를 점검하는 클로드 스킬",
      tags: ["클로드", "SEO"],
      raw: "월 2500달러 SEO 대행사 자르라는 클로드 스킬",
    },
    "49b7f689-4c82-4487-b2e2-0f2536a95a21": {
      title: "앱 기능을 분석해 새로 만드는 Replica Skill",
      tags: ["클로드", "스킬"],
      raw: "😡 위험한 스킬이네요.",
    },
    "746821e6-b284-451f-96d0-dcd1e3f56657": {
      title: "캐릭터 직원이 일을 나누는 로컬 오피스",
      tags: ["클로드", "에이전트"],
      raw: "[AI 오피스 만들기]",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 4);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 숏폼·앱·학습·Crashpad 4건의 제목과 태그를 정한다", () => {
  const expected = {
    "a520e9d2-e400-4867-b136-19f0b9a4d33d": {
      title: "쇼핑 숏폼에 넣는 클로드 한 줄 6개",
      tags: ["프롬프트", "클로드"],
      raw: "Claude한테 이 한 줄만 추가하면",
    },
    "c75a2942-e398-4fbf-af67-9999ab378f2e": {
      title: "클로드로 앱을 만들고 배포하는 프롬프트 13개",
      tags: ["클로드", "프롬프트"],
      raw: "Claude로 앱 만드는 분이라면,",
    },
    "e1dde26b-82fe-4371-8d44-cb1fbc2a123c": {
      title: "엑셀·데이터·보안을 과외처럼 배우는 프롬프트 9개",
      tags: ["클로드", "프롬프트", "학습"],
      raw: "엑셀·데이터·보안 공부하려는 분이라면,",
    },
    "387934b1-ac7d-4f58-b17d-04d555b2bd3e": {
      title: "코덱스 Crashpad가 용량을 먹는지 조사하는 프롬프트",
      tags: ["코덱스", "프롬프트"],
      raw: "내 Mac에서 Codex/ChatGPT 앱의 Crashpad 진단 파일이 과도하게 쌓여 저장 공간을 차지하고 있는지 조사해줘. 조사 결과를 보고 내가 정리 여부를 결정할 수 있도록 설명해줘.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 4);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 자료·팀 폴더 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "90cc95b3-a8c5-4778-8e88-9abb1e46e8ab": {
      title: "회사 자료를 AI에 넣기 전 체크리스트 5칸",
      tags: ["보안", "설정"],
      raw: "회사 자료 그냥 붙이지 마세요.",
    },
    "983c7a25-3d45-4a29-95ce-295907c4eacd": {
      title: "클로드 팀을 역할 폴더로 나누는 my-team",
      tags: ["클로드", "에이전트"],
      raw: "my-team/",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 맥 앱·오픈소스 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "6a5fc9bc-5d11-4043-af70-a24a2b0fda17": {
      title: "맥북 단축키와 창 정리에 쓰는 무료 앱 6개",
      tags: ["툴", "설정"],
      raw: "맥북 쓰면서 은근히 귀찮았던 것들.",
    },
    "8548a99d-d875-4b04-a10f-b4e9e2e27e88": {
      title: "대본·논문·로컬 모델을 맡기는 오픈소스 9개",
      tags: ["툴", "에이전트"],
      raw: "모르면 손해보는 오픈소스 9가지",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 플러그인·프롬프트·오픈소스 6건의 제목과 태그를 정한다", () => {
  const expected = {
    "f6093da9-dc3d-4235-a613-71ec202fad6c": {
      title: "사무직 일을 글로 적은 앤트로픽 플러그인 123개",
      tags: ["클로드", "스킬"],
      raw: "앤트로픽이 사무직 AI 비서를 통째로 공개했어요. 처음엔 11 개였는데, 지금 공식 목록엔 123개.",
    },
    "5557da5f-17e8-4e9c-9670-0218701cdd57": {
      title: "클로드 프롬프트를 깊게 고치는 네 줄",
      tags: ["클로드", "프롬프트"],
      raw: "ANTHROPIC의 엔지니어가 CLAUDE를 훨씬 더 깊이 있게 만드는 4줄을 공유했습니다",
    },
    "515e4a4e-e4ea-4aca-924a-cafb22042f6a": {
      title: "문서와 코드가 다를 때 코드를 따르게 하는 한 문장",
      tags: ["클로드", "설정"],
      raw: "연구자들에 따르면, CLAUDE.md나 AGENTS.md에 미리 다음 한 문장을 추가하는 것이 권장됩니다.",
    },
    "7b96cf36-92b7-41a2-bd31-4a3a91389830": {
      title: "유튜브 요약부터 코드 통째 넣기까지 무료 프로그램 5개",
      tags: ["툴", "에이전트"],
      raw: "개발자들이 쉬쉬하던 깃허브 무료 프로그램 5가지 ( 3번은 반칙 같아요....) 전부 무료, 오픈소스예요",
    },
    "7a2271a9-5e35-44aa-aaaa-dbcf3d73bb63": {
      title: "내 서버에 직접 두는 오픈소스 10개",
      tags: ["툴", "에이전트"],
      raw: "전부 오픈소스예요. 저장해두고 필요할 때 꺼내 쓰세요",
    },
    "a9b3347a-4214-4bc4-8ca3-1eb21bc33ce1": {
      title: "설계서를 금붕어 AI가 검토하는 EGM",
      tags: ["에이전트", "설정"],
      raw: "AI한테 코딩을 시키면 보통 바로 코드부터 짜게 합니다. 그런데 구글이 공개한 방법은 반대입니다. 코드 전에 설계서부터 쓰고, 그걸 맥락 없는 AI들한테 먼저 두들겨 맞게 합니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 6);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("오늘 추가된 레포·유튜브·UI 3건의 제목과 태그를 정한다", () => {
  const expected = {
    "4e19f295-e1eb-4c85-ba40-f1a05abe6376": {
      title: "에이전트 기억과 PDF 변환을 맡기는 레포 8개",
      tags: ["툴", "에이전트"],
      raw: "깃허브에 숨어 있는 레포 8개",
    },
    "629c34cd-2bbc-4c62-a3d4-870351b74055": {
      title: "조회수보다 공유를 보는 유튜브 기획 7가지",
      tags: ["콘텐츠", "학습"],
      raw: "[콘텐츠편]",
    },
    "7207fcb0-2a7d-4d6d-9830-753643c2b591": {
      title: "처음부터 안 만들어도 되는 UI 라이브러리 10곳",
      tags: ["디자인", "툴"],
      raw: "모든 UI 컴포넌트를 처음부터 구축하는 것을 멈추세요. 이 10개의 라이브러리가 시간을 절약해 줄 것입니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 3);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 맥 온디바이스 fm 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "ddefedfd-b9b3-46d9-a08a-c30f7f3456b3": {
      title: "구독 없이 터미널에서 쓰는 맥 온디바이스 fm",
      tags: ["툴", "설정"],
      raw: "애플 맥에서 무료로 쓰는 오프라인 Al, 구독료도 인 터넷도 필요 없다",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 컴퓨터 점검·한도 플러그인 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "901e24ab-26a1-4e01-9918-721145f5e29f": {
      title: "느린 컴퓨터를 진단하는 클로드 프롬프트 7개",
      tags: ["클로드", "프롬프트"],
      raw: "클로드(Claude), 이제 시간당 약 16만 원 받는 IT",
    },
    "d310b887-b677-4a60-8e4a-1d20a59d34fa": {
      title: "클로드 코드 한도를 아껴 주는 오픈소스 4개",
      tags: ["클로드", "툴"],
      raw: "클로드 코드 한도 안 터지게 하는 플러그인 4개, 받 는 곳과 설치 명령은 댓글에 '한도방어' 남겨주시면 보내드릴게요.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 에이전시·레퍼런스 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "30d89a51-ae03-4098-80dc-334e322c3bfd": {
      title: "랜딩페이지만 맡아 수주하는 1인 에이전시 3원칙",
      tags: ["클로드", "세일즈"],
      raw: "AI를 단순 코딩 장난감이 아니라 '월 수천 찍는 1인 웹 에이전시'로 바꾸는 3원칙:",
    },
    "12bb27e4-0f8c-45f8-ace2-d3795bef02d2": {
      title: "디자인을 찾고 코드로 옮기는 레퍼런스 10곳",
      tags: ["디자인", "레퍼런스", "프롬프트"],
      raw: "1. Awwwards",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 CLAUDE.md 관리 스킬 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "2e517909-a6c7-49b7-aba0-fbd5d142b301": {
      title: "오래된 CLAUDE.md를 대화 끝에 고치는 공식 스킬",
      tags: ["클로드", "스킬"],
      raw: "Claude Code의 CLAUDE.md가 작성된 후 오래되어가는 것을, Anthropic 공식 스킬이 점검해서 최신 상태로 유지해준다고😳",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 모드·데스크톱·트렌딩 7건의 제목과 태그를 정한다", () => {
  const expected = {
    "dd8803fb-d027-49f7-9655-6a409cfedea1": {
      title: "진행 막대·파일 트리·재생을 붙이는 클로드 모드 3개",
      tags: ["클로드", "툴"],
      raw: "mods 3종 설치 방법",
    },
    "e08adc38-0f46-4327-bd2d-b6fddaeb7697": {
      title: "내 마우스를 안 건드리는 에이전트 데스크톱",
      tags: ["툴", "에이전트"],
      raw: "AI 커서 3개가 내 화면을 동시에 돌아다니는데, 내 마우스는 꼼짝도 안 해요",
    },
    "7d225287-55ba-4bc4-a649-60cd1066d57f": {
      title: "한 줄로 기계를 뜯어 보게 그리는 anatomy",
      tags: ["클로드", "스킬"],
      raw: "클로드 스킬 하나면, 설명이 달라져요 anatomy는 무료 클로드 스킬이에요. 설명하고 싶은 걸 한 줄로 던지면, 클 로드가 그 기계를 부품 하나하나 쌓아서 직접 돌려 보고 뜯어 볼 수 있는 그 림으로 만들어 줘요.",
    },
    "c6cc32c0-b863-4e17-99ba-209a7e48f579": {
      title: "웹 빌더부터 폼까지 아이디어가 붙은 오픈소스 10곳",
      tags: ["툴", "에이전트"],
      raw: "아이디어까지 붙어 있는 오픈소스 10곳을 정리했습니다.",
    },
    "2de8ac61-df80-43f8-9e7b-f543d76cb900": {
      title: "숲에서 일어나는 거대 로봇을 지브리풍으로 그리는 프롬프트",
      tags: ["프롬프트", "디자인"],
      raw: "프롬프트: 웹용 2D 애니메이션 장면을 제작하세요. 완성된 극장용 애니메이션 영화에서 직접 추출된 것처럼 완벽하게 실제 일본 애니메이션처럼 보이게 해야 합니다. 이는 전통적인 손으로 그린 2D 애니메이션으로, 3D 애니메이션이나 움직이는 일러스트, 스타일화된 웹 그래픽이 아닙니다.",
    },
    "2e14eab5-7437-403f-b179-5ef92fb56a09": {
      title: "코드를 쓰기 전에 질문으로 요구를 다듬는 스킬",
      tags: ["클로드", "스킬"],
      raw: "코딩 전에 설계부터 잡아 주는",
    },
    "f6379550-b7e0-4814-ab83-18fb2de10935": {
      title: "세션 기억부터 오프라인 음성까지 트렌딩 10곳",
      tags: ["툴", "에이전트"],
      raw: "오늘의 GitHub 트렌딩 Top 10 — 2026-11-02",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 7);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 툴·블로그·PHP 6건의 제목과 태그를 정한다", () => {
  const expected = {
    "efcc8d79-5efe-467d-886e-5430eb4e4a5b": {
      title: "오프라인 비서부터 TV 광고 차단까지 무료 툴 7개",
      tags: ["툴", "에이전트"],
      raw: "유료 앱을 대체하는 무료 오픈소스 툴 7개를 정리했습니다.",
    },
    "41ac7224-d4e6-481a-8c33-781af874b37d": {
      title: "긴 영어 영상을 한국어로 요약하는 playback-notes",
      tags: ["스킬", "학습"],
      raw: "정말 좋은 영상인데.. 100분 영어 강의는 부담스러우시죠?",
    },
    "45a3e438-d0fd-4a7d-a77c-e5da0809b235": {
      title: "홈판을 베껴 하루 방문자 5만을 만든 블로그 네 가지",
      tags: ["블로그", "SEO"],
      raw: "블로그 제대로 시작한 지 딱 한 달.",
    },
    "1e50b2b7-05b9-42f5-b5b2-690805571e02": {
      title: "서류 통과율을 올린 이력서 GPT 프롬프트 7개",
      tags: ["프롬프트", "콘텐츠"],
      raw: "이력서 서류 탈락만 23번.",
    },
    "44212830-fcb1-4122-8e8e-bee4892aca4f": {
      title: "제품 소개 화면을 다듬는 무료 스킬 Stageshow",
      tags: ["디자인", "스킬"],
      raw: "이런 스킬은 정말 귀하죠.",
    },
    "30aaf2e6-42a9-4d81-9e32-e187c62b887d": {
      title: "패치 없는 PHP 5 그누보드를 8.4로 옮기는 순서",
      tags: ["보안", "클로드"],
      raw: "PHP 5.x · 7.x, CentOS 7.x 이전 버전으로 운영하는 사이트라면 지금 꼭 보세요. 패치를 마친 분도 계시겠지만, OS나 버전 문제로 골머리를 썩이고 계신 분들께 도움이 되었으면 합니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 6);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 서버비 0원 스택 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "60062851-9fb9-4211-b518-bc908dfff2e7": {
      title: "서버비 없이 웹을 올리는 무료 스택 4가지",
      tags: ["툴", "설정"],
      raw: "아이디어는 있는데 서버비 때문에 시작 못 하겠다는 분들을 위해...",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("저번주와 이번주 추가된 용량·플러그인·스킬 7건의 제목과 태그를 정한다", () => {
  const expected = {
    "3be3c123-3759-454c-a6fb-d7a4159def8c": {
      title: "홈 폴더 큰 용량을 트리맵으로 보는 프롬프트",
      tags: ["프롬프트", "클로드"],
      raw: "문의",
    },
    "be00d707-bc53-4340-8e06-e4459d3fa39d": {
      title: "엑스코드를 열지 않고 아이폰 앱을 빌드하는 플러그인",
      tags: ["클로드", "툴"],
      raw: "Apple이 방금 Claude Code 안에 Xcode를 통합했습니다.",
    },
    "687f1264-cdcf-43c4-9b72-091e4ed1b55e": {
      title: "손그림·점액·유리로 개성 내는 컴포넌트 8곳",
      tags: ["디자인", "툴"],
      raw: "몇몇 유명 컴포넌트 라이브러리는 추천하지 않겠음, 최근에 본 소수지만 개성이 강한 컴포넌트 라이브러리들, 손그림 종이, 스티커, 점액, Agent 작업대 등등, vibecoding으로 차별화하려면 이런 걸 써봐:",
    },
    "5e4bf33e-d184-47a0-9968-19fa9e777574": {
      title: "없어진 파일 지침을 찾는 닥터 감사",
      tags: ["클로드", "설정"],
      raw: "Claude Code에 같은 수정을 계속 설명하고 계신가요? 프로젝트 지침끼리 충돌하거나, 이미 없어진 파일·명령이 지침에 남아 있는지도 살펴보세요. /doctor prompt-audit로 지침 파일을 점검하고 수정 제안을 받을 수 있어요. 11월 9일 공식 문서 기준의 활용 팁입니다.",
    },
    "1928eb1c-ded5-404f-8d21-f3bdb375899e": {
      title: "토큰 사용과 덮어쓴 설정을 보여주는 /stack",
      tags: ["클로드", "설정"],
      raw: "Claude Code 사용자라면 누구나 /stack을 설치해야 합니다.",
    },
    "45a73b90-72c5-434a-8a9d-059a559ffaaa": {
      title: "수첩·액체·스케치로 고르는 UI 라이브러리 7곳",
      tags: ["디자인", "툴"],
      raw: "당신의 웹페이지 UI가 형편없는 이유는 당신의 실력이 부족해서가 아니라, 이런 컴포넌트 라이브러리를 제대로 활용하지 않았기 때문이야!",
    },
    "b90b503c-7c96-4ef9-98f4-2470af32d2f9": {
      title: "계획을 끝까지 캐묻는 맷 포콕 스킬 묶음",
      tags: ["클로드", "스킬"],
      raw: "깃허브 별 31만개 받은 AI 스킬 묶음",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 7);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제와 오늘 추가된 프롬프트·업데이트·무료 툴 8건의 제목과 태그를 정한다", () => {
  const expected = {
    "4e02cb66-0204-427b-a711-a28d85de5f7a": {
      title: "Fable 5.2로 프로젝트를 덜어내는 프롬프트",
      tags: ["프롬프트", "클로드"],
      raw: "Fable 5.2 미친 성능으로…",
    },
    "79a638fa-7049-43e9-aa53-9cb64e8c773f": {
      title: "용량·사용량·한 턴 추론이 들어온 클로드 업데이트",
      tags: ["클로드", "설정"],
      raw: "오늘 새벽 도착한 Claude Code 최신 업데이트에서 실무에 와닿는 기능들만 추려봤다.",
    },
    "dbae68f1-1ea9-4e4b-bbd0-6cf72c9de876": {
      title: "그림·홍보·화면을 만드는 무료 툴 5개",
      tags: ["디자인", "툴"],
      raw: "1. https://github.com/LykosAI/StabilityMatrix",
    },
    "597d7c20-49ff-4b90-8c6c-9b85d11bd0b8": {
      title: "마인드맵부터 논문 인용까지 정리 툴 5개",
      tags: ["툴", "학습"],
      raw: "공부하고 정리하느라 버리던 수백 시간을 아껴줄 글입니다.",
    },
    "fe3271ca-1638-45ac-86a1-060e29878dd8": {
      title: "초안 흐름과 자동화 첫 단계를 푸는 질문 4개",
      tags: ["프롬프트", "자동화"],
      raw: "AI 초안을 고치는 순서와 업무 자동화 첫 단계를 비롯해, 바로 따라 할 수 있는 질문 4개와 답이에요.",
    },
    "73a582c8-1bf6-4ee0-8e96-5bd64127da30": {
      title: "자막·목소리·더빙을 맡기는 무료 툴 5개",
      tags: ["툴", "콘텐츠"],
      raw: "영상 자막, 더빙, 녹음 받아쓰기에 쓰던 수십만 원을 아껴줄 글입니다.",
    },
    "b00ec243-6ac8-486d-8790-190e0d8c3d47": {
      title: "조사·지원·쇼츠를 맡기는 무료 툴 5개",
      tags: ["툴", "에이전트"],
      raw: "반복 업무에 새던 시간, 수백 시간은 아껴줄 글입니다.",
    },
    "b1201e0f-9321-4c8b-a3e9-fb28b4ce3494": {
      title: "발표자료와 계약 서명을 맡기는 문서 툴 5개",
      tags: ["툴", "콘텐츠"],
      raw: "쌓여 있는 문서 작업 수백 시간을 줄여줄 수 있는 글입니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 8);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 앱 분석·문의함 오픈소스 1건의 제목과 태그를 정한다", () => {
  const expected = {
    "7b2ef6d0-c45b-4271-9202-9c421358a3d8": {
      title: "앱 분석부터 잠재 고객까지 오픈소스 5곳",
      tags: ["툴", "에이전트"],
      raw: "01. REA",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 1);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});

test("어제 추가된 계획 스킬·클로드 모드 2건의 제목과 태그를 정한다", () => {
  const expected = {
    "dbfbfb26-055f-4698-be4d-571344bd9111": {
      title: "비싼 모델은 계획만 맡기는 shadcn /improve",
      tags: ["스킬", "클로드"],
      raw: "shadcn/ui의 창작자는 가장 똑똑한 AI 모델을 계획 수립에만 사용하고, 코딩은 저렴한 모델들에게 맡깁니다.",
    },
    "57c1c912-e517-4373-b4a5-86cb0529d599": {
      title: "파일 트리부터 캐시 보온까지 클로드 모드 5개",
      tags: ["클로드", "설정"],
      raw: "클로드 코드(Claude Code) 모드가 9,000개 넘게 나오는데, 깃허브 스타 높은 것들 위주로 직접 돌려보고 실무에 쓸만한 것만 추려봤습니다.",
    },
  };
  const found = TARGETS.filter((item) => item.id in expected);
  assert.equal(found.length, 2);
  for (const item of found) {
    assert.equal(item.title, expected[item.id].title);
    assert.deepEqual(item.tags, expected[item.id].tags);
    assert.notEqual(item.title, expected[item.id].raw);
  }
});
