import Image from 'next/image'
import React from 'react'
import mountain from './../../../../public/mountain.jpg'

export default function BlogPost() {
    return (
        <div className="px-4 md:px-10">

            {/* Top Section */}
            <div className="flex flex-col-reverse md:flex-row items-center justify-center gap-6 md:gap-10">

                {/* Text Content */}
                <div className="w-full md:w-1/2 flex flex-col gap-4">
                    <h1 className="text-2xl sm:text-3xl font-bold leading-snug">
                        Lorem ipsum dolor sit amet conse <br className="hidden sm:block" />
                        ctetur adipisicing elit. Ut, fuga.
                    </h1>

                    <p className="text-sm sm:text-base text-gray-700">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Laboriosam voluptatem molestiae totam vel quas animi exercitationem mollitia fuga facere corrupti non laborum quos, odio dolore commodi debitis in assumenda cupiditate suscipit veritatis.
                    </p>

                    <div className="flex items-center gap-3">
                        <Image
                            src={mountain}
                            alt="haba dev"
                            width={32}
                            height={32}
                            className="rounded-full"
                        />
                        <p className="text-sm font-medium">John Doe</p>
                    </div>
                </div>

                {/* Image */}
                <div className="w-full md:w-1/2 flex justify-center">
                    <Image
                        src={mountain}
                        alt="haba dev"
                        className="w-full max-w-sm sm:max-w-md md:max-w-lg h-auto rounded-lg"
                        priority
                    />
                </div>

            </div>

            {/* Blog Body */}
            <div className="mt-8 md:mt-12 max-w-4xl mx-auto">
                <p className="text-sm sm:text-base leading-relaxed text-gray-700">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. At amet doloremque nemo dignissimos, assumenda eum accusamus consectetur, consequuntur totam aut asperiores sed eaque aliquid, a quam est placeat eius eveniet accusantium ex temporibus porro rerum deserunt. Tempore distinctio dolores ipsa modi inventore veniam quo harum quaerat ipsam sed, exercitationem ducimus sunt praesentium perspiciatis doloremque fugiat, eos odio consequatur voluptas minima consequuntur dolorum, sit nesciunt! Natus deserunt, blanditiis aperiam consequuntur quae maxime nam ipsa. Aliquid quia aliquam asperiores labore ipsam provident at, sunt ea! Sunt, odit distinctio magnam soluta ex deserunt excepturi ea quibusdam qui necessitatibus ullam, doloremque, ab quas placeat?
                </p>
            </div>

        </div>
    )
}
