"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 pt-4 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-cyan-600 border border-cyan-700 rounded-full px-8 py-3 flex justify-between items-center shadow-lg">
          <Link href="#" className="text-2xl font-bold text-white">
            AR
          </Link>
          
          <div className="hidden md:flex gap-8 items-center">
            <Link href="#about" className="text-white hover:text-cyan-100 transition">About</Link>
            <Link href="#skills" className="text-white hover:text-cyan-100 transition">Skills</Link>
            <Link href="#experience" className="text-white hover:text-cyan-100 transition">Experience</Link>
            <Link href="#contact" className="text-white hover:text-cyan-100 transition">Contact</Link>
          </div>

          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-cyan-600 border border-cyan-700 rounded-2xl p-4 space-y-4 mt-4 shadow-lg">
          <Link href="#about" className="block text-white hover:text-cyan-100">About</Link>
          <Link href="#skills" className="block text-white hover:text-cyan-100">Skills</Link>
          <Link href="#experience" className="block text-white hover:text-cyan-100">Experience</Link>
          <Link href="#contact" className="block text-white hover:text-cyan-100">Contact</Link>
        </div>
      )}
    </nav>
  );
}
