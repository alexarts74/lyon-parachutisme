"use client";

import { motion } from "framer-motion";
import { User } from "lucide-react";

interface TeamMemberCardProps {
  name: string;
  role: string;
  description: string;
  index: number;
}

export default function TeamMemberCard({
  name,
  role,
  description,
  index,
}: TeamMemberCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -4 }}
      className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-colors hover:border-sky-200"
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sky-100">
        <User className="h-8 w-8 text-sky-600" />
      </div>
      <h3 className="text-lg font-bold text-gray-900 font-heading">{name}</h3>
      <p className="mb-2 text-sm font-medium text-sky-600">{role}</p>
      <p className="text-sm text-gray-500">{description}</p>
    </motion.div>
  );
}
