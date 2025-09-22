import React from "react";

export default function ContactSection() {
  return (
    <section className="bg-[#F4F6FB] py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-row gap-2
         lg:grid-cols-2">
          {/* Left */}
          <div>
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
              Our Contact
            </h2>
            <p className="mb-8 max-w-xl text-sm leading-relaxed text-gray-600">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat.
            </p>

            <ul className="space-y-5 text-sm">
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.8-.4 1.2-.2 1 .4 2.1.6 3.3.6.7 0 1.1.5 1.1 1.1v3.5c0 .7-.5 1.1-1.1 1.1C10.6 21.4 2.6 13.4 2.6 3.3 2.6 2.6 3.1 2 3.8 2h3.5c.7 0 1.1.5 1.1 1.1 0 1.1.2 2.2.6 3.3.1.4 0 .9-.3 1.2L6.6 10.8z"/></svg>
                </span>
                <a href="tel:+11234567890" className="text-gray-800 hover:underline">
                  +123-456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M3 4h18v16H3V4zm2 2v12h14V6H5zm2.2 1.5h9.6L12 12.1 7.2 7.5z"/></svg>
                </span>
                <a
                  href="https://www.reallygreatsite.com"
                  target="_blank"
                  rel="noreferrer"
                  className="truncate text-gray-800 hover:underline"
                >
                  www.reallygreatsite.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M20 8l-8 5-8-5V6l8 5 8-5v2zM4 10l8 5 8-5v8H4v-8z"/></svg>
                </span>
                <a href="mailto:hello@reallygreatsite.com" className="text-gray-800 hover:underline">
                  hello@reallygreatsite.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-orange-100 text-orange-600">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
                </span>
                <span className="text-gray-800">
                  123 Anywhere St., Any City, ST 12345
                </span>
              </li>
            </ul>
          </div>

          {/* Right: desktop mock with image */}
          <div className="mx-auto w-full max-w-[560px]">
            <div className="rounded-[16px] border border-gray-300 bg-black/90 p-3 shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1470181942250-94d3c85b6c66?q=80&w=1400&auto=format&fit=crop"
                alt="City skyline"
                className="h-[300px] w-full rounded-[8px] object-cover"
              />
            </div>
            <div className="mx-auto h-6 w-full rounded-b-2xl bg-gradient-to-b from-gray-200 to-gray-300"></div>
            <div className="mx-auto mt-2 h-2 w-40 rounded-full bg-gray-300 shadow"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
