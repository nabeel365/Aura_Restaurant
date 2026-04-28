import Hero from "@/components/Hero";
import StoryMenu from "@/components/StoryMenu";
import AIRecommender from "@/components/AIRecommender";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <StoryMenu />
      <AIRecommender />
      <Reservations />
      <Footer />
    </main>
  );
}
