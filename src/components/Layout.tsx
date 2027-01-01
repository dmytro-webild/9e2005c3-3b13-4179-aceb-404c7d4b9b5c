import { Outlet } from "react-router-dom";
import NavbarGlassPlate from "@/components/navbars/NavbarGlassPlate";
import FooterNotchReveal from "@/components/sections/footer/FooterNotchReveal";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="solid" data-card="deep" data-pattern="grid">
      <header data-webild-section="Header" className="print:hidden">
        <NavbarGlassPlate
          brand="Zen Advisory"
          navItems={[
            {
              name: "Services",
              href: "/#platform"
            },
            {
              name: "Impact",
              href: "/#work"
            },
            {
              name: "About Us",
              href: "/#about"
            },
            {
              name: "Business Lab",
              href: "/business-lab"
            },
            {
              name: "Contact",
              href: "/#contact"
            }
          ]}
          primaryButton={{
            text: "Book Consultation",
            href: "/#contact"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="print:hidden">
        <FooterNotchReveal
          brand="Zen Advisory Limited"
          note="Nairobi-based, East African expertise, Pan-African ambition."
          email="kaniaru@zenadvisory.co.ke"
          columns={[
            {
              title: "Zen Advisory",
              links: [
                {
                  text: "About Us",
                  href: "/#about"
                },
                {
                  text: "Our Impact",
                  href: "/#work"
                },
                {
                  text: "Business Lab",
                  href: "/business-lab"
                },
                {
                  text: "Contact Us",
                  href: "/#contact"
                }
              ]
            },
            {
              title: "Services",
              links: [
                {
                  text: "Growth strategy and market entry",
                  href: "/#platform"
                },
                {
                  text: "Marketing and communication",
                  href: "/#platform"
                },
                {
                  text: "HR consultancy and operational readiness",
                  href: "/#platform"
                },
                {
                  text: "Digital and technology transformation",
                  href: "/#platform"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "LinkedIn",
              href: "https://www.linkedin.com/company/zen-advisory-limited/",
              target: "_blank",
              rel: "noopener noreferrer"
            },
            {
              text: "X",
              href: "#"
            }
          ]}
          copyright="© 2027 Zen Advisory Limited. All rights reserved."
          legal="Privacy Policy, Terms of Use"
        />
      </footer>
    </div>
  );
}
