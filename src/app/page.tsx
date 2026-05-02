import { AppointmentSection } from "@/components/home/AppointmentSection";
import { AwardSection } from "@/components/home/AwardSection";
import { BlogsSection } from "@/components/home/BlogsSection";
import { FoundationSection } from "@/components/home/FoundationSection";
import { HeroSection } from "@/components/home/HeroSection";
import { IeltsSection } from "@/components/home/IeltsSection";
import { LecturesSection } from "@/components/home/LecturesSection";
import { ResearchStatsSection } from "@/components/home/ResearchStatsSection";
import { StickyCounsellingCta } from "@/components/home/StickyCounsellingCta";
import { TimelineSection } from "@/components/home/TimelineSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <TimelineSection />
        <ResearchStatsSection />
        <FoundationSection />
        <AwardSection />
        <IeltsSection />
        <AppointmentSection />
        <BlogsSection />
        <LecturesSection />
      </main>
      <SiteFooter />
      <StickyCounsellingCta />
    </>
  );
}
