"use client";

import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { Quote } from "lucide-react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "John Doe",
    text: "This product has completely transformed my workflow. Highly recommended!",
    image: "./assets/testimonials.jpeg",
  },
  {
    name: "Jane Smith",
    text: "I've never seen anything quite like this. It's innovative and user-friendly.",
    image: "./assets/testimonials.jpeg",
  },
  {
    name: "Alex Johnson",
    text: "The customer support is outstanding. They went above and beyond to help me.",
    image: "./assets/testimonials.jpeg",
  },
];

export default function TestimonialsSection() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => setIsMobile(window.innerWidth < 768);
    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);
    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  return (
    <div className="w-full px-4 py-12 bg-black">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center text-3xl font-bold text-white mb-12">
          WHAT <span className="text-[#ADFF2F]">REAL PEOPLE SAY</span> ABOUT US
        </h2>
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
            className="w-full max-w-xs mx-auto"
          >
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <TestimonialCard testimonial={testimonial} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        ) : (
          <div className="flex flex-row gap-6 md:gap-48">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-1">
                <TestimonialCard testimonial={testimonial} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const TestimonialCard = ({
  testimonial,
}: {
  testimonial: {
    name: string;
    text: string;
    image: string;
  };
}) => (
  <Card className="bg-[#1a1a1a] border-none text-white h-full ">
    <CardContent className="p-6 flex flex-col items-center text-center h-full">
      <div className="w-24 h-24 rounded-full overflow-hidden mb-6 bg-gray-700 flex items-center justify-center">
        <Image
          src={testimonial.image}
          alt="Hero"
          width={100}
          height={100}
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <Quote fill="#ADFF2F" className="text-[#ADFF2F] w-12 h-12 mb-4" />
      <p className="mb-4 text-gray-300 font-poppins flex-grow">
        {testimonial.text}
      </p>
      <p className="text-[#ADFF2F] font-semibold">{testimonial.name}</p>
    </CardContent>
  </Card>
);
