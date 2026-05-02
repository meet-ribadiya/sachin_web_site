import AboutSection from "@/components/about";
import ContactSection from "@/components/contact";
import HeroSection from "@/components/hero";
import ReviewsSection from "@/components/reviews";
import ServicesSection from "@/components/services";
import TrustBar from "@/components/trust-bar";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <TrustBar />
      <ServicesSection />
      <ReviewsSection />
      <ContactSection />
    </>
  );
}
