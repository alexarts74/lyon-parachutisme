"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import CTAButton from "@/components/cta-button";
import { initiationTimeline, contactInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { Clock, AlertTriangle, ArrowRight, Phone } from "lucide-react";
import Image from "next/image";

export default function SautDInitiation() {
  return (
    <main>
      <HeroSection
        title="SAUT D'INITIATION"
        subtitle="Votre premier saut autonome encadré par deux moniteurs. Le premier pas vers l'autonomie en chute libre."
        backgroundImage="/images/hero-initiation.jpeg"
        variant="subpage"
      />

      {/* Description */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl font-heading">
                Le saut d&apos;initiation PAC, c&apos;est quoi ?
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                Le saut d&apos;initiation correspond au premier niveau de la
                Progression Accompagnée en Chute (PAC). Contrairement au tandem,
                vous sautez avec votre propre parachute ! Après une journée
                complète de formation théorique et pratique, vous effectuez un
                saut à 4000 mètres encadré par deux moniteurs qui vous
                accompagnent en chute libre. C&apos;est le baptême idéal pour
                ceux qui souhaitent aller plus loin dans le parachutisme.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            title="Le déroulement"
            subtitle="De la formation à l'atterrissage, chaque étape de votre initiation"
          />
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 to-indigo-600 md:left-1/2 md:-translate-x-0.5" />
            {initiationTimeline.map((item, i) => (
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
        <div className="mx-auto max-w-4xl">
          <SectionHeading title="Conditions & prérequis" variant="dark" />
          <ScrollReveal>
            <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
              <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                <AlertTriangle className="h-6 w-6 text-sky-400" />
              </div>
              <ul className="space-y-3 text-white/60">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Âge minimum : 15 ans (autorisation parentale pour les mineurs)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Poids maximum : 95 kg
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Certificat médical de non contre-indication obligatoire (médecin traitant)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Prévoir une journée complète pour la formation + le saut
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Next step - Full bleed dark */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="/images/hero-initiation.jpeg"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/85 to-indigo-950/90" />
        <div className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-white md:text-4xl font-heading">
                Envie d&apos;aller plus loin ?
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Après votre saut d&apos;initiation, poursuivez avec le stage PAC
                complet pour devenir parachutiste autonome.
              </p>
              <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <CTAButton href="/stage-pac">
                  Stage PAC
                  <ArrowRight className="h-5 w-5" />
                </CTAButton>
                <CTAButton href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} variant="secondary" external>
                  <Phone className="h-5 w-5" />
                  Réserver
                </CTAButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
