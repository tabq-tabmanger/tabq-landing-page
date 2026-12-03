"use client";

import React, { useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";

interface Props {
    children: React.ReactNode;
}

const Providers = ({ children }: Props) => {
    const [client] = useState(() => new QueryClient());

    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
        >
            <QueryClientProvider client={client}>
                {children}
            </QueryClientProvider>
        </ThemeProvider>
    );
};

export default Providers;
