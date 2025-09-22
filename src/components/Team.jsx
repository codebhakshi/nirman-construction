
import React from "react";

export default function MeetOurTeam() {
  const TEAM = [
    {
      name: "Brigitte Schwartz",
      role: "Project Architect",
      image: "/src/assets/team1.jpg",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    },
    {
      name: "Alfredo Torres",
      role: "Site Supervisor",
      image: "/src/assets/team2.jpg",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    },
    {
      name: "Adora Montminy",
      role: "Structural Engineer",
      image: "/src/assets/team3.jpg",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    },
    {
      name: "Daniel Gallego",
      role: "Electrical Engineer",
      image:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop",
      bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    },
  ];

  return (
    <section className="bg-[#F4F6FB] py-12">
      <div className="mx-auto w-full max-w-[1100px] ">
        <h1 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Meet Our Team
        </h1>

        {/* ✅ Updated from flex to responsive grid layout */}
        <div className="px-4 py-12 grid grid-cols-1 md:px-16 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="group rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden"
            >
              <div className="aspect-[4/3] w-full bg-gray-100">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="space-y-2 p-4 text-center">
                <h3 className="text-base font-semibold text-gray-900">{m.name}</h3>
                <p className="text-sm font-medium text-gray-600">{m.role}</p>
                <p className="text-xs text-gray-500 leading-snug">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
