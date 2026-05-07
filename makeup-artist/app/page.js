import PromoBar from "@/components/PromoBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesAndPrices from "@/components/ServicesAndPrices";
import Portfolio from "@/components/Portfolio";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <PromoBar />
      <Navbar />
      <Hero />
      <ServicesAndPrices />
      <Portfolio />
      <Footer />
    </main>
  );
}
