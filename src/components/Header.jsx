import React from 'react';

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-4xl mx-auto px-2 py-2 flex justify-between items-center">
        <h1 className="text-xl font-bold">Nirman Constructions</h1>
        <nav className="space-x-4"> 
            <a href="#" className="text-[10px] text-gray-800 hover:text-yellow-600">Home</a>
            <a href="#" className="text-[10px] text-gray-800 hover:text-yellow-600">Services</a>
            <a href="#" className="text-[10px] text-gray-800 hover:text-yellow-600">Projects</a>
            <a href="#" className="text-[10px] text-gray-800 hover:text-yellow-600">Contact</a>
        </nav>
      </div>
    </header>
  );
}
