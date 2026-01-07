import Link from "next/link";
import React from "react";

export default function Button({ text, url }) {
    return (
        <Link href={url} className="inline-block">
            <button
                className="
          bg-green-400
          rounded-xl
          w-full sm:w-52
          px-6 py-3
          text-lg sm:text-2xl
          font-semibold
          hover:bg-green-500
          transition
        "
            >
                {text}
            </button>
        </Link>
    );
}
