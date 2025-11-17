import Image from "next/image";

export default function OurWork() {
  return (
    <div className="container mx-auto px-4 ">
      <h2 className="text-center text-4xl font-bold mb-12 text-[#CCFF00]">
        OUR WORK
      </h2>
      <div className="grid  grid-cols-2  grid-rows-3 gap-4 h-[500px]  md:h-[700px]">
        <div className="relative bg-primary col-span-2 row-span-1 rounded-lg overflow-hidden group">
          <Image
            src="./assets/our-work-4.jpg"
            alt="Hero"
            width={100}
            height={100}
            className="object-cover w-full h-full object-center transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 w-full h-full bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="text-white text-xl md:text-4xl font-bold">
              KITCHEN
            </div>
          </div>
        </div>
        <div className=" relative bg-primary rounded-xl overflow-hidden group">
          <Image
            src="./assets/our-work-3.png"
            alt="Hero"
            width={100}
            height={100}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 w-full h-full bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="text-white text-xl md:text-4xl font-bold">
              BEDROOM
            </div>
          </div>
        </div>
        <div className=" relative group bg-primary rounded-xl overflow-hidden">
          <Image
            src="./assets/our-work-2.png"
            alt="Hero"
            width={100}
            height={100}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 w-full h-full bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="text-white text-xl md:text-4xl font-bold">
              LIVING
            </div>
          </div>
        </div>
        <div className=" relative group bg-primary col-span-2 rounded-xl overflow-hidden">
          <Image
            src="./assets/our-work-1.png"
            alt="Hero"
            width={100}
            height={100}
            className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 w-full h-full bg-black/50 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="text-white text-xl md:text-4xl font-bold">
              DINING
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
