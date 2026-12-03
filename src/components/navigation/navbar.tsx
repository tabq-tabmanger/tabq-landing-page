"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Globe } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn, NAV_LINKS } from "@/utils";
import { ChromeIcon, EdgeIcon, TABQ_LINKS, TabQLogoMark } from "@/components/home/store-links";
import { ThemeToggle } from "./theme-toggle";
import MobileNavbar from "./mobile-navbar";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 inset-x-0 z-50 h-14 w-full transition-colors duration-200",
                scrolled
                    ? "border-b border-border/80 bg-background/95 backdrop-blur-md"
                    : "border-b border-transparent bg-background/90 backdrop-blur-sm"
            )}
        >
            <div className="mx-auto flex h-full w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-8">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-foreground focus-visible:rounded-md"
                    >
                        <TabQLogoMark className="h-6 w-6" />
                        <span className="font-heading text-base font-semibold tracking-tight">
                            TabQ
                        </span>
                    </Link>

                    <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.title}
                                href={link.href}
                                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            >
                                {link.title}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="hidden lg:flex items-center gap-2">
                    <ThemeToggle />
                    <Link
                        href={TABQ_LINKS.issues}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={buttonVariants({ size: "sm", variant: "ghost", className: "text-muted-foreground hover:text-foreground" })}
                    >
                        Report issue
                    </Link>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button size="sm" className="gap-1.5 font-medium">
                                Install TabQ
                                <ChevronDown className="h-3.5 w-3.5 opacity-80" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-52">
                            <DropdownMenuItem asChild>
                                <Link
                                    href={TABQ_LINKS.chrome}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 cursor-pointer py-2"
                                >
                                    <ChromeIcon className="h-4 w-4 shrink-0" />
                                    <span className="flex flex-col">
                                        <span className="text-sm font-medium">Chrome Extension</span>
                                        <span className="text-xs text-muted-foreground">Chrome Web Store</span>
                                    </span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link
                                    href={TABQ_LINKS.edge}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 cursor-pointer py-2"
                                >
                                    <EdgeIcon className="h-4 w-4 shrink-0" />
                                    <span className="flex flex-col">
                                        <span className="text-sm font-medium">Edge Add-on</span>
                                        <span className="text-xs text-muted-foreground">Microsoft Edge Store</span>
                                    </span>
                                </Link>
                            </DropdownMenuItem>
                            <DropdownMenuItem asChild>
                                <Link
                                    href={TABQ_LINKS.webApp}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2.5 cursor-pointer py-2"
                                >
                                    <Globe className="h-4 w-4 shrink-0 text-primary" />
                                    <span className="flex flex-col">
                                        <span className="text-sm font-medium">Web App</span>
                                        <span className="text-xs text-muted-foreground">Mobile &amp; iOS PWA</span>
                                    </span>
                                </Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                <div className="flex lg:hidden items-center gap-1">
                    <ThemeToggle />
                    <MobileNavbar />
                </div>
            </div>
        </header>
    );
};

export default Navbar;
