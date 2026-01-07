import Link from 'next/link'
import React from 'react'

export default function Button({ text, url }) {
    return (
        <Link href={url}>
            <button className="bg-green-400 rounded-xl w-52 p-2 text-2xl">
                {text}
            </button>
        </Link>
    )
}
