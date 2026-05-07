import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Philosophy } from "@/components/sections/Philosophy";
import { Testimonials } from "@/components/sections/Testimonials";
import { Location } from "@/components/sections/Location";
import { CTAFooter } from "@/components/sections/CTAFooter";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Philosophy />
      <Testimonials />
      <Location />
      <CTAFooter />
    </main>
  );
}
