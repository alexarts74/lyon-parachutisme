import Link from "next/link";
import { Instagram, Facebook, Phone, Mail, MapPin } from "lucide-react";
import { contactInfo } from "@/lib/data";
import SectionDivider from "./section-divider";

export default function Footer() {
  return (
    <>
      <SectionDivider variant="wave" from="#ffffff" to="#0f172a" />
      <footer className="bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <Link href="/" className="text-xl font-extrabold tracking-wider text-white font-heading">
                LYON{" "}
                <span className="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
                  PARACHUTISME
                </span>
              </Link>
              <p className="mt-4 text-sm text-gray-400">
                École de Parachutisme de Lyon Corbas. Vivez la grande aventure du
                parachutisme avec notre équipe de passionnés.
              </p>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                Le grand saut
              </h4>
              <div className="flex flex-col gap-2">
                <Link href="/saut-en-tandem" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Saut en Tandem
                </Link>
                <Link href="/saut-d-initiation" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Saut d&apos;Initiation
                </Link>
                <Link href="/stage-pac" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Stage PAC
                </Link>
                <Link href="/brevets-et-disciplines" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Brevets &amp; Disciplines
                </Link>
              </div>
            </div>

            {/* L'école */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                L&apos;école
              </h4>
              <div className="flex flex-col gap-2">
                <Link href="/equipe" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Notre équipe
                </Link>
                <Link href="/infrastructure" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Nos installations
                </Link>
                <Link href="/contact" className="text-sm text-gray-400 hover:text-sky-400 transition-colors">
                  Contact &amp; Accès
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                Contact
              </h4>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Phone className="h-4 w-4 text-sky-400" />
                  <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="hover:text-sky-400 transition-colors">
                    {contactInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <Mail className="h-4 w-4 text-sky-400" />
                  <a href={`mailto:${contactInfo.email}`} className="hover:text-sky-400 transition-colors">
                    {contactInfo.email}
                  </a>
                </div>
                <div className="flex items-start gap-2 text-sm text-gray-400">
                  <MapPin className="h-4 w-4 mt-0.5 text-sky-400" />
                  <span>
                    {contactInfo.address}
                    <br />
                    {contactInfo.city}
                  </span>
                </div>
                <div className="mt-2 flex gap-3">
                  <a
                    href={contactInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-full bg-white/5 p-2 text-gray-400 transition-all hover:bg-gradient-to-r hover:from-sky-500/20 hover:to-indigo-500/20 hover:text-sky-400"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href={contactInfo.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group rounded-full bg-white/5 p-2 text-gray-400 transition-all hover:bg-gradient-to-r hover:from-sky-500/20 hover:to-indigo-500/20 hover:text-sky-400"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} Lyon Parachutisme - EPLC. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
