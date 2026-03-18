"use client";

import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import HeroSection from "@/components/hero-section";
import ServiceCard from "@/components/service-card";
import StatsCounter from "@/components/stats-counter";
import FeatureCard from "@/components/feature-card";
import TestimonialCard from "@/components/testimonial-card";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import CTAButton from "@/components/cta-button";
import { services, stats, features, testimonials, contactInfo } from "@/lib/data";
import { Phone, Mail, MapPin, Instagram, Facebook } from "lucide-react";
import Image from "next/image";

function TestimonialsCarousel() {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  return (
    <div ref={constraintsRef} className="overflow-hidden cursor-grab active:cursor-grabbing">
      <motion.div
        drag="x"
        style={{ x }}
        dragConstraints={constraintsRef}
        className="flex gap-6 px-6"
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard key={testimonial.name} {...testimonial} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <HeroSection
        title="VIVEZ LA GRANDE AVENTURE"
        subtitle="Découvrez le parachutisme avec l'École de Parachutisme de Lyon. Saut en tandem, initiation ou stage complet — une expérience qui changera votre vie."
        ctaText="Découvrir nos sauts"
        ctaHref="/saut-en-tandem"
        showScrollHint
        backgroundImage="/images/hero-home.jpg"
        variant="home"
      />

      {/* Services */}
      <section className="py-24 px-6 bg-[radial-gradient(ellipse_at_center,_rgba(14,165,233,0.05)_0%,_transparent_70%)]">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Nos formules de saut"
            subtitle="Du baptême en tandem au stage complet, trouvez la formule qui vous correspond"
          />
          <div className="grid gap-6 md:grid-cols-2 md:grid-rows-2">
            {services.map((service, i) => (
              <ServiceCard
                key={service.title}
                {...service}
                index={i}
                featured={i === 0}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-24 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 overflow-hidden">
        {/* Subtle dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative mx-auto max-w-5xl">
          <SectionHeading title="Le saut en chiffres" variant="dark" />
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <StatsCounter key={stat.label} {...stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-amber-50/30">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Pourquoi nous choisir"
            subtitle="Une école reconnue, une équipe passionnée, un cadre exceptionnel"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Ils ont sauté avec nous"
            subtitle="Découvrez les témoignages de nos parachutistes"
            variant="dark"
          />
          <TestimonialsCarousel />
        </div>
      </section>
      {/* CTA Gift */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="/images/hero-home.jpg"
          alt=""
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/85 to-indigo-950/90" />
        <div className="relative z-10">
          <ScrollReveal>
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl font-extrabold text-white md:text-4xl lg:text-5xl font-heading">
                Offrez un bon cadeau
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-white/60">
                Un cadeau original et inoubliable ! Offrez un saut en parachute à
                vos proches. Bons cadeaux valables 1 an.
              </p>
              <div className="mt-8">
                <CTAButton href="/contact" size="large">Nous contacter</CTAButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick Contact */}
      <section className="py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Nous trouver" />
          <ScrollReveal>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3">
                  <MapPin className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Adresse</h4>
                  <p className="text-sm text-gray-500">{contactInfo.address}</p>
                  <p className="text-sm text-gray-500">{contactInfo.city}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3">
                  <Phone className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Téléphone</h4>
                  <a href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} className="text-sm text-gray-500 hover:text-sky-600">
                    {contactInfo.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3">
                  <Mail className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Email</h4>
                  <a href={`mailto:${contactInfo.email}`} className="text-sm text-gray-500 hover:text-sky-600">
                    {contactInfo.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3">
                  <Instagram className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Réseaux sociaux</h4>
                  <div className="flex gap-3 mt-1">
                    <a href={contactInfo.instagram} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-sky-600">
                      Instagram
                    </a>
                    <a href={contactInfo.facebook} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-sky-600">
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
