"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe, Menu, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
    Sheet,
    SheetClose,
    SheetContent,
    SheetTrigger,
} from "@/components/ui/sheet";
import { NAV_LINKS } from "@/utils";
import { ChromeIcon, EdgeIcon, TABQ_LINKS } from "@/components/home/store-links";

const MobileNavbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button size="icon" variant="ghost" aria-label="Open menu" className="h-8 w-8">
                    <Menu className="h-5 w-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px]">
                <SheetClose asChild className="absolute top-3 right-4">
                    <Button size="icon" variant="ghost" aria-label="Close menu" className="h-8 w-8">
                        <X className="h-4 w-4" />
                    </Button>
                </SheetClose>
                <div className="mt-8 flex flex-col gap-6">
                    <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.title}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-md px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                            >
                                {link.title}
                            </Link>
                        ))}
                    </nav>

                    <div className="border-t border-border pt-5 flex flex-col gap-2.5">
                        <p className="px-1 text-xs text-muted-foreground">Install TabQ for free</p>
                        <Link
                            href={TABQ_LINKS.chrome}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={buttonVariants({ className: "w-full justify-start gap-2.5" })}
                        >
                            <ChromeIcon className="h-4 w-4" />
                            Add to Chrome
                        </Link>
                        <Link
                            href={TABQ_LINKS.edge}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={buttonVariants({ variant: "outline", className: "w-full justify-start gap-2.5" })}
                        >
                            <EdgeIcon className="h-4 w-4" />
                            Add to Edge
                        </Link>
                        <Link
                            href={TABQ_LINKS.webApp}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={buttonVariants({ variant: "secondary", className: "w-full justify-start gap-2.5" })}
                        >
                            <Globe className="h-4 w-4 text-primary" />
                            Open Web App
                        </Link>
                        <Link
                            href={TABQ_LINKS.issues}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsOpen(false)}
                            className={buttonVariants({ variant: "ghost", size: "sm", className: "w-full justify-start text-muted-foreground mt-1" })}
                        >
                            Report issue on GitHub
                        </Link>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
};

export default MobileNavbar;
