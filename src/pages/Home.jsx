import React from 'react';
import Testimonials from '../components/Testimonial';
import Vision from '../components/Vision';
import MeetOurTeam from '../components/Team';

export default function Home() {
  return (
    <>
      <div className='min-h-screen'>
      {/* ✅ Full-screen background hero section */}
      <section
        className="relative h-screen bg-cover bg-center text-white"
        style={{
          backgroundImage: "url('/src/assets/1.jpg')",
        }}
      >
        <div className="absolute top-20 left-10 flex flex-col gap-4">

            {/* Heading - largest */}
            <h1 className="text-2xl text-black font-bold">Shape Your Home</h1>

            {/* Button - smaller than heading */}
            <button className="w-1/3 text-sm bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded transition">
                View Our Projects
            </button>

            {/* Text box - smaller than button */}
            <div className="w-1/3  p-2 text-xs text-gray-700">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.
            </div>
        </div>


      </section>

      <section className="py-12 mx-1  bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-row md:flex-row items-center md:items-start gap-8">
          
          {/* Left: Image */}
          <div className="w-full md:w-1/2">
            <img
              src="/src/assets/about.jpg"
              alt="About"
              className="w-full h-auto object-cover  shadow"
            />
          </div>

          {/* Right: Text */}
          <div className="w-full md:w-1/2 text-gray-800">
            <h2 className="text-3xl font-bold mb-4">About</h2>
            <p className="text-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed sit amet facilisis urna. Praesent ultrices nulla at felis tristique, nec consectetur urna vehicula. In nec leo nec justo facilisis posuere. Suspendisse potenti. Nulla facilisi. Integer nec dui sed mauris convallis blandit.
            </p>
          </div>
        </div>
      </section>
      

      {/* our clients  */}

      <section className="flex flex-row mx-5  md:flex-row w-full h-[120px]">
        {/* Left: Yellow Stats Box */}
        <div className="w-1/4 bg-yellow-500  text-white flex flex-col justify-center items-center md:w-1/3 p-8">
          <h2 className="text-5xl font-bold">450+</h2>
          <p className="text-xl mt-2">Our Clients</p>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-2/3">
          <img
            src="/src/assets/jcb.jpg" // 👉 Replace with your actual image path
            alt="Construction"
            className="w-132 h-full object-cover"
          />
        </div>
      </section>

      <section className="bg-gray-100 py-12 px-4 md:px-16">
        <div className="max-w-7xl flex flex-row mx-auto text-center md:text-left">
          <h2 className="text-2xl md:text-4xl font-bold mb-8">
            What Services <br className="hidden md:block" /> Do We Provide?
          </h2>
          <div className="flex flex-row w-2/3 text-gray-700 text-sm leading-relaxed">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ...
            </p>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. ...
            </p>
          </div>
        </div>
      </section>
      
      



      {/* ✅ Other content inside main layout */}
      <main className="max-w-7xl mx-auto px-4 py-10">
        <Vision/>
        <Testimonials />
        <MeetOurTeam/>
      </main>
      </div>
    </>
  );
}
