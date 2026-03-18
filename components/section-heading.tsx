"use client";

import ScrollReveal from "./scroll-reveal";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  variant?: "light" | "dark";
}

export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  variant = "light",
}: SectionHeadingProps) {
  const isDark = variant === "dark";

  return (
    <ScrollReveal className={`mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`font-heading text-3xl font-extrabold md:text-4xl lg:text-5xl ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        {title}
      </h2>
      <div
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 ${
          centered ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`mt-4 max-w-2xl text-lg ${centered ? "mx-auto" : ""} ${
            isDark ? "text-white/60" : "text-gray-500"
          }`}
        >
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
