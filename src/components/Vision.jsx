import React from "react";

export default function Vision(){

    return(
        <section className="w-full bg-gray-100 py-12">
            <div className="max-w-7xl mx-auto h-80 flex flex-row md:flex-row items-stretch">

                {/* Left: Image with yellow accents */}
                <div className="relative w-full md:w-1/2">
                {/* Decorative Yellow Boxes */}
                <div className="absolute bottom-0 left-0 w-50 h-50 bg-yellow-500 z-0"></div>
               

                <img
                    src="/src/assets/vision.jpg" // 🔁 Replace with your actual image
                    alt="Building"
                    className=" bottom-8 left-8 w-70 h-80 object-cover relative z-10"
                />
                </div>

                {/* Right: Text Content */}
                <div className="w-full md:w-1/2 px-8 flex flex-col justify-center">
                <h2 className="text-2xl font-bold mb-2 text-gray-900">Our Vision</h2>

                {/* Vision 01 */}
                <div className="mb-2">
                    <h3 className="font-semibold text-sm text-gray-800 mb-1">Vision 01</h3>
                    <p className="text-[0.6rem] text-gray-700 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                    veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                    commodo consequat...
                    </p>
                </div>

                {/* Vision 02 */}
                <div>
                    <h3 className="font-semibold text-sm text-gray-800 mb-2">Vision 02</h3>
                    <p className="text-[0.6rem] text-gray-700 leading-relaxed">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
                    tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                    veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
                    commodo consequat...
                    </p>
                </div>
                </div>
            </div>
            </section>

    )
}