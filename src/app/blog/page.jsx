import Image from 'next/image'
import React from 'react'
import panda from './../../../public/panda.jpg'
import Link from 'next/link'

export default function BlogPage() {
    return (
        <div className='flex flex-col gap-10'>
            <Link href='/blog/testId'>
                <div className='flex justify-center items-center gap-10'>
                    <div className=''>
                        <Image src={panda} alt='haba dev' width={300}></Image>
                    </div>
                    <div className='w-2xl flex flex-col gap-5'>
                        <h1 className='text-5xl'>test</h1>
                        <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
                    </div>
                </div>
            </Link>
            <Link href='/blog/testid'>
                <div className='flex justify-center items-center gap-10'>
                    <div className=''>
                        <Image src={panda} alt='haba dev' width={300}></Image>
                    </div>
                    <div className='w-2xl flex flex-col gap-5'>
                        <h1 className='text-5xl'>test</h1>
                        <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
                    </div>
                </div>
            </Link>
            <Link href='/blog/testId'>
                <div className='flex justify-center items-center gap-10'>
                    <div className=''>
                        <Image src={panda} alt='haba dev' width={300}></Image>
                    </div>
                    <div className='w-2xl flex flex-col gap-5'>
                        <h1 className='text-5xl'>test</h1>
                        <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
                    </div>
                </div>
            </Link>

            <Link href='/blog/testId'>
                <div className='flex justify-center items-center gap-10'>
                    <div className=''>
                        <Image src={panda} alt='haba dev' width={300}></Image>
                    </div>
                    <div className='w-2xl flex flex-col gap-5'>
                        <h1 className='text-5xl'>test</h1>
                        <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
                    </div>
                </div>
            </Link>
        </div>
    )
}
