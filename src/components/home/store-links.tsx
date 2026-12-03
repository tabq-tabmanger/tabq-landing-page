import React from "react";

export const TABQ_LINKS = {
    chrome: "https://chromewebstore.google.com/detail/tabq-tab-manager/bbackfjoenepphijbngcjlafamkenbef",
    edge: "https://microsoftedge.microsoft.com/addons/detail/tabq-tab-manager/hkdhcccfnbibhiilfebepfekdnkdopop",
    webApp: "https://app.tabq.org",
    issues: "https://github.com/tabq-tabmanger/tabq-issue-collect",
    releases: "https://github.com/tabq-tabmanger/tabq/releases",
    version: "v0.18.0",
} as const;

export const ChromeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#F1F5F9" />
        <path
            d="M12 8C14.2091 8 16 9.79086 16 12H22C22 6.47715 17.5228 2 12 2C9.23858 2 6.76314 3.17298 5.03707 5.07707L8.5 11C9.00518 9.24892 10.3571 8 12 8Z"
            fill="#EA4335"
        />
        <path
            d="M8.5 11L5.03707 5.07707C3.17298 6.76314 2 9.23858 2 12C2 15.0315 3.40348 17.7366 5.60896 19.4641L9.07189 13.5359C8.39108 13.0636 8 12.5 8 12C8 11.5 8.5 11 8.5 11Z"
            fill="#FBBC04"
        />
        <path
            d="M9.07189 13.5359L5.60896 19.4641C7.37926 21.0457 9.63256 22 12 22C14.7614 22 17.2369 20.827 18.9629 18.9229L15.5 13C15.5 13 14.6 14 14 14.5C13.4 15 12.5 16 12 16C10.5 16 9.5 14.5 9.07189 13.5359Z"
            fill="#34A853"
        />
        <circle cx="12" cy="12" r="3.6" fill="#4285F4" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
);

export const EdgeIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
            d="M21.86 17.86c-.35.12-.72.22-1.1.28-1.16.2-2.36.09-3.47-.32-1.11-.41-2.1-1.07-2.9-1.92-.8-.85-1.38-1.87-1.7-2.98-.32-1.11-.36-2.28-.11-3.41.25-1.13.76-2.19 1.5-3.08.74-.89 1.68-1.58 2.75-2.03 1.07-.45 2.23-.63 3.38-.54-.79-1.13-1.83-2.07-3.04-2.76C15.96 0.4 14.58 0 13.17 0 10.7 0 8.32 1.01 6.63 2.77 4.94 4.53 4 6.93 4 9.43c0 .46.04.92.11 1.37.21 1.42.73 2.78 1.52 3.98.79 1.2 1.82 2.21 3.02 2.97 1.2.76 2.55 1.25 3.95 1.44 1.4.19 2.82.07 4.17-.35 1.35-.42 2.59-1.13 3.64-2.06.52-.46.98-.97 1.38-1.53.04-.05.05-.12.07-.19-.5.32-1.03.58-1.6.77l.6.03z"
            fill="#0C59A4"
        />
        <path
            d="M10.59 21.41c-.7-.21-1.37-.51-1.99-.88-.62-.37-1.19-.82-1.69-1.33-.5-.51-.93-1.08-1.27-1.7-.34-.62-.59-1.29-.74-1.98-.15-.69-.2-1.4-.15-2.1.05-.7.21-1.39.46-2.04.25-.65.59-1.26 1.01-1.82.42-.56.91-1.06 1.46-1.49.55-.43 1.15-.78 1.79-1.05.64-.27 1.31-.45 2-.54.69-.09 1.39-.09 2.08 0 .69.09 1.36.27 2 .54.64.27 1.24.62 1.79 1.05.55.43 1.04.93 1.46 1.49.42.56.76 1.17 1.01 1.82.25.65.41 1.34.46 2.04.05.7 0 1.41-.15 2.1-.15.69-.4 1.36-.74 1.98-.34.62-.77 1.19-1.27 1.7-.5.51-1.07.96-1.69 1.33-.62.37-1.29.67-1.99.88-.7.21-1.43.32-2.16.32-.73 0-1.46-.11-2.16-.32z"
            fill="#1B9DE2"
        />
    </svg>
);

export const TabQLogoMark = ({ className = "w-6 h-6" }: { className?: string }) => (
    <span
        className={`inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground font-heading font-bold text-xs tracking-tight shadow-xs ${className}`}
        aria-hidden="true"
    >
        Q
    </span>
);
