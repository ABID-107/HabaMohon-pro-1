import Image from "next/image";
import React, { use } from "react";
import maia2 from "./../../../../public/maia2.jpg";
import pandaHead from "./../../../../public/panda-head.jpg";
import panda from "./../../../../public/panda.jpg";
import Button from "@/components/button/button";

export default function Category({ params }) {
  const param = use(params);

  return (
    <div className="px-4 md:px-10 py-6 space-y-20">

      {/* Page Title */}
      <h1 className="text-2xl md:text-3xl font-bold">
        {param.category}
      </h1>

      {/* Section 1 */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h1 className="text-3xl md:text-5xl font-bold">test</h1>
          <p className="text-sm md:text-md text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus,
            veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum
            corrupti deleniti aliquam vitae obcaecati?
          </p>
          <Button url="/blog" text="See more" />
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src={maia2}
            alt="haba dev"
            className="w-full max-w-sm md:max-w-lg h-auto rounded-lg"
            priority
          />
        </div>
      </div>

      {/* Section 2 */}
      <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src={pandaHead}
            alt="haba dev"
            className="w-full max-w-sm md:max-w-lg h-auto rounded-lg"
          />
        </div>

        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h1 className="text-3xl md:text-5xl font-bold">test</h1>
          <p className="text-sm md:text-md text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus,
            veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum
            corrupti deleniti aliquam vitae obcaecati?
          </p>
          <Button url="/blog" text="See more" />
        </div>
      </div>

      {/* Section 3 */}
      <div className="flex flex-col-reverse md:flex-row items-center gap-8 md:gap-12">
        <div className="w-full md:w-1/2 flex flex-col gap-5">
          <h1 className="text-3xl md:text-5xl font-bold">test</h1>
          <p className="text-sm md:text-md text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus,
            veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum
            corrupti deleniti aliquam vitae obcaecati?
          </p>
          <Button url="/blog" text="See more" />
        </div>

        <div className="w-full md:w-1/2 flex justify-center">
          <Image
            src={panda}
            alt="haba dev"
            className="w-full max-w-sm md:max-w-lg h-auto rounded-lg"
          />
        </div>
      </div>

    </div>
  );
}
