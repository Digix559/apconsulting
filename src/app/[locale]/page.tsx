import { Hero } from "@/components/sections/Hero";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { AboutUsPreview } from "@/components/sections/AboutUsPreview";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { Quote } from "@/components/sections/Quote";
import { ServicesList } from "@/components/sections/ServicesList";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { ContactPreview } from "@/components/sections/ContactPreview";

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <AboutUsPreview />
      <ServicesPreview />
      <Quote />
      <ServicesList />
      <ProjectsPreview />
      <ContactPreview />
    </>
  );
}
