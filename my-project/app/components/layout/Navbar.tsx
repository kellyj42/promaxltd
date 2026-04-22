"use client";

import { useState } from "react";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "#main-content" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <a href="#main-content" className="flex items-center gap-3">
          <Image
            src="/imglogo.png"
            alt="ProMax Cleaning & Fumigation"
            width={88}
            height={88}
            sizes="88px"
            priority
            className="h-14 w-auto"
          />
          <div className="hidden sm:block">
            <p className="text-lg font-semibold text-slate-900">ProMax</p>
            <p className="text-sm text-slate-600">Cleaning & Fumigation</p>
          </div>
        </a>

        <ul className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="font-medium text-slate-700 transition duration-200 hover:text-green-700"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact-form"
            className="rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
          >
            Get a Quote
          </a>
        </div>

        <div className="text-2xl text-slate-700 md:hidden">
          <button
            type="button"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 shadow-md md:hidden"
        >
          <div className="space-y-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block text-base font-medium text-slate-700 transition hover:text-green-700"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contact-form"
              className="inline-flex rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700"
              onClick={() => setIsOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
