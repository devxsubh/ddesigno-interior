"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { MoveRight } from "lucide-react";

export default function PaymentProcess() {
  const steps = [
    { percentage: "10%", description: "DESIGNING" },
    {
      percentage: "20%",
      description: "FALSE CEILING AND ELECTRICAL WORK",
    },
    { percentage: "30%", description: "CARPENTRY WORK" },
    { percentage: "30%", description: "LAMINATE AND HARDWARE" },
    { percentage: "10%", description: "FINALIZATION", noArrow: true },
  ];

  const ref = useRef<HTMLDivElement>(null);

  const inView = useInView(ref);

  const [isMounted, setIsMounted] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setIsMounted(true);
    setWindowWidth(window.innerWidth);
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  if (!isMounted) {
    return null;
  }

  const isMobile = windowWidth < 768;

  return (
    <div className="p-3 md:mt-10">
      <div className="text-4xl font-bold text-center text-pretty ">
        Payment<span className="text-primary ml-4 ">process</span>
      </div>
      <div
        ref={ref}
        className="flex justify-between  gap-2 m-10  md:w-full overflow-hidden md:max-w-screen-xl  mx-auto"
      >
        {isMobile ? (
          <>
            <Carousel
              plugins={[
                Autoplay({
                  delay: 2000,
                }),
              ]}
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {steps.map((steps, index) => (
                  <CarouselItem key={index} className="basis-1/3 ">
                    <PaymentBarge
                      key={index}
                      step={steps}
                      index={index}
                      inView={inView}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </>
        ) : (
          <>
            {steps.map((step, index) => (
              <PaymentBarge
                key={index}
                step={step}
                index={index}
                inView={inView}
              />
            ))}
          </>
        )}
      </div>
      <div className=" bg-zinc-900 rounded-md md:hidden p-2 text-xs ">
        <div className=" text-primary font-bold">Note</div>
        <div className=" mt-2">
          This is an approximate estimate as per the selections you made and is
          subject to change based on the dimensions of your space and design or
          additional scope of work.
        </div>
      </div>
    </div>
  );
}

type Step =
  | {
      percentage: string;
      description: string;
      noArrow?: undefined;
    }
  | {
      percentage: string;
      description: string;
      noArrow: boolean;
    };

function PaymentBarge({
  step,
  index,
  inView,
}: {
  step: Step;
  index: number;
  inView: boolean;
}) {
  return (
    <>
      <motion.div className="flex items-center gap-2 flex-col">
        <div className="flex h-[150px] md:h-[200px] w-full items-center justify-center ">
          <div className="relative h-20 w-20 md:h-32 md:w-32 overflow-hidden rounded-full">
            <div className="absolute inset-0 bg-gradient-to-br from-white to-black" />

            <div className="absolute z-20 inset-0 bg-gradient-to-br from-green-500/30 via-zinc-800/50 to-zinc-900 animate-gradient" />
            <div className="absolute z-20 inset-[3px] rounded-full bg-gradient-to-br from-zinc-800 to-black" />
            <motion.div
              initial={{ x: -150 }}
              animate={inView ? { x: [-150, 0] } : { x: [0, -150] }}
              transition={{
                duration: 1,
                delay: index * 1,
                ease: "circOut",
              }}
              className="absolute inset-0 bg-primary z-20"
            />
            <div className="absolute z-40 inset-0 flex items-center mix-blend-difference  justify-center">
              <div className="flex flex-col items-center justify-center">
                <span className="    md:text-sm  mix-blend-difference font-bold uppercase text-[#9eff00]">
                  {step.percentage}
                </span>
              </div>
            </div>
          </div>
          <MoveRight className=" ml-2 text-primary  md:hidden" />
        </div>
        <div className="flex flex-col items-center gap-0 md:gap-3">
          <div className=" ">Starts of </div>
          <div className=" text-primary text-center text-[13px] md:text-sm font-bold">
            {step.description}
          </div>
        </div>
      </motion.div>
    </>
  );
}
