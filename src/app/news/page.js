import ScrollFadeIn from "@/components/ScrollFadeIn";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const blogPosts = [
  {
    id: 1,
    title: "How to Choose the Perfect Lighting for Every Room",
    subtitle: "Illuminating Spaces with Style and Purpose",
    date: "January 2, 2024",
    image: "/J9WUBD0d1gg7X5rmW8sz2Z376mQ.jpeg",
  },
  {
    id: 2,
    title: "The Rise of Minimalism in Modern Homes",
    subtitle: "Less Clutter, More Purpose in Interior Design",
    date: "August 22, 2023",
    image: "/JNg12r2XAvXXvwQS8ZeRTfcfpI.jpeg",
  },
  {
    id: 3,
    title: "The Art of Layering Textures in Interior Design",
    subtitle: "Creating Depth and Warmth Through Material Harmony",
    date: "March 17, 2023",
    image: "/8a7hE6znKIBRH3lXUx86gimLzmM.jpeg",
  },
  {
    id: 4,
    title: "Psychology in Interior Design",
    subtitle: "Shaping Emotions Through Thoughtful Color Choices",
    date: "January 21, 2023",
    image: "/xzFrK8RnnKFFvFnsttyDo4BcCE.jpeg",
  },
  {
    id: 5,
    title: "Timeless Furniture Pieces Every Home Needs",
    subtitle: "Building a Home That Never Goes Out of Style",
    date: "February 22, 2022",
    image: "/HXD1LGGH4sdyu2AfKcILOBWjBM.jpeg",
  },
  {
    id: 6,
    title: "The Art of Minimalist Interiors",
    subtitle: "Less is More: Designing Spaces That Speak Simplicity",
    date: "February 5, 2022",
    image: "/bZdh0mETTRfnrDNMinaVWCZqhqs.jpeg",
  },
];

const page = () => {
  return (
    <div>
      <ScrollFadeIn delay={0.2}>
        <h1 className="text-[40px] md:text-[60px] xl:text-[96px] md:max-w-xl xl:max-w-4xl text-center leading-tight md:leading-none mx-auto mb-5 md:mb-20">
          Expert Insights and Design Inspiration
        </h1>
      </ScrollFadeIn>


      <div className="mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
{blogPosts.map((post) => (
  <Link
    key={post.id}
    href={`/news/${post.id}`}
    className="block group rounded-xl overflow-hidden bg-[#f8ede3] w-full"
  >
    <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
      <Image
        src={post.image}
        alt={post.title}
        fill
        className="object-cover object-center rounded-xl transition-transform duration-500 group-hover:scale-110"
      />
    </div>

    <div className="pt-6">
      <p className="text-sm text-[#8d493a] mb-1">• {post.date}</p>
      <h2 className="text-xl font-semibold text-[#8d493a] mb-1">
        {post.title}
      </h2>
      <p className="text-[#8d493a] opacity-80">{post.subtitle}</p>
    </div>
  </Link>
))}
      </div>
    </div>
  );
};

export default page;
