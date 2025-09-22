import React from "react";

export default function ContactSection() {
  return (
    <section className="bg-[#F4F6FB] py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-12">
        
        {/* Left: Contact Info */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">
            Our Contact
          </h2>

          <ul className="space-y-5 text-sm">
            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                📞
              </span>
              <a href="tel:+11234567890" className="text-gray-800 hover:underline">
                +123-456-7890
              </a>
            </li>

            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                ✉️
              </span>
              <a href="mailto:hello@reallygreatsite.com" className="text-gray-800 hover:underline">
                hello@reallygreatsite.com
              </a>
            </li>

            <li className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                📍
              </span>
              <span className="text-gray-800">
                123 Anywhere St., Any City, ST 12345
              </span>
            </li>
          </ul>
        </div>

        {/* Right: Quick Links */}
        <div className="flex-1">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li><a href="#about" className="hover:underline">About Us</a></li>
            <li><a href="#services" className="hover:underline">Services</a></li>
            <li><a href="#projects" className="hover:underline">Projects</a></li>
            <li><a href="#contact" className="hover:underline">Contact</a></li>
            <li><a href="#quote" className="hover:underline">Get a Quote</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
