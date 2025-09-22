import React from "react";

export default function Services(){
    
    return(
        <section className="bg-gray-100 py-12 px-4 md:px-16">
            <div className="max-w-7xl mx-auto text-center">
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-gray-800">
                Our Services
                </h2>

                {/* Cards Container */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {/* Card 1 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <img
                    src="/src/assets/service1.jpg"
                    alt="Service 1"
                    className="w-full h-48 object-cover"
                    />
                    <div className="p-4 text-left">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">Architecture</h3>
                    <p className="text-sm text-gray-600">
                        We design stunning, functional spaces with an eye for detail and sustainability.
                    </p>
                    </div>
                </div>

                {/* Card 2 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <img
                    src="/src/assets/service2.jpg"
                    alt="Service 2"
                    className="w-full h-48 object-cover"
                    />
                    <div className="p-4 text-left">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">Construction</h3>
                    <p className="text-sm text-gray-600">
                        From ground-up builds to renovations, we bring your vision to life with precision.
                    </p>
                    </div>
                </div>

                {/* Card 3 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <img
                    src="/src/assets/service3.jpg"
                    alt="Service 3"
                    className="w-full h-48 object-cover"
                    />
                    <div className="p-4 text-left">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">Interior Design</h3>
                    <p className="text-sm text-gray-600">
                        Our team creates beautiful, functional interiors that reflect your personality.
                    </p>
                    </div>
                </div>

                {/* Card 4 */}
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <img
                    src="/src/assets/service4.jpg"
                    alt="Service 4"
                    className="w-full h-48 object-cover"
                    />
                    <div className="p-4 text-left">
                    <h3 className="font-semibold text-lg text-gray-800 mb-2">Consulting</h3>
                    <p className="text-sm text-gray-600">
                        Get expert advice on building codes, sustainability, and project feasibility.
                    </p>
                    </div>
                </div>
                </div>
            </div>
            </section>

    )
}