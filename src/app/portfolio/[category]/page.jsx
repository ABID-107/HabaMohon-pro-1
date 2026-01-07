import Image from 'next/image'
import React, { use } from 'react'
import maia2 from './../../../../public/maia2.jpg'
import pandaHead from './../../../../public/panda-head.jpg'
import panda from './../../../../public/panda.jpg'
import Button from '@/components/button/button'


export default function Category({ params }) {
  const param = use(params)
  return (
    <div>
      <h1 className='text-3xl'>{param.category}</h1>
      <div className='flex justify-center items-center gap-10'>
        <div className='w-2xl flex flex-col gap-5'>
          <h1 className='text-5xl'>test</h1>
          <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
          <Button url='/blog' text='see more'></Button>
        </div>
        <div className=''>
          <Image src={maia2} alt='haba dev' width={500}></Image>
        </div>
      </div>
      <div className='flex justify-center items-center gap-10'>
        <div className=''>
          <Image src={pandaHead} alt='haba dev' width={500}></Image>
        </div>
        <div className='w-2xl flex flex-col gap-5'>
          <h1 className='text-5xl'>test</h1>
          <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
          <Button url='/blog' text='see more'></Button>
        </div>
      </div>
      <div className='flex justify-center items-center gap-10'>
        <div className='w-2xl flex flex-col gap-5'>
          <h1 className='text-5xl'>test</h1>
          <p className='text-md'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repellendus, veniam dicta cupiditate, unde iusto eius a totam quam assumenda ipsum corrupti deleniti aliquam vitae obcaecati? Beatae asperiores laudantium magni vitae corrupti? Quaerat consequuntur ut odit debitis necessitatibus voluptatem deserunt molestiae quidem ad, qui a fugit corporis cupiditate illo eaque in.</p>
          <Button url='/blog' text='see more'></Button>
        </div>
        <div className=''>
          <Image src={panda} alt='haba dev' width={500}></Image>
        </div>
      </div>

    </div>
  )
}
