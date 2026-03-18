"use client";

import { motion, useMotionValue, useTransform } from "framer-motion";
import { Sparkles, Heart, Mountain, Shield } from "lucide-react";
import { useRef } from "react";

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
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-5, 5]);

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformPerspective: 800 }}
        className="rounded-2xl border border-gray-200 bg-white p-6 text-center overflow-hidden relative"
      >
        {/* Top gradient border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sky-500 to-indigo-500" />
        <div className="mx-auto mb-4 inline-flex rounded-2xl bg-gradient-to-br from-sky-100 to-indigo-100 p-4">
          {Icon && <Icon className="h-8 w-8 text-sky-600" />}
        </div>
        <h3 className="mb-2 text-lg font-bold text-gray-900 font-heading">{title}</h3>
        <p className="text-gray-500">{description}</p>
      </motion.div>
    </motion.div>
  );
}
