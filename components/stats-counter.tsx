"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

interface StatsCounterProps {
  value: number;
  suffix: string;
  label: string;
  index: number;
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !inView) {
          setInView(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [inView]);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, value, {
      duration: 2,
      ease: "easeOut",
    });
    const unsubscribe = rounded.on("change", (v) => setDisplayValue(v));
    return () => {
      controls.stop();
      unsubscribe();
    };
  }, [inView, value, count, rounded]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

export default function StatsCounter({
  value,
  suffix,
  label,
  index,
}: StatsCounterProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center"
    >
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400/20 to-indigo-400/20 blur-2xl rounded-full" />
        <div className="relative text-6xl font-extrabold md:text-7xl font-heading bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent">
          <Counter value={value} suffix={suffix} />
        </div>
      </div>
      <p className="mt-3 text-sm text-white/60 uppercase tracking-wider">{label}</p>
    </motion.div>
  );
}
