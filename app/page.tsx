"use client";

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
      />

      {/* Services */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Nos formules de saut"
            subtitle="Du baptême en tandem au stage complet, trouvez la formule qui vous correspond"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title="Le saut en chiffres" />
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat, i) => (
              <StatsCounter key={stat.label} {...stat} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Pourquoi nous choisir"
            subtitle="Une école reconnue, une équipe passionnée, un cadre exceptionnel"
          />
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Ils ont sauté avec nous"
            subtitle="Découvrez les témoignages de nos parachutistes"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard key={testimonial.name} {...testimonial} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Gift */}
      <section className="py-24 px-6">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl rounded-3xl bg-gradient-to-r from-sky-50 via-sky-100/50 to-sky-50 border border-sky-200 p-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl font-heading">
              Offrez un bon cadeau
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-gray-500">
              Un cadeau original et inoubliable ! Offrez un saut en parachute à
              vos proches. Bons cadeaux valables 1 an.
            </p>
            <div className="mt-8">
              <CTAButton href="/contact">Nous contacter</CTAButton>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Quick Contact */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Nous trouver" />
          <ScrollReveal>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-sky-100 p-3">
                  <MapPin className="h-6 w-6 text-sky-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Adresse</h4>
                  <p className="text-sm text-gray-500">{contactInfo.address}</p>
                  <p className="text-sm text-gray-500">{contactInfo.city}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-sky-100 p-3">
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
                <div className="rounded-xl bg-sky-100 p-3">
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
                <div className="rounded-xl bg-sky-100 p-3">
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
