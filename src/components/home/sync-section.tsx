import { Cloud, Github, HardDrive, ShieldCheck, Terminal } from "lucide-react";

const SYNC_PILLARS = [
    {
        icon: Github,
        title: "Private GitHub Gist",
        description:
            "Sign in with GitHub and sync your workspaces through a private Gist you own and inspect anytime.",
    },
    {
        icon: Cloud,
        title: "Private Google Drive",
        description:
            "Sign in with Google to store encrypted workspace snapshots inside your own Google Drive appdata folder.",
    },
    {
        icon: HardDrive,
        title: "Diff guard & hourly local backups",
        description:
            "Risky sync operations require diff comparison and confirmation before overwriting, backed by automatic hourly local snapshots with 7-day retention.",
    },
];

export const SyncSection = () => {
    return (
        <section id="sync" className="border-t border-border/70 py-20 sm:py-24">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
                            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                            <span>Zero TabQ cloud database</span>
                        </div>

                        <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Sync across devices. Keep ownership of your data.
                        </h2>
                        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                            Your workspaces live in your browser and sync directly to your own
                            private GitHub Gist or Google Drive folder. TabQ never stores or reads
                            your browsing data on a third-party server.
                        </p>

                        <div className="mt-8 space-y-5">
                            {SYNC_PILLARS.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <div key={item.title} className="flex gap-3.5">
                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-secondary text-primary">
                                            <Icon className="h-4 w-4" />
                                        </div>
                                        <div>
                                            <h3 className="text-sm font-semibold text-foreground">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* CLI Card */}
                    <div className="lg:col-span-6">
                        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                            <div className="flex items-center justify-between border-b border-border bg-secondary/50 px-4 py-3">
                                <div className="flex items-center gap-2 text-xs font-medium text-foreground">
                                    <Terminal className="h-3.5 w-3.5 text-primary" />
                                    <span>tabq-cli</span>
                                </div>
                                <span className="text-[11px] text-muted-foreground">
                                    GitHub Gist &amp; Google Drive
                                </span>
                            </div>

                            <div className="p-5 font-mono text-xs leading-6 text-foreground space-y-3 overflow-x-auto">
                                <div>
                                    <p className="text-muted-foreground"># Authenticate with GitHub device flow or Google OAuth</p>
                                    <p>
                                        <span className="text-primary">$</span> tabq login --provider gist
                                    </p>
                                    <p className="text-muted-foreground">
                                        &nbsp;&nbsp;Authenticated · synced private gist (v0.18.0 schema)
                                    </p>
                                </div>

                                <div className="border-t border-border/60 pt-3">
                                    <p className="text-muted-foreground"># Or connect your private Google Drive appdata</p>
                                    <p>
                                        <span className="text-primary">$</span> tabq login --provider gdrive
                                    </p>
                                    <p className="text-muted-foreground">
                                        &nbsp;&nbsp;OAuth loopback verified · drive.appdata ready
                                    </p>
                                </div>

                                <div className="border-t border-border/60 pt-3">
                                    <p className="text-muted-foreground"># Inspect or query workspaces from the terminal</p>
                                    <p>
                                        <span className="text-primary">$</span> tabq list --workspace Work --tag frontend
                                    </p>
                                    <p className="text-muted-foreground">
                                        &nbsp;&nbsp;[gh]   GitHub — tabq/workspace-core
                                    </p>
                                    <p className="text-muted-foreground">
                                        &nbsp;&nbsp;[fig]  Figma — TabQ Design System
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="mt-3 text-xs text-muted-foreground">
                            Unified sync architecture v2 keeps your Chrome extension, Edge extension,
                            Web App, and terminal in sync with hash and version conflict checks.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
