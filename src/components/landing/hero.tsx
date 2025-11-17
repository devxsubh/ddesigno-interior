"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <div className="flex flex-col ">
      {/* Hero Section */}
      <div className="flex items-center justify-center bg-[#141414] ">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="  object-cover hidden md:block"
        >
          <source src="./assets/hero-landing.mp4" type="video/mp4" />
        </video>
        <video
          autoPlay
          loop
          muted
          playsInline
          className="  object-cover  md:hidden"
        >
          <source src="./assets/hero-mobile.mp4" type="video/mp4" />
        </video>
      </div>
      <motion.div
        className="flex flex-1 flex-col items-center justify-center  bg-[#111] p-8 text-center lg:p-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h1 className="mb-2 text-4xl font-bold tracking-tight md:w-full text-white md:text-5xl lg:text-6xl ">
          Where <span className="text-[#AAFF00]">Vision</span>
          <br />
        </h1>
        <div className="mb-6 text-4xl font-bold tracking-tight md:w-full text-white md:text-[50px] ">
          MEETS <span className="text-[#AAFF00]">CRAFTSMANSHIP</span>
        </div>
        <p className="mb-8 max-w-2xl text-lg text-neutral-300">
          Bespoke interior design solutions that turn your dream spaces into
          reality
        </p>
        <Button className="bg-[#AAFF00] md:px-8 md:py-4 text-md md:text-lg font-semibold text-black transition-transform hover:scale-105 active:scale-95">
          Book Your Free Design Consultation
        </Button>
        <p className="mt-6 text-sm text-neutral-400">
          Expert interior design services that balance aesthetics and
          practicality.
        </p>
      </motion.div>
    </div>
  );
}
