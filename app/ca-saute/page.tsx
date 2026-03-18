"use client";

import HeroSection from "@/components/hero-section";
import SectionHeading from "@/components/section-heading";
import ScrollReveal from "@/components/scroll-reveal";
import CTAButton from "@/components/cta-button";
import { contactInfo } from "@/lib/data";
import { motion } from "framer-motion";
import { useEffect, useRef, useCallback } from "react";
import {
  Camera,
  CircleCheckBig,
  CircleAlert,
  CircleX,
  Plane,
  Phone,
  ExternalLink,
} from "lucide-react";

const WEBCAM_URL = "http://alc-corbas.accesscam.org:8081/axis-cgi/mjpg/video.cgi";
const REFRESH_INTERVAL = 10_000; // 10 seconds

const colorCodes = [
  {
    color: "green",
    label: "Vert",
    icon: CircleCheckBig,
    title: "Conditions optimales",
    description:
      "L'activité est ouverte à tous. Les conditions météo sont favorables : vent faible, bonne visibilité, plafond dégagé. Tout le monde peut sauter !",
    bgClass: "from-emerald-500/20 to-emerald-600/10",
    borderClass: "border-emerald-500/30",
    iconColor: "text-emerald-400",
    dotColor: "bg-emerald-400",
  },
  {
    color: "yellow",
    label: "Jaune",
    icon: CircleAlert,
    title: "Pratiquants confirmés",
    description:
      "Les conditions sont limites. Seuls les parachutistes confirmés et brevetés sont autorisés à sauter. Les tandems et élèves PAC sont suspendus temporairement.",
    bgClass: "from-amber-500/20 to-amber-600/10",
    borderClass: "border-amber-500/30",
    iconColor: "text-amber-400",
    dotColor: "bg-amber-400",
  },
  {
    color: "red",
    label: "Rouge",
    icon: CircleX,
    title: "Activité suspendue",
    description:
      "Les conditions météo ne permettent pas de sauter en sécurité (vent trop fort, plafond trop bas, pluie...). L'activité est suspendue pour tous. Consultez régulièrement, ça peut évoluer !",
    bgClass: "from-red-500/20 to-red-600/10",
    borderClass: "border-red-500/30",
    iconColor: "text-red-400",
    dotColor: "bg-red-400",
  },
];

function WebcamFeed() {
  const imgRef = useRef<HTMLImageElement>(null);

  const refreshImage = useCallback(() => {
    if (imgRef.current) {
      imgRef.current.src = `${WEBCAM_URL}?t=${Date.now()}`;
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(refreshImage, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, [refreshImage]);

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      ref={imgRef}
      src={WEBCAM_URL}
      alt="Webcam en direct — Aérodrome Lyon-Corbas"
      className="h-full w-full object-contain"
    />
  );
}

export default function CaSaute() {
  return (
    <main>
      <HeroSection
        title="ÇA SAUTE ?"
        subtitle="Vérifiez les conditions en temps réel avant de vous déplacer sur le terrain"
        variant="subpage"
      />

      {/* Webcam en direct */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            title="Webcam en direct"
            subtitle="Visualisez les conditions météo sur le terrain en temps réel grâce à la webcam de l'aérodrome"
          />
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm overflow-hidden">
              <div className="flex items-center gap-3 mb-4 px-2">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
                  </span>
                  <span className="text-sm font-medium text-gray-600">
                    EN DIRECT
                  </span>
                </div>
                <Camera className="h-4 w-4 text-gray-400" />
              </div>
              <div className="relative w-full overflow-hidden rounded-xl bg-gray-900 flex items-center justify-center" style={{ aspectRatio: "4/3" }}>
                <WebcamFeed />
              </div>
              <p className="mt-4 px-2 text-sm text-gray-500">
                Image rafraîchie automatiquement toutes les 10 secondes depuis l&apos;aérodrome LFHJ Lyon-Corbas. En cas de doute, appelez-nous.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Code Couleur */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Le code couleur"
            subtitle="Trois niveaux pour connaître l'état de l'activité en un coup d'œil"
            variant="dark"
          />
          <div className="grid gap-8 md:grid-cols-3">
            {colorCodes.map((code, i) => {
              const Icon = code.icon;
              return (
                <motion.div
                  key={code.color}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                >
                  <div
                    className={`h-full rounded-2xl border ${code.borderClass} bg-gradient-to-br ${code.bgClass} backdrop-blur-sm p-8`}
                  >
                    <div className="mb-4 inline-flex rounded-xl bg-white/10 p-3">
                      <Icon className={`h-6 w-6 ${code.iconColor}`} />
                    </div>
                    <div className="mb-2 flex items-center gap-2">
                      <span className={`h-3 w-3 rounded-full ${code.dotColor}`} />
                      <span className={`text-sm font-bold uppercase tracking-wider ${code.iconColor}`}>
                        {code.label}
                      </span>
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-white font-heading">
                      {code.title}
                    </h3>
                    <p className="text-white/60 leading-relaxed">
                      {code.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Suivi Avion */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="mx-auto max-w-4xl">
          <ScrollReveal>
            <div className="rounded-2xl border border-gray-200 bg-white p-8 md:p-12 shadow-sm text-center">
              <div className="mx-auto mb-6 inline-flex rounded-2xl bg-sky-50 p-4">
                <Plane className="h-8 w-8 text-sky-600" />
              </div>
              <h2 className="mb-4 text-2xl font-bold text-gray-900 md:text-3xl font-heading">
                Suivez l&apos;avion en direct
              </h2>
              <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 leading-relaxed">
                Vous pouvez suivre notre avion en temps réel sur FlightRadar24.
                Idéal pour savoir quand les rotations sont en cours et estimer le temps d&apos;attente.
              </p>
              <CTAButton
                href="https://www.flightradar24.com"
                external
              >
                <ExternalLink className="h-5 w-5" />
                Voir sur FlightRadar24
              </CTAButton>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact rapide */}
      <section className="py-24 px-6 bg-gradient-to-br from-slate-900 to-slate-950">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal>
            <div className="text-center">
              <div className="mx-auto mb-6 inline-flex rounded-2xl bg-white/10 p-4">
                <Phone className="h-8 w-8 text-sky-400" />
              </div>
              <h2 className="text-3xl font-extrabold text-white md:text-4xl font-heading">
                Un doute ? Appelez-nous !
              </h2>
              <p className="mt-4 text-lg text-white/60">
                Le meilleur moyen de savoir si ça saute, c&apos;est de nous passer un coup de fil. On vous renseigne en direct.
              </p>
              <div className="mt-8">
                <CTAButton href={`tel:${contactInfo.phone.replace(/\s/g, "")}`} external>
                  <Phone className="h-5 w-5" />
                  {contactInfo.phone}
                </CTAButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
