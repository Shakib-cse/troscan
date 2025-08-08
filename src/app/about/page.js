import ScrollFadeIn from '@/components/ScrollFadeIn';
import React from 'react';

const page = () => {
    return (
        <div>
                  <ScrollFadeIn delay={0.2}>
        <h1 className="text-[40px] md:text-[60px] xl:text-[96px] md:max-w-xl xl:max-w-4xl text-center leading-tight md:leading-none mx-auto mb-5 md:mb-20">
          Crafting Timeless Spaces with Style
        </h1>
      </ScrollFadeIn>
        </div>
    );
};

export default page;