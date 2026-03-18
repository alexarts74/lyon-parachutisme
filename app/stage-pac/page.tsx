"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import CTAButton from "@/components/cta-button";
import { pacProgression, contactInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { CheckCircle, AlertTriangle, Phone, Mail } from "lucide-react";
import Image from "next/image";

const dayColors = [
  "from-sky-500 to-sky-400",
  "from-sky-500 to-sky-600",
  "from-sky-600 to-indigo-500",
  "from-indigo-500 to-indigo-600",
  "from-indigo-600 to-indigo-700",
];

export default function StagePAC() {
  return (
    <main>
      <HeroSection
        title="STAGE PAC"
        subtitle="Programme complet de 5 jours pour devenir parachutiste autonome. De la théorie au saut solo."
        backgroundImage="/images/hero-pac.jpeg"
        variant="subpage"
      />

      {/* Description */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm">
              <h2 className="mb-6 text-2xl font-bold text-gray-900 md:text-3xl font-heading">
                Le stage PAC, c&apos;est quoi ?
              </h2>
              <p className="text-lg leading-relaxed text-gray-600">
                La Progression Accompagnée en Chute (PAC) est la méthode
                d&apos;apprentissage du parachutisme la plus rapide et la plus
                moderne. En 5 jours intensifs (du lundi au vendredi), vous
                passez de la théorie au saut en autonomie. Le programme comprend
                une journée de formation théorique suivie de 6 sauts accompagnés
                par des moniteurs, puis votre premier saut solo au 7e saut. Un
                suivi individualisé et des débriefings vidéo vous permettent de
                progresser rapidement.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Progression */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            title="Programme de 5 jours"
            subtitle="Une progression encadrée et personnalisée"
          />
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
            {pacProgression.map((item, i) => (
              <motion.div
                key={item.day}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative min-w-[260px] snap-center overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:min-w-0"
              >
                {/* Progressive gradient top border */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${dayColors[i]}`} />
                <div className={`mb-3 inline-flex rounded-lg bg-gradient-to-r ${dayColors[i]} px-3 py-1`}>
                  <span className="text-sm font-bold text-white">
                    {item.day}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900 font-heading">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Points forts */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Les points forts du stage" />
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Suivi individualisé",
                desc: "Chaque élève bénéficie d'un suivi personnalisé avec des débriefings après chaque saut.",
              },
              {
                title: "Débriefing vidéo",
                desc: "Vos sauts sont filmés pour analyser votre position et accélérer votre progression.",
              },
              {
                title: "Rythme adapté",
                desc: "Le programme s'adapte à votre rythme. Pas de pression, chacun progresse à sa vitesse.",
              },
              {
                title: "Moniteurs dédiés",
                desc: "Des moniteurs diplômés d'État vous accompagnent tout au long de votre progression.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 0.1}>
                <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-6 text-center">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-indigo-500" />
                  <div className="mx-auto mb-4 inline-flex rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 p-4">
                    <CheckCircle className="h-8 w-8 text-sky-600" />
                  </div>
                  <h3 className="mb-2 text-lg font-bold text-gray-900 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-gray-500">{item.desc}</p>
                </div>
              </ScrollReveal>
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
                  Certificat médical de non contre-indication obligatoire
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Disponibilité de 5 jours consécutifs (lundi au vendredi)
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-400 shrink-0" />
                  Le stage peut être prolongé en cas de météo défavorable
                </li>
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA - Full bleed dark */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="/images/hero-pac.jpeg"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/85 to-indigo-950/90" />
        <div className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-3xl font-extrabold text-white md:text-4xl font-heading">
                Prêt à devenir parachutiste ?
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Contactez-nous pour vous inscrire au prochain stage PAC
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
