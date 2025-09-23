import React from 'react';

export default function ContactPage() {

   const latitude = 28.6139;
  const longitude = 77.2090;
  const mapSrc = `https://www.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`;

  const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
  return (
    <section id='contact' className="text-gray-800 font-sans">

      {/* Hero Section */}
      <div className="relative bg-cover bg-center text-white" style={{ backgroundImage: "url('/src/assets/contact-bg.jpg')" }}>
        <div className="bg-black/50 p-6 md:p-12 flex flex-col md:flex-row justify-between items-center">
          <div className="flex-1 mb-6 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-2">Contact Us</h2>
            <p className="max-w-lg text-sm md:text-base">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam lectus erat, consectetur eu sapien eget, rhoncus consectetur sem.
            </p>
            <button className="mt-4 px-6 py-2 bg-yellow-600 hover:bg-yellow-700 text-black font-semibold rounded">Send a Message</button>
          </div>

          {/* Contact Info Card */}
          <div className="bg-yellow-600 text-black p-6 rounded md:w-1/3 w-full space-y-5 mt-6 md:mt-0">
            <div>
              <h3 className="font-bold text-lg mb-1">Our Office</h3>
              <p>123 Anywhere St., Any City, ST 12345</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Open Office Hours</h3>
              <p>Mon–Fri: 9 AM – 5 PM</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Get In Touch</h3>
              <p>(541) 931-3526</p>
              <p>info@example.com</p>
              <div className="flex gap-2 mt-2">
                <a href="#" className="text-black hover:text-white">FB</a>
                <a href="#" className="text-black hover:text-white">TW</a>
                <a href="#" className="text-black hover:text-white">IN</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
     

      {/* Get In Touch Section */}
      <div className="bg-gray-50 py-16 px-4 md:px-12">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
            <form className="space-y-4">
              <input type="text" placeholder="Name" className="w-full px-4 py-2 border rounded focus:outline-none" />
              <input type="email" placeholder="Email Address" className="w-full px-4 py-2 border rounded focus:outline-none" />
              <textarea placeholder="Message" rows="5" className="w-full px-4 py-2 border rounded focus:outline-none"></textarea>
              <button type="submit" className="px-6 py-2 bg-black text-white hover:bg-gray-800 rounded">
                Send Message
              </button>
            </form>
          </div>

          {/* FAQ / Right Content */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold mb-4">Some of the most asked questions:</h4>
            <div className="text-sm bg-white shadow p-4 rounded space-y-2">
              <p><strong>Do you offer free site visits?</strong> – Yes, we provide on-site consultations before quoting.</p>
              <p><strong>What’s your typical project timeline?</strong> – This varies but we’ll give you an accurate estimate.</p>
              <p><strong>Do you work with architects?</strong> – Absolutely! We collaborate or can provide referrals.</p>
              <p><strong>Can I contact your past clients?</strong> – Yes, testimonials and references are available.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div>
        <div className="w-full h-[300px]">
          <iframe
            title="Company Location"
            className="w-full h-full"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
          <a href={directionsLink} target="_blank" rel="noopener noreferrer">
            <button>Get Directions</button>
          </a>
      </div>
    </section>
  );
}
