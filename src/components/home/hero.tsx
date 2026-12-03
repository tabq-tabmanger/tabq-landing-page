import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ChromeIcon, EdgeIcon, TABQ_LINKS } from "./store-links";
import { TabQWorkbench } from "./tabq-workbench";

export const HeroSection = () => {
    return (
        <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24">
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
                    <Link
                        href="/changelog"
                        className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground shadow-2xs transition-colors hover:border-primary/40 hover:text-foreground"
                    >
                        <span className="rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-accent-foreground">
                            {TABQ_LINKS.version}
                        </span>
                        <span>Linear-style UI, Sources &amp; Progress views</span>
                        <ArrowRight className="h-3 w-3" />
                    </Link>

                    <h1 className="mt-6 font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl leading-[1.08] text-balance break-words">
                        Capture, organize, and find everything you browse.
                    </h1>

                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg text-balance">
                        Unite browser tabs, Progress boards, bookmarks, history calendar, GitHub Stars,
                        and Xiaohongshu favorites in one fast Linear-style workspace &mdash; synced privately
                        to your own GitHub Gist or Google Drive.
                    </p>

                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                        <Link
                            href={TABQ_LINKS.chrome}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={buttonVariants({
                                size: "lg",
                                className: "h-11 gap-2.5 px-5 font-medium shadow-xs",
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
                                className: "h-11 gap-2.5 px-5 font-medium bg-card",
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
                            Web App
                        </Link>
                    </div>

                    <p className="mt-4 text-xs text-muted-foreground">
                        Core features are free &middot; No TabQ cloud servers &middot; Chrome, Edge, Web App (PWA) &amp; CLI
                    </p>
                </div>

                <div className="mt-12 sm:mt-16">
                    <TabQWorkbench />
                </div>
            </div>
        </section>
    );
};
