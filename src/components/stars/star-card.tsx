"use client";

import { ExternalLink, Pin, Star } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { memo, useState } from "react";
import { STAR_CATEGORIES, type GithubStar, type StarListItem } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LucianCard } from "@/components/ui/lucian-card";
import { cn } from "@/lib/utils";

function useFavorite(star: GithubStar) {
  const router = useRouter();
  const [favoriting, setFavoriting] = useState(false);

  async function toggleFavorite() {
    if (favoriting) return;
    setFavoriting(true);
    try {
      const res = await fetch(`/api/stars/${star.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isFavorite: !star.isFavorite }),
      });
      if (res.ok) router.refresh();
    } finally {
      setFavoriting(false);
    }
  }

  return { favoriting, toggleFavorite };
}

function ChangeBadges({ star }: { star: GithubStar }) {
  const delta = star.starsDelta ?? 0;
  return (
    <>
      {star.changeKind === "new" && (
        <Badge className="border-transparent bg-emerald-600/20 text-emerald-700 dark:text-emerald-300">
          신규
        </Badge>
      )}
      {star.changeKind === "updated" && (
        <Badge className="border-transparent bg-amber-500/20 text-amber-800 dark:text-amber-200">
          업데이트
        </Badge>
      )}
      {star.source === "manual" && (
        <Badge variant="outline" className="text-[10px]">
          직접 추가
        </Badge>
      )}
      {delta !== 0 && (
        <Badge variant="outline" className="tabular-nums">
          ⭐ {delta > 0 ? `+${delta}` : delta}
        </Badge>
      )}
    </>
  );
}

function StarActions({ star }: { star: GithubStar }) {
  const { favoriting, toggleFavorite } = useFavorite(star);
  return (
    <>
      <a
        href={star.url}
        target="_blank"
        rel="noopener noreferrer"
        className="relative z-10 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-doc-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        title="GitHub에서 열기"
        aria-label={`${star.repoFullName} GitHub에서 열기`}
      >
        <ExternalLink className="h-4 w-4" />
      </a>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className={cn(
          "relative z-10 h-9 w-9 shrink-0",
          star.isFavorite ? "text-sky-600 opacity-100 dark:text-sky-400" : "text-muted-foreground"
        )}
        onClick={() => void toggleFavorite()}
        disabled={favoriting}
        title={star.isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
        aria-label={star.isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
        aria-pressed={star.isFavorite}
      >
        <Pin className={cn("h-3.5 w-3.5", star.isFavorite && "fill-current")} />
      </Button>
    </>
  );
}

export function StarCard({ star }: { star: GithubStar }) {
  return (
    <LucianCard
      className={cn(
        "relative flex flex-col transition-colors hover:border-border",
        star.changeKind === "new" && "border-emerald-500/50",
        star.changeKind === "updated" && !star.isFavorite && "border-amber-500/40",
        star.isFavorite &&
          "border-sky-300/80 [background:rgba(0,113,227,0.10)] hover:border-sky-400 dark:border-sky-500/45 dark:[background:rgba(41,151,255,0.14)]",
      )}
    >
      <Link
        href={`/stars/${star.id}`}
        prefetch={false}
        className="absolute inset-0 z-0 rounded-[inherit] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`${star.repoFullName} 상세`}
      />
      <CardHeader className="relative z-10 pb-2">
        <div className="flex items-start gap-2">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <ChangeBadges star={star} />
            </div>
            <CardTitle className="pointer-events-none text-sm">
              <span className="break-all">{star.repoFullName}</span>
            </CardTitle>
          </div>
          <StarActions star={star} />
        </div>
      </CardHeader>
      <CardContent className="pointer-events-none relative z-10 flex flex-1 flex-col gap-3">
        {star.description && (
          <p className="whitespace-pre-wrap break-words text-xs text-muted-foreground">
            {star.description}
          </p>
        )}
        <div className="flex flex-wrap items-center gap-1.5">
          {star.language && <Badge variant="default">{star.language}</Badge>}
          <Badge
            variant="outline"
            className="gap-1 border-amber-400/40 bg-amber-100/80 text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-100"
          >
            <Star className="h-3 w-3" />
            {star.stars.toLocaleString()}
          </Badge>
          {star.topics.slice(0, 4).map((t) => (
            <Badge key={t} variant="outline">
              {t}
            </Badge>
          ))}
        </div>
      </CardContent>
    </LucianCard>
  );
}

type RowProps = {
  star: StarListItem;
  selected: boolean;
  previewing: boolean;
  onToggleSelect: (id: string) => void;
  onPreview: (id: string) => void;
};

export const StarRow = memo(function StarRow({ star, selected, previewing, onToggleSelect, onPreview }: RowProps) {
  return (
    <li
      className={cn(
        "relative flex items-center gap-2 px-2 py-2 [content-visibility:auto] [contain-intrinsic-size:auto_4.5rem] hover:bg-muted/40",
        star.isFavorite && "[background:rgba(0,113,227,0.10)] dark:[background:rgba(41,151,255,0.14)]",
        (selected || previewing) && "ring-1 ring-inset ring-indigo-500/60",
      )}
    >
      <Link
        href={`/stars/${star.id}`}
        prefetch={false}
        className="absolute inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
        aria-label={`${star.repoFullName} 설명 보기`}
        aria-current={previewing || undefined}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey) return;
          if (!window.matchMedia("(min-width: 1024px)").matches) return;
          e.preventDefault();
          onPreview(star.id);
        }}
      />
      <label className="relative z-10 flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center">
        <input
          type="checkbox"
          className="h-4 w-4 accent-indigo-600"
          checked={selected}
          onChange={() => onToggleSelect(star.id)}
          aria-label={`${star.repoFullName} 선택`}
        />
      </label>
      <div className="pointer-events-none relative min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <span className="break-all text-sm font-medium">{star.repoFullName}</span>
          <ChangeBadges star={star} />
        </div>
        {star.description && (
          <p className="truncate text-xs text-muted-foreground">{star.description}</p>
        )}
        <p className="truncate text-[11px] text-muted-foreground">
          {[
            star.category ? STAR_CATEGORIES[star.category] : "미분류",
            star.language,
            `★ ${star.stars.toLocaleString()}`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
      <StarActions star={star} />
    </li>
  );
});
