"use client";

import React, { useMemo, useState } from "react";
import {
    Archive,
    Bookmark,
    Briefcase,
    Calendar,
    Check,
    CheckSquare,
    Clock,
    Columns3,
    Command,
    ExternalLink,
    FolderInput,
    FolderOpen,
    Heart,
    Home,
    Inbox,
    LayoutGrid,
    List,
    Pin,
    Search,
    Sparkles,
    Star,
    Tag,
    Volume2,
    X,
} from "lucide-react";
import { cn } from "@/utils";

type SidebarSection =
    | "progress"
    | "workspaces"
    | "inbox"
    | "bookmarks"
    | "stars"
    | "history";

type ProgressLayout = "list" | "board";
type WorkspaceView = "tabs" | "tags";

interface DemoTab {
    id: string;
    title: string;
    domain: string;
    collection: string;
    status: "Inbox" | "In Progress" | "Reference";
    tags: string[];
    note?: string;
    alias?: string;
    pinned?: boolean;
}

const OPEN_TABS = [
    { id: "o1", title: "TabQ v0.18.0 Release", domain: "github.com", pinned: true, audio: false },
    { id: "o2", title: "Lo-Fi Focus Radio", domain: "youtube.com", pinned: false, audio: true },
    { id: "o3", title: "Next.js App Router Docs", domain: "nextjs.org", pinned: false, audio: false },
];

const DEMO_TABS: DemoTab[] = [
    {
        id: "t1",
        title: "GitHub — tabq/workspace-core",
        domain: "github.com",
        collection: "Engineering",
        status: "In Progress",
        tags: ["frontend", "tools"],
        note: "Split Saved vs Sources sidebar IA & typed sync RPC",
        alias: "gh",
        pinned: true,
    },
    {
        id: "t2",
        title: "Linear — Q4 Release Roadmap",
        domain: "linear.app",
        collection: "Engineering",
        status: "In Progress",
        tags: ["tools"],
        alias: "lin",
        pinned: true,
    },
    {
        id: "t3",
        title: "Figma — TabQ v0.18 Design System",
        domain: "figma.com",
        collection: "Design & Docs",
        status: "Inbox",
        tags: ["frontend"],
        alias: "fig",
    },
    {
        id: "t4",
        title: "Product Spec — Sync Diff Guard",
        domain: "docs.google.com",
        collection: "Design & Docs",
        status: "Inbox",
        tags: ["reading", "tools"],
        alias: "docs",
    },
    {
        id: "t5",
        title: "Local-First Software Essay",
        domain: "inkandswitch.com",
        collection: "Reading List",
        status: "Reference",
        tags: ["reading"],
        note: "Zero-knowledge sync & conflict checks",
    },
    {
        id: "t6",
        title: "Chrome _favicon MV3 Reference",
        domain: "developer.chrome.com",
        collection: "Engineering",
        status: "Reference",
        tags: ["frontend", "reading"],
    },
];

const BOOKMARKS = [
    { id: "b1", folder: "Bookmarks Bar / Dev", title: "TypeScript 5.8 Handbook", domain: "typescriptlang.org" },
    { id: "b2", folder: "Bookmarks Bar / Dev", title: "MDN Web Extensions API", domain: "developer.mozilla.org" },
    { id: "b3", folder: "Bookmarks Bar / Design", title: "OKLCH Color Picker", domain: "oklch.com" },
    { id: "b4", folder: "Bookmarks Bar / Design", title: "Phosphor Icons", domain: "phosphoricons.com" },
];

const GITHUB_STARS = [
    { id: "s1", repo: "tabq-tabmanger/tabq", desc: "Your personal workspace manager for browser tabs", lang: "TypeScript" },
    { id: "s2", repo: "shadcn-ui/ui", desc: "Accessible, customizable component primitives", lang: "TypeScript" },
    { id: "s3", repo: "pmndrs/zustand", desc: "Bear necessities for state management in React", lang: "TypeScript" },
    { id: "s4", repo: "krisk/Fuse", desc: "Lightweight fuzzy-search in JavaScript", lang: "JavaScript" },
];

const HISTORY_DAYS = [
    { day: "Mon 28", count: 24, top: "github.com · linear.app" },
    { day: "Tue 29", count: 38, top: "figma.com · nextjs.org" },
    { day: "Wed 30", count: 19, top: "developer.chrome.com" },
    { day: "Thu 01", count: 42, top: "github.com · docs.google.com" },
    { day: "Fri 02", count: 31, top: "tabq.org · app.tabq.org" },
];

const STATUS_COLS: DemoTab["status"][] = ["Inbox", "In Progress", "Reference"];

export const TabQWorkbench = () => {
    const [section, setSection] = useState<SidebarSection>("progress");
    const [progressLayout, setProgressLayout] = useState<ProgressLayout>("board");
    const [workspaceView, setWorkspaceView] = useState<WorkspaceView>("tabs");
    const [filterText, setFilterText] = useState("");
    const [selectMode, setSelectMode] = useState(false);
    const [selectedIds, setSelectedIds] = useState<string[]>(["t1", "t3"]);
    const [cmdOpen, setCmdOpen] = useState(false);
    const [cmdQuery, setCmdQuery] = useState("");

    const filteredTabs = useMemo(() => {
        const q = filterText.trim().toLowerCase();
        if (!q) return DEMO_TABS;
        return DEMO_TABS.filter(
            (t) =>
                t.title.toLowerCase().includes(q) ||
                t.domain.toLowerCase().includes(q) ||
                t.tags.some((tag) => tag.includes(q))
        );
    }, [filterText]);

    const cmdResults = useMemo(() => {
        const q = cmdQuery.trim().toLowerCase();
        if (!q) return DEMO_TABS.slice(0, 4);
        return DEMO_TABS.filter(
            (t) =>
                t.title.toLowerCase().includes(q) ||
                t.domain.toLowerCase().includes(q) ||
                (t.alias && t.alias.toLowerCase().includes(q)) ||
                t.tags.some((tag) => tag.includes(q))
        ).slice(0, 4);
    }, [cmdQuery]);

    const toggleSelect = (id: string) => {
        if (!selectMode) return;
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const renderTabCard = (tab: DemoTab, compact = false) => {
        const isSelected = selectMode && selectedIds.includes(tab.id);
        return (
            <button
                type="button"
                key={tab.id}
                onClick={() => toggleSelect(tab.id)}
                className={cn(
                    "group w-full text-left rounded-lg border bg-card p-3 transition-colors",
                    isSelected
                        ? "border-primary bg-accent/60"
                        : "border-border hover:border-foreground/25 hover:bg-secondary/40",
                    selectMode ? "cursor-pointer" : "cursor-default"
                )}
            >
                <div className="flex items-center gap-2">
                    {selectMode && (
                        <span
                            className={cn(
                                "flex h-4 w-4 shrink-0 items-center justify-center rounded border",
                                isSelected
                                    ? "border-primary bg-primary text-primary-foreground"
                                    : "border-border bg-background"
                            )}
                        >
                            {isSelected && <Check className="h-3 w-3" />}
                        </span>
                    )}
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-secondary text-[10px] font-semibold uppercase text-muted-foreground">
                        {tab.domain.slice(0, 1)}
                    </span>
                    <span className="truncate text-xs font-medium text-foreground">
                        {tab.title}
                    </span>
                    {tab.pinned && <Pin className="ml-auto h-3 w-3 shrink-0 text-primary" />}
                </div>

                <div className="mt-1.5 flex items-center gap-2 text-[11px] text-muted-foreground">
                    <span className="truncate">{tab.domain}</span>
                    {tab.alias && (
                        <code className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-primary">
                            {tab.alias}
                        </code>
                    )}
                </div>

                {!compact && tab.note && (
                    <p className="mt-2 line-clamp-2 border-t border-border/60 pt-2 text-[11px] leading-relaxed text-muted-foreground">
                        {tab.note}
                    </p>
                )}

                {tab.tags.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                        {tab.tags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground"
                            >
                                #{tag}
                            </span>
                        ))}
                    </div>
                )}
            </button>
        );
    };

    const sectionTitle: Record<SidebarSection, string> = {
        progress: "Progress",
        workspaces: "Workspaces",
        inbox: "Inbox",
        bookmarks: "Browser Bookmarks",
        stars: "GitHub Stars",
        history: "History Calendar",
    };

    return (
        <div className="relative mx-auto w-full max-w-6xl">
            <div className="overflow-hidden rounded-xl border border-border bg-card shadow-[0_20px_50px_-24px_rgba(24,24,27,0.18)] dark:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
                <div className="grid grid-cols-1 md:grid-cols-[216px_minmax(0,1fr)] min-h-[500px]">
                    {/* Sidebar: Saved vs Sources IA (v0.18.0) */}
                    <aside className="hidden md:flex flex-col justify-between border-r border-border bg-secondary/45 p-3">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between px-2 py-1">
                                <div className="flex items-center gap-2">
                                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary text-[11px] font-heading font-bold text-primary-foreground">
                                        Q
                                    </span>
                                    <div className="leading-tight">
                                        <p className="text-xs font-semibold text-foreground">TabQ</p>
                                        <p className="text-[10px] text-muted-foreground">v0.18.0</p>
                                    </div>
                                </div>
                            </div>

                            {/* Saved group */}
                            <div>
                                <p className="px-2 text-[11px] font-medium text-muted-foreground">
                                    Saved
                                </p>
                                <div className="mt-1 space-y-0.5">
                                    {(
                                        [
                                            { id: "progress", label: "Progress", icon: Columns3, badge: "6" },
                                            { id: "inbox", label: "Inbox", icon: Inbox, badge: "2" },
                                            { id: "workspaces", label: "Workspaces", icon: Briefcase, badge: "3" },
                                        ] as const
                                    ).map((item) => {
                                        const Icon = item.icon;
                                        const active = section === item.id;
                                        return (
                                            <button
                                                type="button"
                                                key={item.id}
                                                onClick={() => setSection(item.id)}
                                                className={cn(
                                                    "flex w-full items-center justify-between rounded-md px-2 py-1.5 text-xs transition-colors",
                                                    active
                                                        ? "bg-card font-medium text-foreground shadow-2xs ring-1 ring-border"
                                                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                                )}
                                            >
                                                <span className="flex items-center gap-2">
                                                    <Icon className={cn("h-3.5 w-3.5", active ? "text-primary" : "text-muted-foreground")} />
                                                    {item.label}
                                                </span>
                                                <span className="text-[10px] text-muted-foreground">{item.badge}</span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Sources group (v0.18.0) */}
                            <div>
                                <p className="px-2 text-[11px] font-medium text-muted-foreground">
                                    Sources
                                </p>
                                <div className="mt-1 space-y-0.5">
                                    {(
                                        [
                                            { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
                                            { id: "history", label: "History Calendar", icon: Calendar },
                                            { id: "stars", label: "GitHub Stars", icon: Star },
                                        ] as const
                                    ).map((item) => {
                                        const Icon = item.icon;
                                        const active = section === item.id;
                                        return (
                                            <button
                                                type="button"
                                                key={item.id}
                                                onClick={() => setSection(item.id)}
                                                className={cn(
                                                    "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-xs transition-colors",
                                                    active
                                                        ? "bg-card font-medium text-foreground shadow-2xs ring-1 ring-border"
                                                        : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                                                )}
                                            >
                                                <Icon className={cn("h-3.5 w-3.5", active ? "text-primary" : "text-muted-foreground")} />
                                                {item.label}
                                            </button>
                                        );
                                    })}
                                    <div className="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs text-muted-foreground/80">
                                        <Heart className="h-3.5 w-3.5" />
                                        Xiaohongshu
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-border/70 pt-3 px-2 text-[11px] text-muted-foreground">
                            <span className="inline-flex items-center gap-1.5">
                                <Home className="h-3.5 w-3.5 text-primary" />
                                2 Pinned
                            </span>
                            <span className="inline-flex items-center gap-1">
                                <Archive className="h-3.5 w-3.5" />
                                Auto-clean
                            </span>
                        </div>
                    </aside>

                    {/* Main App Area */}
                    <div className="relative flex min-w-0 flex-col bg-background">
                        {/* App Header */}
                        <div className="flex h-14 flex-wrap items-center justify-between gap-2 border-b border-border px-4">
                            <div className="flex items-center gap-3">
                                <span className="font-heading text-sm font-semibold text-foreground">
                                    {sectionTitle[section]}
                                </span>

                                {section === "progress" && (
                                    <div className="inline-flex items-center rounded-md border border-border bg-secondary/60 p-0.5">
                                        <button
                                            type="button"
                                            onClick={() => setProgressLayout("list")}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors",
                                                progressLayout === "list"
                                                    ? "bg-card text-foreground shadow-2xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            <List className="h-3.5 w-3.5" />
                                            List
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setProgressLayout("board")}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors",
                                                progressLayout === "board"
                                                    ? "bg-card text-foreground shadow-2xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            <Columns3 className="h-3.5 w-3.5" />
                                            Board
                                        </button>
                                    </div>
                                )}

                                {section === "workspaces" && (
                                    <div className="inline-flex items-center rounded-md border border-border bg-secondary/60 p-0.5">
                                        <button
                                            type="button"
                                            onClick={() => setWorkspaceView("tabs")}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors",
                                                workspaceView === "tabs"
                                                    ? "bg-card text-foreground shadow-2xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            <LayoutGrid className="h-3.5 w-3.5" />
                                            Tabs
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setWorkspaceView("tags")}
                                            className={cn(
                                                "inline-flex items-center gap-1.5 rounded px-2.5 py-1 text-xs font-medium transition-colors",
                                                workspaceView === "tags"
                                                    ? "bg-card text-foreground shadow-2xs"
                                                    : "text-muted-foreground hover:text-foreground"
                                            )}
                                        >
                                            <Tag className="h-3.5 w-3.5" />
                                            Tags
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* Mobile quick switcher + Alt+Q */}
                            <div className="flex items-center gap-2">
                                <div className="flex md:hidden items-center gap-1">
                                    {(["progress", "workspaces", "bookmarks"] as const).map((s) => (
                                        <button
                                            type="button"
                                            key={s}
                                            onClick={() => setSection(s)}
                                            className={cn(
                                                "rounded px-2 py-1 text-[11px] font-medium capitalize",
                                                section === s
                                                    ? "bg-accent text-accent-foreground"
                                                    : "text-muted-foreground"
                                            )}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setCmdOpen(true)}
                                    className="inline-flex items-center gap-2 rounded-md border border-border bg-card px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                                >
                                    <Search className="h-3.5 w-3.5" />
                                    <span className="hidden sm:inline">Search anything...</span>
                                    <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-sans text-[10px] font-medium text-foreground">
                                        Alt+Q
                                    </kbd>
                                </button>
                            </div>
                        </div>

                        {/* Shared Filter + Select Header Row */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-secondary/20 px-4 py-2.5">
                            <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                                <div className="relative w-full max-w-[220px]">
                                    <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                                    <input
                                        type="text"
                                        value={filterText}
                                        onChange={(e) => setFilterText(e.target.value)}
                                        placeholder="Filter items..."
                                        aria-label="Filter items in preview"
                                        className="h-8 w-full rounded-md border border-border bg-card pl-8 pr-2.5 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectMode((prev) => !prev)}
                                    className={cn(
                                        "inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors",
                                        selectMode
                                            ? "border-primary bg-accent text-accent-foreground"
                                            : "border-border bg-card text-muted-foreground hover:text-foreground"
                                    )}
                                >
                                    <CheckSquare className="h-3.5 w-3.5" />
                                    Select
                                </button>
                            </div>

                            <div className="flex items-center gap-2">
                                {selectMode && selectedIds.length > 0 && (
                                    <div className="inline-flex items-center gap-1.5 rounded-md border border-primary/30 bg-accent px-2.5 py-1 text-[11px] font-medium text-accent-foreground">
                                        <span>{selectedIds.length} selected</span>
                                        <span className="opacity-40">|</span>
                                        <FolderInput className="h-3 w-3" />
                                        <span>Move</span>
                                        <Archive className="ml-1 h-3 w-3" />
                                        <span>Archive</span>
                                    </div>
                                )}
                                <span className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md border border-border bg-card px-2.5 text-xs font-medium text-foreground">
                                    <ExternalLink className="h-3.5 w-3.5 text-primary" />
                                    Open in New Window
                                </span>
                            </div>
                        </div>

                        {/* View Body */}
                        <div className="flex-1 overflow-x-auto p-4">
                            {section === "progress" && progressLayout === "board" && (
                                <div className="flex gap-4 pb-2">
                                    {STATUS_COLS.map((col) => {
                                        const colTabs = filteredTabs.filter((t) => t.status === col);
                                        return (
                                            <div
                                                key={col}
                                                className="w-[260px] shrink-0 rounded-lg border border-border bg-secondary/35 p-3"
                                            >
                                                <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2">
                                                    <span className="text-xs font-semibold text-foreground">
                                                        {col}
                                                    </span>
                                                    <span className="rounded bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground border border-border">
                                                        {colTabs.length}
                                                    </span>
                                                </div>
                                                <div className="space-y-2.5">
                                                    {colTabs.map((tab) => renderTabCard(tab))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section === "progress" && progressLayout === "list" && (
                                <div className="space-y-4">
                                    {STATUS_COLS.map((col) => {
                                        const colTabs = filteredTabs.filter((t) => t.status === col);
                                        if (colTabs.length === 0) return null;
                                        return (
                                            <div key={col} className="rounded-lg border border-border bg-card overflow-hidden">
                                                <div className="flex items-center justify-between border-b border-border/70 bg-secondary/40 px-3.5 py-2">
                                                    <span className="text-xs font-semibold text-foreground">{col}</span>
                                                    <span className="text-[11px] text-muted-foreground">{colTabs.length}</span>
                                                </div>
                                                <div className="divide-y divide-border/60">
                                                    {colTabs.map((tab) => (
                                                        <div key={tab.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs hover:bg-secondary/30">
                                                            <div className="flex min-w-0 items-center gap-2.5">
                                                                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded bg-secondary text-[10px] font-semibold uppercase text-muted-foreground">
                                                                    {tab.domain.slice(0, 1)}
                                                                </span>
                                                                <span className="truncate font-medium text-foreground">{tab.title}</span>
                                                                <span className="hidden sm:inline text-[11px] text-muted-foreground">{tab.domain}</span>
                                                            </div>
                                                            <div className="flex items-center gap-1.5 shrink-0">
                                                                {tab.tags.map((t) => (
                                                                    <span key={t} className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                                                        #{t}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section === "inbox" && (
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between rounded-lg border border-primary/25 bg-accent/50 px-3.5 py-2.5 text-xs">
                                        <span className="font-medium text-accent-foreground">
                                            Capture first, organize later — create a workspace or collection right from the organize menu.
                                        </span>
                                    </div>
                                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                        {filteredTabs.filter((t) => t.status === "Inbox").map((tab) => renderTabCard(tab))}
                                    </div>
                                </div>
                            )}

                            {section === "workspaces" && workspaceView === "tabs" && (
                                <div className="space-y-4">
                                    <div className="rounded-lg border border-border bg-secondary/35 p-3">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                                            <FolderOpen className="h-3.5 w-3.5 text-primary" />
                                            Open Tabs
                                            <span className="rounded bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground border border-border">
                                                {OPEN_TABS.length}
                                            </span>
                                        </div>
                                        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                                            {OPEN_TABS.map((item) => (
                                                <div key={item.id} className="flex items-center justify-between gap-2 rounded-md border border-border/80 bg-card px-2.5 py-2 text-xs">
                                                    <div className="flex min-w-0 items-center gap-2">
                                                        {item.pinned && <Pin className="h-3 w-3 shrink-0 text-primary" />}
                                                        <span className="truncate font-medium text-foreground">{item.title}</span>
                                                    </div>
                                                    {item.audio && <Volume2 className="h-3.5 w-3.5 shrink-0 text-primary" />}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                                        {filteredTabs.map((tab) => renderTabCard(tab))}
                                    </div>
                                </div>
                            )}

                            {section === "workspaces" && workspaceView === "tags" && (
                                <div className="flex gap-4 pb-2">
                                    {(["frontend", "reading", "tools"] as const).map((tag) => {
                                        const tagTabs = filteredTabs.filter((t) => t.tags.includes(tag));
                                        return (
                                            <div key={tag} className="w-[260px] shrink-0 rounded-lg border border-border bg-secondary/35 p-3">
                                                <div className="mb-3 flex items-center justify-between border-b border-border/70 pb-2">
                                                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                                                        <Tag className="h-3.5 w-3.5 text-primary" />
                                                        #{tag}
                                                    </span>
                                                    <span className="rounded bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground border border-border">
                                                        {tagTabs.length}
                                                    </span>
                                                </div>
                                                <div className="space-y-2.5">
                                                    {tagTabs.map((tab) => renderTabCard(tab, true))}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}

                            {section === "bookmarks" && (
                                <div className="rounded-lg border border-border bg-card overflow-hidden">
                                    <div className="flex items-center justify-between border-b border-border/70 bg-secondary/40 px-3.5 py-2 text-xs">
                                        <span className="font-semibold text-foreground">Live Browser Bookmarks</span>
                                        <span className="text-[11px] text-muted-foreground">Drag-and-drop &amp; batch multi-select</span>
                                    </div>
                                    <div className="divide-y divide-border/60">
                                        {BOOKMARKS.map((bm) => (
                                            <div key={bm.id} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs hover:bg-secondary/30">
                                                <div className="flex min-w-0 items-center gap-2.5">
                                                    <Bookmark className="h-3.5 w-3.5 shrink-0 text-primary" />
                                                    <span className="truncate font-medium text-foreground">{bm.title}</span>
                                                    <span className="hidden sm:inline text-[11px] text-muted-foreground">{bm.domain}</span>
                                                </div>
                                                <span className="shrink-0 rounded bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                                                    {bm.folder}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {section === "stars" && (
                                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                    {GITHUB_STARS.map((star) => (
                                        <div key={star.id} className="rounded-lg border border-border bg-card p-3.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
                                                    <Star className="h-3.5 w-3.5 text-primary" />
                                                    {star.repo}
                                                </span>
                                                <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] text-muted-foreground">
                                                    {star.lang}
                                                </span>
                                            </div>
                                            <p className="mt-1.5 text-xs text-muted-foreground">{star.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {section === "history" && (
                                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-5">
                                    {HISTORY_DAYS.map((h) => (
                                        <div key={h.day} className="rounded-lg border border-border bg-card p-3">
                                            <div className="flex items-center justify-between text-xs">
                                                <span className="font-semibold text-foreground">{h.day}</span>
                                                <Clock className="h-3.5 w-3.5 text-primary" />
                                            </div>
                                            <p className="mt-2 font-heading text-xl font-semibold text-foreground">
                                                {h.count}
                                            </p>
                                            <p className="text-[10px] text-muted-foreground">pages visited</p>
                                            <p className="mt-2 truncate border-t border-border/60 pt-2 text-[10px] text-muted-foreground">
                                                {h.top}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Interactive Linear-style Alt+Q Command Menu Overlay (v0.17.1) */}
                        {cmdOpen && (
                            <div
                                className="absolute inset-0 z-20 flex items-start justify-center bg-foreground/20 p-4 pt-12 backdrop-blur-[2px]"
                                onClick={() => setCmdOpen(false)}
                            >
                                <div
                                    className="w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <div className="flex items-center gap-2 border-b border-border px-3.5 py-2.5">
                                        <Command className="h-4 w-4 text-primary" />
                                        <input
                                            type="text"
                                            autoFocus
                                            value={cmdQuery}
                                            onChange={(e) => setCmdQuery(e.target.value)}
                                            placeholder="Jump to recent tabs, aliases (gh, docs), or bookmarks..."
                                            className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setCmdOpen(false)}
                                            aria-label="Close command menu"
                                            className="rounded p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    </div>

                                    <div className="p-2">
                                        <p className="px-2 py-1 text-[10px] font-medium text-muted-foreground">
                                            Recently focused &amp; saved
                                        </p>
                                        {cmdResults.length === 0 ? (
                                            <p className="px-2 py-6 text-center text-xs text-muted-foreground">
                                                No matching items. Press Enter to quick-create.
                                            </p>
                                        ) : (
                                            <div className="space-y-0.5">
                                                {cmdResults.map((item, idx) => (
                                                    <div
                                                        key={item.id}
                                                        className={cn(
                                                            "flex items-center justify-between gap-2 rounded-md px-2.5 py-2 text-xs",
                                                            idx === 0
                                                                ? "bg-accent text-accent-foreground"
                                                                : "text-foreground hover:bg-secondary"
                                                        )}
                                                    >
                                                        <div className="min-w-0 flex-1">
                                                            <p className="truncate font-medium">{item.title}</p>
                                                            <p className="truncate text-[10px] text-muted-foreground">
                                                                {item.domain}
                                                            </p>
                                                        </div>
                                                        <div className="flex items-center gap-1.5 shrink-0">
                                                            {item.alias && (
                                                                <code className="rounded bg-card px-1.5 py-0.5 text-[10px] font-medium text-primary border border-border">
                                                                    {item.alias}
                                                                </code>
                                                            )}
                                                            <span className="text-[10px] text-muted-foreground">
                                                                Ctrl+E
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between border-t border-border bg-secondary/40 px-3.5 py-2 text-[10px] text-muted-foreground">
                                        <span className="inline-flex items-center gap-1">
                                            <Sparkles className="h-3 w-3 text-primary" />
                                            Linear-style Command Palette
                                        </span>
                                        <span>Esc to close</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <p className="mt-3 text-center text-xs text-muted-foreground">
                Interactive v0.18.0 preview &mdash; explore Saved (Progress List/Board, Inbox, Workspaces) and Sources (Bookmarks, History Calendar, GitHub Stars), or press Alt+Q.
            </p>
        </div>
    );
};
