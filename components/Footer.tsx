import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#0D1B4B" }} className="text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left: Brand */}
          <div className="space-y-4">
            <div>
              <div className="text-2xl font-extrabold tracking-wide">NEXGEN</div>
              <div
                className="text-sm font-semibold tracking-widest uppercase"
                style={{ color: "#A8C800" }}
              >
                Resilience Consulting
              </div>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "#A8C800" }}>
              Driving Change, Building Resilience,<br />Empowering Communities
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-xs">
              A premier consultancy firm based in Mogadishu, Somalia, delivering
              innovative, high-quality solutions across East Africa.
            </p>
          </div>

          {/* Middle: Quick links */}
          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "#A8C800" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-white hover:underline transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact */}
          <div>
            <h3
              className="text-sm font-bold uppercase tracking-widest mb-4"
              style={{ color: "#A8C800" }}
            >
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#A8C800" }} />
                <div className="text-sm text-white/70">
                  <a href="tel:+254725618366" className="hover:text-white transition-colors block">
                    +254 725 618 366
                  </a>
                  <a href="tel:+252615588662" className="hover:text-white transition-colors block">
                    +252 61 558 8662
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#A8C800" }} />
                <a
                  href="mailto:nexgenresilience@gmail.com"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  nexgenresilience@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0" style={{ color: "#A8C800" }} />
                <span className="text-sm text-white/70">
                  Hodan, Mogadishu, Somalia
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t border-white/10"
        style={{ backgroundColor: "#080f2b" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/50">
          <span>© 2024 NexGen Resilience Consulting Company. All rights reserved.</span>
          <span>Registered in Somalia — License No. X21ANZJ</span>
        </div>
      </div>
    </footer>
  );
}
