import Image from "next/image";
import Img from "../../../public/assets/chare-skull.png";

export default function WhoWeAre() {
  return (
    <div className=" container mx-auto h-[500px] relative overflow-hidden">
      <div className=" flex justify-center">
        <div className=" p-5 mt-14 ">
          <div className=" md:text-5xl font-bold mb-12 text-primary text-center text-4xl">
            WHO ARE WE
          </div>
          <p className="text-gray-300 text-justify leading-relaxed md:w-[500px] mx-auto">
            D&apos;LIFE is the largest home interior designers in India with
            experience centres in Navi Mumbai, Hyderabad, Bangalore, Mysore,
            Kerala, Pune, Chennai, Nagercoil, Madurai, Coimbatore & Mangalore
            with more than 20 years of experience, 25 showrooms, modern
            factories, and a team of 1300 employees. We are professional,
            contemporary interior designers and contractors with capacity to
            hand over 300 projects every month. We ensure client satisfaction
            through quality products and systematic working. As the most
            renowned contemporary interior designers, we design and build
          </p>
        </div>
        <div className=" hidden md:block min-w-[50%]"></div>
      </div>
      <Image
        src={Img}
        alt="img"
        className="absolute top-[100px] left-[300px] hidden md:block"
      />
    </div>
  );
}
