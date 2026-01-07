import Image from 'next/image'
import React from 'react'
import img1 from './medias/facebook.png'
import img2 from './medias/instagram.png'
import img3 from './medias/linkedin.png'
import img4 from './medias/social.png'
import img5 from './medias/twitter.png'
import img6 from './medias/youtube.png'

export default function FooterBottom() {
    return (
        <div className="footer-bottom flex flex-col sm:flex-row items-center justify-between gap-4 px-4 py-4 text-center sm:text-left">

            <p className="text-sm text-gray-500">
                © 2026 YourBrand. All rights reserved.
            </p>

            <div className="flex gap-4 justify-center">
                <Image src={img1} width={20} height={20} alt="Facebook" />
                <Image src={img2} width={20} height={20} alt="Instagram" />
                <Image src={img3} width={20} height={20} alt="LinkedIn" />
                <Image src={img4} width={20} height={20} alt="Social" />
                <Image src={img5} width={20} height={20} alt="Twitter" />
                <Image src={img6} width={20} height={20} alt="YouTube" />
            </div>

        </div>
    )
}
