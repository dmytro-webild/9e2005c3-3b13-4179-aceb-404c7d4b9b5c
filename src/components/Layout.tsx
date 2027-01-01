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
            text: "Client Portal",
            href: "/#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="solid" data-card="deep" data-pattern="grid">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer" className="print:hidden">
        <FooterNotchReveal
          brand="Zen Advisory"
          note="Strategic, financial, and operational advisory services for enterprise growth in Nairobi and across East Africa."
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
                  text: "Corporate Strategy",
                  href: "/#platform"
                },
                {
                  text: "Financial Advisory",
                  href: "/#platform"
                },
                {
                  text: "Operational Excellence",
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
          copyright="© 2026 Zen Advisory. All rights reserved."
          legal="Privacy Policy, Terms of Use"
        />
      </footer>
    </div>
  );
}
