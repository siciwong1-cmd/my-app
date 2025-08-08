"use client";

import { useState } from "react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="flex justify-between items-center px-4 py-3 bg-white shadow-md">
      <div className="flex items-center space-x-3">
        <img src="/logo.png" alt="Logo" className="w-10 h-10" />
        <h1 className="text-xl font-bold">MyApp</h1>
      </div>
      <nav className="hidden md:flex space-x-6">
        <a href="#">Home</a>
        <a href="#">Videos</a>
        <a href="#">About</a>
      </nav>
      <button
        className="md:hidden"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>
      {open && <MobileMenu onClose={() => setOpen(false)} />}
    </header>
  );
}