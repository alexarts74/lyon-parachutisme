"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  altitude: string;
  duration: string;
  image?: string;
  index: number;
  featured?: boolean;
}

export default function ServiceCard({
  title,
  description,
  href,
  altitude,
  duration,
  image,
  index,
  featured = false,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
      className={featured ? "md:row-span-2" : ""}
    >
      <Link href={href} className="block h-full">
        <motion.div
          whileHover={{ y: -4 }}
          className={`group relative h-full overflow-hidden rounded-2xl ${
            featured ? "min-h-[500px]" : "min-h-[380px]"
          }`}
        >
          {/* Background image */}
          {image && (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}

          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/10">
              {altitude}
            </span>
            <span className="rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold text-white border border-white/10">
              {duration}
            </span>
          </div>

          {/* Content overlay */}
          <div className="absolute inset-x-0 bottom-0 p-6">
            <div className="rounded-xl bg-white/10 backdrop-blur-md border border-white/10 p-5 transition-colors group-hover:bg-white/15">
              <h3 className="mb-2 text-xl font-bold text-white font-heading">
                {title}
              </h3>
              <p className="text-sm text-white/70 line-clamp-2">{description}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-400 transition-colors group-hover:text-sky-300">
                Découvrir
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
