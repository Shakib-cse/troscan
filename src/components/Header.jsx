"use client";

import Link from "next/link";
import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 py-5 z-50 bg-transparent text-[#8d493a] w-full mx-auto px-4">
      <div
  className={`max-w-2xl mx-auto px-1 pt-1 flex flex-col items-start justify-between font-bold bg-[#f8ede3] rounded-md relative transition-all duration-500 ease-in-out overflow-hidden ${
    isOpen ? "pb-5" : "pb-1"
  }`}
  style={{ boxShadow: "rgba(0, 0, 0, 0.2) 0px 0px 50px 0px" }}
>
  {/* Top row: logo + buttons */}
  <div className="w-full flex items-center justify-between">
    <Link
      href="/"
      className="text-xl font-semibold tracking-tight px-7 py-3"
    >
      Troscán
    </Link>

    {/* Desktop Nav */}
    <nav className="hidden md:flex space-x-8 text-sm font-bold">
      <Link href="/about" className="hover:text-[#b85842] transition">
        About
      </Link>
      <Link href="/projects" className="hover:text-[#b85842] transition">
        Project
      </Link>
      <Link href="/news" className="hover:text-[#b85842] transition">
        News
      </Link>
      <Link
        href="#"
        className="hover:bg-[#b85842] transition bg-[#8d493a] rounded-md text-[#f8ede3] px-7 py-3 md:hidden"
      >
        Contact Us
      </Link>
    </nav>

    <div>
      <Link
        href="/contact"
        className="hover:bg-[#b85842] transition bg-[#8d493a] rounded-md text-[#f8ede3] px-7 py-3 hidden md:block"
      >
        Contact Us
      </Link>
    </div>

    {/* Mobile Menu Button */}
    <div className="md:hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-10 h-9 flex flex-col justify-center items-center gap-[6px] relative z-50 bg-[#8d493a] rounded cursor-pointer"
      >
        <span
          className={`w-4 h-[1px] bg-[#f8ede3] transform transition-all duration-300 ease-in-out origin-center ${
            isOpen ? "rotate-45 translate-y-[3.5px]" : ""
          }`}
        ></span>
        <span
          className={`w-4 h-[1px] bg-[#f8ede3] transform transition-all duration-300 ease-in-out origin-center ${
            isOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
          }`}
        ></span>
      </button>
    </div>
  </div>

  {/* Mobile Nav Dropdown */}
  {isOpen && (
    <div className="md:hidden w-full px-4 pt-4 space-y-2 text-sm font-medium transition duration-500 text-center">
    <nav className="flex flex-col gap-3 font-bold justify-center items-center">
      <Link href="/about" className="hover:text-[#b85842] transition">
        About
      </Link>
      <Link href="#" className="hover:text-[#b85842] transition">
        Project
      </Link>
      <Link href="#" className="hover:text-[#b85842] transition">
        News
      </Link>
      <Link
        href="#"
        className="hover:bg-[#b85842] transition bg-[#8d493a] rounded-md text-[#f8ede3] px-7 py-3 md:hidden w-40"
      >
        Contact Us
      </Link>
    </nav>
    </div>
  )}
</div>



    </header>
  );
};

export default Header;
