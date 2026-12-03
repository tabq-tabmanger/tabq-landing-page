import Link from "next/link";
import { ArrowRight, Globe, Languages, Smartphone, Terminal } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ChromeIcon, EdgeIcon, TABQ_LINKS } from "./store-links";

const PLATFORMS = [
    {
        icon: ChromeIcon,
        title: "Chrome & Edge",
        detail: "Full new-tab workspace, Open Tabs panel, Omnibox search, and Alt+Q overlay.",
    },
    {
        icon: Smartphone,
        title: "Web App & iOS PWA",
        detail: "Open app.tabq.org on phone or tablet with installable PWA support and remote sync.",
    },
    {
        icon: Terminal,
        title: "tabq-cli",
        detail: "Command-line access backed by your own GitHub Gist or Google Drive storage.",
    },
    {
        icon: Languages,
        title: "English & 中文",
        detail: "Built-in bilingual interface across workspaces, command menu, settings, and help.",
    },
];

export const PlatformsAndCta = () => {
    return (
        <>
            <section className="border-t border-border/70 bg-secondary/25 py-16 sm:py-20">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {PLATFORMS.map((item) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={item.title}
                                    className="rounded-xl border border-border bg-card p-5"
                                >
                                    <Icon className="h-5 w-5 text-primary" />
                                    <h3 className="mt-3.5 text-sm font-semibold text-foreground">
                                        {item.title}
                                    </h3>
                                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                                        {item.detail}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className="border-t border-border/70 py-20 sm:py-24">
                <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center sm:px-12 sm:py-16">
                        <h2 className="mx-auto max-w-xl font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                            Ready for a calmer new tab page?
                        </h2>
                        <p className="mx-auto mt-3 max-w-lg text-base text-muted-foreground">
                            Install TabQ for free in seconds. Keep your data local or sync with your
                            own GitHub Gist or Google Drive.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                href={TABQ_LINKS.chrome}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({
                                    size: "lg",
                                    className: "h-11 gap-2.5 px-5 font-medium",
                                })}
                            >
                                <ChromeIcon className="h-4 w-4" />
                                Add to Chrome — Free
                            </Link>
                            <Link
                                href={TABQ_LINKS.edge}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({
                                    size: "lg",
                                    variant: "outline",
                                    className: "h-11 gap-2.5 px-5 font-medium",
                                })}
                            >
                                <EdgeIcon className="h-4 w-4" />
                                Add to Edge
                            </Link>
                            <Link
                                href={TABQ_LINKS.webApp}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={buttonVariants({
                                    size: "lg",
                                    variant: "secondary",
                                    className: "h-11 gap-2 px-5 font-medium",
                                })}
                            >
                                <Globe className="h-4 w-4 text-primary" />
                                Launch Web App
                            </Link>
                        </div>

                        <div className="mt-6 flex items-center justify-center gap-6 text-xs text-muted-foreground">
                            <Link
                                href="/changelog"
                                className="inline-flex items-center gap-1 transition-colors hover:text-foreground"
                            >
                                Read changelog ({TABQ_LINKS.version})
                                <ArrowRight className="h-3 w-3" />
                            </Link>
                            <Link
                                href={TABQ_LINKS.issues}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="transition-colors hover:text-foreground"
                            >
                                Report an issue on GitHub
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};
