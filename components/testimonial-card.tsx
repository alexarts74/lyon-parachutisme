"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
  rating: number;
  index: number;
}

export default function TestimonialCard({
  name,
  text,
  rating,
  index,
}: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm"
    >
      <div className="mb-4 flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
        ))}
      </div>
      <p className="mb-6 italic text-gray-600 leading-relaxed">&ldquo;{text}&rdquo;</p>
      <p className="font-semibold text-gray-900">{name}</p>
    </motion.div>
  );
}
