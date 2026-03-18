"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import { infrastructure, nearbyActivities } from "@/lib/data";
import { Home, Plane, Wrench, Tent } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Plane,
  Wrench,
  Tent,
};

export default function Infrastructure() {
  return (
    <main>
      <HeroSection
        title="NOS INSTALLATIONS"
        subtitle="Un cadre exceptionnel sur l'aérodrome d'Ambérieu-en-Bugey pour pratiquer le parachutisme dans les meilleures conditions."
        backgroundImage="/images/hero-infrastructure.jpg"
        variant="subpage"
      />

      {/* Main infrastructure */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Nos équipements"
            subtitle="Tout le nécessaire pour une expérience de qualité"
          />
          <div className="grid gap-8 md:grid-cols-2">
            {infrastructure.map((item, i) => {
              const Icon = iconMap[item.icon];
              const isPlane = item.icon === "Plane";
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={`overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm ${
                    isPlane ? "md:col-span-2" : ""
                  }`}
                >
                  {isPlane ? (
                    // Pilatus - immersive hero-style card
                    <div className="relative">
                      <div className="relative h-64 md:h-80 w-full">
                        <Image
                          src="/images/aircraft.jpg"
                          alt="Pilatus PC-6 Porter"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 to-indigo-900/20" />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <div className="mb-3 inline-flex rounded-xl bg-white/10 backdrop-blur-md p-3 border border-white/10">
                          {Icon && <Icon className="h-7 w-7 text-sky-400" />}
                        </div>
                        <h3 className="mb-2 text-2xl font-bold text-white font-heading">
                          {item.title}
                        </h3>
                        <p className="text-white/70 leading-relaxed max-w-2xl">{item.description}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative overflow-hidden p-8">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-indigo-500" />
                      <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-sky-100 to-indigo-100 p-3">
                        {Icon && <Icon className="h-7 w-7 text-sky-600" />}
                      </div>
                      <h3 className="mb-3 text-xl font-bold text-gray-900 font-heading">
                        {item.title}
                      </h3>
                      <p className="text-gray-500 leading-relaxed">{item.description}</p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Nearby activities */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Activités aux alentours"
            subtitle="L'aérodrome d'Ambérieu accueille d'autres activités aéronautiques passionnantes"
            variant="dark"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {nearbyActivities.map((activity, i) => (
              <ScrollReveal key={activity.title} delay={i * 0.15}>
                <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8 transition-colors hover:bg-white/10">
                  <h3 className="mb-3 text-lg font-bold text-white font-heading">
                    {activity.title}
                  </h3>
                  <p className="text-white/60">{activity.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
