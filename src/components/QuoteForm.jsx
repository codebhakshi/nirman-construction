import React, { useState } from "react";

export default function QuoteForm() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="text-center">
      {/* Main Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="bg-yellow-600 text-white px-6 py-2 rounded hover:bg-yellow-700 transition"
      >
        Get Quote
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          {/* Modal content */}
          <div className="bg-white w-full max-w-md mx-auto p-6 rounded shadow-lg relative">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-2 right-3 text-gray-500 hover:text-black text-2xl"
            >
              &times;
            </button>

            <h2 className="text-xl font-bold mb-4 text-gray-800">Request a Quote</h2>

            {/* Form */}
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:border-yellow-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Message
                </label>
                <textarea
                  rows="4"
                  className="w-full mt-1 px-3 py-2 border rounded focus:outline-none focus:ring focus:border-yellow-500"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
