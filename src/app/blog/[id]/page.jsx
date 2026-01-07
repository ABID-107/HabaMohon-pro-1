import Image from 'next/image'
import React from 'react'
import mountain from './../../../../public/mountain.jpg'

export default function BlogPost() {
    return (
        <div>
            <div className='flex justify-center gap-10'>
                <div className='w-2xl flex flex-col gap-5'>
                    <h1 className='text-3xl font-bold'>Lorem ipsum dolor sit amet conse <br />ctetur adipisicing elit. Ut, fuga.</h1>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam voluptatem molestiae totam vel quas animi exercitationem mollitia fuga facere corrupti non laborum quos, odio dolore commodi debitis in assumenda cupiditate suscipit veritatis. Hic, totam quibusdam? Deserunt exercitationem facilis et libero modi obcaecati inventore quibusdam ducimus assumenda!
                    </p>
                    <div className='flex gap-4'>
                        <Image src={mountain} alt='haba dev' width={30} className='rounded-full'></Image>
                        <p>jhon deo</p>
                    </div>
                </div>
                <div>
                    <Image src={mountain} alt='haba dev' width={400}></Image>
                </div>
            </div>
            <div className='m-10'>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. At amet doloremque nemo dignissimos, assumenda eum accusamus consectetur, consequuntur totam aut asperiores sed eaque aliquid, a quam est placeat eius eveniet accusantium ex temporibus porro rerum deserunt. Tempore distinctio dolores ipsa modi inventore veniam quo harum quaerat ipsam sed, exercitationem ducimus sunt praesentium perspiciatis doloremque fugiat, eos odio consequatur voluptas minima consequuntur dolorum, sit nesciunt! Natus deserunt, blanditiis aperiam consequuntur quae maxime nam ipsa. Aliquid quia aliquam asperiores labore ipsam provident at, sunt ea! Sunt, odit distinctio magnam soluta ex deserunt excepturi ea quibusdam qui necessitatibus ullam, doloremque, ab quas placeat?Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, veniam modi. Perferendis eligendi officiis nobis sunt voluptatem non architecto harum? Pariatur quidem cumque totam tempora. Obcaecati illum laborum praesentium nihil incidunt, doloribus, eos rerum hic earum non deserunt nobis officiis unde tempora minima voluptates vitae explicabo. Esse illo quibusdam ab beatae dolores architecto laudantium fuga rem deserunt vitae labore quam ducimus ipsum saepe maiores eaque, aliquam voluptatum voluptatibus laboriosam excepturi dolore repellat! Dicta excepturi enim, aperiam dolore nulla laborum incidunt deleniti, iusto illum tenetur, maxime necessitatibus assumenda omnis eius. Adipisci nostrum esse voluptatem obcaecati iste iure non deserunt unde voluptates!</p>
            </div>
        </div>
    )
}
