import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServiceIcons from "@/components/ServiceIcons";
import WhyChooseUs from "@/components/WhyChooseUs";
import Pricing from "@/components/Pricing";
import WelcomeStudio from "@/components/WelcomeStudio";
import ConsultationBanner from "@/components/ConsultationBanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ServiceIcons />
      <WhyChooseUs />
      <Pricing />
      <WelcomeStudio />
      <ConsultationBanner />
      <Footer />
    </main>
  );
}
