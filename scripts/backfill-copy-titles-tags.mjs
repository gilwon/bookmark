// 제목 없는 카피에 본문 기준 제목과 태그를 채운다
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import Database from "better-sqlite3";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const LOCAL_USER = "dev";
const PROD_USER = "f72e9a44-79d8-4061-a700-3ec50bb04a97";

export const TARGETS = [
  {
    id: "4ca81b0d-eaef-45a8-af55-8b4bbda8adab",
    title: "온라인 업무에 쓰는 크롬 확장 10개",
    tags: ["툴", "SEO"],
    phrase: "Wappalyzer",
  },
  {
    id: "3ff550aa-834c-41d2-a9de-44c909dd04be",
    title: "4명이 6개월 할 일을 하루로 줄이는 기획 프롬프트",
    tags: ["프롬프트", "자동화"],
    phrase: "15년차 IT 기획자",
  },
  {
    id: "dac24a82-7cab-47e0-8a31-9f6a29b39948",
    title: "아스트라·GPT-6 지시 부채 감사 프롬프트",
    tags: ["아스트라", "코덱스", "설정"],
    phrase: "지시 부채 감사",
  },
  {
    id: "d0757b08-a90d-4246-b20d-3ca91f806290",
    title: "클로드 코드로 X 자동게시 봇 만든 과정",
    tags: ["클로드", "후기"],
    phrase: "만든과정 정리.txt",
  },
  {
    id: "0793ad17-c817-4398-84a3-c1e67c1d8926",
    title: "시니어 엔지니어 역할 프롬프트 8개",
    tags: ["클로드", "프롬프트"],
    phrase: "깨끗한 아키텍처를 사용한 재구성",
  },
  {
    id: "3c71ca60-8546-4c6e-a69f-889cbce5a353",
    title: "네이버 상위노출 블로그 자동화 프롬프트 3개",
    tags: ["블로그", "SEO", "프롬프트"],
    phrase: "네이버 SEO 마스터",
  },
  {
    id: "d540f591-6a74-4d8a-b97b-767a6f50805d",
    title: "돈 되는 서비스 재료 GitHub 10개",
    tags: ["툴", "에이전트"],
    phrase: "github.com/The-Swarm-Corporation/AutoHedge",
  },
  {
    id: "e06bf8a8-ace6-4224-8d81-2cde0527857d",
    title: "아이디어 한 줄로 사업 완성하는 프롬프트 4개",
    tags: ["프롬프트", "자동화"],
    phrase: "프로덕트 그로스 해커",
  },
  {
    id: "bf2d40ea-5161-4e48-9e09-bcd77f11c89c",
    title: "아스트라로 만든 음료 3D 웹페이지 프롬프트",
    tags: ["아스트라", "후기"],
    phrase: "Three.js로 인터랙티브 3D",
  },
  {
    id: "37c71177-ef7e-4e96-a67d-98192f3d4635",
    title: "GPT-6 Astra 프롬프팅 공식 가이드 요약",
    tags: ["아스트라", "GPT", "설정"],
    phrase: "Astra를 GPT-5처럼 프롬프팅",
  },
  {
    id: "d5223dea-d1e5-45ff-a96d-85d1a84ee37e",
    title: "크리에이터 사업 콘텐츠 시스템 프롬프트 6개",
    tags: ["프롬프트", "스레드"],
    phrase: "바이럴 후킹 생성기",
  },
  {
    id: "ab112549-f7d4-4909-bf13-9636d489269f",
    title: "ChatGPT 인테리어 리디자인 프롬프트 7개",
    tags: ["GPT", "프롬프트"],
    phrase: "전문 인테리어 디자이너처럼 분석",
  },
  {
    id: "cf7da824-cbc4-4b09-bf3d-ee7abda1758c",
    title: "고객 응대 답변 템플릿 프롬프트",
    tags: ["프롬프트", "세일즈"],
    phrase: "Reply Template Spell",
  },
  {
    id: "80ec84f5-d4e3-4645-9338-4e3d0b4f3817",
    title: "4시간 만에 기술을 익히는 학습 프롬프트 6개",
    tags: ["프롬프트", "학습"],
    phrase: "강제 파인만 학습법",
  },
  {
    id: "a513f878-83bd-4152-bc52-64853748bfcb",
    title: "비개발자용 사이트 중간 점검 체크리스트",
    tags: ["SEO", "설정"],
    phrase: "생성형엔진 최적화",
  },
  {
    id: "ed6d8d3c-ab67-43da-83cd-fab88c9f5cc0",
    title: "플러터 앱 출시 자동화 프롬프트 4개",
    tags: ["프롬프트", "자동화"],
    phrase: "appStoreReviewDetail",
  },
  {
    id: "2079628e-74c3-4039-b0d9-0df50a9a7e1f",
    title: "인형집 스킨케어 캐릭터 3D 웹앱 프롬프트",
    tags: ["프롬프트", "디자인"],
    phrase: "인형집형 방",
  },
  {
    id: "03786b49-e66b-4b40-a22b-3cc44eaa38e8",
    title: "항공권 최저가 잡는 ChatGPT 프롬프트 5개",
    tags: ["GPT", "프롬프트"],
    phrase: "수요 타이밍 해독기",
  },
  {
    id: "6bf20b16-892b-416e-ab39-07fcd28ac5f6",
    title: "검색 상위 블로그 만드는 ChatGPT 질문 7개",
    tags: ["블로그", "SEO", "GPT"],
    phrase: "10년 차 블로그 마케팅 전문가",
  },
  {
    id: "94b84130-2832-4246-93e0-4600c9db2c2e",
    title: "코덱스 주간 한도를 맥 메뉴바에 띄우기",
    tags: ["코덱스", "아스트라"],
    phrase: "아스트라 엑스트라 하이",
  },
  {
    id: "fd8d9dd4-119d-4700-bc64-b0e699d33a14",
    title: "종목 분석 ChatGPT 프롬프트 7개",
    tags: ["금융", "프롬프트"],
    phrase: "시니어 주식 리서치 애널리스트",
  },
  {
    id: "589845c8-103f-42a5-bd64-920430947ffc",
    title: "클로드 워크플로 사령탑 설정",
    tags: ["클로드", "설정"],
    phrase: "서브 AI 군단",
  },
  {
    id: "2af6a590-0f85-43c1-bef1-3972a913fa58",
    title: "영어 학습 서비스 만드는 프롬프트 4개",
    tags: ["프롬프트", "자동화"],
    phrase: "GLM 5.3 Flash",
  },
  {
    id: "6302b64b-cb3e-4f70-ac94-7930fb8a1cb9",
    title: "여러 에이전트에 팀 표준을 맞추는 teamai-cli",
    tags: ["툴", "에이전트"],
    phrase: "Tencent/teamai-cli",
  },
  {
    id: "2c9725c2-b4cd-49cc-8ee0-2ca57fbf080d",
    title: "슬래시 명령어 20개",
    tags: ["프롬프트", "설정"],
    phrase: "/systemdesign",
  },
  {
    id: "a76f91d8-bff2-4fc3-8b1c-a3fed3e0e1f2",
    title: "클로드 디자인할 때 볼 레퍼런스 3곳",
    tags: ["클로드", "디자인", "레퍼런스"],
    phrase: "navbar.gallery",
  },
  {
    id: "02991010-ffb5-4326-92e7-019b4346a874",
    title: "PRD부터 아스트라 구현까지 프롬프트 6개",
    tags: ["아스트라", "프롬프트"],
    phrase: "Low-fidelity Wireframe",
  },
  {
    id: "4fb88054-562c-40bd-83f5-70d71d449187",
    title: "아스트라 콘티와 Gemini Omni로 영상 만들기",
    tags: ["아스트라", "프롬프트"],
    phrase: "영상천재 gemini",
  },
  {
    id: "3dc11988-4a90-4861-89c7-26211a62f929",
    title: "Appllama MCP로 칼로리 추적 앱 만들기",
    tags: ["MCP", "디자인", "프롬프트"],
    phrase: "Appllama",
  },
  {
    id: "096ca6b0-a2f7-432b-8b9a-114bc208cf99",
    title: "바이브코딩 앱 UI 참고 사이트 4곳",
    tags: ["디자인", "레퍼런스"],
    phrase: "Mobbin",
  },
  {
    id: "7a563e6c-26fd-40f3-83b9-09ed5194a988",
    title: "코딩 에이전트에 6단계를 심는 agent-skills",
    tags: ["스킬", "에이전트"],
    phrase: "addyosmani/agent-skills",
  },
  {
    id: "068143ac-747d-4941-9fbe-93b2cb6c7649",
    title: "면접 준비 회사 분석 프롬프트 6개",
    tags: ["프롬프트", "학습"],
    phrase: "DART 전자공시",
  },
  {
    id: "37ce3e8f-5fcf-4d79-9d29-b84f14a0eb7a",
    title: "웹사이트 배포 전 확인 체크리스트",
    tags: ["SEO", "설정"],
    phrase: "네이버 서치어드바이저",
  },
  {
    id: "eeb94cc1-5567-4c45-b937-ecf135514c28",
    title: "그록봇으로 돈 버는 프롬프트 30개",
    tags: ["그록", "프롬프트"],
    phrase: "10 GROKBOT PROMPTS - @poteto",
  },
  {
    id: "0c8bacb8-69b2-48dc-9c1e-67d3c9dd641e",
    title: "그록봇을 제대로 쓰는 팁 20개",
    tags: ["그록", "설정"],
    phrase: "Grok Bot을 101%의 힘으로",
  },
  {
    id: "d6a587a3-064a-4437-8aef-44b55f6d55fe",
    title: "코드를 제대로 뽑는 지시 3가지",
    tags: ["프롬프트", "설정"],
    phrase: "변수명 축약 금지",
  },
  {
    id: "d4f1ccd0-64c4-4a07-930c-067a8f1e56f1",
    title: "Jev와 그록봇을 7분에 붙이는 셋업",
    tags: ["그록", "에이전트"],
    phrase: "jev-usage-router",
  },
  {
    id: "8f56a901-ce0b-423e-ba13-6ad7e4db369f",
    title: "앱 배포 전 보안 체크리스트",
    tags: ["보안", "설정"],
    phrase: "SQL 및 NoSQL 인젝션",
  },
  {
    id: "76b9e0da-c327-4a68-9e1f-bdb95766a073",
    title: "바이브 코더가 json-render에 열광하는 이유 4가지",
    tags: ["디자인", "툴"],
    phrase: "완벽한 레고 블록 방식",
  },
  {
    id: "9fd6c617-d172-4c53-b4fc-d5610a9aa76b",
    title: "올해 본 네카라쿠배 합격 포트폴리오 특징 10가지",
    tags: ["디자인", "학습"],
    phrase: "가입 3단계에서 41% 이탈",
  },
  {
    id: "35077dec-bdb4-4654-9213-93a6a90bc808",
    title: "shadcn pdfcn이 PDF 생성을 바꾼 이유 5가지",
    tags: ["디자인", "툴"],
    phrase: "Takumi & Forme",
  },
  {
    id: "a6e91369-0610-4ddc-9f0b-fc8136e5d6d9",
    title: "점성술 개인 분석 프롬프트 7개",
    tags: ["프롬프트", "학습"],
    phrase: "숙련된 [베다 / 서양] 점성술",
  },
  {
    id: "ab1da4be-169d-4d16-8f4a-b7d60abd0a63",
    title: "Opus 5.5 지시 정리 프롬프트",
    tags: ["클로드", "프롬프트"],
    phrase: "가장 보람찬 5분",
  },
  {
    id: "3b155af0-b3e5-4f1c-9b11-20cf4358f6d3",
    title: "Claude Code 템플릿 라이브러리가 필수인 이유 4가지",
    tags: ["클로드", "툴"],
    phrase: "npx claude-code-templates",
  },
  {
    id: "60fe3729-e84d-41a1-a091-4b4d68e21423",
    title: "Opus 5.5 지침을 점검하고 반영하는 4단계",
    tags: ["클로드", "설정"],
    phrase: "왜 넣었는지 기억 안 나는 규칙",
  },
  {
    id: "9f13cc5b-b622-4a7c-a6b0-954ae53463b1",
    title: "Opus 5.5 토큰 낭비를 줄이는 4단계",
    tags: ["클로드", "설정"],
    phrase: "스크롤백이 아닌 파일",
  },
  {
    id: "7ae9b357-e2c2-4370-ac11-a4f2292c7ee5",
    title: "Fable을 Opus 5.5 어드바이저로 두는 설정",
    tags: ["클로드", "설정"],
    phrase: "Fable은 대기열에 대기합니다",
  },
  {
    id: "8aef3817-fe9f-4c1d-a542-78dd99c6b0d6",
    title: "블로그 광고 수익 구조를 만드는 질문 7개",
    tags: ["블로그", "프롬프트"],
    phrase: "10년 차 애드센스 최적화",
  },
  {
    id: "c89c87f9-fd49-45c0-a657-f93b578e86b2",
    title: "Aside로 글을 시간마다 올리게 하는 셋업",
    tags: ["자동화", "설정"],
    phrase: "mcp로 aside",
  },
  {
    id: "576fd63e-3f84-4d0b-843f-cf3a2bf06b4f",
    title: "클로드 코드 상태 표시줄 디자인 프롬프트 5종",
    tags: ["클로드", "디자인"],
    phrase: "민트색 진행 막대",
  },
  {
    id: "6eb902b1-5269-4ff2-a25b-8e59142aeac8",
    title: "속도 제한 뒤에도 클로드를 쓰는 low-priority",
    tags: ["클로드", "설정"],
    phrase: "/low-priority",
  },
  {
    id: "76372086-a6a2-43a7-a444-24fe6a0590a5",
    title: "바이브코딩에 쓰는 클로드 코드 명령어 정리",
    tags: ["클로드", "설정"],
    phrase: "필수 클로드코드 핵심 명령어",
  },
  {
    id: "8c10b2b4-c0e3-4b01-b63e-f916a03447e9",
    title: "Opus 5.5로 UI 모션을 코드로 만드는 프롬프트",
    tags: ["클로드", "디자인"],
    phrase: "Dribbble 수준의 UI 모션",
  },
  {
    id: "52dff1ba-6e9e-407a-bfde-86281e0c5279",
    title: "검색 비교에서 Typesense가 OpenSearch를 앞섰다",
    tags: ["툴", "후기"],
    phrase: "Typesense도 메모리는 208MB",
  },
  {
    id: "7bfc97c1-3c1c-491e-8716-813803a5d75c",
    title: "낡은 지시를 씻는 prompt-audit",
    tags: ["클로드", "프롬프트"],
    phrase: "세대 지연된 프롬프트",
  },
  {
    id: "e73d3a38-144c-4842-a75e-5bc3ddd07526",
    title: "출시 전 바이브코딩 사이트를 고치는 말 20가지",
    tags: ["클로드", "설정"],
    phrase: "맞춤 404 페이지",
  },
  {
    id: "a19ad09f-57b9-4dd2-a934-e8e6a50e9763",
    title: "로컬 의사결정 모델 Ollaya가 가벼운 이유 5가지",
    tags: ["툴", "에이전트"],
    phrase: "ollaya run laya",
  },
  {
    id: "737967b0-c4de-48cc-a5a9-7813a8f234fe",
    title: "애드센스 글을 검색용으로 잡는 프롬프트 5개",
    tags: ["블로그", "프롬프트"],
    phrase: "검색 유입으로 애드센스 수익",
  },
  {
    id: "75b8cd5a-4a98-4e0a-836f-6761a5a9eb7f",
    title: "긴 작업 전에 HTML 진행 대시보드를 붙이는 설정",
    tags: ["클로드", "에이전트"],
    phrase: "dashboard-builder",
  },
  {
    id: "84f52d99-1e8d-4c72-bf31-99c42add84e0",
    title: "노션 키워드를 네이버 초안으로 보내는 Muse 6단계",
    tags: ["블로그", "자동화"],
    phrase: "초간단 Muse 블로그 자동화",
  },
  {
    id: "73f7923b-49bb-464f-853b-65748dddb6c0",
    title: "Muse 전담 비서 프롬프트 12개",
    tags: ["프롬프트", "에이전트"],
    phrase: "awesome-muse-connectors",
  },
  {
    id: "849a36c8-f5c5-4199-899a-cb4269b9e6b7",
    title: "서버에 올려 쓰는 오픈소스 비서 OpenMuse",
    tags: ["에이전트", "툴"],
    phrase: "기업용 내부 AI 비서",
  },
  {
    id: "d3cf2f44-fcc3-4704-a48e-01f1bb0d73b8",
    title: "사주 사이트를 만들어 결제까지 붙이는 프롬프트 6개",
    tags: ["프롬프트", "SEO", "세일즈"],
    phrase: "원페이지 사주 웹사이트",
  },
  {
    id: "a29207d4-9d94-493e-8c59-8174618a6391",
    title: "Fable 5.1을 Opus 5.5 어드바이저로 두는 설정",
    tags: ["클로드", "설정"],
    phrase: "Fable 5.1이 검토합니다",
  },
  {
    id: "6d7def0f-1cd7-4b82-8dad-ee49fe64cadb",
    title: "Claude Mods와 커밋 전 verify가 들어온 변경 4가지",
    tags: ["클로드", "설정"],
    phrase: "cc-plugin-you-should-know",
  },
  {
    id: "5e8d1cb6-dadc-417f-952b-bf9f139e0b42",
    title: "디저트 카페 메뉴용 페이퍼컷 일러스트 프롬프트",
    tags: ["디자인", "프롬프트"],
    phrase: "matte cream background",
  },
  {
    id: "9cac5c52-ddce-4384-8537-43c248a5e160",
    title: "초보자가 Fincept Terminal을 설치하는 안내 프롬프트",
    tags: ["프롬프트", "설정"],
    phrase: "Continue as Guest",
  },
  {
    id: "130c355c-cdf8-4b7f-96c4-5e9588b11e9c",
    title: "팀에서 AGENTS.md를 관리하는 규칙 5가지",
    tags: ["에이전트", "설정"],
    phrase: "README.md는 사람이 보는 문서",
  },
  {
    id: "2cd8de9f-acae-4277-b9d9-849bf585a34f",
    title: "Sonnet 5.5에게 잡일을 맡기고 Fable을 두는 설정",
    tags: ["클로드", "설정"],
    phrase: "각 모델에: sonnet",
  },
  {
    id: "3fbd6361-45cf-4bfe-aa7e-3ba1a03bef3b",
    title: "놓친 정보를 짚는 You should Know 플러그인",
    tags: ["클로드", "설정"],
    phrase: "당신을 최신 상태로 유지",
  },
  {
    id: "ee12a5b6-02b5-44e3-a48c-35463bb47bbb",
    title: "모델 출력을 글보다 영상으로 받는 팁",
    tags: ["프롬프트", "학습"],
    phrase: "ASD-STE100의 80%",
  },
  {
    id: "14668855-5943-43b4-99e7-a08957ede788",
    title: "NotebookLM으로 문서를 읽고 토큰을 아끼는 연결",
    tags: ["클로드", "MCP"],
    phrase: "nlm login",
  },
  {
    id: "00d65258-09e8-4a76-b952-0709ccc64011",
    title: "LLM 글을 통제 언어와 영상으로 받는 팁",
    tags: ["프롬프트", "학습"],
    phrase: "3b1b 스타일로 영상",
  },
  {
    id: "6b46b2b7-7b0e-4ead-8f46-14aa05f31fcf",
    title: "Aside로 뉴스 글을 쓰고 쇼핑을 붙이는 순서",
    tags: ["블로그", "자동화"],
    phrase: "쇼핑커넥트",
  },
  {
    id: "9dc09107-fde6-4349-b4b2-9f7f7fb277ba",
    title: "Opus 5.5를 70시간 쓴 운영 팁",
    tags: ["클로드", "설정"],
    phrase: "스킬의 90%를 비활성화",
  },
  {
    id: "1d4776fd-b9de-4ad1-bedd-c7eff1dc3f08",
    title: "클로드 코드 세션끼리 메시지를 받는 설정",
    tags: ["클로드", "설정"],
    phrase: "Messages from your other sessions",
  },
  {
    id: "744832ba-2dba-4bd1-b0ec-322c2230b277",
    title: "클로드에 OptMem 기억을 붙일 때 주의할 4가지",
    tags: ["클로드", "설정"],
    phrase: "WAKE_LINES",
  },
  {
    id: "b88bcf3d-18ba-4d71-a561-0acb6eac234c",
    title: "깃허브 스타 순 클로드 코드 스킬 모음",
    tags: ["클로드", "스킬"],
    phrase: "book-to-skill",
  },
  {
    id: "e6a8525c-8cb0-4efa-b973-b593830dfecc",
    title: "Sonnet·Haiku·Opus를 나눠 쓰는 클로드 시작",
    tags: ["클로드", "설정"],
    phrase: "Sonnet이 구축합니다",
  },
  {
    id: "849a8cdd-c8fe-422a-b647-9e7d7be192a7",
    title: "Codex Auto-review를 켜기 전에 볼 숫자 3개",
    tags: ["코덱스", "설정"],
    phrase: "200배, 99.93%",
  },
  {
    id: "ac5ec223-71ff-48a0-bfe5-8bc517712337",
    title: "세션의 미해결 항목을 모으는 Inbox 모드",
    tags: ["클로드", "설정"],
    phrase: "petekp/inbox",
  },
  {
    id: "f77275bb-83bf-4be1-9b66-ed46b4edf6c5",
    title: "Haiku 5.5 autocompact를 100K로 두는 설정",
    tags: ["클로드", "설정"],
    phrase: "/autocompact 100k",
  },
  {
    id: "7ceb3da0-bedb-4b02-91f5-25ad210374ca",
    title: "여러 에이전트 스킬을 한곳에서 나누는 Skills Manager",
    tags: ["스킬", "설정"],
    phrase: "skills-manager-backup",
  },
  {
    id: "013bc2b8-b7b0-4b3c-b331-f0190726242e",
    title: "Cloudflare에 도메인 메일함을 세우는 Mailflare",
    tags: ["툴", "설정"],
    phrase: "Allow MCP access",
  },
  {
    id: "f90ccc42-239e-47db-bf37-07991b020764",
    title: "Opus 5.5로 모션을 코드로 만드는 스킬 20개",
    tags: ["클로드", "스킬"],
    phrase: "npx skills add greensock/gsap-skills",
  },
  {
    id: "ab58cb48-73c9-4b74-81ea-297a82afec23",
    title: "서브에이전트 effort를 맡길 때마다 정하는 설정",
    tags: ["클로드", "설정"],
    phrase: "v2.1.292",
  },
  {
    id: "899c4bbe-8346-4e16-b9de-67ee838327bc",
    title: "가게 사이트 검색을 손보는 클로드 스킬 3개",
    tags: ["클로드", "SEO"],
    phrase: "geo-seo-claude",
  },
  {
    id: "0ee45187-c2df-4871-9e01-abded1ce0f37",
    title: "설계부터 검수까지 맡기는 클로드 스킬 10개",
    tags: ["클로드", "스킬"],
    phrase: "verification-before-completion",
  },
  {
    id: "49a539f7-b604-47a0-ae51-c4529487db8b",
    title: "유휴 클로드 세션을 캐시 만료 전에 압축하는 설정",
    tags: ["클로드", "설정"],
    phrase: "CLAUDE_CODE_IDLE_COMPACT_MIN_TOKENS",
  },
  {
    id: "24435ba3-7313-4316-82ff-8f2ffeaf684c",
    title: "레거시 동작을 증명하며 고치는 클로드 플러그인",
    tags: ["클로드", "툴"],
    phrase: "code-modernization@claude-plugins-official",
  },
  {
    id: "d5f0c51b-8e98-4eda-bcb6-a90c0924ec86",
    title: "웹디자인에 쓰는 레퍼런스 사이트 14곳",
    tags: ["디자인", "레퍼런스"],
    phrase: "minimal.gallery",
  },
  {
    id: "9008cacc-3961-4c0a-9f80-d4bfebd3bcb2",
    title: "클로드 코드 2.1.299와 2.1.300에서 챙길 설정 4가지",
    tags: ["클로드", "설정"],
    phrase: "claudeCode.attachSelection",
  },
  {
    id: "131d6913-13e0-46c3-a5cf-43172e63f5fa",
    title: "GPT 아스트라로 상세페이지를 뽑는 프롬프트 3개",
    tags: ["아스트라", "프롬프트"],
    phrase: "ip-as-logo-skill",
  },
  {
    id: "b03b0a0a-7c56-47c7-a420-ea6a802efda3",
    title: "better-claude에서 깔 클로드 플러그인 3개",
    tags: ["클로드", "설정"],
    phrase: "image-preview@better-claude",
  },
  {
    id: "ebf3318e-07e7-444a-aeb6-0e4ec305ec01",
    title: "에이전트 작업을 코드부터 검토까지 쌓는 순서",
    tags: ["에이전트", "설정"],
    phrase: "create-verification-skill",
  },
  {
    id: "9eab422f-3b2a-480e-9dc7-1993abc8d030",
    title: "에이전트에게 일을 시키는 말 세 단계",
    tags: ["프롬프트", "에이전트"],
    phrase: "네가 시니어 개발자라면",
  },
  {
    id: "cc8e0550-61b6-4da7-ac11-dfb0615328d2",
    title: "개발자들 사이에 도는 무료 프로그램 10개",
    tags: ["툴", "학습"],
    phrase: "MoneyPrinterTurbo",
  },
  {
    id: "a071c2fa-c18d-4953-adeb-881aa7eda606",
    title: "클로드에 붙이는 플러그인 5개",
    tags: ["클로드", "툴"],
    phrase: "AgentBrowser",
  },
  {
    id: "cb9738aa-df8b-4db6-bf2a-e08ef7c420c0",
    title: "네이버 블로그 수익 글을 뽑는 프롬프트 3개",
    tags: ["블로그", "프롬프트"],
    phrase: "브랜드커넥트",
  },
  {
    id: "6daa8e1f-6545-47ce-a7e3-05e584dfc126",
    title: "클로드 재시도가 사용량 한도에 묶이지 않게 하는 설정",
    tags: ["클로드", "설정"],
    phrase: "CLAUDE_CODE_RETRY_WATCHDOG_MAX_USAGE_LIMIT_WAIT_MS",
  },
  {
    id: "14b7a803-39b9-48a4-b915-e7126d43e2b2",
    title: "서버비 없이 두는 Astro·Cloudflare·EmDash",
    tags: ["툴", "설정"],
    phrase: "EmDash CMS",
  },
  {
    id: "c5a30afe-f698-4690-93ed-481d2172d55c",
    title: "아임웹에 픽셀과 분석을 붙이는 Aside 프롬프트",
    tags: ["자동화", "SEO"],
    phrase: "구글 서치콘솔",
  },
  {
    id: "67ba0ea5-1cb9-4496-9110-5b6f01e3bbca",
    title: "레포 전체를 맵으로 읽는 Graphify",
    tags: ["툴", "에이전트"],
    phrase: "GRAPH_REPORT.md",
  },
  {
    id: "b2905a07-d3ae-4d01-addf-aea82485d3f7",
    title: "Graphify로 레포를 역설계하는 설치 7단계",
    tags: ["툴", "에이전트"],
    phrase: "uv tool install graphifyy",
  },
  {
    id: "f68f35a2-221a-4781-bbb7-79915d5393ea",
    title: "바이브코딩 백엔드를 검사하는 보안 도구 4가지",
    tags: ["보안", "툴"],
    phrase: "OWASP ZAP Active Scan",
  },
  {
    id: "89db8e30-5595-450d-b8e4-c6248b1d8e20",
    title: "컴파일된 앱을 뜯는 REA가 공식 스킬이 됐다",
    tags: ["MCP", "스킬"],
    phrase: "npx rea-agents setup",
  },
  {
    id: "1bc19079-222e-4145-9346-fbc7dce8cc5d",
    title: "옵시디언 노트가 클로드의 프로젝트 기억을 맡는다",
    tags: ["클로드", "툴"],
    phrase: "breferrari/obsidian-mind",
  },
  {
    id: "6404c944-0531-4fba-b648-dfc586e51ddd",
    title: "AI 서비스 기획에 트립와이어를 거는 프롬프트",
    tags: ["프롬프트", "클로드"],
    phrase: "결정을 다시 검토할 조건",
  },
  {
    id: "46c8ae4b-18be-4452-925b-a34daa73e0b4",
    title: "CPU와 메모리를 잡아먹는 앱을 찾는 프롬프트",
    tags: ["프롬프트", "클로드", "코덱스"],
    phrase: "절대 자동 삭제",
  },
  {
    id: "f5c22690-a474-4f21-b217-e896c7b9c2a0",
    title: "클로드에 깔린 구성을 한눈에 보는 /stack",
    tags: ["클로드", "설정"],
    phrase: "ui/stack-viewer",
  },
  {
    id: "2383777e-9453-4529-88be-569a0955c027",
    title: "검색 노출 5갈래를 점검하는 클로드 스킬",
    tags: ["클로드", "SEO"],
    phrase: "fire-your-seo-agency",
  },
  {
    id: "49b7f689-4c82-4487-b2e2-0f2536a95a21",
    title: "앱 기능을 분석해 새로 만드는 Replica Skill",
    tags: ["클로드", "스킬"],
    phrase: "Jakeschincariol/replica-skill",
  },
  {
    id: "746821e6-b284-451f-96d0-dcd1e3f56657",
    title: "캐릭터 직원이 일을 나누는 로컬 오피스",
    tags: ["클로드", "에이전트"],
    phrase: "AI 캐릭터 직원들이",
  },
  {
    id: "a520e9d2-e400-4867-b136-19f0b9a4d33d",
    title: "쇼핑 숏폼에 넣는 클로드 한 줄 6개",
    tags: ["프롬프트", "클로드"],
    phrase: "쇼핑 전환 안 되는 구간",
  },
  {
    id: "c75a2942-e398-4fbf-af67-9999ab378f2e",
    title: "클로드로 앱을 만들고 배포하는 프롬프트 13개",
    tags: ["클로드", "프롬프트"],
    phrase: "아직 배포는 하지 마",
  },
  {
    id: "e1dde26b-82fe-4371-8d44-cb1fbc2a123c",
    title: "엑셀·데이터·보안을 과외처럼 배우는 프롬프트 9개",
    tags: ["클로드", "프롬프트", "학습"],
    phrase: "SUMIFS, XLOOKUP, IFERROR",
  },
  {
    id: "387934b1-ac7d-4f58-b17d-04d555b2bd3e",
    title: "코덱스 Crashpad가 용량을 먹는지 조사하는 프롬프트",
    tags: ["코덱스", "프롬프트"],
    phrase: "com.openai.codex/web/Crashpad",
  },
  {
    id: "90cc95b3-a8c5-4778-8e88-9abb1e46e8ab",
    title: "회사 자료를 AI에 넣기 전 체크리스트 5칸",
    tags: ["보안", "설정"],
    phrase: "학습 데이터 활용 끄기",
  },
  {
    id: "983c7a25-3d45-4a29-95ce-295907c4eacd",
    title: "클로드 팀을 역할 폴더로 나누는 my-team",
    tags: ["클로드", "에이전트"],
    phrase: "QUALITY_GATES.md",
  },
  {
    id: "6a5fc9bc-5d11-4043-af70-a24a2b0fda17",
    title: "맥북 단축키와 창 정리에 쓰는 무료 앱 6개",
    tags: ["툴", "설정"],
    phrase: "RunCat Neo",
  },
  {
    id: "8548a99d-d875-4b04-a10f-b4e9e2e27e88",
    title: "대본·논문·로컬 모델을 맡기는 오픈소스 9개",
    tags: ["툴", "에이전트"],
    phrase: "Pixelle-video",
  },
  {
    id: "f6093da9-dc3d-4235-a613-71ec202fad6c",
    title: "사무직 일을 글로 적은 앤트로픽 플러그인 123개",
    tags: ["클로드", "스킬"],
    phrase: "invoice-chase",
  },
  {
    id: "5557da5f-17e8-4e9c-9670-0218701cdd57",
    title: "클로드 프롬프트를 깊게 고치는 네 줄",
    tags: ["클로드", "프롬프트"],
    phrase: "여기서 전문가가 할 일",
  },
  {
    id: "515e4a4e-e4ea-4aca-924a-cafb22042f6a",
    title: "문서와 코드가 다를 때 코드를 따르게 하는 한 문장",
    tags: ["클로드", "설정"],
    phrase: "follow the conventions used in the existing code",
  },
  {
    id: "7b96cf36-92b7-41a2-bd31-4a3a91389830",
    title: "유튜브 요약부터 코드 통째 넣기까지 무료 프로그램 5개",
    tags: ["툴", "에이전트"],
    phrase: "MoneyPrinterV2",
  },
  {
    id: "7a2271a9-5e35-44aa-aaaa-dbcf3d73bb63",
    title: "내 서버에 직접 두는 오픈소스 10개",
    tags: ["툴", "에이전트"],
    phrase: "Stirling PDF",
  },
  {
    id: "a9b3347a-4214-4bc4-8ca3-1eb21bc33ce1",
    title: "설계서를 금붕어 AI가 검토하는 EGM",
    tags: ["에이전트", "설정"],
    phrase: "/egm-brainstorm",
  },
  {
    id: "4e19f295-e1eb-4c85-ba40-f1a05abe6376",
    title: "에이전트 기억과 PDF 변환을 맡기는 레포 8개",
    tags: ["툴", "에이전트"],
    phrase: "Open Glean",
  },
  {
    id: "629c34cd-2bbc-4c62-a3d4-870351b74055",
    title: "조회수보다 공유를 보는 유튜브 기획 7가지",
    tags: ["콘텐츠", "학습"],
    phrase: "이거 누가 누구한테 보낼 것 같아",
  },
  {
    id: "7207fcb0-2a7d-4d6d-9830-753643c2b591",
    title: "처음부터 안 만들어도 되는 UI 라이브러리 10곳",
    tags: ["디자인", "툴"],
    phrase: "evilcharts.com",
  },
  {
    id: "ddefedfd-b9b3-46d9-a08a-c30f7f3456b3",
    title: "구독 없이 터미널에서 쓰는 맥 온디바이스 fm",
    tags: ["툴", "설정"],
    phrase: "Foundation Models",
  },
  {
    id: "901e24ab-26a1-4e01-9918-721145f5e29f",
    title: "느린 컴퓨터를 진단하는 클로드 프롬프트 7개",
    tags: ["클로드", "프롬프트"],
    phrase: "백그라운드 프로세스",
  },
  {
    id: "d310b887-b677-4a60-8e4a-1d20a59d34fa",
    title: "클로드 코드 한도를 아껴 주는 오픈소스 4개",
    tags: ["클로드", "툴"],
    phrase: "OmniRoute",
  },
  {
    id: "30d89a51-ae03-4098-80dc-334e322c3bfd",
    title: "랜딩페이지만 맡아 수주하는 1인 에이전시 3원칙",
    tags: ["클로드", "세일즈"],
    phrase: "인바운드 수주",
  },
  {
    id: "12bb27e4-0f8c-45f8-ace2-d3795bef02d2",
    title: "디자인을 찾고 코드로 옮기는 레퍼런스 10곳",
    tags: ["디자인", "레퍼런스", "프롬프트"],
    phrase: "onepagelove.com",
  },
  {
    id: "2e517909-a6c7-49b7-aba0-fbd5d142b301",
    title: "오래된 CLAUDE.md를 대화 끝에 고치는 공식 스킬",
    tags: ["클로드", "스킬"],
    phrase: "/revise-claude-md",
  },
  {
    id: "dd8803fb-d027-49f7-9655-6a409cfedea1",
    title: "진행 막대·파일 트리·재생을 붙이는 클로드 모드 3개",
    tags: ["클로드", "툴"],
    phrase: "replay-theater",
  },
  {
    id: "e08adc38-0f46-4327-bd2d-b6fddaeb7697",
    title: "내 마우스를 안 건드리는 에이전트 데스크톱",
    tags: ["툴", "에이전트"],
    phrase: "vercel-labs/agent-desktop",
  },
  {
    id: "7d225287-55ba-4bc4-a649-60cd1066d57f",
    title: "한 줄로 기계를 뜯어 보게 그리는 anatomy",
    tags: ["클로드", "스킬"],
    phrase: "wheresryan22/anatomy",
  },
  {
    id: "c6cc32c0-b863-4e17-99ba-209a7e48f579",
    title: "웹 빌더부터 폼까지 아이디어가 붙은 오픈소스 10곳",
    tags: ["툴", "에이전트"],
    phrase: "OpnForm",
  },
  {
    id: "2de8ac61-df80-43f8-9e7b-f543d76cb900",
    title: "숲에서 일어나는 거대 로봇을 지브리풍으로 그리는 프롬프트",
    tags: ["프롬프트", "디자인"],
    phrase: "스튜디오 지브리",
  },
  {
    id: "2e14eab5-7437-403f-b179-5ef92fb56a09",
    title: "코드를 쓰기 전에 질문으로 요구를 다듬는 스킬",
    tags: ["클로드", "스킬"],
    phrase: "development/brainstorming",
  },
  {
    id: "f6379550-b7e0-4814-ab83-18fb2de10935",
    title: "세션 기억부터 오프라인 음성까지 트렌딩 10곳",
    tags: ["툴", "에이전트"],
    phrase: "OpenMausBot",
  },
  {
    id: "efcc8d79-5efe-467d-886e-5430eb4e4a5b",
    title: "오프라인 비서부터 TV 광고 차단까지 무료 툴 7개",
    tags: ["툴", "에이전트"],
    phrase: "cleanyourtv",
  },
  {
    id: "41ac7224-d4e6-481a-8c33-781af874b37d",
    title: "긴 영어 영상을 한국어로 요약하는 playback-notes",
    tags: ["스킬", "학습"],
    phrase: "AgwaB/playback-notes",
  },
  {
    id: "45a3e438-d0fd-4a7d-a77c-e5da0809b235",
    title: "홈판을 베껴 하루 방문자 5만을 만든 블로그 네 가지",
    tags: ["블로그", "SEO"],
    phrase: "애드포스트",
  },
  {
    id: "1e50b2b7-05b9-42f5-b5b2-690805571e02",
    title: "서류 통과율을 올린 이력서 GPT 프롬프트 7개",
    tags: ["프롬프트", "콘텐츠"],
    phrase: "서류 탈락만 23번",
  },
  {
    id: "44212830-fcb1-4122-8e8e-bee4892aca4f",
    title: "제품 소개 화면을 다듬는 무료 스킬 Stageshow",
    tags: ["디자인", "스킬"],
    phrase: "benjitaylor/skills",
  },
  {
    id: "30aaf2e6-42a9-4d81-9e32-e187c62b887d",
    title: "패치 없는 PHP 5 그누보드를 8.4로 옮기는 순서",
    tags: ["보안", "클로드"],
    phrase: "PHP2Shell",
  },
  {
    id: "60062851-9fb9-4211-b518-bc908dfff2e7",
    title: "서버비 없이 웹을 올리는 무료 스택 4가지",
    tags: ["툴", "설정"],
    phrase: "Groble",
  },
  {
    id: "3be3c123-3759-454c-a6fb-d7a4159def8c",
    title: "홈 폴더 큰 용량을 트리맵으로 보는 프롬프트",
    tags: ["프롬프트", "클로드"],
    phrase: "지워도 안전함",
  },
  {
    id: "be00d707-bc53-4340-8e06-e4459d3fa39d",
    title: "엑스코드를 열지 않고 아이폰 앱을 빌드하는 플러그인",
    tags: ["클로드", "툴"],
    phrase: "xcode@claude-plugins-official",
  },
  {
    id: "687f1264-cdcf-43c4-9b72-091e4ed1b55e",
    title: "손그림·점액·유리로 개성 내는 컴포넌트 8곳",
    tags: ["디자인", "툴"],
    phrase: "PlopUI",
  },
  {
    id: "5e4bf33e-d184-47a0-9968-19fa9e777574",
    title: "없어진 파일 지침을 찾는 닥터 감사",
    tags: ["클로드", "설정"],
    phrase: "v2.1.283",
  },
  {
    id: "1928eb1c-ded5-404f-8d21-f3bdb375899e",
    title: "토큰 사용과 덮어쓴 설정을 보여주는 /stack",
    tags: ["클로드", "설정"],
    phrase: "공식 문서에 누락된",
  },
  {
    id: "45a73b90-72c5-434a-8a9d-059a559ffaaa",
    title: "수첩·액체·스케치로 고르는 UI 라이브러리 7곳",
    tags: ["디자인", "툴"],
    phrase: "rareui.com",
  },
  {
    id: "b90b503c-7c96-4ef9-98f4-2470af32d2f9",
    title: "계획을 끝까지 캐묻는 맷 포콕 스킬 묶음",
    tags: ["클로드", "스킬"],
    phrase: "/wait-what",
  },
  {
    id: "4e02cb66-0204-427b-a711-a28d85de5f7a",
    title: "Fable 5.2로 프로젝트를 덜어내는 프롬프트",
    tags: ["프롬프트", "클로드"],
    phrase: "앤트로픽의 리서치 PM",
  },
  {
    id: "79a638fa-7049-43e9-aa53-9cb64e8c773f",
    title: "용량·사용량·한 턴 추론이 들어온 클로드 업데이트",
    tags: ["클로드", "설정"],
    phrase: "ultrathink",
  },
  {
    id: "dbae68f1-1ea9-4e4b-bbd0-6cf72c9de876",
    title: "그림·홍보·화면을 만드는 무료 툴 5개",
    tags: ["디자인", "툴"],
    phrase: "LykosAI/StabilityMatrix",
  },
  {
    id: "597d7c20-49ff-4b90-8c6c-9b85d11bd0b8",
    title: "마인드맵부터 논문 인용까지 정리 툴 5개",
    tags: ["툴", "학습"],
    phrase: "plait-board/drawnix",
  },
  {
    id: "fe3271ca-1638-45ac-86a1-060e29878dd8",
    title: "초안 흐름과 자동화 첫 단계를 푸는 질문 4개",
    tags: ["프롬프트", "자동화"],
    phrase: "크롬 원격 데스크톱",
  },
  {
    id: "73a582c8-1bf6-4ee0-8e96-5bd64127da30",
    title: "자막·목소리·더빙을 맡기는 무료 툴 5개",
    tags: ["툴", "콘텐츠"],
    phrase: "Huanshere/VideoLingo",
  },
  {
    id: "b00ec243-6ac8-486d-8790-190e0d8c3d47",
    title: "조사·지원·쇼츠를 맡기는 무료 툴 5개",
    tags: ["툴", "에이전트"],
    phrase: "assafelovic/gpt-researcher",
  },
  {
    id: "b1201e0f-9321-4c8b-a3e9-fb28b4ce3494",
    title: "발표자료와 계약 서명을 맡기는 문서 툴 5개",
    tags: ["툴", "콘텐츠"],
    phrase: "ocrmypdf/OCRmyPDF",
  },
  {
    id: "7b2ef6d0-c45b-4271-9202-9c421358a3d8",
    title: "앱 분석부터 잠재 고객까지 오픈소스 5곳",
    tags: ["툴", "에이전트"],
    phrase: "morluto/rea",
  },
  {
    id: "dbfbfb26-055f-4698-be4d-571344bd9111",
    title: "비싼 모델은 계획만 맡기는 shadcn /improve",
    tags: ["스킬", "클로드"],
    phrase: "shadcn/improve",
  },
  {
    id: "57c1c912-e517-4373-b4a5-86cb0529d599",
    title: "파일 트리부터 캐시 보온까지 클로드 모드 5개",
    tags: ["클로드", "설정"],
    phrase: "karanb192/cache-tax",
  },
];

const envPath = resolve(root, ".env.local");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split("\n")) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (!match) continue;
    const k = match[1].trim();
    let v = match[2].trim();
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1);
    }
    if (!process.env[k]) process.env[k] = v;
  }
}

/** 저장된 태그 JSON이 비어 있으면 true다. */
export function tagsAreEmpty(raw) {
  if (raw == null) return true;
  if (Array.isArray(raw)) return raw.length === 0;
  const s = String(raw).trim();
  if (!s || s === "[]" || s === "null") return true;
  try {
    const parsed = JSON.parse(s);
    return Array.isArray(parsed) && parsed.length === 0;
  } catch {
    return false;
  }
}

/** 본문에 확인 문구가 있고 태그가 비어 있으면 갱신한다. */
export function nextPatch(row, target) {
  if (!row) return { action: "missing" };
  if (!String(row.body ?? "").includes(target.phrase)) {
    return { action: "mismatch" };
  }
  if (!tagsAreEmpty(row.tags)) return { action: "skip" };
  return {
    action: "update",
    title: target.title,
    tags: JSON.stringify(target.tags),
  };
}

function loadEnv() {
  for (const key of ["NEXT_PUBLIC_SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"]) {
    if (!process.env[key]) throw new Error(`필수 환경변수 누락. ${key}`);
  }
}

function patchLocal(target) {
  const db = new Database(resolve(root, "data/mymark.db"));
  const row = db
    .prepare(
      `SELECT id, title, tags, body FROM thread_copies WHERE id = ? AND user_id = ?`
    )
    .get(target.id, LOCAL_USER);
  const plan = nextPatch(row, target);
  if (plan.action === "update") {
    db.prepare(
      `UPDATE thread_copies SET title = ?, tags = ?, updated_at = ? WHERE id = ? AND user_id = ?`
    ).run(plan.title, plan.tags, new Date().toISOString(), target.id, LOCAL_USER);
  }
  db.close();
  return plan.action;
}

async function patchProduction(supabase, target) {
  const { data, error } = await supabase
    .from("thread_copies")
    .select("id, title, tags, body")
    .eq("id", target.id)
    .eq("user_id", PROD_USER)
    .maybeSingle();
  if (error) throw error;
  const plan = nextPatch(data, target);
  if (plan.action === "update") {
    const { error: updateError } = await supabase
      .from("thread_copies")
      .update({
        title: plan.title,
        tags: plan.tags,
        updated_at: new Date().toISOString(),
      })
      .eq("id", target.id)
      .eq("user_id", PROD_USER);
    if (updateError) throw updateError;
  }
  return plan.action;
}

async function previewProduction(supabase, target) {
  const { data, error } = await supabase
    .from("thread_copies")
    .select("id, title, tags, body")
    .eq("id", target.id)
    .eq("user_id", PROD_USER)
    .maybeSingle();
  if (error) throw error;
  const plan = nextPatch(data, target);
  return {
    id: target.id,
    action: plan.action,
    fromTitle: data?.title ?? null,
    toTitle: plan.action === "update" ? plan.title : data?.title ?? null,
    fromTags: data?.tags ?? null,
    toTags: plan.action === "update" ? plan.tags : data?.tags ?? null,
  };
}

async function main() {
  const check = process.argv.includes("--check");
  loadEnv();
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY,
    { auth: { persistSession: false } }
  );
  const counts = { update: 0, skip: 0, missing: 0, mismatch: 0 };
  for (const target of TARGETS) {
    if (check) {
      const preview = await previewProduction(supabase, target);
      counts[preview.action] += 1;
      console.log(
        JSON.stringify({
          id: preview.id,
          action: preview.action,
          fromTitle: preview.fromTitle,
          toTitle: preview.toTitle,
          fromTags: preview.fromTags,
          toTags: preview.toTags,
        })
      );
      continue;
    }
    const local = patchLocal(target);
    const prod = await patchProduction(supabase, target);
    counts[prod] += 1;
    console.log(
      JSON.stringify({
        id: target.id,
        local,
        prod,
        title: target.title,
        tags: target.tags,
      })
    );
  }
  console.log(JSON.stringify({ check, counts }));
}

const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
