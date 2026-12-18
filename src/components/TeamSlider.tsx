"use client";

import Image from "next/image";

const teamMembers = [
  {
    name: "Muhammad Shafeeque Al Ahsani",
    badge: "CEO",
    role: "Founder & Chief Executive Officer",
    image: "/images/members/memb8.jpeg",
  },
  {
    name: "Thwahir Nizami",
    badge: "COO",
    role: "Founder & Chief Operation Officer",
    image: "/images/members/memb9.jpeg",
  },
  {
    name: "Muhammed Saeed Al Ahsani",
    role: "Principal",
    image: "/images/members/memb7.JPG",
  },
  {
    name: "Muhammed Ashique Al Ahsani",
    role: "Vice Principal",
    image: "/images/members/memb4.jpg",
  },
  {
    name: "Muhammed Saniyy Al Ahsani",
    role: "Mudarris",
    image: "/images/members/memb3.png",
  },
  {
    name: "Ajmal Ahmed Al Ahsani",
    role: "Academic Developer",
    image: "/images/members/twahir.jpg",
  },
  {
    name: "Muhammed Nadeer Al Adani",
    role: "Academic Developer",
    image: "/images/members/memb6.jpeg",
  },
];

export default function TeamSlider() {
  const founders = teamMembers.slice(0, 2);
  const restOfTeam = teamMembers.slice(2);

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Founders Row (CEO & COO side by side, subtle height difference) */}
      <div className="max-w-2xl md:max-w-3xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 items-stretch">
        {founders.map((leader, i) => (
            <div
              key={i}
              className="group w-full max-w-[300px] sm:max-w-none mx-auto h-full flex flex-col bg-white rounded-2xl md:rounded-3xl border border-gray-200/90 hover:border-[#33744D]/50 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              {/* Portrait Image */}
              <div className="relative w-full h-52 sm:h-64 md:h-72 bg-gray-100 overflow-hidden">
                <Image
                  src={leader.image}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  alt={leader.name}
                />
              </div>

              {/* Badge, Name & Role */}
              <div className="relative flex-1 flex flex-col items-center justify-center text-center px-3 sm:px-5 pt-6 pb-4 md:pb-5 bg-white">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-0.5 rounded-full bg-[#33744D] text-white text-[10px] md:text-xs font-bold uppercase tracking-widest shadow-sm border-2 border-white">
                  {leader.badge}
                </span>

                <h3 className="text-xs sm:text-base md:text-lg font-bold uppercase text-black group-hover:text-[#33744D] transition-colors leading-snug tracking-tight">
                  {leader.name}
                </h3>
                <p className="text-[10px] sm:text-xs text-[#33744D] font-semibold uppercase tracking-wider mt-1">
                  {leader.role}
                </p>
              </div>
            </div>
        ))}
      </div>

      {/* Core Team Grid (5 members in one row on desktop, compact on mobile) */}
      <div className="max-w-6xl mx-auto">
        <h3 className="text-sm md:text-base font-bold uppercase tracking-widest text-gray-500 text-center mb-4 md:mb-5">
          Core Team
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 md:gap-6">
          {restOfTeam.map((member, i) => (
            <div key={i} className="group text-center">
              <div className="bg-white p-2 rounded-xl md:rounded-2xl border border-gray-200/80 shadow-sm group-hover:shadow-md group-hover:border-[#33744D]/40 transition-all duration-300">
                <div className="relative w-full h-36 sm:h-40 md:h-44 rounded-lg md:rounded-xl overflow-hidden bg-gray-100">
                  <Image
                    src={member.image}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    alt={member.name}
                  />
                </div>
              </div>
              <div className="mt-2.5 px-1">
                <h4 className="text-xs sm:text-sm md:text-base font-bold text-black group-hover:text-[#33744D] transition-colors leading-tight">
                  {member.name}
                </h4>
                <p className="text-[10px] sm:text-xs text-gray-500 font-medium mt-0.5">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
