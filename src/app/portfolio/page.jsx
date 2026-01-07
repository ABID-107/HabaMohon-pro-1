import React from 'react'
import styles from '@/app/portfolio/page.module.css'
import Link from 'next/link'

export default function Portfolio() {
    return (
        <div className="px-4 py-6">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 justify-center items-center">

                <Link
                    href="/portfolio/illstration"
                    className={`${styles.bgDiv} w-full sm:w-1/3`}
                >
                    <span>
                        <p className="text-xl sm:text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700">
                            Illustration
                        </p>
                    </span>
                </Link>

                <Link
                    href="/portfolio/website"
                    className={`${styles.bgDiv} w-full sm:w-1/3`}
                >
                    <span>
                        <p className="text-xl sm:text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700">
                            Website
                        </p>
                    </span>
                </Link>

                <Link
                    href="/portfolio/application"
                    className={`${styles.bgDiv} w-full sm:w-1/3`}
                >
                    <span>
                        <p className="text-xl sm:text-2xl font-bold text-center text-gray-500 hover:text-black transition-colors duration-700">
                            Application
                        </p>
                    </span>
                </Link>

            </div>
        </div>
    )
}
