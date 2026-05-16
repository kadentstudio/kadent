import { Nav } from "@/components/landing/nav";
import { Hero } from "@/components/landing/hero";
import { Problem } from "@/components/landing/problem";
import { Approach } from "@/components/landing/approach";
import { Services } from "@/components/landing/services";
import { Stack } from "@/components/landing/stack";
import { Team } from "@/components/landing/team";
import { Faq } from "@/components/landing/faq";
import { CtaFinal } from "@/components/landing/cta-final";
import { Footer } from "@/components/landing/footer";

export default function Home() {
  return (
    <>
      <span id="top" aria-hidden />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Approach />
        <Services />
        <Stack />
        <Team />
        <Faq />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
