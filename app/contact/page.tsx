"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import ContactForm from "@/components/contact-form";
import { contactInfo } from "@/lib/data";
import { Phone, Mail, MapPin, Car, Train, Instagram, Facebook } from "lucide-react";

export default function Contact() {
  return (
    <main>
      <HeroSection
        title="CONTACT & ACCÈS"
        subtitle="Contactez-nous pour réserver votre saut ou pour toute question. Notre équipe est à votre écoute."
        backgroundImage="/images/hero-contact.jpg"
        variant="subpage"
      />

      {/* Contact info + form */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Info */}
            <div>
              <SectionHeading title="Nos coordonnées" centered={false} />
              <div className="space-y-6">
                <ScrollReveal>
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3 shrink-0">
                      <Phone className="h-6 w-6 text-sky-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Téléphone</h4>
                      <a
                        href={`tel:${contactInfo.phone.replace(/\s/g, "")}`}
                        className="text-gray-500 hover:text-sky-600 transition-colors"
                      >
                        {contactInfo.phone}
                      </a>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.1}>
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3 shrink-0">
                      <Mail className="h-6 w-6 text-sky-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <a
                        href={`mailto:${contactInfo.email}`}
                        className="text-gray-500 hover:text-sky-600 transition-colors"
                      >
                        {contactInfo.email}
                      </a>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.2}>
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3 shrink-0">
                      <MapPin className="h-6 w-6 text-sky-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Adresse</h4>
                      <p className="text-gray-500">
                        {contactInfo.name}
                        <br />
                        {contactInfo.address}
                        <br />
                        {contactInfo.city}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.3}>
                  <div className="flex items-start gap-4">
                    <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3 shrink-0">
                      <Instagram className="h-6 w-6 text-sky-600" />
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold text-gray-900">
                        Réseaux sociaux
                      </h4>
                      <div className="flex gap-3">
                        <a
                          href={contactInfo.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-50 to-indigo-50 px-4 py-2 text-sm text-gray-600 transition-colors hover:from-sky-100 hover:to-indigo-100 hover:text-sky-600 border border-sky-100"
                        >
                          <Instagram className="h-4 w-4" />
                          Instagram
                        </a>
                        <a
                          href={contactInfo.facebook}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-50 to-indigo-50 px-4 py-2 text-sm text-gray-600 transition-colors hover:from-sky-100 hover:to-indigo-100 hover:text-sky-600 border border-sky-100"
                        >
                          <Facebook className="h-4 w-4" />
                          Facebook
                        </a>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>

            {/* Form */}
            <div>
              <SectionHeading title="Écrivez-nous" centered={false} />
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Directions */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Comment venir" variant="dark" />
          <div className="grid gap-8 md:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                  <Car className="h-6 w-6 text-sky-400" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white font-heading">
                  En voiture
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {contactInfo.directions.car}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                  <Train className="h-6 w-6 text-sky-400" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-white font-heading">
                  En transports en commun
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {contactInfo.directions.transport}
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
