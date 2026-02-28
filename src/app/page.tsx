import AppWrapper from "@/components/AppWrapper";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] font-sans selection:bg-white/30 text-white">
      {/* 
        AppWrapper preloads images, shows the Water Drop loading animation,
        then wraps ScrollyCanvas with an expanding clip-path reveal.
      */}
      <AppWrapper>
        <Overlay />
      </AppWrapper>
      <Projects />
    </main>
  );
}
