import Image from 'next/image'
import React from 'react'
import pandas from './../../../public/pandas.jpg'

export default function ContactPage() {
    return (
        <div className='m-0'>
            <div className='flex justify-center'>
                <h1 className='text-3xl font-bold'>
                    Let&apos;s contact us
                </h1>
            </div>
            <div className='flex justify-center gap-10 m-10'>
                <div>
                    <Image src={pandas} alt='haba dev' className="float-img" width={700}></Image>
                </div>
                <div className='flex flex-col gap-5'>
                    <form action="" className='flex flex-col gap-5'>
                        <input type="text" placeholder='Name' className='border-2 border-gray-500 w-lg p-3' />
                        <input type="email" placeholder='Email' className='border-2 border-gray-500 w-lg p-3' />
                        <textarea className='border-2 border-gray-500 w-lg p-3 h-96' placeholder='Massage' name="massage" id="massage"></textarea>
                        <button className="bg-green-400 rounded-lg w-20 p-2 text-md">send</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
