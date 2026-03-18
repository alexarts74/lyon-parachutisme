"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import CTAButton from "@/components/cta-button";
import { tandemTimeline, contactInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { Clock, AlertTriangle, Shirt, Phone, Mail } from "lucide-react";
import Image from "next/image";

export default function SautEnTandem() {
  return (
    <main>
      <HeroSection
        title="SAUT EN TANDEM"
        subtitle="Vivez votre première chute libre en toute sécurité, attaché à un moniteur professionnel. Aucune expérience requise !"
        backgroundImage="/images/hero-tandem.webp"
        variant="subpage"
      />

      {/* Description */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl font-heading">
                Le saut en tandem, c&apos;est quoi ?
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Le saut en tandem est la façon la plus simple et la plus sûre de
                découvrir la chute libre. Accroché à un moniteur professionnel
                diplômé d&apos;État, vous vivrez une expérience inoubliable sans
                aucune formation préalable. Après un briefing de 15 minutes au
                sol, vous embarquez dans notre Pilatus PC-6 Porter pour une
                montée à 4000 mètres d&apos;altitude. Puis c&apos;est le grand
                saut : 50 secondes de chute libre à 200 km/h, suivies d&apos;un
                vol paisible de 5 à 10 minutes sous parachute avec une vue
                panoramique exceptionnelle.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            title="Le déroulement de votre saut"
            subtitle="Du briefing à l'atterrissage, vivez chaque étape de cette aventure"
          />
          <div className="relative">
            {/* Gradient vertical line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 to-indigo-600 md:left-1/2 md:-translate-x-0.5" />

            {tandemTimeline.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative mb-12 pl-16 md:w-1/2 md:pl-0 ${
                  i % 2 === 0
                    ? "md:pr-12 md:text-right"
                    : "md:ml-auto md:pl-12"
                }`}
              >
                {/* Numbered gradient circle */}
                <div
                  className={`absolute left-2.5 top-1 flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-bold text-white shadow-lg shadow-sky-500/30 md:top-1 ${
                    i % 2 === 0
                      ? "md:left-auto md:right-[-16px]"
                      : "md:left-[-16px]"
                  }`}
                >
                  {item.step}
                </div>
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className={`mb-2 flex items-center gap-2 text-sm bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent font-medium ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    <Clock className="h-4 w-4 text-sky-500" />
                    {item.duration}
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Conditions - Dark band */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Conditions & prérequis" variant="dark" />
          <div className="grid gap-8 md:grid-cols-2">
            <ScrollReveal delay={0}>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                  <AlertTriangle className="h-6 w-6 text-sky-400" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-white font-heading">
                  Conditions requises
                </h3>
                <ul className="space-y-3 text-white/60">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Âge minimum : 15 ans (autorisation parentale pour les mineurs)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Poids maximum : 85 kg
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Certificat médical de non contre-indication (ou déclaration d&apos;aptitude)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Être en bonne condition physique générale
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.15}>
              <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
                <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                  <Shirt className="h-6 w-6 text-sky-400" />
                </div>
                <h3 className="mb-4 text-xl font-bold text-white font-heading">
                  Tenue recommandée
                </h3>
                <ul className="space-y-3 text-white/60">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Vêtements confortables, pas trop amples
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Chaussures montantes lacées (type baskets)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Pas de chaussures à crochets ni de sandales
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sky-400 to-indigo-400 shrink-0" />
                    Prévoir un pull (il fait froid à 4000m !)
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA - Full bleed dark */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="/images/hero-tandem.webp"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/85 to-indigo-950/90" />
        <div className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-white md:text-4xl font-heading">
                Prêt à sauter ?
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Contactez-nous pour réserver votre saut en tandem
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <CTAButton href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} external>
                  <Phone className="h-5 w-5" />
                  {contactInfo.phone}
                </CTAButton>
                <CTAButton href={`mailto:${contactInfo.email}`} variant="secondary" external>
                  <Mail className="h-5 w-5" />
                  {contactInfo.email}
                </CTAButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
