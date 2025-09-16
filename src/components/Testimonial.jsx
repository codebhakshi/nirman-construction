import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

const testimonials = [
  {
    name: 'John Doe',
    text: 'BuildPro delivered our dream office on time and on budget. Highly recommended!',
  },
  {
    name: 'Jane Smith',
    text: 'Great craftsmanship and excellent customer service throughout the project.',
  },
  {
    name: 'Michael Johnson',
    text: 'Professional, reliable, and very responsive. We loved working with them.',
  },
];

export default function Testimonials() {
  return (
    <div className="max-w-4xl mx-auto my-20 px-4">
      <h2 className="text-3xl font-bold text-center mb-10">What Our Clients Say</h2>

      <Swiper
        modules={[Pagination]}
        spaceBetween={30}
        slidesPerView={1}
        pagination={{ clickable: true }}
        loop={true}
      >
        {testimonials.map((testimonial, index) => (
          <SwiperSlide key={index}>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <p className="text-gray-700 italic mb-4">"{testimonial.text}"</p>
              <h3 className="text-lg font-semibold">{testimonial.name}</h3>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
