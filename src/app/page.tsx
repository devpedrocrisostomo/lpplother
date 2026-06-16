import { About } from "@/components/About";
import { CommercialCta } from "@/components/CommercialCta";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Products } from "@/components/Products";
import { Services } from "@/components/Services";
import { SocialProof } from "@/components/SocialProof";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <CommercialCta />
        <SocialProof />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
