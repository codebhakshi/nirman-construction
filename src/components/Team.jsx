
import React from "react";

export default function MeetOurTeam() {
  const TEAM = [
    { name: "Brigitte Schwartz", role: "Project Architect", image: "/src/assets/team1.jpg",  bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor."},
    { name: "Alfredo Torres", role: "Site Supervisor", image: "/src/assets/team2.jpg", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
    { name: "Adora Montminy", role: "Structural Engineer", image: "/src/assets/team3.jpg", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
    { name: "Daniel Gallego", role: "Electrical Engineer", image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop", bio: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
  ];

  return (
    <section className="bg-[#F4F6FB] py-12">
      <div className="mx-auto w-full max-w-[1100px] px-4">
        <h1 className="mb-10 text-center text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
          Meet Our Team
        </h1>

        {/* Fits on screen: responsive 4-column grid on desktop, compact card sizing */}
        <div className="flex flex-row gap-2 h-full">
          {TEAM.map((m) => (
            <div
              key={m.name}
              className="group rounded-xl border border-gray-200 bg-white shadow-sm "
            >
              <div className="aspect-[4/3] w-40  overflow-hidden bg-gray-100">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full rounded-t-xl w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="space-y-1.5 p-3 text-center">
                <h3 className="text-sm font-semibold text-gray-900">{m.name}</h3>
                <p className="text-10 font-medium text-gray-900">{m.role}</p>
                <p className="text-[8px] leading-relaxed text-gray-600">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
