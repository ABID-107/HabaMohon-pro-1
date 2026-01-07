import React from 'react'
import styles from '@/app/portfolio/page.module.css'
import Link from 'next/link'

export default function Portfolio() {
    return (
        <div>
            <div className='flex gap-10'>
                <Link href='/portfolio/illstration' className={styles.bgDiv}>
                    <span>
                        <p className='text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700'>illustration</p>
                    </span>
                </Link>
                <Link href='/portfolio/website' className={styles.bgDiv}>
                    <span>
                        <p className='text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700'>website</p>
                    </span>
                </Link>
                <Link href='/portfolio/application' className={styles.bgDiv}>
                    <span>
                        <p className='text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700'>application</p>
                    </span>
                </Link>
            </div>
        </div>
    )
}
