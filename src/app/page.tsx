import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { QuoteBand } from "@/components/sections/QuoteBand";
import { EventList } from "@/components/sections/EventList";
import { DonateBand } from "@/components/sections/DonateBand";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServiceGrid />
        <QuoteBand />
        <EventList />
        <DonateBand />
      </main>
      <Footer />
    </>
  );
}
