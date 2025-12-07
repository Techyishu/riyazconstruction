import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import FeaturedProject from "@/components/FeaturedProject";
import StatsCounter from "@/components/StatsCounter";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ServicesOverview />
      <FeaturedProject />
      <WhyChooseUs />
      <StatsCounter />
      <Testimonials />
    </div>
  );
}
