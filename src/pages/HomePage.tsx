import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import WhyUsSuccessStories from "@/components/sections/about/WhyUsSuccessStories";
import LeadershipSection from "@/components/sections/about/LeadershipSection";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import CtaParticleDust from "@/components/sections/statement/CtaParticleDust";
import ContactDarkFormCardTerminal from "@/components/sections/contact/ContactDarkFormCardTerminal";
import ParticleYardStage from "@/components/kit/ParticleYardStage";
import LoaderNotchSplit from "@/components/loaders/LoaderNotchSplit";

export default function HomePage() {
  return (
    <>
      <ParticleYardStage
        introDelay={2.1}
        variant="abstract"
      />

      <LoaderNotchSplit
        brand="Zen Advisory"
      />

      <div id="home" data-section="home" data-scene className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <HeroParticleTruck
          label="Nairobi-based, East African expertise, Pan-African ambition."
          title="Growth. People. Technology."
          description="We help growing businesses and enterprise teams enter new markets, strengthen operations and make technology work for their people."
          primaryButton={{
            text: "Book Consultation",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Our Capabilities",
            href: "#platform"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <FeaturesExpandCards
          label="Advisory Services"
          title="Our Expertise"
          description="Practical growth, marketing, people operations, and digital transformation advisory for growing businesses and enterprise teams."
          items={[
            {
              title: "Growth strategy and market entry",
              label: "Growth",
              description: "Commercial planning, regional expansion readiness, and practical market entry execution across East Africa.",
              imageSrc: "https://img.b2bpic.net/free-photo/skyscraper-with-glass-facade-modern-building_1127-3842.jpg",
              imageAlt: "Modern commercial glass architecture",
              cta: {
                text: "Learn More",
                href: "#contact"
              }
            },
            {
              title: "Marketing and communication",
              label: "Marketing",
              description: "Positioning, local market campaigns, B2B launch support, and marketing team capability building.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-building-with-sparkle_1127-103.jpg",
              imageAlt: "Contemporary corporate headquarters facade",
              cta: {
                text: "Learn More",
                href: "#contact"
              }
            },
            {
              title: "HR consultancy and operational readiness",
              label: "People",
              description: "Structured hiring, onboarding, team training, core HR policies, and day-one operational readiness.",
              imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-modern-architecture-facade_1359-831.jpg",
              imageAlt: "Architectural lines showing operational order",
              cta: {
                text: "Learn More",
                href: "#contact"
              }
            },
            {
              title: "Digital and technology transformation",
              label: "Technology",
              description: "Systems audits, upgrade prioritisation, ERP, CRM, and HRM setup, and partner tendering support.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-tokyo-street-background_23-2149394957.jpg",
              imageAlt: "Vibrant modern commercial hub",
              cta: {
                text: "Learn More",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <GalleryParticleYard
          label="Track Record"
          title="Proven Regional Impact"
          items={[
            {
              value: 15,
              suffix: "+",
              label: "Years of insight"
            },
            {
              value: 200,
              suffix: "+",
              label: "Clients served"
            },
            {
              value: 500,
              suffix: "+",
              label: "Projects completed"
            }
          ]}
        />
      </div>

      <div id="about" data-webild-section="WhyUsSuccessStories" data-webild-section-id="WhyUsSuccessStories-1" data-section="about" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <WhyUsSuccessStories
          label="CASE STUDIES · CLIENT WORK"
          title="How We've Helped Clients Across East Africa"
          description="Practical growth, marketing, people operations, and digital transformation advisory across Kenya, Nigeria, and Somalia."
        />
      </div>

      <div id="leadership" data-section="leadership" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <LeadershipSection
          label="LEADERSHIP"
          title="Meet our leadership"
          description="Experienced advisors working hands-on with growing businesses and enterprise teams across Nairobi and East Africa."
        />
      </div>

      <div id="statement" data-section="statement" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <CtaParticleDust
          label="Nairobi-based, East African expertise, Pan-African ambition."
          title="Let’s discuss your next business move."
          primaryCta={{
            text: "Book Consultation",
            href: "#contact"
          }}
          secondaryCta={{
            text: "Our Capabilities",
            href: "#platform"
          }}
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact" className="scroll-mt-[6.5rem] lg:scroll-mt-[9rem]">
        <ContactDarkFormCardTerminal
          label="Get In Touch"
          title="Let’s discuss your next business move."
          description="Reach out to our team directly or send an enquiry below to discuss your next growth, people, or technology priority."
          email="kaniaru@zenadvisory.co.ke"
          itemsTitle="Advisory onboarding"
          items={[
            "Initial enquiry review",
            "Discovery conversation with leadership",
            "Scoped advisory proposal"
          ]}
          topics={[
            "Growth strategy and market entry",
            "Marketing and communication",
            "HR consultancy and operational readiness",
            "Digital and technology transformation"
          ]}
          note="All enquiries handled with strict confidentiality"
        />
      </div>
    </>
  );
}
