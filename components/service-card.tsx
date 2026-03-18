"use client";

import { motion } from "framer-motion";
import { Users, GraduationCap, Award } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const iconMap = {
  Users,
  GraduationCap,
  Award,
};

interface ServiceCardProps {
  title: string;
  description: string;
  icon: string;
  href: string;
  altitude: string;
  duration: string;
  image?: string;
  index: number;
}

export default function ServiceCard({
  title,
  description,
  icon,
  href,
  altitude,
  duration,
  image,
  index,
}: ServiceCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: "easeOut" }}
    >
      <Link href={href}>
        <motion.div
          whileHover={{ scale: 1.03, y: -4 }}
          className="group h-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-colors hover:border-sky-200 hover:shadow-md"
        >
          {image && (
            <div className="relative h-48 w-full">
              <Image
                src={image}
                alt={title}
                fill
                className="object-cover"
              />
            </div>
          )}
          <div className="p-8">
            <div className="mb-4 inline-flex rounded-xl bg-sky-100 p-3">
              {Icon && (
                <Icon className="h-7 w-7 text-sky-600" />
              )}
            </div>
            <h3 className="mb-3 text-xl font-bold text-gray-900 font-heading">{title}</h3>
            <p className="mb-6 text-gray-500">{description}</p>
            <div className="flex gap-4 text-sm text-sky-600">
              <span>{altitude}</span>
              <span>•</span>
              <span>{duration}</span>
            </div>
            <div className="mt-4 text-sm font-semibold text-sky-600 opacity-0 transition-opacity group-hover:opacity-100">
              Découvrir →
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
