import { HeroExperience } from "@/components/home/HeroExperience";
import { HorizontalGallery } from "@/components/home/HorizontalGallery";
import { SurtoBreak } from "@/components/home/SurtoBreak";
import { SplitShowcase } from "@/components/home/SplitShowcase";
import { StatesArchive } from "@/components/home/StatesArchive";
import { ReserveBlock } from "@/components/home/ReserveBlock";
import { Partners } from "@/components/home/Partners";
import { SocialGrid } from "@/components/home/SocialGrid";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <HeroExperience />
      <HorizontalGallery />
      <SurtoBreak />
      <SplitShowcase />
      <StatesArchive />
      <ReserveBlock />
      <Partners />
      <SocialGrid />
    </main>
  );
}
