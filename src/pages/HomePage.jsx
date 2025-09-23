import React from 'react';
import Testimonials from '../components/Testimonial';
import MeetOurTeam from '../components/Team';
import Services from '../components/Services';
import QuoteForm from '../components/QuoteForm';

export default function HomePage(){
  return (
    <> 
      <div className='w-full min-h-screen'>
      {/*  Full-screen background hero section */}
      <section
        className="relative h-[70vh] md:h-screen bg-cover bg-center text-white"
        style={{
          backgroundImage: "url('/src/assets/1.jpg')",
        }}
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>

        <div className="relative z-10 flex h-full items-center justify-center px-4 md:px-12">
          <div className="flex flex-col items-center gap-6 max-w-md w-full text-center">
            {/* Heading */}
            <h1 className="text-3xl md:text-5xl font-bold text-white">
              Shape Your Home
            </h1>

            {/* Buttons row */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full">
              {/* View Projects Button */}
              <button className="w-full sm:w-40 text-sm sm:text-base bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded transition">
                View Our Projects
              </button>

              {/* QuoteForm Button (assuming it's a button that opens modal) */}
              <QuoteForm />
            </div>

            {/* Text */}
            <p className="text-sm sm:text-base text-gray-200 px-3">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.
            </p>
          </div>
        </div>
      </section>


     

      {/* Other content inside main layout */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <Services/>
        <Testimonials/>
        <MeetOurTeam/>
      </main>
       <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-start gap-8">
          
          {/*  Left: Image */}
          <div className="w-full md:w-1/2">
            <img
              src="/src/assets/about.jpg"
              alt="About"
              className="w-full h-auto object-cover rounded shadow-md"
            />
          </div>

          {/*  Right: Text */}
          <div className="w-full md:w-1/2 text-gray-800">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">About</h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet facilisis urna. Praesent ultrices nulla at felis tristique, nec consectetur urna vehicula. In nec leo nec justo facilisis posuere. Suspendisse potenti. Nulla facilisi. Integer nec dui sed mauris convallis blandit.
            </p>
          </div>
        </div>
      </section>
      </div>
    </>
  );
}
