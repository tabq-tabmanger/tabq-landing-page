import AnimationContainer from "@/components/global/animation-container";
import React from 'react'

const CHANGELOG = [
    {
        version: "0.18.0",
        date: "2026-12-02",
        changes: [
            "Sidebar IA: Split navigation into Saved vs Sources, added Home Show-All, unified terminology, and localized sign-in",
            "Progress: Redesigned Progress page with Linear-style List and Board views",
            "Resources: Added Live Browser Bookmarks manager with multi-select batch actions and drag-and-drop sorting/folder move",
            "Resources: Added GitHub Stars sync and Xiaohongshu Web Favorites",
            "Inbox: Create new workspaces and collections directly inside the organize menu",
            "Performance: On-demand content script injection, progressive lists, typed sync RPC, and Chrome _favicon API routing",
        ],
    },
    {
        version: "0.17.1",
        date: "2026-11-29",
        changes: [
            "Command Menu: Linear-style command palette redesign",
        ],
    },
    {
        version: "0.17.0",
        date: "2026-11-29",
        changes: [
            "UI: Linear-style redesign and smooth drag-and-drop across all pages",
            "Sync: Require diff comparison and confirmation before risky sync operations",
            "Home: Persist drag-and-drop ordering for pinned pages",
            "Inbox: Improved organize menus and unified suggestions",
        ],
    },
    {
        version: "0.16.1",
        date: "2026-08-31",
        changes: [
            "Sync: Prompt GitHub reconnect cleanly after sync authentication failure",
        ],
    },
    {
        version: "0.16.0",
        date: "2026-08-30",
        changes: [
            "Branding: Refreshed TabQ bluebird icon",
            "Inbox: Completed end-to-end Inbox management flows",
            "Archive: Added automatic archive cleanup",
        ],
    },
    {
        version: "0.15.0",
        date: "2026-08-25",
        changes: [
            "History: Added visual Browser History Calendar",
            "Home: Added Pin to Home across all page lists",
            "Progress: Configurable in-progress status",
            "Archive: Added archive filtering and auto-cleanup",
        ],
    },
    {
        version: "0.14.0",
        date: "2026-08-24",
        changes: [
            "Architecture: Redesigned TabQ around Capture and Context",
            "Workspace: Redesigned workspace list, Open Tabs panel, product navigation, and resource lists",
        ],
    },
    {
        version: "0.12.0",
        date: "2026-08-22",
        changes: [
            "Auth & Sync: Replaced Supabase and hardened direct cloud sync",
            "Command Menu: Prioritize recently focused pages and preserve keyboard navigation in Shadow DOM",
        ],
    },
    {
        version: "0.11.0",
        date: "2026-07-11",
        changes: [
            "Tags view: Align tag columns with the Kanban board — consistent fixed-width columns, header divider, and card spacing across both views",
            "First stable release consolidating the 0.9.x–0.10.x line (Tab tags + Tags view, compact cards, shared header controls)",
        ],
    },
    {
        version: "0.10.1",
        date: "2026-07-06",
        changes: [
            "Tags view: Compact cards — drop the empty \"Click to add notes\" placeholder so cards aren't artificially tall",
        ],
    },
    {
        version: "0.10.0",
        date: "2026-07-06",
        changes: [
            "Tags: Tab tags + dedicated Tags view — group tabs by tag into columns, multi-tag tabs appear in each column",
            "Kanban: Align Filter + Select into a shared header row with the Tabs view",
            "CI: Drop E2E from PR CI; run it on-demand via manual workflow_dispatch",
        ],
    },
    {
        version: "0.9.0-prerelease",
        date: "2026-06-14",
        changes: [
            // Workspace & collections
            "Collection: Unify rename + move-to-workspace into a single Edit modal",
            "Workspace: Make \"Open in New Window\" button more prominent",
            "Workspace: EmptyState no longer hides Open Tabs system group",
            "Edit Tab: Stack workspace/collection vertically for full width",
            // Sync
            "Sync: Force Remote Priority in web mode for first-write safety",
            // Command menu
            "Command Menu: Isolate key events from page while palette is open",
            "Opener Tracker: Propagate sourceSavedTabId through opener chain + edit-current-tab uplift",
            // Design system
            "Design: Empty-state component + radius hierarchy tokens",
            "Design: Refine chart palette with tinted shadows",
            "Design: Swap brand-position icons to Phosphor",
            "Design: Enable OpenType features + tabular-nums globally",
            // Fixes
            "Fix: Help Center 500 in web mode",
            "Fix: Multi-select action bar workspace dropdown not syncing on navigation",
            "Fix: Layout config sidebar writes racing in IndexedDB",
            "Fix: Surface router errors via console + dev stack trace",
            // Tests & infra
            "Tests: 30+ new E2E specs (sync race, save-window override, import-data, MultiSelect, sidebar/LayoutConfig, Settings, web-mode auth/account/workspace, card task list, edit aliases, kanban status, import bookmarks, command-menu bookmarks, etc.)",
            "Docs: Document Vercel preview glob + chromiumapp.org pitfall for Supabase OAuth",
        ],
    },
    {
        version: "0.8.0",
        date: "2026-06-04",
        changes: [
            // Workspace
            "Workspace: Open Tabs scope setting (Current Window / All Windows)",
            "Edit Tab: Move card between workspace/collection in the edit dialog",
            // Tabs
            "Tab: Remove Share button from saved tabs",
            // CLI / sync
            "CLI: Initial release of `tabq-cli` (gist-backed, device-flow auth)",
            "CLI: Google Drive provider (OAuth loopback + drive.appdata)",
            // Release / CI
            "Release: Split release artifacts into webstore + selfhost zips",
            "Tests: Clean up skipped E2E tests (12 → 4)",
            // Docs
            "Docs: Document webapp OAuth redirect + chromiumapp.org pitfall (Supabase)",
            // Fixes
            "Fix: Sync pnpm-lock.yaml with packages/cli/package.json (CI)",
        ],
    },
    {
        version: "0.7.0",
        date: "2026-05-26",
        changes: [
            // Tab actions
            "Tab: Add Share action with optional is.gd link shortening",
            "Tab: Add Copy Link action to saved tab menu",
            "Tab: Unify edit form across dialog and command menu",
            // Workspace
            "Workspace: Add session management (open in new window / save window to workspace)",
            "Workspace: Add configurable fixed Open Tabs panel with header controls",
            "Workspace: Move filter/select controls to tabs header row",
            // Kanban
            "Kanban: Add multi-select support with batch actions",
            // Command Menu
            "Command Menu: Unify Add-to flow with description and URL editing",
            "Command Menu: Redesign duplicate notification UX with inline banner expansion",
            "Command Menu: Add icon preview and align edit form with workspace dialog",
            // i18n & docs
            "i18n: Add Chinese translations for workspace session flows",
            "Docs: Add FEATURES.md feature registry with interaction conflict checklists",
            // Fixes
            "Fix: Resolve React console warnings",
            "Fix: Apply prettier formatting to fix CI format check",
            "Help Center: Remove MIT license display from About section",
        ],
    },
    {
        version: "0.6.0",
        date: "2026-04-07",
        changes: [
            // Card system
            "Card: Composition-based card component system refactor",
            "Card: Unify card design between Tabs view and Kanban",
            // Workspace
            "Workspace: Add card archive functionality with improved edit dialog UX",
            "Workspace: Improve main page UX with Impeccable design methodology",
            "Workspace: Persist view mode preference (tabs/kanban)",
            "Workspace: Restore EmptyCollectionState component for empty collections",
            // Layout
            "Layout: Enable true fullscreen by changing default sidebar variant",
            // Command Menu
            "Command Menu: Comprehensive UI optimization",
            "Command Menu: Add Ctrl+E shortcut to edit saved tabs inline",
            "Command Menu: Add tab lifecycle tracking for editing saved tabs",
            "Command Menu: Add View Duplicates action for duplicate page detection",
            "Command Menu: Auto-focus input when opened via Alt+Q",
            "Command Menu: Unify subflow dialog heights with main menu",
            // Settings
            "Settings: Improve UI/UX based on design audit",
            // Omnibox / Sync / PWA
            "Omnibox: Add address bar search for saved tabs",
            "Sync: Add web mode sync support",
            "PWA: Add iOS PWA support for web version",
            // Dev experience
            "CI: Add DevContainer and E2E testing support",
            "Deps: Add GitNexus code intelligence indexing",
            // Fixes
            "Fix: 10 failing sync E2E tests and improve test stability",
            "Fix: Update Chrome Store URL with correct extension ID",
        ],
    },
    {
        version: "0.5.2",
        date: "2026-03-05",
        changes: [
            "Command Menu: Enlarge dialog size by ~30% with responsive height",
            "Fix: Resolve Shadow DOM issues in Alt+Q command menu (content script)",
            "Fix: Add return true to messageListener to prevent premature port closure",
        ],
    },
    {
        version: "0.5.1",
        date: "2026-03-02",
        changes: [
            "Fix: Resolve Alt+Q shortcut behavior on TabQ pages",
        ],
    },
    {
        version: "0.5.0",
        date: "2026-02-28",
        changes: [
            "Sync: Implement unified sync architecture v2",
        ],
    },
    {
        version: "0.4.1",
        date: "2026-01-26",
        changes: [
            "i18n: Add i18n support to Alt+Q command menu overlay",
            "Fix: OAuth provider token capture for web deployment",
            "Fix: Add SPA routing configuration for Vercel web deployment",
        ],
    },
    {
        version: "0.4.0",
        date: "2026-01-26",
        changes: [
            // Kanban & UI
            "Kanban: Add within-column drag-and-drop sorting",
            "Kanban: Allow card titles to wrap to two lines",
            "Kanban: Show notes section in drag overlay to match normal card",
            "Layout: Add compact mode for card density optimization",
            // Settings & Icons
            "Settings: Update theme/sidebar/layout icons to Collection + Tab silhouette style",
            // Open Tabs
            "Open Tabs: Display audio indicator icon for tabs playing sound",
            // Command Menu
            "Command Menu: Reset selection to first item when search input changes",
            // Internationalization
            "i18n: Add internationalization support with English and Chinese",
            "i18n: Complete Chinese localization for Settings, Command Menu, and Help Center",
            // Bug Fixes
            "Fix: Extract provider_token in web OAuth callback for sync",
        ],
    },
    {
        version: "0.3.0",
        date: "2026-01-24",
        changes: [
            "Replace inline edit with dialog for workspace editing",
            "Add Chrome built-in pages search to command menu",
            "Enable show notes by default in settings",
            "Add Command Menu usage guide to help center",
            "Implement multi-provider sync architecture",
            "Add Google Drive sync provider with E2E tests",
        ],
    },
    {
        version: "0.1.2",
        date: "2026-01-14",
        changes: [
            "Simplify sync mechanism with hash+version detection",
            "Make sync mode selection non-blocking for better UX",
            "Rename Overview tab to Tabs for future extensibility",
            "Add TabQ branding to command menu footer",
            "Fix: Refresh search index after adding tab to collection",
            "Use Google Favicon service for consistent icon fetching",
            "Fix: Refresh search index immediately after creating workspace/collection",
        ],
    },
    {
        version: "0.1.1",
        date: "2026-01-13",
        changes: [
            "Fix: Prevent space key from triggering drag in notes",
            "Fix: Improve drag-and-drop visuals with DragOverlay",
            "Improve command menu search highlighting with colors",
            "Refactor: Split contexts and hooks for better separation of concerns",
            "Redesign command menu page info banner with card layout",
            "Quick create workspace/collection from search in command menu",
            "Improve sync flow with manual sync button and deferred initial sync",
        ],
    },
    {
        version: "0.1.0",
        date: "2026-01-09",
        changes: [
            "Change local backup to hourly with 7-day retention",
            "Add Fuse.js fuzzy search and Collection highlight navigation",
            "Improve BackgroundSync error logging",
            "Fix Zod v4 CSP eval error (using jitless mode)",
        ],
    },
    {
        version: "0.0.5",
        date: "2026-01-08",
        changes: [
            // New Features
            "Edge Browser Support - OAuth and UI now work with Microsoft Edge",
            "Pinned Tab Support - OpenTabs panel now shows pinned browser tabs",
            "Bookmark Status Indicator - Shows whether current page is saved in TabQ",
            "Link Open Behavior Setting - Configure how links open (new tab vs current tab)",
            "URL Display in Command Menu - Search results now show URLs",
            "Workspace Memory - Remembers last visited workspace and collection collapse state",
            "General Settings Navigation - Added entry point for general settings",
            // Improvements
            "Multi-select Visual Feedback - Better background highlight when selecting multiple items",
            "Tab Description Toggle - Removed workspace notes, added per-tab description toggle",
            "Collection Drag Preview - Uses DragOverlay for smoother drag experience",
            "Auto-collapse Collections - Collections auto-collapse during drag reorder for cleaner UI",
            // Bug Fixes
            "Fixed: Prevent click action when interacting with card buttons",
            "Fixed: Correct sortKey generation for new tabs",
            "Fixed: Prevent duplicate workspace creation requests",
            "Fixed: Prevent CardNotes textarea from losing focus during save",
            // Developer Experience
            "Added Playwright E2E testing framework",
            "Added husky + lint-staged for pre-commit code quality checks",
        ],
    },
    {
        version: "0.0.3",
        date: "2025-12-27",
        changes: [
            "Added official Sync feature",
            "Fixed page bugs",
        ],
    },
    {
        version: "0.0.2",
        date: "2025-12-26",
        changes: [
            "Fixed page issues",
        ],
    },
    {
        version: "0.0.1",
        date: "2025-12-25",
        changes: [
            "Initial release",
        ],
    },
];

const ChangeLogPage = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 max-w-2xl mx-auto px-4">
            <AnimationContainer delay={0.1}>
                <h1 className="text-2xl md:text-4xl lg:text-5xl font-semibold font-heading text-center mt-6 !leading-tight">
                    Change Log
                </h1>
                <p className="text-base md:text-lg mt-6 text-center text-muted-foreground">
                    Stay up to date with the latest changes to our platform.
                </p>
            </AnimationContainer>

            <div className="mt-12 w-full space-y-8">
                {CHANGELOG.map((entry, index) => (
                    <AnimationContainer key={entry.version} delay={0.1 * (index + 1)}>
                        <div className="border border-border rounded-lg p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-foreground">
                                    v{entry.version}
                                </h2>
                                <span className="text-sm text-muted-foreground">
                                    {entry.date}
                                </span>
                            </div>
                            <ul className="space-y-2">
                                {entry.changes.map((change, i) => (
                                    <li key={i} className="text-muted-foreground flex items-start">
                                        <span className="mr-2 text-primary">•</span>
                                        {change}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </AnimationContainer>
                ))}
            </div>
        </div>
    )
};

export default ChangeLogPage
