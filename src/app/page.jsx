"use client"
import Image from "next/image";
import car1 from "./../../public/car1.jpg";
import Button from "@/components/button/button";

export default function Home() {
  return (
    <div className="flex items-center gap-3">
      <div className="flex flex-col items-start w-2xl">
        <h1 className="m-10 text-5xl font-extrabold">
          Lorem ipsum dolor sit.
        </h1>
        <p className="m-10 text-md ">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatem dolorum </p>
        <Button url='/portfolio' text='See our work'></Button>

      </div>
      <div>
        <Image src={car1} className="float-img" alt="haba dav" width={700}></Image>
      </div>
    </div>
  );
}
