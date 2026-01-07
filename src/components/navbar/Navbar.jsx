"use client"
import Link from 'next/link';
import React from 'react'
export const navbarItems = [
    {
        id: 1,
        title: "Home",
        url: "/"
    },
    {
        id: 2,
        title: "About",
        url: "/about"
    },
    {
        id: 4,
        title: "Blog",
        url: "/blog"
    },
    {
        id: 5,
        title: "Portfolio",
        url: "/portfolio"
    },
    {
        id: 6,
        title: "Contact",
        url: "/contact"
    }
];


export default function Navbar() {
    return (
        <div className='flex justify-between h-28 items-center'>
            <Link href='/' className='text-3xl font-extrabold '>HabaMohon</Link>
            <div className='flex items-center'>
                {
                    navbarItems.map(nav => <Link key={nav.id} href={nav.url} className='m-5 '>{nav.title}</Link>)
                }
            </div>
        </div>
    )
}
