"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import { certifications, disciplines } from "@/lib/data";
import { motion } from "framer-motion";
import { Award, Zap } from "lucide-react";

const disciplineColors: Record<string, string> = {
  B1: "from-sky-500 to-sky-400",
  B2: "from-sky-500 to-indigo-500",
  B3: "from-indigo-500 to-indigo-400",
  B4: "from-indigo-600 to-sky-500",
  B5: "from-sky-600 to-indigo-600",
  WS: "from-indigo-500 to-sky-400",
};

export default function BrevetsEtDisciplines() {
  return (
    <main>
      <HeroSection
        title="BREVETS & DISCIPLINES"
        subtitle="Progressez dans le parachutisme et découvrez les différentes disciplines de la chute libre."
        backgroundImage="/images/hero-brevets.jpeg"
        variant="subpage"
      />

      {/* Certifications */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="Les brevets fédéraux"
            subtitle="Une progression structurée pour devenir un parachutiste confirmé"
          />
          <div className="relative">
            {/* Gradient progress line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-indigo-500 to-indigo-600 md:left-1/2 md:-translate-x-0.5" />

            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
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
                  className={`absolute left-3 top-1 flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 text-xs font-bold text-white shadow-lg shadow-sky-500/30 md:top-1 ${
                    i % 2 === 0
                      ? "md:left-auto md:right-[-14px]"
                      : "md:left-[-14px]"
                  }`}
                >
                  <Award className="h-4 w-4" />
                </div>
                <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-1 text-xl font-bold text-gray-900 font-heading">
                    {cert.name}
                  </h3>
                  <p className="mb-3 text-sm bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent font-medium">
                    {cert.jumps}
                  </p>
                  <p className="mb-4 text-gray-500">{cert.description}</p>
                  <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-gradient-to-r from-sky-50 to-indigo-50 px-3 py-1 text-xs text-sky-700 border border-sky-100"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplines */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Les disciplines"
            subtitle="Le parachutisme offre une grande variété de disciplines, chacune avec ses spécificités"
            variant="dark"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {disciplines.map((disc, i) => (
              <motion.div
                key={disc.code}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-6 transition-colors hover:bg-white/10"
              >
                {/* Left colored border */}
                <div className={`absolute top-0 left-0 bottom-0 w-1 bg-gradient-to-b ${disciplineColors[disc.code] || "from-sky-500 to-indigo-500"}`} />
                <div className="mb-3 flex items-center gap-3">
                  <div className="inline-flex rounded-lg bg-white/10 p-2">
                    <Zap className="h-5 w-5 text-sky-400" />
                  </div>
                  <span className={`rounded-full bg-gradient-to-r ${disciplineColors[disc.code] || "from-sky-500 to-indigo-500"} px-3 py-1 text-xs font-bold text-white`}>
                    {disc.code}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-white font-heading">
                  {disc.name}
                </h3>
                <p className="text-sm text-white/60">{disc.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
