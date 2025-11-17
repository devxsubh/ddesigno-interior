"use client";

import Image from "next/image";
import Link from "next/link";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useState } from "react";

type Package = {
  title: string;
  subheading: string;
  image: string;
  original_price: string;
  offer_price: string;
  description: string;
  enquire_link: string;
};

export default function InteriorPackagesBhk({
  packages,
  showHeading,
}: {
  packages: Package[];
  showHeading?: boolean;
}) {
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
    <div className="p-6">
      {showHeading && (
        <h1 className="text-center text-2xl md:text-4xl font-bold md:mb-12">
          <>
            <span className="text-[#AAFF00]">INTERIOR</span>
            <br />
            <span className="text-white">PACKAGE OFFERS</span>
          </>
        </h1>
      )}
      <div className="md:hidden mb-6 mt-6 flex items-center justify-between">
        <div className="bg-[#AAFF00] h-[2px] w-[30%]"></div>
        <div className="text-white font-bold flex p-1">
          <span className="text-[#AAFF00] font-bold mr-2 text-nowrap">
            {packages[0].subheading}
          </span>{" "}
          packages
        </div>
        <div className="bg-[#AAFF00] h-[2px] w-[30%]"></div>
      </div>

      {isMobile ? (
        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
              stopOnInteraction: true,
            }),
          ]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full relative"
        >
          <CarouselContent>
            {packages.map((pkg, index) => (
              <CarouselItem
                key={index}
                className="basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 "
              >
                <PackageCard pkg={pkg} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-zinc-800/70 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-800" />
          <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-zinc-800/70 border-zinc-800 hover:bg-zinc-800 hover:border-zinc-800" />
        </Carousel>
      ) : (
        <div className="flex mx-auto lg:max-w-[1500px] flex-col md:flex-row gap-3 justify-between items-center">
          {packages.map((pkg, index) => (
            <PackageCard key={index} pkg={pkg} />
          ))}
        </div>
      )}
    </div>
  );
}

const PackageCard = ({ pkg }: { pkg: Package }) => (
  <div className="bg-zinc-900 rounded-lg overflow-hidden mt-7 md:mt-2 ">
    <div className="p-3 rounded-md">
      <div className="relative rounded-md">
        <Image
          src={pkg.image}
          alt={`${pkg.title} - ${pkg.subheading}`}
          width={400}
          height={300}
          className="w-full h-64 object-cover rounded-md"
        />
        <div className="absolute bottom-0 text-center left-0 w-full p-2 bg-gradient-to-t from-black/90 to-transparent rounded-md">
          <div className="text-[#AAFF00] text-sm md:text-base lg:text-lg font-semibold">
            {pkg.title} ({pkg.subheading})
          </div>
        </div>
      </div>
    </div>
    <div className="p-4 md:p-6 text-center">
      <div className="flex items-baseline gap-1 md:gap-2 mb-2 justify-center">
        <span className="text-white/80 text-xs md:text-sm">OFFER</span>
        <span className="text-white line-through text-sm md:text-base">
          {pkg.original_price}
        </span>
        <span className="text-[#AAFF00] font-bold text-lg md:text-xl">
          {pkg.offer_price}
        </span>
      </div>
      <p className="text-white/60 text-xs md:text-sm mb-3 md:mb-4 max-w-prose mx-auto">
        {pkg.description}
      </p>
      <Link
        href={pkg.enquire_link}
        className="inline-block bg-[#AAFF00] text-zinc-900 px-6 py-2 rounded-md font-semibold hover:bg-[#88CC00] transition-colors"
      >
        Enquire Now
      </Link>
    </div>
  </div>
);
