import {Hero} from "@/components/Hero";
import {Reasons} from "@/components/Reasons";
import {Services} from "@/components/Services";
import {PartnersAndClients} from "@/components/PartnersAndClients";
import {CTA} from "@/components/CTA";
import {Footer} from "@/components/Footer";

export default function Home() {
  return (
      <>
          <main className="max-w-7xl mx-auto">
              <Hero />
              <Reasons />
              <Services />
              <PartnersAndClients />
              <CTA />
          </main>
          <Footer />
      </>
  );
}
