"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Image 
            src="/logo.png" // place your logo in public/logo.png
            alt="Karonga Spikers Logo" 
            width={60} 
            height={60} 
          />
          <h1 className="text-xl font-bold text-blue-900 hidden md:block">
            Karonga Spikers
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex space-x-6 text-gray-700 font-medium">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/players">Players</Link>
          <Link href="/fixtures">Fixtures</Link>
          <Link href="/news">News</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/sponsors">Sponsors</Link>
          <Link href="/downloads">Downloads</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/login" className="text-blue-600 font-semibold">Login</Link>
        </nav>
      </div>
    </header>
  );
}
