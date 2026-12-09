import HeroParticleTruck from "@/components/sections/hero/HeroParticleTruck";
import AboutCentredStatementLogos from "@/components/sections/about/AboutCentredStatementLogos";
import FeaturesExpandCards from "@/components/sections/features/FeaturesExpandCards";
import GalleryParticleYard from "@/components/sections/gallery/GalleryParticleYard";
import CtaParticleDust from "@/components/sections/statement/CtaParticleDust";
import TestimonialParticleRoad from "@/components/sections/testimonial/TestimonialParticleRoad";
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

      <div id="home" data-webild-section="HeroParticleTruck" data-webild-section-id="HeroParticleTruck-1" data-section="home" data-scene>
        <HeroParticleTruck
          label="Zen Advisory"
          title="East Africa Market Strategy"
          description="We guide enterprises across Nairobi and East Africa through complex financial, strategic, and operational growth with regional depth."
          primaryButton={{
            text: "Explore Services",
            href: "#platform"
          }}
          secondaryButton={{
            text: "Talk to Advisor",
            href: "#contact"
          }}
          introDelay={2.1}
        />
      </div>

      <div id="about" data-webild-section="AboutCentredStatementLogos" data-webild-section-id="AboutCentredStatementLogos-1" data-section="about">
        <AboutCentredStatementLogos
          label="Why Us"
          title="Grounded in Nairobi, built for regional scale"
          items={[
            {
              name: "KCB Group"
            },
            {
              name: "Equity Group"
            },
            {
              name: "Apex Capital"
            },
            {
              name: "Safari Growth"
            },
            {
              name: "East Africa"
            }
          ]}
        />
      </div>

      <div id="platform" data-webild-section="FeaturesExpandCards" data-webild-section-id="FeaturesExpandCards-1" data-section="platform" data-gallery>
        <FeaturesExpandCards
          label="Our Expertise"
          title="Advisory services for regional growth"
          description="Targeted corporate strategy, financial structuring, and operational alignment for enterprises navigating regional opportunities in East Africa."
          items={[
            {
              label: "Strategy",
              title: "Corporate Strategy",
              description: "Aligning executive vision with regional market fundamentals and corporate growth goals across East Africa.",
              imageSrc: "https://img.b2bpic.net/free-photo/skyscraper-with-glass-facade-modern-building_1127-3842.jpg",
              imageAlt: "Skyscraper with glass facade. Modern building.",
              cta: {
                text: "Consult advisors",
                href: "#contact"
              }
            },
            {
              label: "Finance",
              title: "Financial Advisory",
              description: "Capital structuring, treasury management, and asset optimization tailored for growing commercial enterprises.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-building-with-sparkle_1127-103.jpg",
              imageAlt: "modern building with golden glass",
              cta: {
                text: "Consult advisors",
                href: "#contact"
              }
            },
            {
              label: "Operations",
              title: "Operational Excellence",
              description: "Streamlining enterprise workflow models and operational capabilities to capture regional scale effectively.",
              imageSrc: "https://img.b2bpic.net/free-photo/detail-shot-modern-architecture-facade_1359-831.jpg",
              imageAlt: "detail shot of modern architecture facade",
              cta: {
                text: "Consult advisors",
                href: "#contact"
              }
            },
            {
              label: "Expansion",
              title: "Market Entry",
              description: "Navigating cross-border trade frameworks and regulatory landscapes across the East African Community.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-tokyo-street-background_23-2149394957.jpg",
              imageAlt: "Modern tokyo street background",
              cta: {
                text: "Consult advisors",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="work" data-webild-section="GalleryParticleYard" data-webild-section-id="GalleryParticleYard-1" data-section="work">
        <GalleryParticleYard
          label="Our Impact"
          title="Proven regional impact"
          description="A track record built across high-growth sectors in Nairobi and broader East Africa."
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
            },
            {
              value: 6,
              suffix: "+",
              label: "Regional markets covered"
            }
          ]}
        />
      </div>

      <div id="cta-particle-dust-1" data-webild-section="CtaParticleDust" data-webild-section-id="CtaParticleDust-1" data-section="cta-particle-dust-1">
        <CtaParticleDust
          title="Navigate regional complexity with executive precision"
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

      <div id="testimonial-particle-road-1" data-webild-section="TestimonialParticleRoad" data-webild-section-id="TestimonialParticleRoad-1" data-section="testimonial-particle-road-1">
        <TestimonialParticleRoad
          label="Client Voice"
          quote="Zen Advisory reshaped our market expansion model, accelerating our regional growth by forty percent in twelve months."
          name="Caleb Webb"
          role="Managing Director"
          company="Tech East Africa"
          avatarSrc="https://img.b2bpic.net/free-photo/blue-shape-warehouse-nature-worker_1134-1231.jpg"
        />
      </div>

      <div id="contact" data-webild-section="ContactDarkFormCardTerminal" data-webild-section-id="ContactDarkFormCardTerminal-1" data-section="contact">
        <ContactDarkFormCardTerminal
          label="Initiate Consultation"
          title="Discuss your expansion or capital strategy"
          description="Schedule a consultation with our Nairobi advisory team at Delta Corner Towers."
          itemsTitle="Advisory onboarding"
          items={[
            "Direct review by a senior advisory partner",
            "Preliminary strategic alignment call",
            "Tailored advisory scope and roadmap"
          ]}
          note="Strict confidentiality guaranteed"
          topics={[
            "Corporate Expansion",
            "Capital Strategy",
            "Operational Restructuring",
            "East Africa Market Entry"
          ]}
          submitText="Submit enquiry"
          labels={{
            name: "Full name",
            role: "Executive role",
            phone: "Phone number",
            email: "Corporate email",
            company: "Organization name",
            topic: "Advisory area"
          }}
          successText="Thank you. Our advisors will respond within one business day."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          placeholders={{
            name: "",
            role: "",
            phone: "",
            email: "",
            company: "",
            topic: ""
          }}
        />
      </div>
    </>
  );
}
