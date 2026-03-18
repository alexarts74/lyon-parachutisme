"use client";

import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  text: string;
  rating: number;
}

export default function TestimonialCard({
  name,
  text,
  rating,
}: TestimonialCardProps) {
  return (
    <div className="flex-shrink-0 w-[340px] md:w-[400px] rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-8">
      {/* Decorative quote */}
      <span className="block text-6xl font-serif leading-none text-white/10 -mb-4">
        &ldquo;
      </span>
      <div className="mb-4 flex gap-1">
        {Array.from({ length: rating }).map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="mb-6 italic text-white/70 leading-relaxed">&ldquo;{text}&rdquo;</p>
      <p className="font-semibold text-white">{name}</p>
    </div>
  );
}
