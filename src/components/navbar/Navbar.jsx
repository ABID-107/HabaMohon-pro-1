"use client"
import Link from "next/link";
import React, { useState } from "react";

export const navbarItems = [
    { id: 1, title: "Home", url: "/" },
    { id: 2, title: "About", url: "/about" },
    { id: 4, title: "Blog", url: "/blog" },
    { id: 5, title: "Portfolio", url: "/portfolio" },
    { id: 6, title: "Contact", url: "/contact" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <nav className="relative flex items-center justify-between h-20 px-4 md:px-10 bg-black text-white">

            {/* Logo */}
            <Link href="/" className="text-2xl md:text-3xl font-extrabold">
                HabaMohon
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
                {navbarItems.map((nav) => (
                    <Link
                        key={nav.id}
                        href={nav.url}
                        className="font-medium hover:text-blue-600 transition"
                    >
                        {nav.title}
                    </Link>
                ))}
            </div>

            {/* Mobile Toggle */}
            <button
                onClick={() => setOpen(!open)}
                className="md:hidden text-3xl text-white"
                aria-label="Toggle Menu"
            >
                ☰
            </button>

            {/* Mobile Menu */}
            {open && (
                <div className="absolute top-20 left-0 w-full bg-black text-white shadow-lg flex flex-col items-center py-6 gap-5 md:hidden">
                    {navbarItems.map((nav) => (
                        <Link
                            key={nav.id}
                            href={nav.url}
                            onClick={() => setOpen(false)}
                            className="text-lg font-medium hover:text-gray-300 transition"
                        >
                            {nav.title}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
}
