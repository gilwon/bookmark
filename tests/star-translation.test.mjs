// GitHub Star 설명의 정적 한국어 병기 처리를 검증한다.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  hasKorean,
  splitStarDescription,
  withKoreanTranslation,
} from "../src/lib/star-translation.ts";

describe("Star 설명 번역", () => {
  it("기존 병기 설명에서 한국어 문단을 분리한다", () => {
    assert.deepEqual(
      splitStarDescription("English description\n\n한국어 설명"),
      { original: "English description", korean: "한국어 설명" }
    );
    assert.equal(splitStarDescription("English\n\nStill English").korean, null);
  });

  it("설명에 한글이 있으면 그대로 사용한다", () => {
    assert.equal(hasKorean("이미 한국어 설명"), true);
    assert.equal(
      withKoreanTranslation("unknown/repo", "이미 한국어 설명", null),
      "이미 한국어 설명"
    );
  });

  it("같은 영문 설명이면 저장된 번역을 재사용한다", () => {
    assert.equal(
      withKoreanTranslation(
        "unknown/repo",
        "English description",
        "English description\n\n저장된 번역"
      ),
      "English description\n\n저장된 번역"
    );
  });

  it("정적 번역 매핑이 있으면 한국어를 병기한다", () => {
    assert.equal(
      withKoreanTranslation(
        "addyosmani/agent-skills",
        "Production-grade engineering skills for AI coding agents.",
        null
      ),
      "Production-grade engineering skills for AI coding agents.\n\nAI 코딩 에이전트를 위한 프로덕션급 엔지니어링 스킬 모음."
    );
  });

  it("신규 Star의 정적 번역을 병기한다", () => {
    assert.equal(
      withKoreanTranslation(
        "DoHyun468/claw-hwp",
        "Read, create & edit Korean Hangul Word Processor (.hwp / .hwpx) documents in Claude — Agent Skill built on rhwp WASM, with built-in browser preview. Runs locally, no Hancom Office, no cloud.",
        null
      ),
      "Read, create & edit Korean Hangul Word Processor (.hwp / .hwpx) documents in Claude — Agent Skill built on rhwp WASM, with built-in browser preview. Runs locally, no Hancom Office, no cloud.\n\nClaude에서 한글 문서(.hwp, .hwpx)를 읽고 생성·편집하는 에이전트 스킬. rhwp WASM과 브라우저 미리 보기를 내장해 한컴오피스나 클라우드 없이 로컬에서 실행됩니다."
    );
  });

  it("새 정적 번역을 병기한다", () => {
    assert.equal(
      withKoreanTranslation(
        "abi/screenshot-to-code",
        "Drop in a screenshot and convert it to clean code (HTML/Tailwind/React/Vue)",
        null
      ),
      "Drop in a screenshot and convert it to clean code (HTML/Tailwind/React/Vue)\n\n스크린샷을 넣으면 깔끔한 코드(HTML, Tailwind, React, Vue)로 변환합니다."
    );
  });

  it("새 Star의 정적 번역을 대표 사례에 병기한다", () => {
    assert.equal(
      withKoreanTranslation(
        "ai-for-developers/awesome-ai-coding-tools",
        "A curated list of AI-powered coding tools",
        null
      ),
      "A curated list of AI-powered coding tools\n\nAI 기반 코딩 도구를 엄선한 목록."
    );
    assert.equal(
      withKoreanTranslation(
        "gmickel/flow-next",
        "Repeatable agentic engineering. The workflow layer that turns AI coding agents into a disciplined factory: durable specs, fresh-context workers, adversarial cross-model reviews, receipts. Everything in your repo, zero dependencies. Claude Code · Codex · Cursor · Droid.",
        null
      ),
      "Repeatable agentic engineering. The workflow layer that turns AI coding agents into a disciplined factory: durable specs, fresh-context workers, adversarial cross-model reviews, receipts. Everything in your repo, zero dependencies. Claude Code · Codex · Cursor · Droid.\n\n반복 가능한 에이전틱 엔지니어링. AI 코딩 에이전트를 규율 있는 공장으로 바꾸는 워크플로 레이어로, 내구성 있는 명세, 새로운 컨텍스트의 워커, 적대적 크로스 모델 리뷰, 작업 증빙을 제공합니다. 모든 것이 저장소 안에 있으며 의존성은 없습니다. Claude Code · Codex · Cursor · Droid."
    );
    assert.equal(
      withKoreanTranslation(
        "pranshuparmar/witr",
        "Why is this running? Trace any process, port, container, or file back to what started it - CLI + TUI.",
        null
      ),
      "Why is this running? Trace any process, port, container, or file back to what started it - CLI + TUI.\n\n왜 이 프로세스가 실행 중일까요? 프로세스, 포트, 컨테이너 또는 파일을 시작한 원인까지 추적합니다. CLI + TUI."
    );
    assert.equal(
      withKoreanTranslation(
        "elizaOS/eliza",
        "Open source agentic operating system",
        null
      ),
      "Open source agentic operating system\n\n오픈소스 에이전트 운영체제."
    );
    assert.equal(
      withKoreanTranslation(
        "gooseworks-ai/goose-skills",
        "Library of Growth & GTM skills + data APIs for Claude Code, Codex, Cursor to run ads, social, content, lead gen, seo and data scraping",
        null
      ),
      "Library of Growth & GTM skills + data APIs for Claude Code, Codex, Cursor to run ads, social, content, lead gen, seo and data scraping\n\n그로스 및 GTM 스킬과 데이터 API 라이브러리. Claude Code, Codex, Cursor가 광고, 소셜, 콘텐츠, 리드 생성, SEO와 데이터 스크래핑을 실행하도록 합니다."
    );
    assert.equal(
      withKoreanTranslation(
        "khoj-ai/khoj",
        "Your AI second brain. Self-hostable. Get answers from the web or your docs. Build custom agents, schedule automations, do deep research, turn any online or local LLM into your personal, autonomous AI (gpt, claude, gemini, llama, qwen, mistral). Get started - free.",
        null
      ),
      "Your AI second brain. Self-hostable. Get answers from the web or your docs. Build custom agents, schedule automations, do deep research, turn any online or local LLM into your personal, autonomous AI (gpt, claude, gemini, llama, qwen, mistral). Get started - free.\n\n나만의 AI 세컨드 브레인. 자체 호스팅할 수 있으며 웹이나 문서에서 답을 얻고, 커스텀 에이전트를 만들고, 자동화를 예약하고, 심층 리서치를 수행할 수 있습니다. 온라인 또는 로컬 LLM(gpt, claude, gemini, llama, qwen, mistral)을 개인용 자율 AI로 바꿔 줍니다. 무료로 시작하세요."
    );
    assert.equal(
      withKoreanTranslation(
        "nowork-studio/notfair-plugin",
        "Open-source SEO, GEO, and marketing skills for AI agents.",
        null
      ),
      "Open-source SEO, GEO, and marketing skills for AI agents.\n\nAI 에이전트를 위한 오픈소스 SEO, GEO 및 마케팅 스킬."
    );
    assert.equal(
      withKoreanTranslation(
        "NVIDIA/elements",
        "NVIDIA Design System and UI Agent Harness for AI/ML Factories, Robotics, and Autonomous Vehicles",
        null
      ),
      "NVIDIA Design System and UI Agent Harness for AI/ML Factories, Robotics, and Autonomous Vehicles\n\nAI/ML 팩토리, 로보틱스 및 자율주행 차량을 위한 NVIDIA 디자인 시스템 및 UI 에이전트 하니스."
    );
    assert.equal(
      withKoreanTranslation(
        "SmythOS/smythos-studio",
        "SmythOS Studio: Open-Source Visual AI Agent Builder and deployable runtime stack from SmythOS. Start with an intuitive drag-and-drop workspace, extend with custom code, and deploy your agents anywhere — local, cloud, or edge — with full governance and control.",
        null
      ),
      "SmythOS Studio: Open-Source Visual AI Agent Builder and deployable runtime stack from SmythOS. Start with an intuitive drag-and-drop workspace, extend with custom code, and deploy your agents anywhere — local, cloud, or edge — with full governance and control.\n\nSmythOS의 오픈소스 비주얼 AI 에이전트 빌더이자 배포 가능한 런타임 스택. 직관적인 드래그 앤 드롭 작업 공간에서 시작해 커스텀 코드로 확장하고, 완전한 거버넌스와 제어 기능을 바탕으로 로컬, 클라우드 또는 엣지 어디에나 에이전트를 배포하세요."
    );
    assert.equal(
      withKoreanTranslation(
        "vectorize-io/hindsight",
        "Hindsight: Agent Memory That Learns",
        null
      ),
      "Hindsight: Agent Memory That Learns\n\nHindsight: 학습하는 에이전트 메모리."
    );
  });

  it("영문 전용 신규 Star 29개의 정적 번역을 병기한다", () => {
    const cases = [
      ["anthropics/defending-code-reference-harness", "Skills for threat modeling, scanning, triage, patching, plus an autonomous scanning harness you can /customize"],
      ["anthropics/knowledge-work-plugins", "Open source repository of plugins primarily intended for knowledge workers to use in Claude Cowork"],
      ["arknow91/liquid-taffy", "Three liquid interactions you can grab, pull, and let snap back — anchored dropdown, morphing dropdown and speed dial on one goo engine."],
      ["ayghri/i-have-adhd", "A skill to stop your coding agent from burying the answer. ADHD-friendly output."],
      ["baidu/Unlimited-OCR", "Unlimited OCR Works: Welcome the Era of One-shot Long-horizon Parsing."],
      ["CodebuffAI/freebuff", "The free coding agent"],
      ["CopilotKit/OpenBot", "Open-source AI coworkers that each get a computer of their own: a browser, files and tools, with every action decided before it happens and recorded after. Bring any AG-UI agent."],
      ["deepseek-ai/deepseek-harness", "DeepSeek Harness: Everything is a Plugin."],
      ["drawdb-io/drawdb", "Free, simple, and intuitive online database diagram editor and SQL generator."],
      ["firecrawl/pdf-inspector", "Fast Rust library for PDF inspection, classification, and text extraction. Intelligently detects scanned vs text-based PDFs to enable smart routing decisions."],
      ["FoundationAgents/MetaGPT", "🌟 The Multi-Agent Framework: First AI Software Company, Towards Natural Language Programming"],
      ["getagentseal/codeburn", "Free, local tool to track AI coding token usage and cost across 37 tools and agents (Claude Code, Cursor, Codex, Gemini and more), by model, project, and task. npx codeburn"],
      ["holaboss-ai/holaOS", "Open-source All in One AI agent workspace. Run any agent — Claude Code, Codex — across your tools (100+ integrations + MCP), apps, browser, and files, with shared memory. Built-in models or BYOK."],
      ["ifixai-ai/iFixAi", "Independent Auditing of AI Agents. Run by human or the agent itself, to answer the most crucial question in the AI Agent Economy. Is the agent doing what is supposed to do? With iFixAi you can have this answer in less than 120 seconds."],
      ["lightningpixel/modly", "Desktop app to generate 3D models from images or prompt using local AI — runs entirely on your GPU"],
      ["MapleTechLabs/maple", "OpenTelemetry observability platform"],
      ["MarsZ42/OrbitOS", "An AI-powered personal productivity system where knowledge management and daily task planning are intelligently orchestrated by your AI assistant."],
      ["odysseus-dev/odysseus", "Self-hosted AI workspace. "],
      ["shadcn/improve", "Use your most capable model to audit your codebase and write plans for cheaper models to execute."],
      ["SteveTheKiller/KillerPDF", "Free and open-source PDF editor for Windows. View, annotate, OCR, merge, split, edit text, draw, sign, fill forms, print, flatten, and open password-protected PDFs without a subscription. Install or run portable. GPLv3"],
      ["TanStack/query", "🤖 Powerful asynchronous state management, server-state utilities and data fetching for the web. TS/JS, React Query, Solid Query, Svelte Query and Vue Query."],
      ["TanStack/router", "🤖 A client-first, server-capable, fully type-safe router and full-stack framework for the web (React and more)."],
      ["unclebob/swarm-forge", "A simple tool for coordinating several AI agents."],
      ["unslothai/unsloth", "Local UI to run and train LLMs and diffusion models, including Qwen3.8, Kimi K3, MiniMax-H3, Gemma 4, DeepSeek-V4, FLUX and more."],
      ["vercel-labs/agent-browser", "Browser automation CLI for AI agents"],
      ["wandb/openui", "OpenUI let's you describe UI using your imagination, then see it rendered live."],
      ["xai-org/x-algorithm", "Algorithm powering the For You feed on X"],
      ["zubair-trabzada/ai-marketing-claude", "AI Marketing Suite for Claude Code. 15 marketing skills with parallel subagents — audit any website, generate copy, email sequences, ad campaigns, content calendars, competitive intelligence, and client-ready PDF reports."],
      ["zulip/zulip", "Zulip server and web application. Open-source team chat that helps teams stay productive and focused."],
    ];
    assert.equal(cases.length, 29);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("영문 전용으로 남아 있던 신규 Star 15개의 정적 번역을 병기한다", () => {
    const cases = [
      ["addyosmani/web-quality-skills", "Agent Skills for optimizing web quality based on Lighthouse and Core Web Vitals."],
      ["aidankinzett/claude-git-pr-skill", "Professional GitHub PR review skill for Claude Code with pending reviews, code suggestions, and user approval workflow"],
      ["builderz-labs/mission-control", "Self-hosted control plane for AI agents: dispatch tasks, review runs, track spend, and operate OpenClaw, Claude Code, Codex, and other runtimes."],
      ["chuspeeism/dashi-ppt-skill", "An AI-agent skill that generates browser-editable presentations from multiple visual themes, exportable to HTML, PDF, and PPTX."],
      ["freestylefly/awesome-gpt-image-2", "Prompt as Code | GPT-Image2 工业级提示词引擎与模板库，470+ 个案例逆向工程，20+ 套工业级模板，并提炼出Skills，持续更新中"],
      ["hashicorp/agent-skills", "A collection of Agent skills and Claude Code plugins for HashiCorp products."],
      ["holaboss-ai/holaOS", "Open-source agentic workspace enterprises can make their own. Connect the systems you already run — 100+ integrations, MCP, chat tools, apps"],
      ["iamlukethedev/Hermes3D", "Hermes3D is an open source 3D engine built on Hermes Agents for creating games, simulations, and high-performance 3D applications."],
      ["levnikolaevich/claude-code-skills", "Standalone engineering skills for Claude Code and Codex: review, audit, optimization, testing, product discovery, architecture, and safe publishing."],
      ["MengTo/kage", "An interactive five-chapter night walk through a Kyoto mountain temple, rendered live in Three.js."],
      ["MengTo/threeui", "Open-source ThreeUI Community catalog with live interactive components and complete Community source."],
      ["miketromba/css.glass", "The Glassmorphism CSS Generator (css.glass)"],
      ["NanoNets/Graft", "Turbocharge Claude Code, Cursor, Codex, Gemini & every coding agent: faster, cheaper, with contextual understanding specific to your codebase."],
      ["OthmanAdi/planning-with-files", "Persistent file-based planning for AI coding agents and long-running tasks. Crash-proof markdown plans, session recovery after /clear and compaction, per-turn re-injection against context rot, deterministic completion gate. Manus-style. Install from npm, the Claude Code plugin marketplace, or npx skills. Codex, Cursor, OpenCode, 60+ agents."],
      ["public-apis/public-apis", "A collective list of free APIs"],
    ];
    assert.equal(cases.length, 15);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub 설명이 비어도 매핑 한국어를 채운다", () => {
    assert.equal(
      withKoreanTranslation("andrewyng/openworker", null, null),
      "데스크톱에서 돌아가는 오픈소스 AI 동료. 채팅이 아니라 문서, 슬랙 답장, 캘린더처럼 끝난 결과물을 만듭니다."
    );
    assert.equal(
      withKoreanTranslation(
        "andrewyng/openworker",
        null,
        "데스크톱에서 돌아가는 오픈소스 AI 동료. 채팅이 아니라 문서, 슬랙 답장, 캘린더처럼 끝난 결과물을 만듭니다."
      ),
      "데스크톱에서 돌아가는 오픈소스 AI 동료. 채팅이 아니라 문서, 슬랙 답장, 캘린더처럼 끝난 결과물을 만듭니다."
    );
    assert.equal(
      withKoreanTranslation("unknown/repo", null, "이미 있는 한글"),
      "이미 있는 한글"
    );
  });

  it("설명이 비어 있던 Star 21개의 저장소 설명을 한글로 채운다", () => {
    const repos = [
      "CloudAI-X/threejs-skills",
      "ExplainingDeveloper/ai-chat",
      "Julian-adv/OpenMMO",
      "LCNINE/almondyoung-server",
      "LeeYudok/doksam-ui",
      "Ranteck/graph-engineer",
      "Subhan-code/Amicro--Micro-transitions-",
      "TOKTOKHAN-DEV/agent-company",
      "amaancoderx/npxskillui",
      "andrewyng/openworker",
      "beyondworks/argo",
      "codefactory-co/kimoring-ai-skills",
      "dandacompany/dante-coffee",
      "dandacompany/dantelabs-agentic-school",
      "dbsxortime/design-studio-plugins",
      "eisenjimmy/autoTHREADS",
      "falcons-eyes/agent-fabric-dispatch",
      "serendipity1004/cc-feature-implementer",
      "sophiamyang/finger-frame-effect-ai",
      "vfxguyai/newvideogenerator",
      "withmarbleapp/os-taxonomy",
    ];
    assert.equal(repos.length, 21);
    for (const repo of repos) {
      const result = withKoreanTranslation(repo, null, null);
      assert.equal(hasKorean(result), true, repo);
    }
  });

  it("한글이 없던 신규 Star 10개의 정적 번역을 병기한다", () => {
    const cases = [
      ["anomalyco/opencode", "The open source coding agent."],
      ["openai/codex", "Lightweight coding agent that runs in your terminal"],
      ["Tencent/AI-Infra-Guard", "A full-stack AI Red Teaming platform securing AI ecosystems via Agent Scan, Skills Scan, MCP scan, AI Infra scan and LLM jailbreak evaluation."],
      ["calesthio/OpenMontage", "World's first open-source, agentic video production system. 12 production pipelines, 100+ tools, 700+ agent skill and production-knowledge files. Turn your AI coding assistant into a full video production studio."],
      ["Leonxlnx/unlazy", "Anti-laziness skill for AI agents. Core: the Depth Tree method, which splits a task N layers deep and gives every leaf the full time budget of the whole task, so effort multiplies with depth. Grounded in 2025-2026 research on model laziness, underthinking and premature completion."],
      ["chaitanyagiri/munder-difflin", "local multi-agent harness"],
      ["akitaonrails/ai-memory", "Solution for long term memory for agent coding CLIs and to facilitate handoff between different agent vendors"],
      ["volcengine/OpenViking", "Self-evolving Context Database for AI Agents. Unify Agent Memory, Knowledge RAG and Skills."],
      ["MacPaw/cleanmymac-cli", "Clean Xcode, Docker, Homebrew, and developer caches, remove project and AI artifacts, analyze storage, and reclaim disk space from the Terminal."],
      ["milind-soni/OpenMausBot", "Open Source Alternative to Grok Bot with a virtual machine that bots can use"],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 12개의 정적 번역을 병기한다", () => {
    const cases = [
      ["AaronRoeF/claude-code-patterns", "Field-tested Claude Code patterns & anti-patterns for personal agents — an AI workflow that compounds: knowledge base, memory consolidation, hooks, subagents. Enterprise agent trust: agentrust-io.com. Updated monthly."],
      ["AgriciDaniel/claude-seo", "Universal SEO skill for Claude Code. 25 sub-skills + 18 sub-agents covering technical SEO, E-E-A-T, schema, GEO/AEO, backlinks, local SEO, maps intelligence, semantic clustering, e-commerce SEO, international SEO, Google APIs, and PDF/Excel reporting. Optional DataForSEO, Firecrawl, and Banana extensions."],
      ["agentplugins/agent-plugins-spec", "Agent Plugins Specification v1.0.0 — A minimal standard for packaging agent extensions into distributable plugins"],
      ["agentskills/agentskills", "Specification and documentation for Agent Skills"],
      ["b-nnett/grok-bot-0.18-reconstructed", "Unofficial source-oriented reconstruction and extension of Grok Bot 0.18.0 for macOS"],
      ["fivetaku/tikeytaka", "Central API key vault for Claude Code — encrypted cloud-synced vault, zero sign-up, auto-wire keys into projects"],
      ["liustack/modlens", "The first vision plugin for DeepSeek Harness, and the vision bridge for every text-only coding agent. Paste an image, get structured JSON evidence (OCR, layout, semantics). | 全网最强 DeepSeek Harness 外挂视觉插件，为 DeepSeek、GLM 等纯文本模型外挂视觉能力，粘贴图片即得结构化 JSON 证据（OCR、版面、语义）。"],
      ["marceloprates/prettymaps", "Draw pretty maps from OpenStreetMap data! Built with osmnx +matplotlib + shapely"],
      ["rampstackco/claude-skills", "Stack-agnostic Claude Skills covering the full website lifecycle: brand, design, content, SEO, dev, ops, growth, and research. Build, ship, audit, optimize."],
      ["videosdk-community/ai-telephony-demo", "Build an AI Telephony Agent for Inbound and Outbound Calls"],
      ["ZestfulPulse/ios-app-store-submit", "Claude Code skill for automating iOS App Store submission."],
      ["freestylefly/awesome-gpt-image-2", "Prompt as Code | GPT-Image2 工业级提示词引擎与模板库，530+ 个案例逆向工程，20+ 套工业级模板，并提炼出Skills，持续更新中"],
    ];
    assert.equal(cases.length, 12);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 2개의 정적 번역을 병기한다", () => {
    const cases = [
      ["johnfkoo951/cmds-system-files", "Knowledge architecture for a 10,000-note Obsidian vault — 5 system files + 7 shared rules + 8 slash commands, shared openly with humans and AI agents. Live: https://system.cmdspace.work"],
      ["sammwyy/clay", "Compact coding-agent harness built for people who prefer to stay in the terminal"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("About가 바뀌어 한글이 빠진 Star 2개의 정적 번역을 다시 병기한다", () => {
    const cases = [
      ["wilgon456/orca-agent-cleanup", "Safely audit and quarantine Orca-installed agent skills, hooks, and CLI residue on Windows, macOS, and Linux."],
      ["SteveTheKiller/KillerPDF", "Free and open-source PDF editor for Windows. View, annotate, OCR, merge, split, crop, rotate, compare, edit text, draw, sign, fill forms, print, flatten, and open password-protected PDFs without a subscription."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 7개의 정적 번역을 병기한다", () => {
    const cases = [
      ["GENEXIS-AI/gpt-image-skill", "Generate GPT images from Codex or Claude Code using a ChatGPT subscription, without the Images API."],
      ["LilMGenius/paperthin", "Low-level agentic design patterns. Turning old engineering wisdom into reflexes your agent reaches for on its own—on any agent."],
      ["RizRiyz/luvus", "Mission control for your AI agents"],
      ["github/gh-aw", "GitHub Agentic Workflows"],
      ["mcneel/RhinoAI", "AI features for Rhino"],
      ["microsoft/flint-chart", "Flint is a visualization language that lets AI agents reliably create expressive, good-looking charts from simple, human-editable chart specs."],
      ["vercel-labs/agent-skills", "Vercel's official collection of agent skills"],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 9개의 정적 번역을 병기한다", () => {
    const cases = [
      ["AgriciDaniel/claude-obsidian", "Self-organizing AI second brain for Obsidian + Claude Code. Drop any source and Claude reads, links, and files it into one connected knowledge graph of plain Markdown you own."],
      ["beyondeth/my-blog-app-selfhost", "Aigory Self-host: an MIT-licensed blog, community, and MCP automation platform"],
      ["harry0703/MoneyPrinterTurbo", "利用 AI 大模型和自动化工作流，根据主题或关键词一键生成高清短视频。Generate HD short videos from a topic or keyword with an automated AI workflow."],
      ["pixlcore/xyops", "A complete workflow automation and server monitoring system."],
      ["Spielewoy/autoprompt-skill", "Autoprompt is a coding-agent skill that cuts failures by 45% on agentic coding tasks."],
      ["superset-sh/superset", "Superset is an agentic IDE to orchestrate 100+ coding agents in parallel. Run any agent with your own subscription."],
      ["trailhq/Graft", "Turbocharge Claude Code, Cursor, Codex, Gemini & every coding agent: faster, cheaper, with contextual understanding specific to your codebase."],
      ["tsingyuai/growth-lab", "An end-to-end growth tool that understands the product, fetch the data it needs, researches the market, executes campaigns, and reviews results to improve the next round of growth."],
      ["wilgon456/orca-agent-cleanup", "Safely audit and quarantine Orca-installed agent skills, hooks, and CLI residue on Windows."],
    ];
    assert.equal(cases.length, 9);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 5개의 정적 번역을 병기한다", () => {
    const cases = [
      ["1weiho/open-slide", "A slide framework built for agents."],
      ["Tencent/BrowserSkill", "Let AI agents use your real, logged-in browser without interrupting your work. CLI + extension for browser automation across any shell-capable AI agent."],
      ["SenteLabsAI/OpenExecutive", "AI-powered virtual executive team — a single coherent executive persona backed by 8 specialist Claude agents (FastAPI + Next.js)."],
      ["vercel-labs/skills", "The open agent skills tool - npx skills"],
      ["can1357/oh-my-pi", "⌥ Coding agent with the IDE wired in"],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 5개의 정적 번역을 병기한다", () => {
    const cases = [
      ["sirmalloc/ccstatusline", "🚀 Beautiful highly customizable statusline for Claude Code CLI with powerline support, themes, and more."],
      ["ezBuilder/chatgpt2codex", "macOS-first local MCP and Actions runtime that gives ChatGPT real coding hands over trusted projects"],
      ["remorses/playwriter", "Chrome extension & CLI to let agents control your browser. Runs Playwright snippets in a stateful sandbox. Available as CLI or MCP"],
      ["devbrother2024/skills", "Reusable Agent Skills for AI coding workflows"],
      ["anthropics/claude-plugins-community", "Community plugin marketplace for Claude Cowork and Claude Code. Read-only mirror — submit plugins at clau.de/plugin-directory-submission."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 6개의 정적 번역을 병기한다", () => {
    const cases = [
      ["heyman333/agent-notion-template-docs", "Make your AI agent write documents like Notion — Claude Code skill that locks document structure & Notion visual style"],
      ["omacom/omarchy", "Beautiful, Modern & Opinionated Linux"],
      ["HKUDS/DeepTutor", "DeepTutor: Lifelong Personalized Tutoring. https://deeptutor.info/."],
      ["thebuggeddev/football-stadium", "A 3D football stadium to visualize where you sit in the seat before you buy it"],
      ["ln-dev7/logos-apps", "🎨 A free, open collection of 15,000+ clean SVG logos for apps, tools & tech brands."],
      ["vorssaintapp/vorssaint-utils", "Free and open-source macOS menu bar toolkit."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 6개의 정적 번역을 병기한다", () => {
    const cases = [
      ["h4ckf0r0day/obscura", "The headless browser for AI agents and web scraping"],
      ["Junhan2/oh-my-fable", "Claude Fable 5.1 prompting guide as Claude Code skills (KO/EN/ZH). Output quality goes up on Opus 5 and Sonnet 5 too."],
      ["ddalcu/mlx-serve", "Native LLM inference server for Apple Silicon. OpenAI + Anthropic API compatible. No Python. Includes MLX Core macOS app with chat, agent mode, and tool calling."],
      ["MobAI-App/simslim", "Run more iOS simulators on one Mac by disabling background daemons a simulator doesn't need"],
      ["zenstory-ai/oh-story-claudecode", "网文/小说写作 skill 包，覆盖长篇与短篇网络小说的扫榜、拆文、写作、去AI味、封面图全流程 | An all-in-one skill pack for long- and short-form web fiction."],
      ["career-ops-hq/career-ops", "Open-source AI job search: scan job portals, evaluate listings into a structured A-H report with a global 1-5 score, tailor your CV, track applications — runs locally in your AI coding CLI (Claude Code, Codex, OpenCode, Antigravity…)"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 2개의 정적 번역을 병기한다", () => {
    const cases = [
      ["pacifio/atlas", "Source control for agents. Use multiple coding agents, track their changes and query them in one place"],
      ["citrolabs/ego-lite", "The fastest browser for AI agents to run browser automation, built for sharing your logged-in browser state with your AI agents, like Codex or Claude Code, without disturbing you. Zero cost, zero config."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 3개의 정적 번역을 병기한다", () => {
    const cases = [
      ["DannyMac180/fable-advisor", "Claude Fable as an orchestrator for Opus, GPT and Grok"],
      ["anthropics/commerce-agents", "Reference blueprint for building shopping and merchant agents with Claude. Examples in retail, commerce, telecom, and entertainment included."],
      ["vorssaint/vorssaint-utils", "Free and open-source macOS menu bar toolkit."],
    ];
    assert.equal(cases.length, 3);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 5개의 정적 번역을 다시 병기한다", () => {
    const cases = [
      ["openai/codex-security", "OpenAI's Codex Security CLI and TypeScript SDK for finding, validating, and fixing security vulnerabilities. npm: https://www.npmjs.com/package/@openai/codex-security"],
      ["PaddlePaddle/PaddleOCR", "Turn any PDF or image document into structured data for your AI. A powerful, lightweight OCR toolkit that bridges the gap between images/PDFs and LLMs. Supports 100+ languages."],
      ["gridex/gridex", "A native macOS / windows / Linux database IDE built with Swift and AppKit. Connect to PostgreSQL, MySQL, SQLite, and Redis from a single app with a fast, keyboard-driven interface."],
      ["anthropics/anthropic-cli", "The CLI for the Claude API"],
      ["cursor/plugins", "Cursor plugin specification and official plugins"],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 1개의 정적 번역을 병기한다", () => {
    const cases = [
      ["lnkiai/m3e-canvas", "Sketch Material 3 Expressive screens in the browser and turn them into vibe-coding prompts."],
    ];
    assert.equal(cases.length, 1);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 26개의 정적 번역을 병기한다", () => {
    const cases = [
      ["google/agents-cli", "The CLI and skills that turn any coding assistant into an expert at creating, evaluating, and deploying AI agents on Google Cloud."],
      ["donvito/codex-astra-luna-orchestrator", "Use Astra as orchestrator and Luna for subagents in Codex"],
      ["XiaoDuoYa/codex-with-chatgpt", "ChatGPT thinks. Codex works. Use ChatGPT as the planning brain while keeping the Codex harness."],
      ["Appllama/appllama-skills", "A builder, not just a researcher. Agent skills that turn top-grossing app patterns into native-quality mobile screens."],
      ["fivetaku/pumasi", "Claude as PM + Codex CLI as parallel outsource developers — for large parallel coding tasks"],
      ["fivetaku/kkirikkiri", "Natural language team builder for Claude Code Agent Teams — create purpose-driven AI teams with a single sentence"],
      ["fivetaku/gptaku_plugins", "A Claude Code plugin marketplace for people who want to become AI Native"],
      ["momenbasel/PureMac", "Free, open-source macOS cleaner. CleanMyMac alternative with zero telemetry. Native SwiftUI, scheduled auto-cleaning, Xcode/Homebrew/system cache cleanup. MIT licensed."],
      ["DietrichGebert/ponytail", "Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote."],
      ["designed-by-ai/skills", "Agent skills"],
      ["fivetaku/gptaku-plugins-codex", "Codex-native GPTaku plugin marketplace"],
      ["openai/plugins", "OpenAI Plugins"],
      ["jo-inc/camofox-browser", "Stealth headless browser for AI agents — bypass Cloudflare, bot detection, and anti-scraping. Drop-in Puppeteer/Playwright replacement."],
      ["nteract/semiotic", "React data visualization library for streaming, networks, and AI-assisted development"],
      ["hsandhu/mobilecode", "mobilecode is a fork of opencode that builds and previews iOS and Android projects"],
      ["Tencent/teamai-cli", "Make Every Team AI Native"],
      ["browser-use/browser-use", "Agents that use the browser."],
      ["jaywcjlove/awesome-mac", " This project is dedicated to collecting high-quality macOS software and organizing them systematically by different categories for easy search and use."],
      ["vercel-labs/portless", "Replace port numbers with stable, named local URLs. For humans and agents."],
      ["ibelick/ui-skills", "Skills for Design Engineers"],
      ["pascalorg/editor", "Open-source 3D architectural editor with a local CLI, MCP tools, and practical workflows for humans and AI agents."],
      ["zilliztech/claude-context", "Code search MCP for Claude Code. Make entire codebase the context for any coding agent."],
      ["Novals83/5min-btc-polymarket", "OpenClaw skill for BTC 5-minute Polymarket momentum trading with configurable risk controls and optional hedge logic."],
      ["BoardUI/boardui", "React design system for agentic interfaces. Every free BoardUI component as source, with a working AI chat app on your own model key as the homepage."],
      ["opendataloader-project/opendataloader-pdf", "PDF Parser for AI-ready data. Automate PDF accessibility. Open-source."],
      ["supertone-oss-archive/supertonic", "Lightning-Fast, On-Device, Multilingual TTS — running natively via ONNX."],
    ];
    assert.equal(cases.length, 26);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("미동기화 Star 4개의 정적 번역을 병기한다", () => {
    const cases = [
      ["anthropics/claude-cookbooks", "A collection of notebooks/recipes showcasing some fun and effective ways of using Claude."],
      ["MochiDiffusion/MochiDiffusion", "Run Stable Diffusion on Mac natively"],
      ["kelviq/tare", "Ask Claude Code where your usage went. Token audit, limit diagnosis and usage forensics — built from the session logs already on your machine, nothing leaves it."],
      ["CopilotKit/OpenTag", "OpenTag: The Channels SDK starter application, a self-hosted AI on-call triage bot for Slack and Microsoft Teams, built with AG-UI and LangGraph. Fork it and ship your own."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub About가 비어 있는 신규 Star는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("revfactory/skills", null, null),
      "Robin이 만들어 쓰는 Claude Code 스킬 모음. Spring Boot 초기화, HWP, 이미지 생성, 에이전트 리서치, 워크로그, 크롤링 등을 포함합니다."
    );
    assert.equal(
      withKoreanTranslation("madwind0526/MeetingNote", null, null),
      "회의 기본 정보, 참석자, A/I List, Agenda를 관리하고 회의 오디오를 STT로 분석해 회의록 초안을 만드는 PC 앱입니다."
    );
  });

  it("GitHub About가 비어 있는 최신 Star는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("albertrim/polish-doc", null, null),
      "분석 결과, 회의록, 초안을 하나의 HTML 문서로 만드는 Claude Code 스킬입니다. 개발자가 아닌 독자를 위해 짧고 그림이 많으며 AI 티를 한 번 더 걷어 냅니다."
    );
    assert.equal(
      withKoreanTranslation("humanlayer/skills", null, null),
      "HumanLayer의 Claude Code 스킬 모음입니다. CLAUDE.md 개선, React prop 타입 좁히기, 반복 에이전트 루프 등을 포함합니다."
    );
  });

  it("GitHub About가 비어 있는 Star 1개는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("tobi/walgit", null, null),
      "객체 저장소 앞에 바이너리 하나 두는 Git 서버입니다. S3나 GCS 버킷을 원본으로 쓰고, 기계보다 큰 저장소도 스케일합니다."
    );
  });

  it("GitHub About가 비어 있는 신규 Star 1개는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("spotify/portal-ai-plugins", null, null),
      "Spotify Portal을 Claude Code, Codex, Cursor에 넣는 플러그인입니다. 카탈로그 검색, 서비스 브리핑, 진단, Portal 액션을 다룹니다."
    );
  });

  it("한글이 없던 신규 Star 4개의 정적 번역을 병기한다", () => {
    const cases = [
      ["NVIDIA/SkillSpector", "Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, security risks, prompt injection, data exfiltration, and supply-chain risks in Claude Code, Codex, and MCP skills before you install them."],
      ["vastsa/PI-Desktop", "Local-first AI coding agent desktop: Electron + Rust host core + pi Agent Harness + user-installable plugins"],
      ["redhat-et/ripwire", "The ripgrep of AI context: a zero-dependency C++23 CLI + MCP server for coding agents. Find what you want without reading the repo, then check you built what you meant — blast radius, tests-to-run, quality deltas. Signatures at 74.7% fewer bytes than bodies; every guess labelled, every loss published. Paddle out with a map."],
      ["google/artemis", "ARTEMIS turns natural-language instructions into reliable Android automation. It automates end-to-end workflows, captures logs, and integrates seamlessly with AI coding assistants such as Antigravity, Codex, and Claude Code.  It also achieves 99%+ success rate on AndroidWorld Benchmark.  Created by Google's Pixel-Test-Engineering (PTE) Fusion team."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 13개의 정적 번역을 병기한다", () => {
    const cases = [
      ["NVlabs/SoL-Pi", "SoL-Pi: Scaling Auto-Research Loops for Efficient Agent Harnesses"],
      ["penpot/penpot", "Penpot: The open-source design platform for Product teams that need scalable collaboration."],
      ["KumarSashank/motiscope", "Recreate any web animation from a screen recording. A motion-design plugin: analyzes motion (timing, easing, stagger, loops) and rebuilds it as GSAP / CSS / Framer Motion / Lottie code."],
      ["MongLong0214/commitlore", "Git-native decision memory for Claude Code, Codex, Cursor and other coding agents. Preserve constraints and rejected alternatives; surface only the decisions still in force."],
      ["graykode/abtop", "Like htop, but for AI coding agents. Monitor Claude    Code & Codex CLI sessions, tokens, context window,    rate limits, and ports in real-time."],
      ["najmuzzaman-mohammad/gawkbot", "open source grok bot. gawk bots automate your menial work via AI models and build you microapps to manage the outcome, so that you have a false sense of control."],
      ["Untrivial-ai/agent-orchestrator", "Run and supervise teams of coding agents from planning to merge. Any harness (Claude code, codex, +25 more). Desktop, web, mobile, and cloud agents."],
      ["htmlstreamofficial/preline", "Preline UI is an open-source set of prebuilt UI components based on the utility-first Tailwind CSS framework."],
      ["saadeghi/daisyui", "🌼 🌼 🌼 🌼 🌼  The most popular, free and open-source Tailwind CSS component library"],
      ["themesberg/flowbite", "Open-source UI component library and front-end development framework based on Tailwind CSS"],
      ["markmead/hyperui", "Free Tailwind CSS v4 components for your next project, designed to enhance your web development with the latest features and styles 🚀"],
      ["untitleduico/react", "Untitled UI React is the world’s largest collection of open-source React components built with Tailwind CSS and React Aria. Just copy, paste, and build."],
      ["radix-ui/themes", "Radix Themes is an open-source component library optimized for fast development, easy maintenance, and accessibility. Maintained by @workos."],
    ];
    assert.equal(cases.length, 13);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 17개의 정적 번역을 병기한다", () => {
    const cases = [
      ["deepset-ai/haystack", "Open-source AI orchestration framework for building context-engineered, production-ready LLM applications. Design modular pipelines and agent workflows with explicit control over retrieval, routing, memory, and generation. Built for scalable agents, RAG, multimodal applications, semantic search, and conversational systems."],
      ["BerriAI/litellm", "The fastest, litest AI Gateway. Rust core with Python SDK. Call 100+ LLM APIs in OpenAI (or native) format with cost tracking, guardrails, load balancing, and logging [Bedrock, Azure, OpenAI, Anthropic, OpenAI, VertexAI, vLLM, Nvidia NIM]"],
      ["567-labs/instructor", "structured outputs for llms "],
      ["pydantic/pydantic-ai", "How Python does AI. Agents, realtime voice, image generation, embeddings. Every model, every interface, typed end to end."],
      ["guardrails-ai/guardrails", "Adding guardrails to large language models."],
      ["confident-ai/deepeval", "The LLM Evaluation Framework"],
      ["vibrantlabsai/ragas", "Supercharge Your LLM Application Evaluations 🚀"],
      ["Arize-ai/phoenix", "AI Observability & Evaluation"],
      ["langfuse/langfuse", "🪢 Open source agent evals & observability: Trace, evaluate, and improve LLM applications with one open platform."],
      ["open-telemetry/opentelemetry-collector", "OpenTelemetry Collector"],
      ["jakeparkcolde/agent-worktree-orchestrator", "Control plane for AI coding agents using Git worktrees, Orca, Codex, and Claude."],
      ["nashsu/llm_wiki", "LLM Wiki is a cross-platform desktop application that turns your documents into an organized, interlinked knowledge base — automatically. Instead of traditional RAG (retrieve-and-answer from scratch every time), the LLM incrementally builds and maintains a persistent wiki from your sources。"],
      ["larashero3-dotcom/lieflat-charts", "Data visualization Skill for AI Agents, turning data into polished, interactive HTML charts. 面向 AI Agents 的数据可视化 Skill，将数据快速生成精致、可交互的 HTML 图表。"],
      ["moorcheh-ai/memanto", "Memory that AI Agents Love!"],
      ["OpenDCAI/GameFactory-3A", "A comprehensive open-source 3A game-generation skill and asset framework."],
      ["Agents365-ai/drawio-skill", "Agent skill that turns natural language, code, Terraform/K8s, SQL, OpenAPI, AsyncAPI and Protobuf sources into editable, tested draw.io architecture diagrams: incremental sync, multi-view projection, drift diff, CI architecture tests, whiteboard derasterize, interactive HTML/PPTX/Mermaid exports."],
      ["herdrdev/herdr", "the runtime your coding agents live on"],
    ];
    assert.equal(cases.length, 17);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub About가 비어 있는 vphone-cli는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("Lakr233/vphone-cli", null, null),
      "Apple Virtualization.framework와 PCC 연구 VM으로 가상 아이폰을 띄우는 CLI입니다."
    );
  });

  it("한글이 없던 신규 Star 9개의 정적 번역을 병기한다", () => {
    const cases = [
      ["Nexvyn/runeicons", "Rune Icons is a set of 900+ icons, each drawn in five styles."],
      ["getopenpost/openpost", "Create, adapt, schedule, and track social posts. Open-source, hosted or self-hosted."],
      ["StacDev/stac", "Stac is a Server-Driven UI (SDUI) framework for Flutter, enabling you to create stunning, cross-platform applications dynamically with JSON. Build and update your app's UI in real-time with ease and flexibility!"],
      ["MobAI-App/mobai-dev", "Everything a coding agent needs to build iOS apps from a Linux sandbox"],
      ["Vincentwei1021/anything2explainer", "Topic in, narrated explainer video out. A Claude Code / Codex skill that turns any topic into a black-canvas motion-graphics explainer video with TTS voiceover, subtitles and a chapter progress bar. Chinese or English; every frame drawn in code with Remotion."],
      ["yorukot/superfile", "Pretty fancy and modern terminal file manager"],
      ["34306/vphone-aio", "1 script run the vphone"],
      ["colbymchenry/codegraph", "Pre-indexed code knowledge graph, auto syncs on code changes, for Claude Code, Codex, Gemini, Cursor, OpenCode, AntiGravity, Kiro, CoPilot, and Hermes Agent — fewer tokens, fewer tool calls, 100% local"],
      ["ItzCrazyKns/Vane", "Vane is an AI-powered answering engine."],
    ];
    assert.equal(cases.length, 9);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["vinzdg/codenotch", "A macOS app that pins usage limits from Claude Code, Cursor, Codex, and Antigravity to a screen edge."],
      ["HolmesGPT/holmesgpt", "SRE Agent - CNCF Sandbox Project"],
      ["fleetbase/fleetbase", "Modular logistics and supply chain operating system (LSOS)"],
      ["Emanuele-web04/synara", "The best place to build with your AI sub"],
      ["Jakubantalik/transitions.dev", "Collection of the most essential transitions for web apps, skill for agents and Refine tool for agents"],
      ["Aider-AI/aider", "aider is AI pair programming in your terminal"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 1개에 한국어 설명을 병기한다", () => {
    const description =
      "A coding-agent skill for multi-phase security audits with independently verified, machine-readable findings";
    const result = withKoreanTranslation(
      "cloudflare/security-audit-skill",
      description,
      null
    );
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("한글이 없던 신규 Star ObsidianUI에 한국어 설명을 병기한다", () => {
    const description = "React & Tailwind CSS Components Library";
    const result = withKoreanTranslation(
      "Atharvsinh-codez/ObsidianUI",
      description,
      null
    );
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("한글이 없던 신규 Star 15개의 정적 번역을 병기한다", () => {
    const cases = [
      ["roboflow/supervision", "We write your reusable computer vision tools. 💜"],
      ["nexu-io/html-anything", "✨ The agentic HTML editor — your local AI agent writes the HTML, you ship it. 🚀 75 Skills × 9 Surfaces (magazine · deck · poster · XHS / tweet · prototype · data report · Hyperframes) 🛡️ Sandboxed preview · 📤 1-click to WeChat / X / Zhihu / HTML / PNG 🔑 Zero API key — Claude Code / Cursor / Codex / Gemini / Copilot / OpenCode / Qwen / Aider."],
      ["imputnet/cobalt", "best way to save what you love"],
      ["hypit-ai/hypit", "Clone any viral video with AI agents. Not just a script, the whole workflow: swap the face, the words, the B-roll, ship 100 variants in one command, and get your 100M views."],
      ["HKUDS/OpenSpace", "\"OpenSpace: The Skill Management Layer for AI Agents\" -- https://open-space.cloud/"],
      ["AlexAI-MCP/Crab-Archi-Design", "Original-SVG-first architectural community design copilot framework with mandatory OpenCrab MCP workflow."],
      ["nilbuild/page-mascot", "A mascot that watches the cursor and blinks when you poke it"],
      ["ArchiveBox/ArchiveBox", "🗃 Open source self-hosted web archiving. Takes URLs/browser history/bookmarks/Pocket/Pinboard/etc., saves HTML, JS, PDFs, media, and more..."],
      ["dgtlmoon/changedetection.io", "Best and simplest tool for website change detection, web page monitoring, and website change alerts. Perfect for tracking content changes, price drops, restock alerts, and website defacement monitoring—all for free or enjoy our SaaS plan!"],
      ["reactive-resume/reactive-resume", "A one-of-a-kind resume builder that keeps your privacy in mind. Completely secure, customizable, portable, open-source and free forever. Try it out today!"],
      ["searxng/searxng", "SearXNG is a free internet metasearch engine which aggregates results from various search services and databases. Users are neither tracked nor profiled."],
      ["NationalSecurityAgency/ghidra", "Ghidra is a software reverse engineering (SRE) framework"],
      ["samasante/liquid-glass", "Apple-style Liquid Glass for the web — a headless React lens that refracts the live DOM in Safari, Firefox and Chrome. Zero dependencies."],
      ["shadcn-ui/lint", "An agent-first linter for Tailwind design systems. Write design system rules that agents can verify."],
      ["thaw-app/Thaw", "The open source menu bar manager"],
    ];
    assert.equal(cases.length, 15);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 4개의 정적 번역을 병기한다", () => {
    const cases = [
      ["rowboatlabs/rowboat", "Open-source AI coworker, with memory"],
      ["opencoredev/bg0", "Private, unlimited background removal that runs in your browser."],
      ["multica-ai/multica", "Make humans and AI agents work as one team — open-source and self-hostable."],
      ["SnailSploit/Claude-Red", "claude-red is a curated library of offensive security skills designed for the Claude skills system. Each skill is a structured SKILL.md file that primes Claude with expert-level methodology for a specific attack surface — from SQLi to shellcode, EDR evasion to exploit development."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 신규 Star 5개와 About가 바뀐 rowboat의 정적 번역을 병기한다", () => {
    const cases = [
      ["zenbu-labs/terminal-browser", "A browser inside your terminal"],
      ["trycua/cua", "Scale computer-use 2.0 with open-source drivers, cross-OS fleets, and benchmarks for training, evaluation, and data generation."],
      ["bobeff/open-source-games", "A list of open source games."],
      ["django/django", "The Web framework for perfectionists with deadlines."],
      ["anthropics/claude-code", "Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you code faster by executing routine tasks, explaining complex code, and handling git workflows - all through natural language commands."],
      ["rowboatlabs/rowboat", "The multiplayer personal assistant for work"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub About가 비어 있는 Star 2개는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("browser-use/jev-ultrafast", null, null),
      "가장 빠르고 저렴한 웹 에이전트입니다."
    );
    assert.equal(
      withKoreanTranslation("jgraph/drawio-mcp", null, null),
      "draw.io 공식 MCP 서버입니다. LLM이 draw.io 에디터에서 다이어그램을 만들고 열 수 있게 합니다."
    );
  });

  it("한글이 없던 최신 Star 8개의 정적 번역을 병기한다", () => {
    const cases = [
      ["browser-use/jev-ultrafast", "i. am. speed."],
      ["typesafe-ai/skills", "Agent skills for building with TypeSafe's System One API"],
      ["appeeky/aso-skills", "AI agent skills for App Store Optimization (ASO) and app marketing. Built for indie developers, app marketers, and growth teams who want Cursor, Claude Code, or any Agent Skills-compatible AI assistant to help with keyword research, metadata optimization, competitor analysis, and app growth."],
      ["tamaratran/fast-jev-compaction", "Claude Code plugin that replaces the compaction summary with Jev decisions: every tool call and result is scored in one fast request, stale ones are dropped or truncated, everything kept stays verbatim."],
      ["yetone/cumora", "Where agent teams gather. Cross-platform team chat where AI agents are first-class teammates — with cloud or bring-your-own (Claude Code / Codex) brains."],
      ["cbrock84/headcount", "An agent organization structured as a company — 15+ departments, 125+ skills, each independently installable, citing the standards and regulators that settle the question. Runs in Claude Code and ChatGPT."],
      ["AhmadIbrahiim/Website-downloader", "💡  Download the complete source code of any website (including all assets). [ Javascripts, Stylesheets, Images ]  using Node.js  "],
      ["rowboatlabs/rowboat", "AI coworker with memory and collaboration"],
    ];
    assert.equal(cases.length, 8);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["0x8905/naver-blog-automation", "Draft, review, and optionally save posts to your own Naver blog. Frozen core + taste packs so any agent can fit it to its user."],
      ["syncthing/syncthing", "Open Source Continuous File Synchronization"],
      ["superagents-lab/jev-search", "Search the web with TypeSafe's Jev: source selection, query understanding and relevance ranking. Built with Search1API."],
      ["loopx-project/loopx", "Long-horizon agent control plane for durable, governed work across Codex, Claude Code, and other harnesses."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 3개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["unicodef1wn/grokbot-field-notes", "Rules, playbooks, bot roles and a failure log from the xAI Grok Bot team's 72-hour live build. Drop AGENTS.md into your repo and go."],
      ["kerpopule/hermes-jev-skills", "Jev-powered model routing, memory, compaction, skill selection, computer and browser use for Hermes agents (also Claude Code and Codex)"],
      ["starc007/ui-components", "Motion components for React.  Copy, paste, done."],
    ];
    assert.equal(cases.length, 3);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("앱에 없던 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["miqdadbadjuber/anti-slop", "Rules for an AI coding agent to filter out generic AI-generated UI designs, text, and code."],
      ["qkal/Canny", "Stops AI coding agents from claiming work is done without evidence. Deterministic hooks decide, TypeSafe's Jev advises. Append-only ledger, zero runtime dependencies."],
      ["lahfir/agent-desktop", "Agent Desktop gives any agent reliable computer use on the desktop. Built with Rust, it sees any app's real UI structure through OS accessibility trees and operates it — refs stay stable and actions stay safe to retry, instead of guessing from pixels."],
      ["devagrawal09/jev-review", "A staged code-review workflow and local dashboard built with TypeSafe Jev."],
      ["0xNatoshi/jev-codex-router", "Per-turn model & reasoning routing for Codex, driven by Jev (TypeSafe System One): picks the model, thinking depth and speed mode for every turn."],
      ["vercel-labs/json-render", "The Generative UI framework"],
      ["parsingk/Astera", "Desktop app for running and orchestrating many Claude Code and Codex sessions — account rolling on usage limits, git worktree isolation, and Slack remote control."],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub About가 비어 있는 Rewamp-UI는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("palakonweb/Rewamp-UI", null, null),
      "복사해 붙여 넣는 React 컴포넌트 라이브러리입니다. Framer Motion으로 만든 인터랙션 컴포넌트를 코드베이스에 직접 넣으며, NPM 래퍼 없이 코드를 소유합니다."
    );
  });

  it("한글이 없던 최신 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["CopilotKit/openmuse", "A personal agent with a browser, terminal, files, and work that keeps going built with CopilotKit and AG-UI."],
      ["browser-use/jev-ultrafast", "Fastest and cheapest web agent"],
      ["StarTrail-org/LEANN", "[MLsys2026 Best Paper]: https://arxiv.org/abs/2506.08276. RAG on Everything with LEANN. Enjoy 97% storage savings while running a fast, accurate, and 100% private RAG application on your personal device."],
      ["shadcn-labs/pdfcn", "Beautiful pdf components, built on Takumi and Forme. 100% Free, Zero config, one command setup."],
      ["browserbase/stagehand", "The SDK to extract data and interact with any site on the web. Get started with Claude Code, Codex, Eve, Mastra, and more."],
      ["google/ax", "Google's open agentic orchestration runtime"],
      ["open-slide/open-slide", "A slide framework built for agents."],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("한글이 없던 최신 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["multimodal-art-projection/YuE", "YuE2: frontier music generation with symbolic planning, zero-shot covers, and agentic music editing."],
      ["rullerzhou-afk/clawd-on-desk", "A pixel desktop pet that watches Claude Code, Codex, Cursor & other AI coding agents — so you don't have to."],
      ["driceroland/Search", "A small, fast WebKit browser for macOS, by Office Commun."],
      ["FxEmbed/FxEmbed", "Fix X/Twitter and Bluesky embeds! Use multiple images, videos, polls, translations and more on Discord, Telegram and others"],
      ["every-app/open-seo", "Open source alternative to Semrush and Ahrefs"],
      ["davila7/claude-code-templates", "CLI tool for configuring and monitoring Claude Code"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("GitHub About가 비어 있는 financial-services는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("anthropics/financial-services", null, null),
      "금융 서비스 업무용 Claude 참고 에이전트, 스킬, 데이터 커넥터입니다. 투자은행, 주식 리서치, 사모펀드, 자산관리 워크플로를 다룹니다."
    );
  });

  it("오늘 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["devdotfast/whiteboard", "open-source canvas for thoughtful software design"],
      ["Comfy-Org/workflow_templates", "ComfyUI template workflows"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-26에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["JakeB-5/todo-flow", "Pick TODOs. Let replaceable agents carry them through parallel work, review and verified delivery."],
      ["LibreOffice/core", "Read-only LibreOffice core repo - no pull request (use gerrit instead https://gerrit.libreoffice.org/) - don't download zip, use https://dev-www.libreoffice.org/bundles/  instead"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-27에 추가된 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["microsoft/data-formulator", "🪄 Data Formulator is an interactive AI-powered data analysis system makes it easy to connect, explore and visualize data."],
      ["wong2/cf-mailroom", "Self-hosted email for humans and AI agents, on Cloudflare"],
      ["AmanShakya0018/forgeui", "A library of React components for smooth, fast front-end development."],
      ["panel-ui/PanelUI", "High-performance React Native components for Expo."],
      ["Gimanh/taskview-community", "TaskView is a self-hosted project and task management platform focused on clarity, ownership, and control. TaskView is built for teams that want a transparent, self-hosted alternative to SaaS task managers."],
      ["inline-chat/inline", "Inline is the chat app you always wanted. Fast, native, lightweight, open, secure and the delightful interface for working with agents, teammates and friends."],
      ["dream-num/univer", "The Office Harness for AI Agents — Spreadsheets, Docs, Slides, Canvas, Relational Tables, and PDF in one runtime."],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-27에 이어서 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Anil-matcha/awesome-muse-connectors", "A source-backed catalog of Meta Muse integrations and community connector skills, with capability, authentication, and permission notes."],
      ["ollaya-dev/ollaya", "Run open decision models locally: pull and serve Laya, decider, NLI and GLiClass behind a TypeSafe-compatible API. Ollama for decision models."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-28에 추가된 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["jaywcjlove/awesome-swift-macos-apps", "A curated collection of open-source macOS applications built with Swift"],
      ["oblien/openship", "Self-hosted deployment platform"],
      ["jithin-sabu/purge-app", "Free up your Mac, safely. Clears the cache and junk it piles up on its own. Open source, and everything goes to the Trash, so nothing is ever lost."],
      ["satnaing/shadcn-admin", "Admin Dashboard UI built with Shadcn and Vite."],
      ["mobile-next/mobile-mcp", "Model Context Protocol Server for Mobile Automation and Scraping (iOS, Android, Emulators, Simulators and Real Devices)"],
      ["Runeicons/runeicons", "Rune Icons is a set of 900+ icons, each drawn in five styles."],
      ["voyager-crew/voyager", "Enhancement suite for Gemini, AI Studio, Claude, ChatGPT & DeepSeek — plus a prompt manager for any website, DeepSeek Harness included. / 面向 Gemini、AI Studio、Claude、ChatGPT 与 DeepSeek 的增强套件；其中的提示词管理器可用于任意网站，如 DeepSeek Harness。"],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-28에 이어서 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["chaseai-yt/claudex-loop", "Claude Code skill: four-phase plan hardening (recon, interrogate, Codex adversarial review, cross-model build & inspection) — two AI models harden your plan before a line of code exists, then swap jobs to build it. Whoever built it never grades it."],
      ["rorkai/App-Store-Connect-CLI", "Fast, scriptable CLI for the App Store Connect API. Automate TestFlight, builds, submissions, signing, analytics, screenshots, subscriptions, and more"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-29에 추가된 Star 9개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Appllama/liquid-glass-chat-ui", "Explore liquid-glass chat UIs with animated portraits, interactive stories, and floating composers."],
      ["radiumcoders/23rd.dev", "Opinionated UI Components for shippers. An open source library of tasteful Web components. Framework agnostic. Copy, paste, ship."],
      ["microsoft/SkillOpt", "SkillOpt is a text-space optimizer that trains reusable natural-language skills for frozen LLM agents through trajectory-driven edits, validation-gated updates, and deployable best_skill.md artifacts."],
      ["iurvish/uselayouts", "Free premium animated React components and micro-interactions built with Framer Motion and Tailwind CSS"],
      ["ix-infrastructure/Ix", "Understand any codebase instantly. System intelligence for codebases, built for humans and AI."],
      ["shadcn-labs/shadercn", "Beautiful shader components, built on vgpu and TypeGPU. 100% Free, Zero config, one command setup."],
      ["changeroa/StyleGallery", "describe useful style patterns"],
      ["legions-developer/evilcharts", "EvilCharts is an open-source chart UI website built with shadcn and Recharts, beautifully designed and handcrafted."],
      ["backnotprop/plannotator", "Annotate and review coding agent plans and code diffs visually, share with your team, send feedback to agents with one click."],
    ];
    assert.equal(cases.length, 9);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-30에 추가된 Star 1개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Anil-matcha/open-dots", "Open-source, self-hosted AI agent workspace and alternative to OpenAI Dots, Meta Muse, Grok Bot, Instinct, Manus Cue, Claude Cowork, and ChatGPT agent. MIT-licensed; includes chat, connectors, approvals, and optional computer use. Early prototype."],
    ];
    assert.equal(cases.length, 1);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-09-30에 이어서 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["ghostty-org/ghostty", "👻 Ghostty is a fast, feature-rich, and cross-platform terminal emulator that uses platform-native UI and GPU acceleration."],
      ["termux/termux-app", "Termux - a terminal emulator application for Android OS extendible by variety of packages."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-01에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["intent-hq/intent", "Monorepo for the Intent platform — tracks intentd, cloudlands-fe, and ios as submodules; docs, CI, and release orchestration"],
      ["cyjoon68/super-resume", "AI-powered resume builder"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-02에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["weave-os/router", "Model router for agentic systems. Routes every prompt to the right model in <50ms. Cut costs 40-70% with just an endpoint change."],
      ["devswha/herdr-web-ui", "Browser and phone client for herdr: chat and live terminal for every agent pane, remote PCs over SSH, web push alerts"],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-04에 추가된 Star 12개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["HarnessMD/munder-difflin", "an open-source alternative to the dots, bots and muses of the world, run an office of claude code/codex like agents on your laptop, sandboxes or anywhere, uses your existing subscriptions"],
      ["e2b-dev/E2B", "Open-source, secure environment with real-world tools for enterprise-grade agents."],
      ["SWE-bench/SWE-bench", "SWE-bench: Can Language Models Resolve Real-world Github Issues?"],
      ["tjboudreaux/cc-thinking-skills", "28 eval-informed mental models and critical-thinking skills for Claude Code, GitHub Copilot, Codex, Cursor, and other Agent Skills-compatible tools"],
      ["danyuchn/asd-ste100-skill", "ASD-STE100 Simplified Technical English rules, repurposed as a Claude Code skill for rewriting ambiguous agent-facing English."],
      ["daytonaio/daytona", "Daytona is a Secure and Elastic Infrastructure for Running AI-Generated Code"],
      ["RooCodeInc/Roo-Code", "Roo Code gives you a whole dev team of AI agents in your code editor."],
      ["cline/cline", "Autonomous coding agent as an SDK, IDE extension, or CLI assistant."],
      ["SWE-agent/SWE-agent", "SWE-agent takes a GitHub issue and tries to automatically fix it, using your LM of choice. It can also be employed for offensive cybersecurity or competitive coding challenges. [NeurIPS 2024] "],
      ["carnot-tech/consulting-pptx-skill", "AIにまじなPPTXを作らせるClaude Codeスキル — スライド規約＋62型スライド型カタログ（SlideSpec 36型＋自由記述27パーツ）＋生成パイプライン＋機械チェック"],
      ["jarrodwatts/claude-image-view", "See the images you paste into Claude Code: thumbnails above the prompt instead of bare [Image #1] tags"],
      ["cloudflare/cloudflare-os", "Agent workspace built on Cloudflare Workers for creating documents, building apps, and running agents with your company’s context and systems."],
    ];
    assert.equal(cases.length, 12);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-04에 About가 비어 있는 Star 2개는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("nid1104/zeroboard4-new", null, null),
      "제로보드 4.1 pl9를 최신 PHP 환경에서 돌아가도록 고친 버전입니다."
    );
    assert.equal(
      withKoreanTranslation("0xdesign/design-plugin", null, null),
      "UI 디자인 결정을 빠르게 반복하며 고르는 Claude Code 플러그인입니다. 컴포넌트나 페이지의 서로 다른 안을 여러 개 만들고, 브라우저에서 나란히 비교한 뒤 고른 점을 반영해 다듬습니다."
    );
  });

  it("2026-10-05에 추가된 Star 9개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["omlahore/RemoveMacAI", "Turn off Apple Intelligence on macOS 27 and get its disk space back. One command, fully reversible."],
      ["vercel/next.js", "The React Framework"],
      ["infiniflow/ragflow", "RAGFlow is a leading open-source Retrieval-Augmented Generation (RAG) engine that fuses cutting-edge RAG with Agent capabilities to create a superior context layer for LLMs"],
      ["docling-project/docling", "Get your documents ready for gen AI"],
      ["microsoft/graphrag", "A modular graph-based Retrieval-Augmented Generation (RAG) system"],
      ["rohitg00/ai-engineering-from-scratch", "Learn it. Build it. Ship it for others."],
      ["lidge-jun/design-isms", "35 design -isms visual reference board with AI mockups, live examples, prompts, and component-level dev notes."],
      ["uppinote20/claude-pets", "A pixel pet that lives in a Claude Code pane: it wanders, reacts to your session, and grows as you work"],
      ["datalab-to/lift", "Extract structured data from documents quickly and accurately."],
    ];
    assert.equal(cases.length, 9);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-05에 About가 비어 있는 Star 2개는 한국어만 채운다", () => {
    const korean = "Next.js 16, React 19, Tailwind CSS 4로 만든 시작 템플릿입니다. 컴포넌트와 페이지를 쓰기 전에 CONVENTIONS.md를 따릅니다.";
    assert.equal(withKoreanTranslation("kargulstudio/workflow-editor", null, null), korean);
    assert.equal(withKoreanTranslation("kargulstudio/sales-crm", null, null), korean);
  });

  it("2026-10-06에 추가된 Star 5개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["alexgreensh/attention-span", "Make your agents talk human. ADHD-friendly output styles for Claude Code, Codex, and others. So you can pay attention, not tokens."],
      ["dmmulroy/anti-slop", "Opinionated Oxlint rules for rejecting low-evidence TypeScript and JavaScript patterns"],
      ["OrchestratorInc/agent-orchestrator", "Run and supervise teams of coding agents from planning to merge. Any harness (Claude code, codex, +25 more). Desktop, web, mobile, and cloud agents."],
      ["birobirobiro/awesome-shadcn-ui", "A curated list of awesome things related to shadcn/ui."],
      ["pauljoda/Crest", "An open source browser for Mac, iPhone, and iPad."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-06에 About가 비어 있는 kanban은 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("kargulstudio/kanban", null, null),
      "Next.js 16, React 19, Tailwind CSS 4로 만든 시작 템플릿입니다. 컴포넌트와 페이지를 쓰기 전에 CONVENTIONS.md를 따릅니다."
    );
  });

  it("2026-10-07에 추가된 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["sinaptik-ai/pandas-ai", "Chat with your database or your datalake (SQL, CSV, parquet). PandasAI makes data analysis conversational using LLMs and RAG."],
      ["tinyhumansai/openhuman", "OpenHuman is the fastest, cheapest, most efficient open-source agent harness. Written in Rust"],
      ["djfksjd/castor", "CASTOR: an engineering gate skill for AI agents (Claude Code + Codex CLI). Code, firmware, HDL and hardware design. Formerly ironcode."],
      ["storytold/photocraft", "An open-source, clean-room reimplementation of Adobe Photoshop in pure Rust"],
      ["shhivv/arc-cua", "Superfast action layer for computer-use agents, on MacOS."],
      ["tester-army/e2e", "Next generation e2e testing framework for web and mobile apps."],
      ["mindsdb/mindshub", "The unified workspace where open-source models get things done for you."],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-08에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["prekuter/dryforge", "Bounded-autonomy plugin harness for agents. Intent to implementation: ready, then go."],
      ["gmh5225/awesome-skills", "A curated list of Agent Skills, resources, and tools for AI coding agents like Claude Code, Codex, Gemini CLI, GitHub Copilot, and more."],
      ["morluto/rea", "Reverse engineer anything with agents, from app behavior down to native binaries."],
      ["yihui-dev/awesome-opus5-5-videos", "A growing collection of viral videos made with Claude Opus 5.5 and the prompts behind them. Watch each original next to a live remake on Skillry. Updated regularly."],
      ["carnot-tech/jinba-consulting-pptx-skill", "AIにまじなPPTXを作らせる Claude Code / Codex スキル"],
      ["VictorTaelin/OptMem", "Permanent memory for AI agents. A 426-token prompt, a script, plug and play."],
      ["jungjin0003/Claude-Mythos-5.1-System-Prompt", "The Claude Mythos 5.1 System Prompt"],
      ["jkf87/ide-mod", "Claude Code IDE pane mod: agent board, file tree and HWP/PDF viewer, system status, Claude/Codex/Antigravity usage band, session handoff"],
      ["samyost1/3dicon", "One prompt in, a looping animated 3D icon out — with real transparency. A Claude Code skill."],
      ["mvschwarz/openrig", "Build your own network of agents from Claude Code, Codex and Pi: persistent teams with roles, shared context and owned work."],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-08에 About가 비어 있는 t3code는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("pingdotgg/t3code", null, null),
      "T3 Code는 에이전트 하네스 조종면입니다. 컴퓨터에 있는 Claude Code, Codex, Cursor, Grok Build, OpenCode, Google Antigravity를 모바일, 웹, 데스크톱 앱에서 다룹니다."
    );
  });

  it("2026-10-09에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["xingkongliang/skills-manager", "A lightweight desktop app to manage, sync, and organize AI agent skills across 50+ coding tools — Claude Code, Codex, Cursor, Copilot, Gemini CLI, and more."],
      ["BuilderIO/skills", "Skills for agents"],
      ["statelyai/graph", "Universal utilities for working with graphs"],
      ["ejbills/DockDoor", "Window peeking, alt-tab and other enhancements for macOS"],
      ["achammah/claude-chat-clean", "A clean chat view for Claude Code: your messages and Claude's replies, tool calls folded away"],
      ["jakubkrehel/skills", "A collection of agent skills that help you build great interfaces."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-09에 이어서 추가된 Star 1개에 한국어 설명을 병기한다", () => {
    const description = "Agent skill: product URL → 16:9 launch film (EN/KO). Real UI captures, one-take VO, beat-locked motion, −14 LUFS mp4.";
    const result = withKoreanTranslation("chacha95/demo-video-creator", description, null);
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("2026-10-10에 추가된 Star 5개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["midnightai-apps/midnightai-shelf-releases", "Official signed macOS downloads and updates for Midnight Shelf. Distribution only; source is maintained separately."],
      ["hieunc229/mailflare", "Email for professionals and teams"],
      ["KnifeLemon/Filee", "Free, open-source file converter. Convert 180+ formats offline by drag & drop — images, PDF, Word, Excel, PowerPoint, HWP/HWPX, video, audio, e-books and archives. No upload, no Office needed."],
      ["noahdunnagan/fsearch", "Whole-disk file search for macOS: fuzzy names, typo tolerance, indexed content grep. ~1 ms over 8M files."],
      ["zeusinsight/FinderSearch", "A native macOS file browser with fast fuzzy filename search, powered by fsearch."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-11에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Heoooooon/lazy-starter-kit", "One safe command (or a signed GUI) to set up Claude Code, Codex and a dev environment on macOS, Linux and Windows. Dry-run first, repeatable, tested. 一键搭建 AI 编程环境"],
      ["oh-my-mermaid/oh-my-mermaid", "Turn complex codebases into clear, navigable architecture diagrams with Claude Code."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-11에 About가 비어 있는 oss-scanner는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("anthropics/oss-scanner", null, null),
      "Anthropic의 OSS Scanner입니다. 중요한 오픈소스 저장소의 보안 취약점을 검사하는 서비스입니다."
    );
  });

  it("2026-10-12에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["cocoindex-io/cocoindex-code", "A super light-weight embedded code search engine CLI (AST based) that just works -  improves speed and efficiency for coding agent  🌟 Star if you like it!"],
      ["LeeJuls/ai-relay", "Local message relay between existing Codex Desktop and Claude Code conversations. Experimental Windows preview, MIT licensed."],
      ["gholtzap/lintapple", "It should be impossible for AI to make a bad UI."],
      ["Louis-CFM/coucou", "A tiny friend in your Mac's notch and on your iPhone that keeps an eye on your AI coding agents: Claude Code, Codex, Cursor, Gemini CLI, Antigravity and more. Approve from the notch or your Lock Screen."],
      ["f/prompts.chat", "f.k.a. Awesome ChatGPT Prompts. Share, discover, and collect prompts from the community. Free and open source — self-host for your organization with complete privacy."],
      ["Paymenter/Paymenter", "Free and open-source webshop solution for hostings"],
      ["krishhgg/Insomnia", "A macOS menu bar app that safely keeps your MacBook awake with the lid closed, for timed agent sessions."],
      ["penso/herdr-gpui", "Native client for Herdr on macOS, Linux, and Windows, built with Rust and GPUI. View terminal sessions, workspaces, Git worktrees, and agent activity through your local Herdr daemon."],
      ["dalsoop/rustdesk", "RustDesk 1.5.0 fork with Android Korean input fixes: Hangul/F18 toggle key, dubeolsik key composition, soft keyboard jamo fix (#7727)"],
      ["elementalsouls/Claude-BugHunter", "A Claude Code skill bundle for bug hunting and external red-team work - 82 skills, 15 slash commands, 681 disclosed-report patterns curated across 24 core vulnerability classes, plus enterprise identity + infrastructure attack matrices."],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-13에 추가된 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["juliobsz/skills", "An agent skill that builds award-caliber websites from one line"],
      ["0x4m4/hexstrike-ai", "HexStrike AI MCP Agents is an advanced MCP server that lets AI agents (Claude, GPT, Copilot, etc.) autonomously run 150+ cybersecurity tools for automated pentesting, vulnerability discovery, bug bounty automation, and security research. Seamlessly bridge LLMs with real-world offensive security capabilities."],
      ["TGoddessana/alpine-code", "Open-source coding agent that's friendly to non-developers and puts you in control of everything, down to its tools. Desktop app and CLI."],
      ["abue-ammar/tinycast", "Tinycast — a tiny, fully native macOS launcher, hotkeys, and clipboard history."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-14에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["trailhq/Trail-Code", "Turbocharge Claude Code, Cursor, Codex, Gemini & every coding agent: faster, cheaper, with contextual understanding specific to your codebase."],
      ["Blackman99/deskfolk", "Hand it off. Walk away. Return to results."],
      ["naveedharri/baalda", "The team second brain. Plain Markdown files on your disk, edited together in real time, and read and written by your AI like a teammate."],
      ["plugin87/ux-ui-agent-skills", "Turn Claude into a senior design architect: DTCG tokens, 52 components, WCAG 2.2 AA-AAA, 138 design systems, any-framework code, and 50 objective gates that fail the build instead of faking success."],
      ["kuratlielia/arc-library", "Arc Library: free, open source React components with calm motion. Copy the code or install with the shadcn CLI."],
      ["QingYunA/answer-me-with-html", "Answer me with HTML — an agent skill that answers hard questions with a one-page HTML you can actually read. 让 AI Agent 用一页 HTML 回答复杂问题。"],
      ["vxcontrol/pentagi", "Fully autonomous AI Agents system capable of performing complex penetration testing tasks"],
      ["Seokwoooo/astra-xray", "Audit and tune what Codex loads for GPT-6 Astra."],
      ["Seokwoooo/DELETE-DENIED", "A zero-daemon safety boundary that prevents Codex from deleting critical parent paths."],
      ["Seokwoooo/lucian-uxui-prompt", "200 interactive UI elements you can try live, then copy as an AI prompt or working code. Light/dark, MIT."],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-15에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["yuting0624/antigravity-for-claude-code", "Claude Code plugin: run the Antigravity CLI (Gemini) as a collaborating sub-agent with intelligent model routing across the SDLC. Community project; not affiliated with Google/Anthropic."],
      ["pch/rawmakase", "📸 Free, fast, Lightroom-compatible RAW photo editor for Linux, macOS, and Windows."],
      ["tracewayapp/traceway", "The only tool you need to know what is happening and how to fix it."],
      ["Illyism/seo-skills", "SEO skills for Claude Code, Cursor and Codex: SEO autopilot, title tags, blog refreshes, backlinks, customer journeys, video transcripts and copywriting."],
      ["Shubhamsaboo/awesome-llm-apps", "100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source."],
      ["Coder-World04/Complete-System-Design", "This repository contains everything you need to become proficient in System Design"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-16에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["ibelick/motion-primitives", "UI kit to make beautiful, animated interfaces, faster. Customizable. Open Source."],
      ["madebymustafa/design-taste", "24 open-source agent skills that turn taste into instructions — ten genre identities, each proven by a same-brief before/after demo"],
      ["ui-layouts/uilayouts", "UI Layouts isn’t just a library. It’s your complete front-end universe with components, effects, design tools, and ready-to-use blocks, everything you need to build modern interfaces, faster."],
      ["DavidHDev/canvas-ui", "A library of creative canvas components. Real HTML with WebGL effects running over it. React, Vue, Svelte, vanilla."],
      ["ui-layouts/cursify", "Cursor Animation Library for React & Next.js"],
      ["paper-design/shaders", "Zero-dependency canvas shaders that can be installed from npm or designed in Paper"],
      ["marvkr/better-design", "🎨 Open-source design MCP server + shadcn/ui registry — AI design systems for Claude Code, Cursor, Codex, GitHub Copilot & any MCP client. 31 brand-grade themes (Linear, Stripe, Vercel, Notion, Apple, Supabase, Figma…) + design tokens, UI principles & WCAG rules. Install any component with one command."],
      ["superdesigndev/superdesign", "AI Product Design Agent - Open Source"],
      ["earthtojake/text-to-cad", "Give your agent CAD superpowers."],
      ["HKUDS/CLI-Anything", "\"CLI-Anything: Making ALL Software Agent-Native\" -- CLI-Hub: https://clianything.cc/"],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-16에 이어서 추가된 Star 1개에 한국어 설명을 병기한다", () => {
    const description = "AI agents running research on single-GPU nanochat training automatically";
    const result = withKoreanTranslation("karpathy/autoresearch", description, null);
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("2026-10-17에 추가된 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["superdesigndev/treg", "OpenRouter for agent tools. Join community here: https://discord.gg/6mQYYfFMAn"],
      ["backnotprop/pstack", "Use pstack with claude, codex, pi - Skills and principles for rigorous AI-assisted engineering"],
      ["gr8rstudio/gr8r-studio", "Gr8r Studio: a calm, structured project management workspace. Vite + plain ES modules."],
      ["nerin81-netizen/threads-affiliate-automation", "Open-source Threads affiliate marketing & automation toolkit with local dashboard, card studio, and Graph API / Playwright support."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-18에 추가된 Star 7개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Jakeschincariol/replica-skill", "Eleven free Claude skills that clone any app: reverse-engineer it, rebuild it, test it for bugs, then fix what its users hate. Free, MIT."],
      ["LumaryLabsLLC/muxin", "All your machines, one app. For you and your AI agents: agent sessions, desktops, files, logs and GitHub across your Macs, Linux and Windows machines, with an MCP server."],
      ["midudev/better-claude", "Small plugins and mods that make your life (and Claude Code) better"],
      ["apple/container", "A tool for creating and running Linux containers using lightweight virtual machines on a Mac. It is written in Swift, and optimized for Apple silicon. "],
      ["slopus/happy", "Orchestrate Claude, Codex and Grok in one app. Open-source (MIT), reuses the subscriptions you already pay for."],
      ["igomumugo/filedesk-downloads", "Official FileDesk installers. Application source and development history are private."],
      ["anthropics/claude-code-security-review", "An AI-powered security review GitHub Action using Claude to analyze code changes for security vulnerabilities."],
    ];
    assert.equal(cases.length, 7);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-19에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Hybirdss/Hycli", "Websites, ready for AI. Turn website tasks into verified CLI and MCP actions, with a local dashboard and 20 languages."],
      ["infobyte/faraday", "Open-source and AI-powered cybersecurity tools for offensive security, vulnerability management, and autonomous pentesting. Built by hackers in Latin America, used worldwide."],
      ["breferrari/obsidian-mind", "A self-organizing Obsidian vault that gives AI coding agents persistent memory."],
      ["DevelopersGlobal/ai-agent-skills", "AI agent skills for production grade applications"],
      ["withastro/astro", "The web framework for content-driven websites."],
      ["ericlitman/open-pstack", "pstack for Claude Code and Codex, tracking Cursor pstack upstream"],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-19에 About가 비어 있는 cstack는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("yulmucoffee/cstack", null, null),
      "PR을 리뷰해 달라고 하면, 잔소리 목록이 아니라 근거가 있는 리뷰를 받습니다."
    );
  });

  it("2026-10-20에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["MinishLab/semble", "Fast and Accurate Code Search for Agents. Uses 99% fewer tokens than grep+read"],
      ["imskyleen/animate-ui", "Fully animated, open-source component distribution built with React, TypeScript, Tailwind CSS, Motion, and Shadcn CLI. Browse a list of components you can install, modify, and use in your projects."],
      ["AppFlowy-IO/AppFlowy", "Bring projects, wikis, and teams together with AI. AppFlowy is the AI collaborative workspace where you achieve more without losing control of your data. The leading open source Notion alternative."],
      ["usememos/memos", "Memos is an open-source, self-hosted note-taking app that brings your everyday thoughts together in a personal timeline. Your data stays yours, and you choose what to keep private or share."],
      ["karakeep-app/karakeep", "A self-hostable bookmark-everything app (links, notes and images) with AI-based automatic tagging and full text search"],
      ["ShareX/ShareX", "ShareX is a free and open-source application that enables users to capture or record any area of their screen with a single keystroke. It also supports uploading images, text, and various file types to a wide range of destinations."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-21에 추가된 Star 8개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["JoasASantos/REA-Prompts", "REAP - Prompts for you to use REA (Reverse Engineer Anything), get the most out of it, and clone or break down any program"],
      ["cmiscm/leonsans", "Leon Sans is a geometric sans-serif typeface made with code in 2019 by Jongmin Kim."],
      ["hypercodism/alpine-code", "Open-source Desktop coding agent that's friendly to non-developers and puts you in control of everything, down to its tools. "],
      ["efww/grids", "Grids — fast multi-pane file manager for Windows (Rust, Win32)"],
      ["Smaug6739/Alexandrie", "📚 The open-source, offline-first Notion, Obsidian & Confluence alternative. Advanced Markdown, multi-tenant teams, OIDC/SSO, and local S3 backups. Deploy in one command."],
      ["MadsLorentzen/ai-job-search", "The job search that runs on your machine. AI job application framework built on Claude Code: evaluate postings, tailor CVs, write cover letters, prep interviews. Fork it and own it."],
      ["yetone/magpie", "Every agent's model. One place. Codex on DeepSeek, Claude Code on Kimi, from the menu bar."],
      ["tangency-labs/solidcraft", "SolidCraft: an open-source parametric 3D CAD application built in pure Rust. Desktop, web, and automation through MCP."],
    ];
    assert.equal(cases.length, 8);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-21에 About가 비어 있는 lucian-icons는 한국어만 채운다", () => {
    assert.equal(
      withKoreanTranslation("Seokwoooo/lucian-icons", null, null),
      "색과 호버 효과가 있는 원본 애니메이션 SVG 아이콘 211개입니다. 의존성 없는 웹 컴포넌트이고 MIT이며, Claude Code와 Codex용 에이전트 스킬이 있습니다."
    );
  });

  it("2026-10-22에 추가된 Star 5개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["ai-job-search-dev/ai-job-search", "The job search that runs on your machine. AI job application framework built on Claude Code: evaluate postings, tailor CVs, write cover letters, prep interviews. Fork it and own it."],
      ["onyx-dot-app/onyx", "Open Source AI Platform - AI Chat with advanced features that works with every LLM"],
      ["organui/organui", "OrganUI website, documentation, and component registry."],
      ["CopilotKit/OpenIntelligentUI", "Open-Source Generative UI Framework"],
      ["dominikmartn/harp", "Run many Claude Code and Codex agents side by side, in one sidebar that tells you which one needs you. An unofficial fork of Warp."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("이미 한글인 ai-job-search-kr 설명은 바꾸지 않는다", () => {
    const description = "한국 채용시장용 AI 구직·지원 스킬 (Claude Code / Codex). MadsLorentzen/ai-job-search 한국판, MIT";
    assert.equal(
      withKoreanTranslation("wing0828/ai-job-search-kr", description, null),
      description
    );
  });

  it("2026-10-23에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["huginn/huginn", "Create agents that monitor and act on your behalf.  Your agents are standing by!"],
      ["NCSC-NL/php2shell", "Operational information regarding the 2026 php2shell vulnerabilities  "],
      ["ToolJet/ToolJet", "Open-source foundation of ToolJet AI - the enterprise app generation platform for internal tools, dashboards, business applications, workflows and AI agents. Build visually, from a prompt, or from Claude Code, Codex and Cursor over MCP 🚀"],
      ["NaiboWang/EasySpider", "A visual no-code/code-free web crawler/spider易采集：一个可视化浏览器自动化测试/数据采集/网页爬虫软件，可以无代码图形化的设计和执行爬虫任务。别名：ServiceWrapper面向Web应用的智能化服务封装系统。"],
      ["devswha/ovis", "Ovis (formerly herdr web UI): free, open-source browser and phone client for herdr. Chat and live terminal for Claude Code, Codex and every agent pane, remote PCs over SSH, web push alerts"],
      ["Anil-matcha/open-duet", "Open-source, self-hosted alternative to Claude Duet: AI coworkers (named agents) with instructions, memory, routines, their own isolated computer, and your approval before they act. Also an alternative to OpenAI Dots, Meta Muse, Grok Bot, Manus Cue and ChatGPT agent."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-24에 등록한 앱 분석·복제 Star 36개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["thenavidm/remaster", "App and website cloner for Claude Code and AI agents. Clone any app, make it better and yours: reverse engineering, competitor research, design tokens, DESIGN.md, clean-room rebuild, site migration."],
      ["Birkenpapier/ai-app-cloner", "Clone a mobile app into a working Expo / React Native project from screenshots. An open-source Claude Code skill."],
      ["boyang-hu/website-rebuild-skill", "复刻网站的 Agent Skill：抓只读镜像、从压缩代码逐行还原、自动比对验收。An agent skill that mirrors a website, rebuilds it from the minified code, and verifies the result with automated diffs."],
      ["santowilem/skills", "Pixel-faithful UI cloning skill for Claude Code, Cursor, Codex CLI, ChatGPT, and Copilot. Anti-hallucination contract + adversarial verification. Built on the SKILL.md open standard."],
      ["braxtonROSE4/clone-any-website", "This is the skill that allows your AI agent to clone any website, pixel by pixel, 100% the same, including ux and ui"],
      ["yournextstore/yournextstore", "AI-Native Open-Source Next.js commerce. Powered by Stripe. Ultra fast with typesafe Commerce SDK. Built for AI development (Claude, Codex,   Cursor)."],
      ["julianromli/ai-skills", "Claude Code, Droid, etc. Skills Ability"],
      ["ericshang98/perfect-web-clone-skill", "Pixel-perfect webpage cloning playbook. Paste a URL, get a measured Vite + React replica."],
      ["Core-Mate/Pixel-Perfect-Web-Replica", "AI skill for mirroring public webpages into local pixel-perfect replicas with captured assets, visual QA, and rebranding inventories. 像素级复刻公开网站，内置抓取资源、视觉QA能力和品牌替换清单。"],
      ["niuniu122/pixel-perfect-website-clone-skill", "Codex skill for pixel-perfect website cloning with OpenCLI, Browser Harness, screenshots, pixel diff, and reviewer-agent QA."],
      ["KeiaiLab/webEmbedding", "Source-first Skill and MCP workflow for URL-based website cloning, capture, rebuild, and fidelity verification."],
      ["xintongw431-arch/webgl-runtime-cloner-skill", "Codex Skill for high-fidelity local mirroring and QA of authorized WebGL, Three.js, Rive, and canvas-heavy websites."],
      ["Paidax01/web-to-design-md", "Convert any official website to design.md document"],
      ["Amanuel2x/clone-skill", "Claude Code skill: clone any website into a production-ready Next.js + Tailwind project"],
      ["sevzq/screenshot-to-html", "Clone any UI screenshot into one faithful, interactive single-file HTML page — an AI coding-agent skill."],
      ["OneWave-AI/claude-skills", "200+ production-ready Claude Code skills for sales, marketing, design, engineering, and AI agent architecture. Built and maintained by OneWave AI."],
      ["glebrati-cloud/screenshot-to-code", "Claude skill that converts any screenshot, mockup, or design into clean, production-ready code. React, Vue, Svelte, HTML — pixel-perfect and responsive."],
      ["oil-oil/draw-ui", "UI design & mockup skill for Claude Code & Codex, from screenshot to code. 帮你出 UI 设计稿并还原成页面。"],
      ["fitoe/DesignToCode", "Codex skill for turning segmented design images into high-fidelity UnoCSS page code."],
      ["ozaysahin/screenshot-to-qml", "Screenshot or HTML → native Qt Quick/QML app, verified pixel by pixel. An agent skill for Claude Code, Codex and others."],
      ["vishnu-madhavan-git/9designer-skills", "Image-to-website Codex skill pipeline: design prototypes, generated assets, and working frontend builds from one reference image."],
      ["SimoneAvogadro/android-reverse-engineering-skill", "Claude Code skill to support Android app's reverse engineering"],
      ["incogbyte/android-reverse-engineering-claude-skill", "Claude Code skill that automates Android application reverse engineering"],
      ["inliver233/reverse-skills", "reverse skills for apk"],
      ["incogbyte/iOS-reverse-engineering-claude-skill", "Claude Code skill that enables Claude to extract, analyze, reverse engineer iOS apps"],
      ["th3vib3coder/RevEng", "Portable Codex and Claude Code plugin for static-first reverse engineering workflows"],
      ["EncidXVII/claude-reverse-engineering-skill", "Reverse engineering skill for Claude Code and other AI coding agents."],
      ["zhaoxuya520/reverse-skill", "Reverse Engineering / Authorized Penetration Testing / Security Research Skill Router Pack AI-powered routing + On-demand toolchain bootstrapping + Self-evolving knowledge base  Supports Claude Code, Kiro, Cursor, Cline, and other AI coding clients 逆向/渗透/安全技能路由包 - AI 自动路由 + 按需自举工具链 + 自动进化经验库 | 支持 Claude Code / Kiro / Cursor / Cline 等代码 AI 客户端"],
      ["P4nda0s/reverse-skills", "Reverse engineering skills for Claude Code | 逆向工程 Claude Code Skills 插件"],
      ["tihanyin/REx-skill", "REx@Skill - Agentic Reverse Engineering eXecution Skill for binary vulnerability discovery"],
      ["cellebrite-labs/ghidra-rpc", "A Ghidra agentic reverse engineering skill."],
      ["GeReV/ghidra-iterative-re", "A Claude Code skill for iterative reverse engineering in Ghidra"],
      ["xxmisaoxx/t-rex", "Reverse-engineering skill for coding agents: trace program behavior, preserve evidence and resume across sessions. OpenCode, Claude Code, Codex, Cursor, Antigravity and Pi."],
      ["haikow/claude-reverse-skills", "Claude Code 逆向工程 skill 集合 (apk/ida/radare2/js) + IDA MCP 接入，跨平台 Linux/Mac/Windows"],
      ["Dryxio/reagent", "Reconstruct and validate C/C++ code from compiled programs with AI."],
      ["vgrichina/re-skill", "Claude Code skill for reverse engineering retro games — disassemble, annotate, extract assets, web port"],
    ];
    assert.equal(cases.length, 36);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("이미 한글인 frog-office와 rustdesk-korean 설명은 바꾸지 않는다", () => {
    const cases = [
      ["d-onworks/claude-3d-frog-office", "Claude Code 세션을 개구리·카피바라 직원으로 보여 주는 3D 사무실 · A view-only 3D office that shows each Claude Code session as a frog or capybara employee. Local only, zero dependencies, macOS & Windows."],
      ["dalsoop/rustdesk-korean", "RustDesk 1.5.0 fork for Korean users: 한/영 key works across macOS, Windows, Linux and Android, plus Android soft-keyboard Hangul fixes"],
    ];
    for (const [repo, description] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        description,
        repo
      );
    }
  });

  it("2026-10-24에 추가된 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["simstudioai/sim", "Sim is the collaborative workspace to build, deploy, and monitor AI agents and workflows. Used by 100,000+ builders."],
      ["luongnv89/claude-howto", "A visual, example-driven guide to Claude Code — from basic concepts to advanced agents, with copy-paste templates that bring immediate value."],
      ["Renhuai123/ziwei-doushu", "紫微斗数开源排盘引擎 — 基于倪海厦《天纪》体系，含完整排盘算法、四化系统、格局知识库、古籍原文数据"],
      ["shaongitbd/doory", "Open source canva alternative"],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-24에 About가 비어 있는 android/skills는 한국어만 채운다", () => {
    const korean = "안드로이드 개발 모범 사례를 에이전트가 따르게 하는 모듈 지침 저장소입니다. developer.android.com의 안내를 근거로 합니다.";
    assert.equal(withKoreanTranslation("android/skills", null, null), korean);
    assert.equal(withKoreanTranslation("android/skills", "", null), korean);
  });

  it("2026-10-25에 추가된 artiboard에 한국어 설명을 병기한다", () => {
    const description = "A shared task board for people and their Claude agents, built as one claude.ai artifact. Views drawn by code, not tokens.";
    const result = withKoreanTranslation("yulmucoffee/artiboard", description, null);
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("2026-10-27에 About가 바뀐 BeautifulRust에 한국어 설명을 다시 병기한다", () => {
    const description = "Agent Skills that teach coding agents to write, review, and port idiomatic Rust, plus a tested clippy config. Works with Claude Code, Codex, Copilot, Cursor, and Gemini CLI.";
    const result = withKoreanTranslation("morganlinton/BeautifulRust", description, null);
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("2026-10-27에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["JetBrains/thinkrail", "Vibe code with pi in a lightweight, real IDE that customises itself around the way you work — The Vibe You Need"],
      ["makecindy/cindy", "Consider it done. The open-source AI agent that works out of the box · 想到，就能做到。开源、开箱即用的 AI Agent。"],
      ["google/elephant-goldfish-model", "Open-source skills for designing and reviewing software with AI agents"],
      ["ShayanAbbas1/dbdelve", "Fast and lightweight DB Client made in Rust and GPUI."],
      ["nightly-labs/openbot", "A local-first desktop workspace for persistent AI teammates. Run Codex, Claude, and Grok with dedicated workspaces, task queues, file sharing, browser control, and agent-to-agent collaboration."],
      ["hevnsnt/CVEngine", "AI-first external attack surface assessment with continuous discovery, evidence-based vulnerability validation, and developer-agent MCP integration."],
      ["withastro/flue", "The sandbox agent framework."],
      ["NVIDIA/OpenShell", "OpenShell is the safe, private runtime for autonomous AI agents."],
      ["odoo/odoo", "Odoo. Open Source Apps To Grow Your Business."],
      ["ParadevAI/Paradev", "Paradev (formerly Superset) is an agentic IDE to orchestrate 100+ coding agents in parallel. Run any agent with your own subscription."],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-27에 이미 한글인 iron-laws와 openoffice 설명은 바꾸지 않는다", () => {
    const cases = [
      ["JinHo-von-Choi/iron-laws", "오철칙(Iron Laws) - AI가 만든 코드의 보안·구조·유지보수 문제를 짚어 주는 소스코드 점검 CLI"],
      ["pblsketch/openoffice", "이음오피스(IeumOffice): 워드·엑셀·파워포인트·PDF·한글(HWP)·마크다운·HTML·마인드맵 파일을 한 창에서 열고 고치는 무료 오픈소스 데스크톱 오피스. AI는 쓰는 사람의 Claude·Codex 구독으로 돌아갑니다. GenOffice(Apache-2.0)를 바탕으로 만들었습니다."],
    ];
    for (const [repo, description] of cases) {
      assert.equal(withKoreanTranslation(repo, description, null), description, repo);
    }
  });

  it("2026-10-26에 About가 비어 있는 cafe-inventory는 한국어만 채운다", () => {
    const korean = "디저트 카페 신사역점의 재고를 관리하는 시스템입니다. 현장에서 쓰이고 있습니다.";
    assert.equal(withKoreanTranslation("forexms78/cafe-inventory", null, null), korean);
    assert.equal(withKoreanTranslation("forexms78/cafe-inventory", "", null), korean);
  });

  it("2026-10-27 오후에 추가된 Star 3개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["AgentSystemLabs/agent-office", "A cartoon 3D office where your team hires Claude Code workers at desks, shares live terminals, talks over voice, and tracks GitHub issues and PRs."],
      ["pixel-agents-hq/pixel-agents", "Pixel office."],
      ["disler/claude-code-hooks-multi-agent-observability", "Real-time monitoring for Claude Code agents through simple hook event tracking."],
    ];
    assert.equal(cases.length, 3);
    for (const [repo, description] of cases) {
      const result = withKoreanTranslation(repo, description, null);
      assert.equal(result.startsWith(description), true, repo);
      assert.equal(hasKorean(result), true, repo);
      assert.equal(result.includes("\n\n"), true, repo);
    }
  });

  it("2026-10-27 오후에 About가 비어 있는 calender-app-design은 한국어만 채운다", () => {
    const korean = "피그마의 달력 대시보드를 옮긴 Kargul Workspace 인사 업무 화면 프로토타입입니다. 백엔드 없이 브라우저의 localStorage에만 저장합니다.";
    assert.equal(withKoreanTranslation("kargulstudio/calender-app-design", null, null), korean);
    assert.equal(withKoreanTranslation("kargulstudio/calender-app-design", "", null), korean);
  });

  it("2026-10-28에 About가 바뀐 elephant-goldfish-model에 한국어 설명을 다시 병기한다", () => {
    const description = "Open-source skills for designing and reviewing software with AI agents";
    const korean = "AI 에이전트로 소프트웨어를 설계하고 검토하는 오픈소스 스킬 모음입니다.";
    assert.equal(
      withKoreanTranslation("google/elephant-goldfish-model", description, null),
      `${description}\n\n${korean}`
    );
  });

  it("2026-10-28에 추가된 OpenDuet에 한국어 설명을 병기한다", () => {
    const description = "An Open Source template for a proactive AI agent that gets your work done and keeps you in the loop.";
    const result = withKoreanTranslation("CopilotKit/OpenDuet", description, null);
    assert.equal(result.startsWith(description), true);
    assert.equal(hasKorean(result), true);
    assert.equal(result.includes("\n\n"), true);
  });

  it("2026-10-29에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["rlaope/oh-my-hermes", "⚚ The coding harness with Hermes Agent, Just type 'dag-ulw'", "Hermes Agent 위에서 쓰는 코딩 하네스입니다. dag-ulw만 입력하면 됩니다."],
      ["l0ng-ai/openidea", "The IDE you know, rebuilt in Rust. IntelliJ IDEA–style keymap, tool windows and search-everywhere in a fast native app: editor, code insight, debugger, Git, terminal, database and HTTP clients for 60+ languages.", "익숙한 IDE를 Rust로 다시 만든 네이티브 앱입니다. IntelliJ IDEA식 키맵과 도구 창, 전체 검색이 있고 에디터, 코드 인사이트, 디버거, Git, 터미널, 데이터베이스와 HTTP 클라이언트가 60개 넘는 언어를 다룹니다."],
      ["x18n-dev/x18n", "Universal toolkits for linting, viewing and managing i18n for any frameworks.", "프레임워크에 상관없이 국제화 문구를 검사하고 보고 관리하는 도구 모음입니다."],
      ["opum-ai/proof-skills", "Formal verification for real codebases with Claude Code: TLA+ and Lean 4 skills that find, reproduce, fix and prove concurrency and state bugs. MIT, by Opum AI.", "Claude Code에서 실제 코드의 동시성과 상태 버그를 TLA+와 Lean 4로 찾아 고치고 증명하는 형식 검증 스킬입니다. MIT이며 Opum AI가 만듭니다."],
      ["meta/astryx", "An open source design system that's fully customizable and agent ready", "마음대로 고칠 수 있고 에이전트와 같이 쓰는 오픈소스 디자인 시스템입니다."],
      ["michael-denyer/agent-formal-verify", "TLA+ model checking and Lean proofs for coding agents, with explicit tool setup.", "코딩 에이전트가 TLA+로 모델을 검사하고 Lean으로 증명하도록 도구 설치까지 적어 둔 스킬입니다."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-10-30에 추가된 Star 9개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["Soda-null/multi-agent-repo-protocol", "Rules, git hooks and scripts that let several AI coding agents (Claude Code, Codex, DeepSeek) share one git repo without overwriting each other, with every commit attributed", "여러 AI 코딩 에이전트가 한 git 저장소를 서로 덮어쓰지 않고 쓰게 하는 규칙, git 훅, 스크립트입니다. 커밋마다 누가 했는지 남깁니다."],
      ["uigraph-oss/uigraph", "Open-source local viewer for software architecture. Use the UIGraph skill with your coding agent to generate service maps, API specs, dependency graphs, and diagrams.", "소프트웨어 구조를 보는 오픈소스 로컬 뷰어입니다. 코딩 에이전트의 UIGraph 스킬로 서비스 지도, API 명세, 의존 그래프, 다이어그램을 만듭니다."],
      ["fatihaydost/brand-identity-skill", "A Claude Code skill that designs a brand identity as one system: logo, typography and colour palette built together from one brief, measured, compared as identity cards, and delivered as a brand guidelines kit.", "하나의 브리프에서 로고, 글꼴, 색을 함께 만드는 Claude Code 스킬입니다. 측정하고 정체성 카드로 비교한 뒤 브랜드 가이드 키트로 넘깁니다."],
      ["peteromallet/desloppify", "Agent harness to make your slop code well-engineered and beautiful.", "에이전트가 엉성한 코드를 잘 짜인 보기 좋은 코드로 고치게 하는 하네스입니다."],
      ["jmanico/grim-prompter", "Threat modeling for AI coding agents: point Claude Code, Codex or any agent at your repo and get an evidence-traced threat model. 36 architectures, 29 methods, MIT.", "AI 코딩 에이전트용 위협 모델링입니다. Claude Code, Codex 등 에이전트를 저장소에 두면 근거가 남는 위협 모델을 만듭니다. 아키텍처 36개, 방법 29개, MIT입니다."],
      ["agiprolabs/claude-trading-skills", "68 trading, DeFi, and quantitative finance Agent Skills. Works with Claude Code, Cursor, Codex, Gemini CLI, and 30+ other tools.", "거래, 디파이, 계량 금융 에이전트 스킬 68개입니다. Claude Code, Cursor, Codex, Gemini CLI 등 30개가 넘는 도구에서 씁니다."],
      ["DeepanshuMishraa/sheet", "A local-first infinite canvas for UI design — one your agent can edit. Desktop app, MCP-native.", "UI 디자인을 위한 로컬 우선 무한 캔버스입니다. 에이전트가 고칠 수 있는 데스크톱 앱이고 MCP로 붙습니다."],
      ["FortoGraphy/prism-download-manager", "The fast, beautiful, open-source download manager for Windows, macOS and Linux — up to 32 connections, browser integration, video & MP3 downloads, crash-safe resume.", "윈도우, 맥, 리눅스용으로 빠르고 보기 좋은 오픈소스 다운로드 관리자입니다. 연결은 32개까지, 브라우저 연동, 영상과 MP3, 끊겨도 이어받기입니다."],
      ["Devsethi3/notch-toast", "React toast library for smooth morphing notch or floating surface.", "부드러운 노치나 떠 있는 표면으로 바뀌는 React 토스트 라이브러리입니다."],
    ];
    assert.equal(cases.length, 9);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-10-30에 About가 비어 있는 Star 3개는 한국어만 채운다", () => {
    const cases = [
      ["anthropics/single-agent-loop-kit", "여러 전문 서브에이전트를 앞에 둔 시스템을, 필요할 때 스킬과 도구를 불러 쓰는 하나의 에이전트 루프로 옮기는 시작 키트입니다. 참고 구현이며 유지보수와 기여를 받지 않습니다."],
      ["elayadesign/ai-design-skills", "AI 코딩 도구가 읽는 마크다운 규칙으로 된 디자인 스킬 모음입니다. 필요한 스킬만 설치합니다."],
      ["unovue/vue-charts", "Vue 3에서 컴포넌트로 조립하는 차트입니다. Recharts를 Vue로 옮긴 비공식 포트이고 패키지 이름은 vccs입니다."],
    ];
    assert.equal(cases.length, 3);
    for (const [repo, korean] of cases) {
      assert.equal(withKoreanTranslation(repo, null, null), korean, repo);
      assert.equal(withKoreanTranslation(repo, "", null), korean, repo);
    }
  });

  it("2026-10-30 Orbit 설명은 한글이 있어 그대로 둔다", () => {
    const description = "Every Mac utility, in one orbit. 맥의 모든 유틸리티 앱을 한 번에";
    assert.equal(withKoreanTranslation("3x-haust/Orbit", description, null), description);
  });

  it("2026-10-31에 추가된 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["henrygd/beszel", "Lightweight server monitoring with historical data, docker stats, and alerts.", "기록과 Docker 통계, 알림이 있는 가벼운 서버 모니터링입니다."],
      ["Donchitos/Claude-Code-Game-Studios", "Turn Claude Code into a full game dev studio — 49 AI agents, 72 workflow skills, and a complete coordination system mirroring real studio hierarchy.", "Claude Code를 게임 개발 스튜디오로 바꿉니다. AI 에이전트 49개, 워크플로 스킬 72개, 실제 스튜디오 체계를 닮은 조율 시스템이 있습니다."],
      ["microsoft/TokenEconomizer", "Experience-Driven Black-Box Cost Control for Coding Agents", "코딩 에이전트의 비용을 경험으로 줄이는 블랙박스 제어입니다."],
      ["cachix/agentaps", "A universal GUI for coding harnesses.", "코딩 하네스를 위한 범용 GUI입니다."],
      ["vercel-labs/agent-desktop", "Agent Desktop gives any agent reliable computer use on the desktop. Built with Rust, it sees any app's real UI structure through OS accessibility trees and operates it — refs stay stable and actions stay safe to retry, instead of guessing from pixels.", "어떤 에이전트든 데스크톱을 안정적으로 쓰게 합니다. Rust로 만들었고, 픽셀 추측 대신 운영체제 접근성 트리로 앱의 실제 화면을 보고 조작합니다. 참조는 유지되고 동작은 다시 시도해도 안전합니다."],
      ["atuinsh/herdr-atuin-threads", "Herdr mod: Atuin threads for the shown space, resumed in a new tab on click", "Herdr 모드입니다. 보이는 공간의 Atuin 스레드를 보여주고, 클릭하면 새 탭에서 이어 갑니다."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-10-31에 About가 비어 있는 claw-office는 한국어만 채운다", () => {
    const korean = "OpenClaw Control UI 안에서 에이전트를 3D 사무실의 직원으로 보고 일을 맡기는 화면입니다.";
    assert.equal(withKoreanTranslation("jkf87/claw-office", null, null), korean);
    assert.equal(withKoreanTranslation("jkf87/claw-office", "", null), korean);
  });

  it("2026-11-01에 추가된 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["langgenius/dify", "Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. Deploy on cloud, VPC, or self-hosted, so teams move from prototype to production without rebuilding the stack.", "에이전트 워크플로와 RAG 파이프라인을, 많은 모델과 도구가 있는 하나의 협업 작업 공간에서 만듭니다. 클라우드, VPC, 자체 호스팅으로 올려 시제품에서 운영까지 스택을 다시 짜지 않습니다."],
      ["microsoft/markitdown", "Python tool for converting files and office documents to Markdown.", "파일과 오피스 문서를 마크다운으로 바꾸는 파이썬 도구입니다."],
      ["lightpanda-io/browser", "Lightpanda: the headless browser designed for AI and automation", "Lightpanda는 AI와 자동화용으로 설계한 헤드리스 브라우저입니다."],
      ["heydamir/unslop", "A Claude skill that turns vibecoded, AI-looking UI into a designed interface", "바이브코딩으로 만든, AI처럼 보이는 화면을 디자인된 인터페이스로 바꾸는 Claude 스킬입니다."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-02에 추가된 Star 5개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["bregman-arie/devops-exercises", "Linux, Jenkins, AWS, SRE, Prometheus, Docker, Python, Ansible, Git, Kubernetes, Terraform, OpenStack, SQL, NoSQL, Azure, GCP, DNS, Elastic, Network, Virtualization. DevOps Interview Questions", "Linux, Jenkins, AWS, SRE, Prometheus, Docker, Python, Ansible, Git, Kubernetes, Terraform, OpenStack, SQL, NoSQL, Azure, GCP, DNS, Elastic, 네트워크, 가상화. DevOps 면접 질문입니다."],
      ["THU-MAIC/OpenMAIC", "Open Multi-Agent Interactive Classroom — Get an immersive, multi-agent learning experience in just one click", "한 번의 클릭으로 몰입형 멀티 에이전트 학습을 여는 열린 멀티 에이전트 대화형 교실입니다."],
      ["Orkas-AI/Orkas", "Orkas is an open-source (MIT), local-first AI team for your desktop: a Commander turns your goal into to-dos and coordinates 16 built-in specialist agents plus Claude Code, Codex, OpenCode, OpenClaw and Hermes, with projects, scheduled automations and connectors. Free app for macOS & Windows; built-in models or your own keys.", "Orkas는 MIT로 열린 로컬 우선 데스크톱 AI 팀입니다. 지휘자가 목표를 할 일로 바꾸고, 내장 전문 에이전트 16개와 Claude Code, Codex, OpenCode, OpenClaw, Hermes를 조율합니다. 프로젝트, 예약 자동화, 커넥터가 있습니다. macOS와 Windows용 무료 앱이며, 내장 모델이나 자기 키를 씁니다."],
      ["HKUDS/AgentPilot", "AgentPilot: Better Next Moves for Your Agent. Get Things Done Faster.", "에이전트의 다음 수를 더 잘 골라 일을 더 빨리 끝내게 합니다."],
      ["skeeto/prospero", "Prospero coding harness", "Prospero 코딩 하네스입니다."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-02 오후에 추가된 Star 5개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["SaarthurR/atticus-mac", "Fast, free voice assistant for your Mac. No API key: runs on your Claude Pro or Max plan. Sends background agents for big jobs, remembers you and learns your shortcuts. Hold ⌃⌥Space and talk.", "맥용으로 빠르고 무료인 음성 비서입니다. API 키 없이 Claude Pro나 Max 요금제로 돌리고, 큰 일은 백그라운드 에이전트에 맡기며, 사용자를 기억하고 단축을 익힙니다. ⌃⌥Space를 누른 채 말하면 됩니다."],
      ["TriliumNext/Trilium", "Build your personal knowledge base with Trilium Notes", "Trilium Notes로 개인 지식 창고를 만듭니다."],
      ["linkwarden/linkwarden", "⚡️⚡️⚡️ Self-hosted collaborative bookmark manager to collect, read, annotate, and fully preserve what matters, all in one place.", "직접 호스팅하는 협업 북마크 관리자입니다. 중요한 것을 한곳에서 모으고, 읽고, 주석을 달고, 그대로 보존합니다."],
      ["wheresryan22/anatomy", "An agent skill for creating detailed, interactive isometric illustrations of real-world machines and complex systems. Generates polished SVGs with optional WebGL shaders and 3D effects.", "실제 기계와 복잡한 시스템을 자세하고 상호작용하는 등각 그림으로 만드는 에이전트 스킬입니다. 다듬은 SVG와, 선택하면 WebGL 셰이더와 3D 효과를 만듭니다."],
      ["hugohe3/ppt-master", "AI turns documents or topics into real, native PowerPoint decks—with native shapes, transitions and animations, data-backed charts and tables on demand, audio narration from speaker notes, and support for your own .pptx templates. · by Hugo He", "AI가 문서나 주제를 진짜 네이티브 파워포인트로 바꿉니다. 네이티브 도형, 전환, 애니메이션, 필요할 때의 데이터 차트와 표, 발표자 노트 음성 내레이션, 자기 .pptx 템플릿을 지원합니다. Hugo He가 만들었습니다."],
    ];
    assert.equal(cases.length, 5);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-02 오후에 About가 비어 있는 Star 2개는 한국어만 채운다", () => {
    const cases = [
      ["anthropics/claude-code-playground", "Anthropic DevRel이 모아 둔 Claude Code 설정, 스킬, 데모 놀이터입니다."],
      ["data-goblin/claude-code-filetree", "Claude가 무엇을 하는지, 파일의 어디를 다루는지 보여주는 Claude Code용 IDE 스타일 파일 트리입니다."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, korean] of cases) {
      assert.equal(withKoreanTranslation(repo, null, null), korean, repo);
      assert.equal(withKoreanTranslation(repo, "", null), korean, repo);
    }
  });

  it("2026-11-03에 추가된 Star 10개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["AKamaly/CludeGods", "Always-on AI Gods that work inside Claude Code, and you can talk to them. Proactive workers, computer use (browser, terminal & files), real-time voice like Jarvis, workers on a call in their own voice, Slack, and Spaces for your projects.", "Claude Code 안에서 일하고 말로 부를 수 있는 항상 켜진 AI입니다. 먼저 움직이는 워커, 브라우저와 터미널과 파일, 자비스 같은 실시간 음성, 자기 목소리로 통화에 들어오는 워커, Slack, 프로젝트용 Spaces가 있습니다."],
      ["assistant-ui/assistant-ui", "Typescript/React Library for AI Chat 💬🚀", "AI 채팅을 만드는 TypeScript와 React 라이브러리입니다."],
      ["caru-ini/stack-diagram", "Agent skill: describe your stack in a sentence, get an architecture diagram with official logos", "한 문장으로 스택을 적으면 공식 로고가 붙은 구조도를 받는 에이전트 스킬입니다."],
      ["deepseek-ai/dsh-superagent-prototype", "Towards a More Autonomous Agent System", "더 자율적인 에이전트 시스템을 향합니다."],
      ["JinJieBeWater/herdr-t3", "T3 Code-like layout for Herdr App: Spaces/Agents or a Focus sidebar with T3-style Settle", "Herdr 앱용 T3 Code 스타일 레이아웃입니다. Spaces와 Agents, 또는 T3식 Settle이 있는 Focus 사이드바를 씁니다."],
      ["maillab/cloud-mail", "An all-in-one email service platform powered by Cloudflare  | 基于 Cloudflare 的一站式邮箱服务平台  | Cloudflare Email 邮箱 Mail", "Cloudflare로 돌리는 올인원 이메일 서비스입니다."],
      ["miurla/morphic", "An AI-powered search engine with a generative UI", "생성형 화면이 있는 AI 검색 엔진입니다."],
      ["OpnForm/OpnForm", "Beautiful Open-Source Form Builder", "보기 좋은 오픈소스 폼 빌더입니다."],
      ["puckeditor/puck", "The visual editor for React.", "React용 비주얼 편집기입니다."],
      ["vercel/next-forge", "Production-grade Turborepo template for Next.js apps.", "Next.js 앱을 위한 운영 수준 Turborepo 템플릿입니다."],
    ];
    assert.equal(cases.length, 10);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-04에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["AgwaB/playback-notes", "Readable reports from anything you watch or listen to—with the evidence attached. A skill for Claude Code, Codex and pi.", "보거나 들은 것을 근거가 붙은 읽기 쉬운 보고로 바꿉니다. Claude Code, Codex, pi용 스킬입니다."],
      ["rlaope/deepseek-bot", "The agentic memory & message gateway for deepseek-harness", "deepseek-harness를 위한 에이전트 기억과 메시지 게이트웨이입니다."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-05에 추가된 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["govijr/terminal-mac", "Entire MacOS running in your terminal.", "터미널 안에서 macOS 전체를 실행합니다."],
      ["sheprd-labs/sheprd", "Native client for Herdr on macOS, Linux, and Windows, built with Rust and GPUI. View terminal sessions, workspaces, Git worktrees, and agent activity through your local Herdr daemon.", "macOS, Linux, Windows용 Herdr 네이티브 클라이언트입니다. Rust와 GPUI로 만들었고, 로컬 Herdr 데몬으로 터미널 세션, 작업 공간, Git 워크트리, 에이전트 활동을 봅니다."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-05에 About가 비어 있는 kakao-banner-studio는 한국어만 채운다", () => {
    const korean = "Mac용 카카오톡 채팅 목록 하단에 원하는 배너를 표시하는 비공식 앱입니다. 광고 영역을 비워 두거나 내 이미지와 커뮤니티 배너를 표시할 수 있습니다.";
    assert.equal(withKoreanTranslation("GwonHyeok/kakao-banner-studio", null, null), korean);
    assert.equal(withKoreanTranslation("GwonHyeok/kakao-banner-studio", "", null), korean);
  });

  it("2026-11-06에 추가된 Star 3개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["storytold/craft-anything", "Craft Anything: understand how any software works, and craft your own.", "소프트웨어가 어떻게 동작하는지 이해하고 자기 것을 만듭니다."],
      ["keenthemes/reui", "Design-forward shadcn kit for interfaces that stand out. 1000+ free patterns!", "눈에 띄는 인터페이스를 위한 shadcn 키트입니다. 무료 패턴이 1,000개보다 많습니다."],
      ["continuedev/continue", "open-source coding agent", "오픈소스 코딩 에이전트입니다."],
    ];
    assert.equal(cases.length, 3);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });
  it("2026-11-11에 저번주와 이번주 Star 27개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["1Panel-dev/1Panel", "🔥 1Panel is a modern, open-source Linux server management panel and a lightweight AI management platform. 1Panel 是专门为 AI 服务器打造的管理面板。", "현대적인 오픈소스 리눅스 서버 관리 패널이자 가벼운 AI 관리 플랫폼입니다. AI 서버를 위한 관리 패널입니다."],
      ["AGGIB/Stroq", "Find known secrets in your AI coding agent sessions (Claude Code, Codex, Cursor), then guard the next one with local hooks that trace risky commands to the content that dictated them. Open source, no telemetry.", "Claude Code, Codex, Cursor 세션에서 알려진 비밀을 찾은 뒤, 위험한 명령을 시킨 내용까지 따라가는 로컬 훅으로 다음 세션을 지킵니다. 오픈소스이고 원격 측정은 없습니다."],
      ["Anil-matcha/suparagent", "Open-source, self-hosted alternative to Grok Bot, Claude Duet, OpenAI Dots, Meta Muse, Instinct, Manus Cue: AI coworkers (named agents) with instructions, memory, routines, their own isolated computer, and your approval before they act.", "Grok Bot, Claude Duet, OpenAI Dots, Meta Muse, Instinct, Manus Cue의 오픈소스 셀프호스트 대안입니다. 지시와 기억과 루틴이 있는 이름 붙은 에이전트가 격리된 컴퓨터에서 일하고, 행동 전에 승인을 받습니다."],
      ["anthropics/claude-quickstarts", "A collection of projects designed to help developers quickly get started with building deployable applications using the Claude API", "Claude API로 배포할 수 있는 앱을 빨리 만들도록 돕는 프로젝트 모음입니다."],
      ["AvdLee/Swift-Concurrency-Agent-Skill", "Add expert Swift Concurrency guidance to your AI coding tool (Agent Skills open format): safe concurrency, performance optimization, and Swift 6 migration.", "AI 코딩 도구에 Swift 동시성 안내를 더합니다. 안전한 동시성, 성능, Swift 6 이전을 다룹니다."],
      ["dbeaver/dbeaver", "Free universal database tool and SQL client", "여러 데이터베이스를 다루는 무료 SQL 클라이언트입니다."],
      ["e2e-inc/e2e", "Next generation e2e testing framework for web and mobile apps.", "웹과 모바일 앱을 위한 차세대 종단 간 테스트 프레임워크입니다."],
      ["fivetaku/whosup", "Stop abandoning your agent sessions. One board for every herdr session: what needs input, what finished, what's running. Click to jump to that pane.", "에이전트 세션을 버려 두지 않게 합니다. herdr 세션마다 입력이 필요한지, 끝났는지, 실행 중인지를 한 보드에서 보고, 클릭하면 그 창으로 갑니다."],
      ["floci-io/floci", "Light, fluffy, and always free - The AWS Local Emulator alternative", "가볍고 항상 무료인 로컬 AWS 에뮬레이터입니다."],
      ["GyulyVGC/sniffnet", "Comfortably monitor your network traffic 🕵️‍♂️", "네트워크 트래픽을 편하게 지켜보는 앱입니다."],
      ["hugoguerrap/crypto-claude-desk", "Multi-agent cryptocurrency intelligence system built with Claude Code. 6 AI agents, 66 MCP tools, Agent Teams, zero orchestration code.", "Claude Code로 만든 여러 에이전트 암호화폐 정보 시스템입니다. AI 에이전트 6개와 MCP 도구 66개가 있고, 별도의 조율 코드는 없습니다."],
      ["jakeparkcolde/agentdeck", "Turn an Ulanzi D200 into a desk dashboard for AI coding agents, LLM quotas and Mac health. No vendor app, no firmware changes.", "Ulanzi D200을 AI 코딩 에이전트, LLM 한도, 맥 상태를 보는 데스크 대시보드로 바꿉니다. 제조사 앱이나 펌웨어 변경은 없습니다."],
      ["jammaru/sakutto", "A browser extension for easy on-device translation with a local LLM (PLaMo). Private, free, no server needed.", "기기 안에서 로컬 LLM인 PLaMo로 번역하는 브라우저 확장입니다. 비공개이고 무료이며 서버가 필요 없습니다."],
      ["jazelly/agentic-react", "Vite plugin to help LLMs to interact with your React App", "LLM이 React 앱과 상호작용하도록 돕는 Vite 플러그인입니다."],
      ["kepano/kepano-obsidian", "My personal Obsidian vault template. A bottom-up approach to note-taking and organizing things I am interested in.", "관심 있는 것을 아래에서 위로 정리하는 개인 Obsidian 보관함 템플릿입니다."],
      ["mantrakp04/ardia", "A free Chromium browser for the Mac: Arc's sidebar, Dia's polish. Chat on Discord: discord.gg/TdhuXrbcA6", "맥용 무료 Chromium 브라우저입니다. Arc의 사이드바와 Dia의 마무리를 가져왔습니다. Discord는 discord.gg/TdhuXrbcA6 입니다."],
      ["MF-DEEV/Openbar", "The Dynamic Island for your AI agents. Claude Code, Codex and more in your Mac's notch, plus a full menu bar toolkit.", "AI 에이전트용 Dynamic Island입니다. Claude Code, Codex 등을 맥 노치에 두고, 메뉴 막대 도구도 함께 있습니다."],
      ["NVIDIA/auto-ontology", "Auto Ontology is a Python framework for building semantic, graph-based reasoning layers over data. It enables deterministic query generation, better context retrieval, and more explainable AI for LLM and agent workflows.", "데이터 위에 의미 있고 그래프에 기반한 추론 층을 만드는 파이썬 프레임워크입니다. 결정적인 질의 생성, 더 나은 문맥 검색, LLM과 에이전트에서 설명 가능한 AI를 돕습니다."],
      ["OpenMontageInc/OpenMontage", "World's first open-source, agentic video production system. 12 production pipelines, 100+ tools, 700+ agent skill and production-knowledge files. Turn your AI coding assistant into a full video production studio.", "오픈소스 에이전트 영상 제작 시스템입니다. 제작 파이프라인 12개, 도구 100개 이상, 에이전트 스킬과 제작 지식 파일 700개 이상이 있고, AI 코딩 도우미를 영상 스튜디오로 바꿉니다."],
      ["p0deje/Maccy", "Lightweight clipboard manager for macOS", "macOS용 가벼운 클립보드 관리자입니다."],
      ["pickle-com/credential-enclave", "Credential enclave of Pickle: holds delegated user keys inside an AWS Nitro Enclave", "Pickle의 자격 엔클레이브입니다. 위임받은 사용자 키를 AWS Nitro Enclave 안에 둡니다."],
      ["ranxianglei/billion-context", "A context-compression plugin for month-long single sessions (billions of tokens) ,small context windows (a 100K context is enough) and token savings (5x fewer tokens) .上下文压缩插件，月级长会话会话， 兼顾小窗口(100k上下文足矣)省token(省5倍token) . billion-context is all you need", "한 달 길이의 한 세션을 위한 문맥 압축 플러그인입니다. 10만 토큰 창으로도 되고, 토큰을 5분의 1로 줄입니다."],
      ["sentient-agi/EvoSkill", "EvoSkill — An open-source framework that automatically discovers and synthesizes reusable agent skills from failed trajectories to improve coding agent performance.", "실패한 궤적에서 다시 쓸 에이전트 스킬을 찾아 만들어, 코딩 에이전트 성능을 높이는 오픈소스 프레임워크입니다."],
      ["sleeplesshan/dual-brain", "A dual-agent framework leveraging left-brain logic (structured coding, syntax validation, debugging) and right-brain intuition (macro architecture, creative patterns, UX flows). It splits cognitive loads to boost LLM development efficiency, preventing hallucination while maximizing system scalability.", "왼뇌의 구조적 코딩과 문법 검사, 디버그와 오른뇌의 큰 구조, 창의적 패턴, UX 흐름으로 일을 나누는 이중 에이전트 프레임워크입니다."],
      ["smokeeaasd/flawless-ui-ux", "A UI/UX skill for coding agents to build distinctive, usable interfaces.", "코딩 에이전트가 구분되고 쓰기 쉬운 인터페이스를 만들도록 돕는 UI/UX 스킬입니다."],
      ["tryatlas/atlas", "Source control for agents. Use multiple coding agents, track their changes and query them in one place", "에이전트용 소스 관리입니다. 여러 코딩 에이전트를 쓰고, 변경을 추적하고, 한곳에서 질의합니다."],
      ["vora-aryan/Prestige-UI", "Animated React components and blocks for Tailwind CSS and Motion. Install with the shadcn CLI.", "Tailwind CSS와 Motion용 애니메이션 React 컴포넌트와 블록입니다. shadcn CLI로 설치합니다."],
    ];
    assert.equal(cases.length, 27);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-11에 About가 비어 있는 Star 4개는 한국어만 채운다", () => {
    assert.equal(withKoreanTranslation("basdotio/bas-guard", null, null), "AI 에이전트 환경을 로컬에서 검사하고 정리하는 도구입니다. 검사와 확인은 읽기 전용이고, 정리는 설정 폴더 안에서만 옮깁니다.");
    assert.equal(withKoreanTranslation("basdotio/bas-guard", "", null), "AI 에이전트 환경을 로컬에서 검사하고 정리하는 도구입니다. 검사와 확인은 읽기 전용이고, 정리는 설정 폴더 안에서만 옮깁니다.");
    assert.equal(withKoreanTranslation("didalscjf96-netizen/bot-housekeeping-skill", null, null), "그록봇이 많아져도 각 봇의 메모리와 저장소를 깔끔하게 유지하는 정리 스킬입니다.");
    assert.equal(withKoreanTranslation("didalscjf96-netizen/bot-housekeeping-skill", "", null), "그록봇이 많아져도 각 봇의 메모리와 저장소를 깔끔하게 유지하는 정리 스킬입니다.");
    assert.equal(withKoreanTranslation("didalscjf96-netizen/usage-saver-skill", null, null), "AI 에이전트가 같은 결과를 더 적은 사용량으로 내도록 하는 스킬입니다.");
    assert.equal(withKoreanTranslation("didalscjf96-netizen/usage-saver-skill", "", null), "AI 에이전트가 같은 결과를 더 적은 사용량으로 내도록 하는 스킬입니다.");
    assert.equal(withKoreanTranslation("kargulstudio/statsnap", null, null), "Statsnap Reports 화면의 디자인 프로토타입입니다. 백엔드, 데이터베이스, API, 로그인, 실제 금액은 없고 숫자는 정적 목업입니다.");
    assert.equal(withKoreanTranslation("kargulstudio/statsnap", "", null), "Statsnap Reports 화면의 디자인 프로토타입입니다. 백엔드, 데이터베이스, API, 로그인, 실제 금액은 없고 숫자는 정적 목업입니다.");
  });

  it("2026-11-12에 어제와 오늘 Star 4개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["tw93/Pake", "Turn any website into a lightweight desktop app with one command, on macOS, Windows and Linux.", "명령 하나로 웹사이트를 macOS, Windows, Linux용 가벼운 데스크톱 앱으로 만듭니다."],
      ["ardia-browser/ardia", "A free Chromium browser for the Mac: Arc's sidebar, Dia's polish. Chat on Discord: discord.gg/TdhuXrbcA6", "맥용 무료 Chromium 브라우저입니다. Arc의 사이드바와 Dia의 마무리를 가져왔습니다. Discord는 discord.gg/TdhuXrbcA6 입니다."],
      ["nexu-io/openmotion", "The open-source full-stack studio for Opus 5.5 motion video. Reverse engineering for any video. Code video with HTML: recreate, edit and render. BYOA + BYOK · Motion.md · Images, Video, Music & Voice.", "Opus 5.5 모션 영상을 위한 오픈소스 풀스택 스튜디오입니다. 영상을 HTML로 다시 만들고 고치고 렌더합니다. 에이전트와 키는 사용자가 가져오고, Motion.md와 이미지, 영상, 음악, 음성을 다룹니다."],
      ["obsidianmd/obsidian-skills", "Agent skills for Obsidian. Teach your agent to use Obsidian CLI and open formats including Markdown, Bases, JSON Canvas.", "Obsidian용 에이전트 스킬입니다. 에이전트에게 Obsidian CLI와 마크다운, Bases, JSON Canvas 같은 열린 형식을 쓰도록 가르칩니다."],
    ];
    assert.equal(cases.length, 4);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-13에 어제와 오늘 Star 2개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["GoogleChrome/modern-web-guidance", "Keep your coding agent up to date with the latest web best practices", "코딩 에이전트가 최신 웹 모범 사례를 따르도록 돕는 스킬입니다."],
      ["agentes-chat/agentes-chat", "Open-source, self-hosted Slack alternative where your team and AI agents work together in channels and DMs. Agents run on Claude, ChatGPT/Codex, Gemini or Grok, with MCP tools, their own computer and browser, routines, memory and approvals. Web, desktop and phone apps. Docker Compose + Postgres. AGPL-3.0.", "팀과 AI 에이전트가 채널과 쪽지에서 함께 일하는 오픈소스 셀프호스트 슬랙 대안입니다. 에이전트는 Claude, ChatGPT와 Codex, Gemini, Grok에서 돌고, MCP 도구와 자기 컴퓨터, 브라우저, 루틴, 기억, 승인이 있습니다. 웹, 데스크톱, 폰 앱이 있고 Docker Compose와 Postgres를 씁니다. AGPL-3.0입니다."],
    ];
    assert.equal(cases.length, 2);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

  it("2026-11-14에 어제와 오늘 Star 6개에 한국어 설명을 병기한다", () => {
    const cases = [
      ["we-promise/sure", "The personal finance app for everyone (by everyone)", "모두를 위한 개인 금융 앱입니다. 모두가 함께 만듭니다."],
      ["rivet-dev/open-orange", "Run Cloudflare Workers and Durable Objects unchanged on AWS, GCP, Azure or your own servers.", "Cloudflare Workers와 Durable Objects를 수정 없이 AWS, GCP, Azure나 자기 서버에서 실행합니다."],
      ["CopilotKit/openfuse", "A personal agent with a browser, terminal, files, and work that keeps going built with CopilotKit and AG-UI.", "브라우저, 터미널, 파일, 이어지는 작업을 가진 개인 에이전트입니다. CopilotKit과 AG-UI로 만들었습니다."],
      ["ForeactLabs/OpenExecutive", "AI-powered virtual executive team — a single coherent executive persona backed by 8 specialist agents (FastAPI + Next.js).", "AI로 움직이는 가상 경영진입니다. 하나의 일관된 경영 페르소나를 전문가 에이전트 8개가 받치고, FastAPI와 Next.js를 씁니다."],
      ["serveroshq/panel", "The open source ServerOS panel: one place to run the Linux servers you already own.", "이미 가진 리눅스 서버를 한곳에서 운영하는 오픈소스 ServerOS 패널입니다."],
      ["expo/exact", "Write an app once. It runs natively on the web, macOS, iOS, and Linux, and an AI agent can build it, run it, see it, and test it on every one of them.", "앱을 한 번 작성하면 웹, macOS, iOS, Linux에서 네이티브로 실행됩니다. AI 에이전트가 그 모든 환경에서 만들고, 실행하고, 보고, 시험할 수 있습니다."],
    ];
    assert.equal(cases.length, 6);
    for (const [repo, description, korean] of cases) {
      assert.equal(
        withKoreanTranslation(repo, description, null),
        `${description}\n\n${korean}`,
        repo
      );
    }
  });

});
