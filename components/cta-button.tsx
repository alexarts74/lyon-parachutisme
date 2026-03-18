"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  className?: string;
  external?: boolean;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  size = "default",
  className = "",
  external = false,
}: CTAButtonProps) {
  const sizeStyles = size === "large"
    ? "px-10 py-5 text-lg"
    : "px-8 py-4 text-base";

  const baseStyles = `inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all ${sizeStyles}`;

  const variants = {
    primary:
      "relative overflow-hidden bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-lg shadow-sky-500/20 hover:shadow-xl hover:shadow-sky-500/30",
    secondary:
      "border-2 border-white/20 text-white/90 hover:bg-white/10 hover:border-white/30",
  };

  const Component = external ? "a" : Link;
  const extraProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
      <Component
        href={href}
        className={`${baseStyles} ${variants[variant]} ${className}`}
        {...extraProps}
      >
        {variant === "primary" && (
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full hover-shimmer pointer-events-none" />
        )}
        {children}
      </Component>
    </motion.div>
  );
}
