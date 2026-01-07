"use client"
import Image from "next/image";
import car1 from "./../../public/car1.jpg";
import Button from "@/components/button/button";

export default function Home() {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-10 px-4 md:px-10 py-6">

      {/* Text Section */}
      <div className="flex flex-col items-start w-full md:w-1/2">
        <h1 className="mb-4 md:mb-6 text-3xl sm:text-4xl md:text-5xl font-extrabold">
          Lorem ipsum dolor sit.
        </h1>

        <p className="mb-6 text-sm sm:text-base md:text-md text-gray-600">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatem dolorum
        </p>

        <Button url="/portfolio" text="See our work" />
      </div>

      {/* Image Section */}
      <div className="w-full md:w-1/2 flex justify-center">
        <Image
          src={car1}
          alt="haba dav"
          className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto"
          priority
        />
      </div>

    </div>
  );
}
