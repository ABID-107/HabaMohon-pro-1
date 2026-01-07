import Image from "next/image";
import React from "react";
import pandas from "./../../../public/pandas.jpg";

export default function ContactPage() {
    return (
        <div className="px-4 py-6">

            {/* Title */}
            <div className="flex justify-center mb-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-center">
                    Let&apos;s contact us
                </h1>
            </div>

            {/* Content */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-10">

                {/* Image */}
                <div className="w-full md:w-1/2 flex justify-center">
                    <Image
                        src={pandas}
                        alt="haba dev"
                        className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto"
                        priority
                    />
                </div>

                {/* Form */}
                <div className="w-full md:w-1/2">
                    <form className="flex flex-col gap-4">
                        <input
                            type="text"
                            placeholder="Name"
                            className="border-2 border-gray-500 w-full p-3 rounded-md"
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            className="border-2 border-gray-500 w-full p-3 rounded-md"
                        />

                        <textarea
                            className="border-2 border-gray-500 w-full p-3 h-40 md:h-60 rounded-md"
                            placeholder="Message"
                            name="message"
                        />

                        <button className="bg-green-400 rounded-lg w-full sm:w-32 p-2 text-md font-medium hover:bg-green-500 transition">
                            Send
                        </button>
                    </form>
                </div>

            </div>
        </div>
    );
}
