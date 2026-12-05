"use client";

import { Plus, Star, X } from "lucide-react";
import Link from "next/link";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  STAR_CATEGORIES,
  STAR_LIST_QUERY_KEY,
  type StarListItem,
} from "@/lib/types";
import { useSelection } from "@/hooks/use-selection";
import { bulkDeleteByIds } from "@/lib/bulk-delete";
import {
  clampPage,
  DEFAULT_PAGE_SIZE,
  matchesSearchTokens,
  slicePage,
} from "@/lib/list-utils";
import { cn } from "@/lib/utils";
import { StarRow } from "@/components/stars/star-card";
import { SyncButton } from "@/components/stars/sync-button";
import { Button, buttonVariants } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { ListPagination } from "@/components/ui/list-pagination";
import { Input } from "@/components/ui/input";
import {
  SearchSuggestInput,
  type SearchSuggestItem,
} from "@/components/ui/search-suggest-input";
import { SelectionToolbar } from "@/components/ui/selection-toolbar";

type Props = {
  initialStars: StarListItem[];
  hasGithub: boolean;
  lastSynced: string | null;
  autoSyncOnEmpty: boolean;
};

const SORT_KEYS = ["created", "name", "stars"] as const;
const CHANGE_FILTERS = ["all", "changed", "new", "updated"] as const;
const CATEGORY_FILTERS = ["all", ...Object.keys(STAR_CATEGORIES), "none"];

function oneOf<T extends string>(value: string | null, allowed: readonly T[]): T {
  return allowed.find((a) => a === value) ?? allowed[0];
}

const selectClass =
  "flex h-9 w-full rounded-md border border-border bg-input px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function StarsView({
  initialStars,
  hasGithub,
  lastSynced,
  autoSyncOnEmpty,
}: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const urlQuery = params.toString();
  const [q, setQ] = useState(() => params.get("q") ?? "");
  const [category, setCategory] = useState(() => oneOf(params.get("cat"), CATEGORY_FILTERS));
  const [language, setLanguage] = useState(
    () => initialStars.find((s) => s.language === params.get("lang"))?.language ?? "all"
  );
  const [changeFilter, setChangeFilter] = useState(() => oneOf(params.get("change"), CHANGE_FILTERS));
  const [sortKey, setSortKey] = useState(() => oneOf(params.get("sort"), SORT_KEYS));
  const [page, setPage] = useState(() => Math.max(1, Math.trunc(Number(params.get("page"))) || 1));
  const listTop = useRef<HTMLDivElement>(null);
  const deferredQ = useDeferredValue(q);
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [acking, setAcking] = useState(false);
  const [repoInput, setRepoInput] = useState("");
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [addMsg, setAddMsg] = useState<string | null>(null);

  const changeCount = useMemo(
    () =>
      initialStars.filter(
        (s) => s.changeKind === "new" || s.changeKind === "updated"
      ).length,
    [initialStars]
  );
  const newCount = useMemo(
    () => initialStars.filter((s) => s.changeKind === "new").length,
    [initialStars]
  );
  const updatedCount = useMemo(
    () => initialStars.filter((s) => s.changeKind === "updated").length,
    [initialStars]
  );

  const languages = useMemo(() => {
    const set = new Set<string>();
    for (const s of initialStars) {
      if (s.language) set.add(s.language);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [initialStars]);

  const searchSuggestions = useMemo((): SearchSuggestItem[] => {
    const items: SearchSuggestItem[] = [];
    for (const s of initialStars) {
      if (s.repoFullName?.trim()) {
        items.push({
          value: s.repoFullName.trim(),
          label: s.repoFullName.trim(),
          group: "레포",
        });
      }
      if (s.language?.trim()) {
        items.push({
          value: s.language.trim(),
          label: s.language.trim(),
          group: "언어",
        });
      }
      for (const t of s.topics ?? []) {
        const topic = t.trim();
        if (topic) {
          items.push({ value: topic, label: topic, group: "토픽" });
        }
      }
    }
    return items;
  }, [initialStars]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (q) next.set("q", q);
    if (category !== "all") next.set("cat", category);
    if (language !== "all") next.set("lang", language);
    if (changeFilter !== "all") next.set("change", changeFilter);
    if (sortKey !== "created") next.set("sort", sortKey);
    if (page > 1) next.set("page", String(page));
    const query = next.toString();
    sessionStorage.setItem(STAR_LIST_QUERY_KEY, query);
    const timer = window.setTimeout(() => {
      if (new URLSearchParams(window.location.search).toString() === query) return;
      window.history.replaceState(null, "", query ? `?${query}` : window.location.pathname);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [q, category, language, changeFilter, sortKey, page, urlQuery]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const s of initialStars) {
      const key = s.category ?? "none";
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  }, [initialStars]);

  const filtered = useMemo(() => {
    const list = initialStars.filter((s) => {
      if (language !== "all" && s.language !== language) return false;
      if (category !== "all" && (s.category ?? "none") !== category) return false;
      if (changeFilter === "changed") {
        if (s.changeKind !== "new" && s.changeKind !== "updated") return false;
      } else if (changeFilter === "new" && s.changeKind !== "new") {
        return false;
      } else if (changeFilter === "updated" && s.changeKind !== "updated") {
        return false;
      }
      return matchesSearchTokens(
        [s.repoFullName, s.description, s.language, ...s.topics, s.searchText].join(" "),
        deferredQ
      );
    });

    const sorted = [...list];
    sorted.sort((a, b) => {
      const aw = a.changeKind ? 1 : 0;
      const bw = b.changeKind ? 1 : 0;
      if (aw !== bw) return bw - aw;

      if (sortKey === "name") {
        return a.repoFullName.localeCompare(b.repoFullName, "en", {
          sensitivity: "base",
        });
      }
      if (sortKey === "stars") {
        const d = (b.stars ?? 0) - (a.stars ?? 0);
        if (d !== 0) return d;
        return a.repoFullName.localeCompare(b.repoFullName, "en");
      }
      const ta = Date.parse(a.createdAt) || 0;
      const tb = Date.parse(b.createdAt) || 0;
      if (tb !== ta) return tb - ta;
      return a.repoFullName.localeCompare(b.repoFullName, "en");
    });
    return sorted;
  }, [initialStars, language, category, deferredQ, changeFilter, sortKey]);

  const favorites = useMemo(
    () => filtered.filter((s) => s.isFavorite),
    [filtered]
  );
  const others = useMemo(
    () => filtered.filter((s) => !s.isFavorite),
    [filtered]
  );

  const currentPage = clampPage(page, filtered.length, DEFAULT_PAGE_SIZE);
  const pageItems = useMemo(
    () => slicePage([...favorites, ...others], currentPage, DEFAULT_PAGE_SIZE),
    [favorites, others, currentPage]
  );
  const pageFavorites = pageItems.filter((s) => s.isFavorite);
  const pageOthers = pageItems.filter((s) => !s.isFavorite);

  const pageIds = useMemo(() => pageItems.map((s) => s.id), [pageItems]);
  const selection = useSelection(pageIds);
  const preview = pageItems.find((s) => s.id === previewId);

  function fromFirstPage<T>(set: (value: T) => void) {
    return (value: T) => {
      set(value);
      setPage(1);
    };
  }

  function goPage(next: number) {
    setPage(next);
    listTop.current?.scrollIntoView({ block: "start" });
  }

  async function deleteSelected() {
    if (selection.selectedCount === 0) return;
    if (
      !confirm(
        `선택한 Star ${selection.selectedCount}개를 로컬 목록에서 삭제할까요?\nGitHub unstar는 하지 않습니다. 직접 추가한 레포는 동기화해도 다시 생기지 않습니다.`
      )
    ) {
      return;
    }
    setDeleting(true);
    try {
      const { ok, fail } = await bulkDeleteByIds(
        selection.selectedIds,
        (id) => `/api/stars/${id}`
      );
      selection.clear();
      router.refresh();
      if (fail > 0) alert(`${ok}개 삭제, ${fail}개 실패`);
    } finally {
      setDeleting(false);
    }
  }

  async function ackAll() {
    if (changeCount === 0) return;
    setAcking(true);
    try {
      const res = await fetch("/api/stars/ack", { method: "POST" });
      if (!res.ok) throw new Error("확인 처리 실패");
      router.refresh();
    } catch {
      alert("변경 확인 처리에 실패했습니다.");
    } finally {
      setAcking(false);
    }
  }

  async function handleAddRepo() {
    const raw = repoInput.trim();
    if (!raw) {
      setAddError("owner/repo 또는 GitHub URL 을 입력하세요.");
      setAddMsg(null);
      return;
    }

    const clientKey = raw
      .replace(/^(?:https?:\/\/)?(?:www\.)?github\.com\//i, "")
      .replace(/\.git$/i, "")
      .replace(/\/$/, "")
      .toLowerCase();
    const dupLocal = initialStars.find(
      (s) => s.repoFullName.toLowerCase() === clientKey
    );
    if (dupLocal) {
      setAddMsg(null);
      setAddError(
        `이미 등록된 레포입니다. (${dupLocal.repoFullName})`
      );
      return;
    }

    setAdding(true);
    setAddError(null);
    setAddMsg(null);
    try {
      const res = await fetch("/api/stars", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo: raw }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const errMsg =
          (data as { error?: string }).error ||
          (res.status === 409
            ? "이미 등록된 레포입니다."
            : "레포 추가 실패");
        setAddError(errMsg);
        return;
      }
      const name =
        (data as { repoFullName?: string }).repoFullName || raw;
      setRepoInput("");
      setAddMsg(`"${name}"을(를) 목록에 추가했습니다.`);
      router.refresh();
    } catch (err) {
      setAddError(err instanceof Error ? err.message : "레포 추가 실패");
    } finally {
      setAdding(false);
    }
  }

  function renderRows(list: StarListItem[]) {
    return (
      <ul className="divide-y divide-border overflow-hidden rounded-lg border border-border bg-card">
        {list.map((s) => (
          <StarRow
            key={s.id}
            star={s}
            selected={selection.isSelected(s.id)}
            previewing={s.id === previewId}
            onToggleSelect={selection.toggle}
            onPreview={setPreviewId}
          />
        ))}
      </ul>
    );
  }

  const chips = [
    ["all", "전체", initialStars.length] as const,
    ...Object.entries({ ...STAR_CATEGORIES, none: "미분류" }).map(
      ([slug, label]) => [slug, label, categoryCounts.get(slug) ?? 0] as const
    ),
  ].filter(([slug, , count]) => count > 0 || slug === category);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-lg font-medium tracking-[-0.02em]">
          GitHub Stars
          {initialStars.length > 0 && (
            <span className="ml-2 text-sm font-normal text-muted-foreground">
              {filtered.length === initialStars.length
                ? `${initialStars.length}개`
                : `${filtered.length} / ${initialStars.length}개`}
            </span>
          )}
        </h1>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <SyncButton
            hasGithub={hasGithub}
            lastSynced={lastSynced}
            autoSync={autoSyncOnEmpty && hasGithub && initialStars.length === 0}
          />
          <Button
            type="button"
            variant="outline"
            aria-expanded={showAdd}
            aria-controls="star-add-form"
            onClick={() => setShowAdd((v) => !v)}
          >
            <Plus className="h-4 w-4" />
            직접 추가
          </Button>
        </div>
      </div>

      {showAdd && (
        <div id="star-add-form" className="space-y-2 rounded-xl border border-border bg-card/40 p-4">
          <p className="text-xs text-muted-foreground">
            <code className="text-[11px]">owner/repo</code> 또는 GitHub URL.
            직접 추가한 레포는 동기화 시 목록에서 지워지지 않습니다.
          </p>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              autoFocus
              aria-label="추가할 레포"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="vercel/next.js 또는 https://github.com/vercel/next.js"
              className="flex-1 font-mono text-sm"
              disabled={adding}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  void handleAddRepo();
                }
              }}
            />
            <Button
              type="button"
              disabled={adding}
              onClick={() => void handleAddRepo()}
              className="shrink-0"
            >
              {adding ? "추가 중…" : "추가"}
            </Button>
          </div>
          {addError && <p className="text-sm text-red-400">{addError}</p>}
          {addMsg && (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">
              {addMsg}
            </p>
          )}
        </div>
      )}

      {changeCount > 0 && (
        <div className="flex items-center justify-between gap-2 rounded-lg border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-900 dark:text-indigo-100">
          <span className="min-w-0 truncate">
            미확인 변경 · 신규 {newCount} · 업데이트 {updatedCount}
          </span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="shrink-0"
            disabled={acking}
            onClick={() => void ackAll()}
          >
            {acking ? "처리 중…" : "모두 확인"}
          </Button>
        </div>
      )}

      {initialStars.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border py-12 text-center text-sm text-muted-foreground">
          {hasGithub
            ? "동기화하거나 직접 추가로 레포를 넣어 보세요."
            : "GitHub 로그인 후 동기화하거나, 공개 레포를 직접 추가할 수 있습니다."}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2 sm:flex">
            <div className="col-span-3 min-w-0 sm:flex-1">
              <SearchSuggestInput
                placeholder="레포 이름, 설명, 사용법, 토픽…"
                value={q}
                onChange={fromFirstPage(setQ)}
                suggestions={searchSuggestions}
              />
            </div>
            <select
              aria-label="정렬"
              value={sortKey}
              onChange={(e) => fromFirstPage(setSortKey)(oneOf(e.target.value, SORT_KEYS))}
              className={cn(selectClass, "sm:w-32")}
            >
              <option value="created">최근 등록순</option>
              <option value="name">이름순</option>
              <option value="stars">Stars 순</option>
            </select>
            <select
              aria-label="변경"
              value={changeFilter}
              onChange={(e) => fromFirstPage(setChangeFilter)(oneOf(e.target.value, CHANGE_FILTERS))}
              className={cn(selectClass, "sm:w-36")}
            >
              <option value="all">변경 전체</option>
              <option value="changed">변경만 ({changeCount})</option>
              <option value="new">신규 ({newCount})</option>
              <option value="updated">업데이트 ({updatedCount})</option>
            </select>
            <select
              aria-label="언어"
              value={language}
              onChange={(e) => fromFirstPage(setLanguage)(e.target.value)}
              className={cn(selectClass, "sm:w-36")}
            >
              <option value="all">전체 언어</option>
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </div>

          <div role="group" aria-label="용도 분류" className="flex gap-1.5 overflow-x-auto p-0.5 sm:flex-wrap">
            {chips.map(([slug, label, count]) => (
              <button
                key={slug}
                type="button"
                aria-pressed={category === slug}
                onClick={() => fromFirstPage(setCategory)(slug)}
                className={cn(
                  buttonVariants({ variant: category === slug ? "default" : "outline", size: "sm" }),
                  "h-8 shrink-0 px-2.5 text-xs"
                )}
              >
                {label} {count}
              </button>
            ))}
          </div>

          <div ref={listTop} className="scroll-mt-16" />

          <SelectionToolbar
            total={pageItems.length}
            selectedCount={selection.selectedCount}
            allSelected={selection.allSelected}
            someSelected={selection.someSelected}
            deleting={deleting}
            onToggleAll={selection.toggleAll}
            onDeleteSelected={() => void deleteSelected()}
          />

          <div className={cn(preview && "lg:grid lg:grid-cols-2 lg:items-start lg:gap-3")}>
            <div className="min-w-0 space-y-3">
              {filtered.length === 0 && (
                <EmptyState title="조건에 맞는 Star가 없습니다." className="mx-auto my-8" />
              )}
              {pageFavorites.length > 0 && (
                <section className="space-y-2">
                  <h2 className="flex items-center gap-1.5 text-sm font-semibold">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                    즐겨찾기
                    <span className="font-normal text-muted-foreground">
                      {favorites.length}
                    </span>
                  </h2>
                  {renderRows(pageFavorites)}
                </section>
              )}
              {pageOthers.length > 0 && (
                <section className="space-y-2">
                  {favorites.length > 0 && (
                    <h2 className="text-sm font-semibold">
                      전체{" "}
                      <span className="font-normal text-muted-foreground">
                        {others.length}
                      </span>
                    </h2>
                  )}
                  {renderRows(pageOthers)}
                </section>
              )}
              <ListPagination
                page={currentPage}
                total={filtered.length}
                pageSize={DEFAULT_PAGE_SIZE}
                onChange={goPage}
              />
            </div>
            {preview && (
              <aside
                aria-label="설명 미리보기"
                className="sticky top-3 hidden h-[calc(100dvh-1.5rem)] min-w-0 flex-col gap-2 lg:flex"
              >
                <div className="flex items-center gap-2">
                  <p className="min-w-0 flex-1 truncate text-sm font-medium">{preview.repoFullName}</p>
                  <Link
                    href={`/stars/${preview.id}`}
                    prefetch={false}
                    className={buttonVariants({ variant: "secondary", size: "sm" })}
                  >
                    상세 보기
                  </Link>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="미리보기 닫기"
                    onClick={() => setPreviewId(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
                <iframe
                  key={preview.id}
                  title={`${preview.repoFullName} 다섯 살 설명`}
                  src={`/stars/${preview.id}/eli5`}
                  sandbox="allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                  className="min-h-0 w-full flex-1 rounded-xl border border-border bg-[#f4efe6]"
                />
              </aside>
            )}
          </div>
        </>
      )}
    </div>
  );
}
