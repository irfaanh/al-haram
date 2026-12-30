"use client";

import Image from "next/image";

const teamMembers = [
  {
    name: "Muhammad Shafeeque Al Ahsani",
    badge: "CEO",
    role: "Founder & Chief Executive Officer",
    image: "/images/members/memb8.jpeg?v=5",
  },
  {
    name: "Thwahir Nizami",
    badge: "COO",
    role: "Founder & Chief Operation Officer",
    image: "/images/members/memb9.jpeg?v=5",
  },
  {
    name: "SAEED AHSANI OTHUKKUNGAL",
    role: "Principal",
    image: "/images/members/memb7.JPG?v=5",
  },
  {
    name: "ASHIQUE AHSANI ALTHUR",
    role: "Vice Principal",
    image: "/images/members/memb4.jpeg?v=5",
  },
  {
    name: "SANIYY NIZAMI AL AHSANI VAILATHUR",
    role: "Mudarris",
    image: "/images/members/memb3.png?v=5",
  },
];

export default function TeamSlider() {
  const founders = teamMembers.slice(0, 2);
  const restOfTeam = teamMembers.slice(2);

  return (
    <div className="space-y-8 md:space-y-10">
      {/* Founders Row (CEO & COO side by side on mobile and desktop) */}
      <div className="max-w-2xl md:max-w-3xl mx-auto grid grid-cols-2 gap-3 sm:gap-6 md:gap-10 items-stretch">
        {founders.map((leader, i) => (
          <div
            key={i}
            className="group w-full h-full flex flex-col bg-white rounded-2xl md:rounded-3xl border border-gray-200/90 hover:border-[#33744D]/50 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            {/* Portrait Image */}
            <div className="relative w-full h-44 sm:h-64 md:h-72 bg-gray-100 overflow-hidden">
              <Image
                src={leader.image}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                alt={leader.name}
              />
            </div>

            {/* Badge, Name & Role */}
            <div className="relative flex-1 flex flex-col items-center justify-center text-center px-2 sm:px-5 pt-5 sm:pt-6 pb-3.5 sm:pb-4 md:pb-5 bg-white">
              <span className="absolute -top-3 sm:-top-3.5 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-0.5 rounded-full bg-[#33744D] text-white text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-wider sm:tracking-widest shadow-sm border-2 border-white whitespace-nowrap">
                <span className="sm:hidden">{leader.badge} &amp; Founder</span>
                <span className="hidden sm:inline">{leader.badge}</span>
              </span>

              <h3 className="text-[11px] sm:text-base md:text-lg font-bold uppercase text-black group-hover:text-[#33744D] transition-colors leading-snug tracking-tight">
                {leader.name}
              </h3>
              <p className="hidden sm:block text-xs text-[#33744D] font-semibold uppercase tracking-wider mt-1">
                {leader.role}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Core Team Grid (3 members side by side on mobile and desktop) */}
      <div className="max-w-4xl mx-auto">
        <h3 className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest text-gray-500 text-center mb-3 sm:mb-4 md:mb-5">
          Core Team
        </h3>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-6 md:gap-8">
          {restOfTeam.map((member, i) => (
            <div key={i} className="group text-center w-full">
              <div className="bg-white p-1 sm:p-2 rounded-xl md:rounded-2xl border border-gray-200/80 shadow-sm group-hover:shadow-md group-hover:border-[#33744D]/40 transition-all duration-300">
                <div className="relative w-full h-28 sm:h-52 md:h-56 rounded-lg md:rounded-xl overflow-hidden bg-gray-100">
                  <Image
                    src={member.image}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    alt={member.name}
                  />
                </div>
              </div>
              <div className="mt-2 sm:mt-2.5 px-0.5 sm:px-1">
                <h4 className="text-[10px] sm:text-sm md:text-base font-bold text-black group-hover:text-[#33744D] transition-colors leading-tight">
                  {member.name}
                </h4>
                <p className="text-[9px] sm:text-xs text-gray-500 font-medium mt-0.5">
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
