"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, Mountain, Shield } from "lucide-react";

const iconMap = {
  Sparkles,
  Heart,
  Mountain,
  Shield,
};

interface FeatureCardProps {
  title: string;
  description: string;
  icon: string;
  index: number;
}

export default function FeatureCard({
  title,
  description,
  icon,
  index,
}: FeatureCardProps) {
  const Icon = iconMap[icon as keyof typeof iconMap];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="text-center"
    >
      <div className="mx-auto mb-4 inline-flex rounded-2xl bg-sky-100 p-4">
        {Icon && <Icon className="h-8 w-8 text-sky-600" />}
      </div>
      <h3 className="mb-2 text-lg font-bold text-gray-900 font-heading">{title}</h3>
      <p className="text-gray-500">{description}</p>
    </motion.div>
  );
}
