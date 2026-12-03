import { HeroSection } from "@/components/home/hero";
import { ViewsSection } from "@/components/home/views-section";
import { CommandSection } from "@/components/home/command-section";
import { SyncSection } from "@/components/home/sync-section";
import { PlatformsAndCta } from "@/components/home/platforms-cta";

const HomePage = () => {
    return (
        <div className="w-full">
            <HeroSection />
            <ViewsSection />
            <CommandSection />
            <SyncSection />
            <PlatformsAndCta />
        </div>
    );
};

export default HomePage;
