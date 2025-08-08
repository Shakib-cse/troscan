import Link from "next/link";

// components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-[#894B3A] text-[#f8ede3] pt-20 pb-10 max-w-[1920px] overflow-hidden px-[50px]">
      <div className="text-center">
        <h2 className="text-lg font-semibold mb-12">Troscán</h2>
        <div className="max-w-2xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-sm md:text-base text-center justify-center">
          {/* Sitemap */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs opacity-70 mb-1">Sitemap</span>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">About</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Projects</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">News</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Contact</Link>
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs opacity-70 mb-1">Socials</span>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Facebook</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Instagram</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">LinkedIn</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Twitter</Link>
          </div>

          {/* More */}
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs opacity-70 mb-1">More</span>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">License</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Grainient</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Inspirux</Link>
            <Link href="#" className="hover:text-[#d8bca1] transition duration-500 text-2xl">Store</Link>
          </div>
        </div>

                {/* Divider */}
        <div className="border-t border-[#f8ede3] w-full mt-12 pt-6 text-sm opacity-70 text-[#f8ede3] text-center px-50">
          © 2025, All rights reserved
        </div>
      </div>
    </footer>
  );
}
