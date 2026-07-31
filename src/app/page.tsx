import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PublicWorks } from "@/components/PublicWorks";
import { Services } from "@/components/Services";
import { Works } from "@/components/Works";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Works />
        <PublicWorks />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
