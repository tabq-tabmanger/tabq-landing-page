import {
    Archive,
    Bookmark,
    Calendar,
    CheckSquare,
    Columns3,
    FolderOpen,
    Inbox,
    LayoutGrid,
    Pin,
    Star,
    Tag,
} from "lucide-react";

const PILLARS = [
    {
        icon: Columns3,
        title: "Home, Inbox & Progress",
        summary:
            "Pin everyday pages to Home with persistent drag ordering, capture fast into Inbox with inline workspace creation, and track active work in Linear-style List or Board views.",
        highlights: [
            { icon: Pin, label: "Draggable pinned pages on Home" },
            { icon: Inbox, label: "Create workspaces & collections from Inbox" },
            { icon: Columns3, label: "Linear-style Progress List & Board views" },
        ],
    },
    {
        icon: LayoutGrid,
        title: "Workspaces, Tags & Archive",
        summary:
            "Organize tabs into collections alongside a live Open Tabs bar, browse multi-tag items in fixed-width Tag columns, and keep clutter away with archive filtering and auto-cleanup.",
        highlights: [
            { icon: FolderOpen, label: "Open Tabs panel & window session restore" },
            { icon: Tag, label: "Multi-tag columns aligned with Kanban" },
            { icon: Archive, label: "Archive filtering & automatic cleanup" },
        ],
    },
    {
        icon: Bookmark,
        title: "Unified Sources",
        summary:
            "Bring external browser and web knowledge into one sidebar under Sources: manage live browser bookmarks, browse a visual history calendar, and sync GitHub Stars & Xiaohongshu favorites.",
        highlights: [
            { icon: CheckSquare, label: "Live Bookmarks with batch actions & folder DnD" },
            { icon: Calendar, label: "Visual Browser History Calendar" },
            { icon: Star, label: "GitHub Stars & Xiaohongshu Web Favorites" },
        ],
    },
];

export const ViewsSection = () => {
    return (
        <section id="views" className="border-t border-border/70 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl">
                    <h2 className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                        Built around Capture, Context, and Sources.
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                        TabQ v0.18 splits your sidebar cleanly into Saved workspaces and external
                        Sources &mdash; with smooth drag-and-drop and unified multi-select everywhere.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {PILLARS.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.title}
                                className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-foreground/20"
                            >
                                <div>
                                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="mt-5 font-heading text-lg font-semibold text-foreground">
                                        {item.title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                        {item.summary}
                                    </p>
                                </div>

                                <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-5">
                                    {item.highlights.map((hl) => {
                                        const HlIcon = hl.icon;
                                        return (
                                            <li
                                                key={hl.label}
                                                className="flex items-center gap-2.5 text-xs text-muted-foreground"
                                            >
                                                <HlIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
                                                <span>{hl.label}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
