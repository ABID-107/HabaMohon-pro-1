import Image from "next/image";
import React from "react";
import panda from "./../../../public/panda.jpg";
import Link from "next/link";

export default function BlogPage() {
    return (
        <div className="flex flex-col gap-12 px-4 md:px-10 py-6">

            {[1, 2, 3, 4].map((_, i) => (
                <Link href="/blog/testId" key={i}>
                    <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10 hover:bg-gray-50 p-4 rounded-lg transition">

                        {/* Image */}
                        <div className="w-full md:w-[300px] flex justify-center">
                            <Image
                                src={panda}
                                alt="haba dev"
                                className="rounded-lg w-full max-w-[280px] md:max-w-[300px] h-auto"
                            />
                        </div>

                        {/* Content */}
                        <div className="w-full md:flex-1 flex flex-col gap-4">
                            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold">
                                Test
                            </h1>

                            <p className="text-sm sm:text-base text-gray-600">
                                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                Repellendus, veniam dicta cupiditate, unde iusto eius a totam
                                quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati?
                                Beatae asperiores laudantium magni vitae corrupti? Quaerat
                                consequuntur ut odit debitis necessitatibus voluptatem deserunt
                                molestiae quidem ad, qui a fugit corporis cupiditate illo eaque
                                in.
                            </p>
                        </div>

                    </div>
                </Link>
            ))}

        </div>
    );
}
