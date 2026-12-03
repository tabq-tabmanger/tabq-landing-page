"use client";

import React, { useState } from "react";
import { AlertCircle, ArrowRight, Command, Edit3, Search, Sparkles } from "lucide-react";
import { cn } from "@/utils";

const PRESETS = [
    {
        id: "alias",
        query: "gh",
        label: "Page alias",
        resultTitle: "GitHub — tabq/workspace-core",
        resultUrl: "github.com/tabq-tabmanger/tabq",
        badge: "Alias match",
        hint: "Press Enter to jump immediately",
        duplicate: false,
    },
    {
        id: "fuzzy",
        query: "kanbn",
        label: "Fuzzy search",
        resultTitle: "Work / Engineering — Kanban Board",
        resultUrl: "Saved collection · 6 tabs",
        badge: "Fuse.js",
        hint: "Finds typos across titles, URLs & history",
        duplicate: false,
    },
    {
        id: "dup",
        query: "supabase oauth",
        label: "Duplicate check",
        resultTitle: "Supabase OAuth Redirect Notes",
        resultUrl: "supabase.com/docs/guides/auth",
        badge: "Already saved",
        hint: "Inline banner prevents duplicate bookmarks",
        duplicate: true,
    },
    {
        id: "edit",
        query: "docs",
        label: "Ctrl+E inline edit",
        resultTitle: "Product Spec — CLI Sync v2",
        resultUrl: "docs.google.com/document/d/...",
        badge: "Ctrl+E",
        hint: "Edit title, notes, URL, or move workspace inline",
        duplicate: false,
    },
] as const;

export const CommandSection = () => {
    const [activeId, setActiveId] = useState<(typeof PRESETS)[number]["id"]>("alias");
    const active = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0];

    return (
        <section id="command" className="border-t border-border/70 bg-secondary/25 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Press Alt+Q on any page.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                            Redesigned in v0.17 with a crisp Linear-style command palette and
                            on-demand content script injection. Recently focused pages surface first,
                            with full keyboard isolation inside Shadow DOM.
                        </p>

                        <dl className="mt-8 space-y-4 text-sm">
                            <div className="flex gap-3">
                                <dt className="font-medium text-foreground shrink-0 w-28">Page aliases</dt>
                                <dd className="text-muted-foreground">
                                    Bind short keys like <code className="rounded bg-card px-1.5 py-0.5 text-xs border border-border text-primary">gh</code>,{" "}
                                    <code className="rounded bg-card px-1.5 py-0.5 text-xs border border-border text-primary">mail</code>, or{" "}
                                    <code className="rounded bg-card px-1.5 py-0.5 text-xs border border-border text-primary">docs</code> for instant jumps.
                                </dd>
                            </div>
                            <div className="flex gap-3">
                                <dt className="font-medium text-foreground shrink-0 w-28">Inline edit</dt>
                                <dd className="text-muted-foreground">
                                    Hit <kbd className="rounded border border-border bg-card px-1.5 py-0.5 text-xs font-medium text-foreground">Ctrl+E</kbd> on any saved result to update notes, URL, or collection on the spot.
                                </dd>
                            </div>
                            <div className="flex gap-3">
                                <dt className="font-medium text-foreground shrink-0 w-28">Omnibox</dt>
                                <dd className="text-muted-foreground">
                                    Search your saved TabQ workspace directly from the browser address bar.
                                </dd>
                            </div>
                        </dl>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="rounded-xl border border-border bg-card p-5 sm:p-6 shadow-sm">
                            <div className="flex flex-wrap gap-2">
                                {PRESETS.map((preset) => (
                                    <button
                                        type="button"
                                        key={preset.id}
                                        onClick={() => setActiveId(preset.id)}
                                        className={cn(
                                            "rounded-md border px-3 py-1.5 text-xs font-medium transition-colors",
                                            activeId === preset.id
                                                ? "border-primary bg-accent text-accent-foreground"
                                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                                        )}
                                    >
                                        {preset.label}
                                    </button>
                                ))}
                            </div>

                            {/* Command Palette Simulation */}
                            <div className="mt-5 overflow-hidden rounded-lg border border-border bg-background">
                                <div className="flex items-center gap-2.5 border-b border-border px-4 py-3">
                                    <Command className="h-4 w-4 text-primary" />
                                    <span className="font-mono text-sm text-foreground">
                                        {active.query}
                                    </span>
                                    <span className="ml-auto rounded border border-border bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                                        Alt+Q
                                    </span>
                                </div>

                                {active.duplicate && (
                                    <div className="flex items-center gap-2 border-b border-border bg-accent/70 px-4 py-2 text-xs text-accent-foreground">
                                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                                        <span>This page is already saved in Work / Engineering.</span>
                                    </div>
                                )}

                                <div className="p-2.5 space-y-1.5">
                                    <div className="flex items-center justify-between gap-3 rounded-md bg-secondary/70 px-3 py-2.5">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <Search className="h-3.5 w-3.5 text-primary shrink-0" />
                                                <p className="truncate text-sm font-medium text-foreground">
                                                    {active.resultTitle}
                                                </p>
                                            </div>
                                            <p className="mt-0.5 truncate pl-5 text-xs text-muted-foreground">
                                                {active.resultUrl}
                                            </p>
                                        </div>
                                        <span className="shrink-0 rounded border border-border bg-card px-2 py-0.5 text-[11px] font-medium text-primary">
                                            {active.badge}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between px-3 py-1.5 text-xs text-muted-foreground">
                                        <span className="inline-flex items-center gap-1.5">
                                            {active.id === "edit" ? (
                                                <Edit3 className="h-3.5 w-3.5" />
                                            ) : (
                                                <Sparkles className="h-3.5 w-3.5" />
                                            )}
                                            {active.hint}
                                        </span>
                                        <span className="inline-flex items-center gap-1 text-foreground font-medium">
                                            Open <ArrowRight className="h-3 w-3" />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
