import React from "react";
import { Footer, Navbar } from "@/components";

interface Props {
    children: React.ReactNode;
}

const MarketingLayout = ({ children }: Props) => {
    return (
        <div className="relative flex min-h-screen flex-col bg-background text-foreground">
            <Navbar />
            <main className="relative z-0 flex-1 w-full">
                {children}
            </main>
            <Footer />
        </div>
    );
};

export default MarketingLayout;
