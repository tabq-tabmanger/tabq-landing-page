import Link from "next/link";
import { TABQ_LINKS, TabQLogoMark } from "@/components/home/store-links";

const Footer = () => {
    return (
        <footer className="border-t border-border bg-background">
            <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="inline-flex items-center gap-2.5">
                            <TabQLogoMark className="h-6 w-6" />
                            <span className="font-heading text-base font-semibold tracking-tight text-foreground">
                                TabQ
                            </span>
                        </Link>
                        <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                            Your personal workspace manager for browser tabs, collections, Kanban boards, and tags.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-foreground">Product</h3>
                        <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <Link
                                    href={TABQ_LINKS.chrome}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Chrome Extension
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={TABQ_LINKS.edge}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Edge Add-on
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={TABQ_LINKS.webApp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Web App
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/changelog"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Changelog ({TABQ_LINKS.version})
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-foreground">Resources</h3>
                        <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <Link
                                    href="/resources/help"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Help Center
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href={TABQ_LINKS.issues}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Report an Issue
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-medium text-foreground">Legal</h3>
                        <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                            <li>
                                <Link
                                    href="/privacy"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Privacy Policy
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/terms"
                                    className="transition-colors hover:text-foreground"
                                >
                                    Terms of Service
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
                    <p>&copy; {new Date().getFullYear()} TabQ. All rights reserved.</p>
                    <p>Local-first storage &middot; Sync via your own GitHub Gist or Google Drive</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
