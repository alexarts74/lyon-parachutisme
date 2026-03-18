"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import TeamMemberCard from "@/components/team-member-card";
import { teamMembers } from "@/lib/data";

const categories = [
  { key: "staff", label: "Le Staff" },
  { key: "moniteurs", label: "Les Moniteurs" },
  { key: "pilotes", label: "Les Pilotes" },
  { key: "independants", label: "Les Indépendants" },
];

export default function Equipe() {
  return (
    <main>
      <HeroSection
        title="NOTRE ÉQUIPE"
        subtitle="Des passionnés de parachutisme à votre service. Plus de 30 ans d'expérience pour vous faire vivre une aventure inoubliable."
        backgroundImage="/images/hero-equipe.jpg"
      />

      {categories.map((cat) => {
        const members = teamMembers.filter((m) => m.category === cat.key);
        return (
          <section
            key={cat.key}
            className={`py-24 px-6 ${
              categories.indexOf(cat) % 2 === 1 ? "bg-gray-50" : ""
            }`}
          >
            <div className="mx-auto max-w-7xl">
              <SectionHeading title={cat.label} />
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {members.map((member, i) => (
                  <TeamMemberCard key={member.name} {...member} index={i} />
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </main>
  );
}
