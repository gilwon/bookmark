// 앱 전역에서 공유하는 타입 정의

/** 북마크 엔티티 (API/UI 공통) */
export type Bookmark = {
  id: string;
  userId: string;
  url: string;
  title: string;
  description: string | null;
  image: string | null;
  favicon: string | null;
  tags: string[];
  category: string | null;
  /** 즐겨찾기 — 목록 상단 고정 */
  isFavorite: boolean;
  createdAt: string;
};

/** 북마크 카테고리 */
export type Category = {
  id: string;
  userId: string;
  name: string;
  /** 이 카테고리 북마크 수 */
  count: number;
  createdAt: string;
  updatedAt: string;
};

/** GitHub Star 엔티티 */
export type GithubStar = {
  id: string;
  userId: string;
  repoFullName: string;
  description: string | null;
  language: string | null;
  stars: number;
  topics: string[];
  url: string;
  lastSynced: string;
  createdAt: string;
  /** 동기화 후 미확인 변경 */
  changeKind?: "new" | "updated" | null;
  starsDelta?: number;
  changedAt?: string | null;
  /** sync | manual — 수동 추가 여부 */
  source?: "sync" | "manual";
  /** 즐겨찾기 — 목록 상단 고정 */
  isFavorite: boolean;
  /** 레포 상세 JSON 문자열 */
  detailJson: string | null;
  /** README 마크다운 */
  readmeMd: string | null;
  /** README 한국어 번역 */
  readmeMdKo: string | null;
  /** 상세를 가져온 시각 */
  detailFetchedAt: string | null;
};

/** 커스텀 페이지 엔티티 */
export type CustomPage = {
  id: string;
  userId: string;
  title: string;
  content: unknown;
  tags: string[];
  sourceUrl: string | null;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

/** URL 메타 추출 결과 */
export type UrlMeta = {
  title: string;
  description: string | null;
  image: string | null;
  favicon: string | null;
};

/** 에이전트 문서 종류 */
export type AgentDocKind = "skill" | "agents" | "claude" | "other";

/** 번들 내 개별 파일 (.md / .skill) */
export type AgentDocFile = {
  filename: string;
  content: string;
};

/** SKILL.md / AGENTS.md / CLAUDE.md / .skill 번들 문서 */
export type AgentDoc = {
  id: string;
  userId: string;
  kind: AgentDocKind;
  /** 대표 파일명 (보통 SKILL.md) */
  filename: string;
  title: string;
  description: string | null;
  /** 대표 파일 본문 */
  content: string;
  /** 전체 번들 파일 (skill.md + .skill 등) */
  files: AgentDocFile[];
  createdAt: string;
  updatedAt: string;
};

/** 프롬프트 본문 섹션 (1차/2차 등) */
export type PromptSection = {
  title: string;
  body: string;
  /** 노션형 편집기로 작성한 구조화 본문. 기존 문자열 본문과 함께 저장한다. */
  content?: unknown;
};

/** 프롬프트 라이브러리 엔티티 */
export type Prompt = {
  id: string;
  userId: string;
  title: string;
  /** 목차/분류 배지 */
  category: string | null;
  /** 한 줄 요약 */
  summary: string | null;
  /** 이런 상황에 사용 */
  whenToUse: string | null;
  sections: PromptSection[];
  /** 즐겨찾기 — 목록 상단 고정 */
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

/** SNS 스레드 카피 (짧은 본문 1건) */
export type ThreadCopy = {
  id: string;
  userId: string;
  title: string;
  body: string;
  sourceUrl: string | null;
  tags: string[];
  /** 즐겨찾기 — 목록 상단 고정 */
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

/** 그록봇 스킬·루틴 한 줄 */
export type GrokBotEntry = {
  name: string;
  descriptionKo?: string;
  schedule?: string;
};

/** 그록봇 템플릿 라이브러리 엔티티 */
export type GrokBot = {
  id: string;
  userId: string;
  slug: string | null;
  name: string;
  nameEn: string;
  creator: string;
  category: string | null;
  description: string;
  howItWorks: string;
  notes: string;
  skills: GrokBotEntry[];
  routines: GrokBotEntry[];
  templateUrl: string;
  sourceUrl: string | null;
  officialMarketplace: boolean;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

export const STAR_CATEGORIES = {
  "agent-coding": "코딩 에이전트 도구",
  skills: "스킬·플러그인",
  "agent-build": "에이전트·AI 모델",
  knowledge: "문서·웹·지식",
  design: "디자인·UI",
  media: "영상·이미지·음성",
  dev: "개발·서버",
  productivity: "앱·생산성",
  security: "보안·분석",
  business: "마케팅·금융",
  learning: "학습·자료",
  etc: "기타",
} as const;

export type StarCategory = keyof typeof STAR_CATEGORIES;

export type StarListItem = GithubStar & {
  category: StarCategory | null;
  searchText: string;
};

export const STAR_LIST_QUERY_KEY = "stars:list-query";
