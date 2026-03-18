"use client";

import ScrollReveal from "./scroll-reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2 className={`font-heading text-3xl font-extrabold text-gray-900 md:text-4xl lg:text-5xl`}>
        {title}
      </h2>
      <div className={`mt-4 h-1 w-20 rounded-full bg-sky-600 ${centered ? "mx-auto" : ""}`} />
      {subtitle && (
        <p className={`mt-4 max-w-2xl text-lg text-gray-500 ${centered ? "mx-auto" : ""}`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
