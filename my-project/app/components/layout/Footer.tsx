"use client";

import {
  FaEnvelope,
  FaFacebook,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
} from "react-icons/fa";
import Image from "next/image";

const quickLinks = [
  { label: "Home", href: "#main-content" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-choose-us" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-4">
        <div>
          <a href="#main-content" className="inline-block">
            <Image
              src="/imglogo.png"
              alt="ProMax Cleaning & Fumigation"
              width={96}
              height={96}
              sizes="96px"
              className="h-16 w-auto"
            />
          </a>
          <p className="mt-4 text-sm">
            Professional cleaning and fumigation services in Kampala. Fast,
            affordable, and reliable solutions for homes and businesses.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Services</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:text-green-500" href="#services">
                Home Cleaning
              </a>
            </li>
            <li>
              <a className="hover:text-green-500" href="#services">
                Office Cleaning
              </a>
            </li>
            <li>
              <a className="hover:text-green-500" href="#services">
                Sofa & Carpet Cleaning
              </a>
            </li>
            <li>
              <a className="hover:text-green-500" href="#services">
                Fumigation
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <a className="hover:text-green-500" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3 hover:text-green-500">
              <FaPhone />
              <a href="tel:+256763835018">0763 835 018</a>
            </li>
            <li className="flex items-center gap-3 hover:text-green-500">
              <FaEnvelope />
              <a href="mailto:promaxcleaningug@gmail.com">
                promaxcleaningug@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3 hover:text-green-500">
              <FaMapMarkerAlt />
              <span>Kampala, Uganda</span>
            </li>
          </ul>

          <div className="mt-4 flex gap-4 text-xl">
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit ProMax on Facebook"
              className="hover:text-green-500"
            >
              <FaFacebook />
            </a>
            <a
              href="https://wa.me/256763835018"
              target="_blank"
              rel="noreferrer"
              aria-label="Chat with ProMax on WhatsApp"
              className="hover:text-green-500"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-sm">
        &copy; {new Date().getFullYear()} ProMax Cleaning & Fumigation. All
        rights reserved.
      </div>
    </footer>
  );
}
