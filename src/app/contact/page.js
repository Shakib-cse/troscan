// src/pages/contact.js
import ContactForm from "@/components/ContactForm";
import ScrollFadeIn from "@/components/ScrollFadeIn";
import Head from "next/head";
import Image from "next/image";

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us</title>
      </Head>

      <div className="w-full">
        {/* Heading */}
          <ScrollFadeIn delay={0.2}>
        <h1 className="text-[40px] md:text-[60px] xl:text-[96px] md:max-w-xl xl:max-w-4xl text-center leading-tight md:leading-none mx-auto mb-5 md:mb-20">
          Let&apos;s Bring Your Vision to Life
        </h1>
          </ScrollFadeIn>

        {/* Flex Container: Image + Form */}
        <div className="flex flex-col xl:flex-row gap-3 w-full">
          {/* Left Side: Image */}
          <div className="relative w-full xl:w-1/2 aspect-[4/3] lg:aspect-[0.9/1] rounded-xl overflow-hidden">
            <Image
              src="/6xHF1tiKqVhkLcgxSQVr1G2X8.jpeg"
              alt="Contact image"
              fill
              className="object-cover object-center rounded-xl"
              priority
            />
          </div>

          {/* Right Side: Form */}
          <div className="w-full xl:w-1/2 bg-[#f7e9dc] rounded-xl border border-[rgba(141,73,58,0.1)] p-6 md:p-10 flex justify-center items-center">
            <ContactForm />
          </div>
        </div>
        
        
      </div>
    </>
  );
}
