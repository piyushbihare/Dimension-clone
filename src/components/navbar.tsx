"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react"; // optional icon library (or use emoji/icons)

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <nav className="w-full px-6 py-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-black sticky top-0 z-50">
      {/* Logo */}
      <div className="text-xl font-bold">Dimension</div>

      {/* Desktop Menu */}
      <div className="hidden md:flex gap-8 items-center">
        <a href="#" className="hover:underline">Features</a>
        <a href="#" className="hover:underline">Pricing</a>
        <a href="#" className="hover:underline">Docs</a>
        <a href="#" className="hover:underline">Contact</a>
      </div>

      {/* Mobile Menu Toggle */}
      <div className="md:hidden">
        <button onClick={toggleMenu}>
          {menuOpen ? <span>✖</span> : <span>☰</span>}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white dark:bg-black px-6 py-4 flex flex-col gap-4 items-start border-t border-gray-200 dark:border-gray-700 md:hidden">
          <a href="#" className="hover:underline">Features</a>
          <a href="#" className="hover:underline">Pricing</a>
          <a href="#" className="hover:underline">Docs</a>
          <a href="#" className="hover:underline">Contact</a>
        </div>
      )}
    </nav>
  );
}
