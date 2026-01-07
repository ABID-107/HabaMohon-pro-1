import Image from 'next/image'
import React from 'react'
import Styles from './page.module.css'
import Mountain from './../../../public/mountain.jpg'
import Button from '@/components/button/button'


export default function AboutPage() {
    return (
        <div className='m-0'>
            <div className=' w-full h-80 relative '>
                <Image className={Styles.img} fill={true} src={Mountain} alt='haba dev'></Image>
            </div>
            <div className='flex justify-center gap-10 m-10'>
                <div>
                    <h1 className='text-3xl font-bold'>how are we</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est modi eaque natus quas eos aperiam fugiat corporis veniam odio veritatis aspernatur voluptates sit distinctio unde, ducimus officiis! Nulla, neque asperiores deleniti labore iure, cum officia est omnis odio perferendis recusandae.</p>
                </div>
                <div className='flex flex-col gap-5'>
                    <h1 className='text-3xl font-bold'>what we do</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Est modi eaque natus quas eos aperiam fugiat corporis veniam odio veritatis aspernatur voluptates sit distinctio unde, ducimus officiis! Nulla, neque asperiores deleniti labore iure, cum officia est omnis odio perferendis recusandae.</p>
                    <Button url="/contact" text='Contact'></Button>
                </div>
            </div>
        </div>
    )
}
