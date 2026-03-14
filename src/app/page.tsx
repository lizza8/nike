import { Suspense } from "react";
import { Hero } from "@/components/sections/Hero";
import { FeaturedCarousel } from "@/components/sections/FeaturedCarousel";
import { CategoriesGrid } from "@/components/sections/CategoriesGrid";
import { IconicMarquee } from "@/components/sections/IconicMarquee";
import { WhyNike } from "@/components/sections/WhyNike";
import { SnkrsTeaser } from "@/components/sections/SnkrsTeaser";
import { SectionSkeleton } from "@/components/ui/SectionSkeleton";

export default function Home() {
  return (
    <div className="bg-black">
      <Hero />
      <Suspense fallback={<SectionSkeleton />}>
        <FeaturedCarousel />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <CategoriesGrid />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <IconicMarquee />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <WhyNike />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <SnkrsTeaser />
      </Suspense>
    </div>
  );
}
