"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const titleVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const lineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  },
};

export default function FeatureTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref);

  const features = [
    { title: "SINCE", value: "2014" },
    { title: "PREMIUM", value: "Material" },
    { title: "10 YEAR", value: "Warranty" },
    { title: "COMPLETION", value: "40 days" },
    { title: "PROJECTS", value: "60/month" },
    { title: "LIFELONG", value: "Service" },
  ];

  return (
    <motion.div
      ref={ref}
      className="bg-black px-4 py-16 sm:px-6 mx-auto w-full"
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="mx-auto text-center">
        <motion.h2
          className="mb-16 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          variants={titleVariants}
        >
          PROFESSIONAL{" "}
          <span className="text-[#AAFF00]">HOME INTERIOR DESIGN COMPANY</span>
        </motion.h2>

        <div className="relative">
          <motion.div
            className="absolute hidden md:block top-[50%] h-px w-full bg-primary"
            variants={lineVariants}
          />

          <div className="relative grid grid-cols-3 gap-2 md:gap-8 md:grid-cols-3 lg:grid-cols-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      ease: "easeOut",
                    },
                  },
                }}
              >
                <Barge title={feature.title} value={feature.value} />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.button
          className="mt-12 rounded-full bg-[#AAFF00] px-8 py-3 font-semibold text-black transition-transform hover:scale-105 active:scale-95"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{
            duration: 0.3,
            delay: 1.2,
          }}
        >
          <Link href="/contact-us">ENQUIRE NOW</Link>
        </motion.button>
      </div>
    </motion.div>
  );
}

function Barge({ title, value }: { title: string; value: string }) {
  return (
    <motion.div
      className="flex h-[100px] md:h-[200px] xl:h-[150px] w-full items-center justify-center"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="relative h-20 w-20 md:h-32 md:w-32 xl:h-36 xl:w-36 overflow-hidden rounded-full"
        initial={{ rotate: -180 }}
        animate={{ rotate: 0 }}
        transition={{
          duration: 0.8,
          ease: "easeOut",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white to-black" />
        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-zinc-800 to-black" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-green-500/30 via-zinc-800/50 to-zinc-900"
          animate={{
            background: [
              "linear-gradient(to bottom right, rgba(34, 197, 94, 0.3), rgba(63, 63, 70, 0.5), rgb(24, 24, 27))",
              "linear-gradient(to bottom right, rgba(63, 63, 70, 0.5), rgb(24, 24, 27), rgba(34, 197, 94, 0.3))",
              "linear-gradient(to bottom right, rgb(24, 24, 27), rgba(34, 197, 94, 0.3), rgba(63, 63, 70, 0.5))",
            ],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
        <div className="absolute inset-[3px] rounded-full bg-gradient-to-br from-zinc-800 to-black" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex flex-col items-center justify-center">
            <motion.span
              className="text-[10px] md:text-sm font-bold uppercase text-[#9eff00]"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              {title}
            </motion.span>
            <motion.span
              className="font-medium text-sm lg:text-base text-zinc-300"
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              {value}
            </motion.span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
