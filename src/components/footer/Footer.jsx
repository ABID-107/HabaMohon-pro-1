import Image from 'next/image'
import React from 'react'
import img1 from './medias/facebook.png'
import img2 from './medias/instagram.png'
import img3 from './medias/linkedin.png'
import img4 from './medias/social.png'
import img5 from './medias/twitter.png'
import img6 from './medias/youtube.png'

export default function footer() {
    return (
        <div className="footer-bottom flex justify-between">
            <p>© 2026 YourBrand. All rights reserved.</p>
            <div className='flex gap-3'>
                <Image src={img1} width={20} height={25} alt='Haba dev'></Image>
                <Image src={img2} width={20} height={25} alt='Haba dev'></Image>
                <Image src={img3} width={20} height={25} alt='Haba dev'></Image>
                <Image src={img4} width={20} height={25} alt='Haba dev'></Image>
                <Image src={img5} width={20} height={25} alt='Haba dev'></Image>
                <Image src={img6} width={20} height={25} alt='Haba dev'></Image>
            </div>
        </div>
    )
}
