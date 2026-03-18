"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ReactNode } from "react";

interface CTAButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  external?: boolean;
}

export default function CTAButton({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: CTAButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full px-8 py-4 font-semibold text-base transition-colors";
  const variants = {
    primary: "bg-sky-600 text-white hover:bg-sky-700",
    secondary:
      "border-2 border-gray-300 text-gray-700 hover:border-sky-600 hover:text-sky-600",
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
        {children}
      </Component>
    </motion.div>
  );
}
