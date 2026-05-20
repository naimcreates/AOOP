"use client";

import { Search, Bell } from "lucide-react";

export default function Navbar() {

  return (
    <div className="glass border-b glow-pulse border-white/5 px-8 py-5 flex items-center justify-between lg:pl-0 pl-20">

      {/* Search */}
      <div className="flex items-center gap-3 bg-white/5 px-5 py-3 rounded-2xl w-[360px]">

        <Search size={18} className="text-gray-400" />

        <input
          type="text"
          placeholder="Dhaka, Bangladesh"
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        <button className="w-11 h-11 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition">
          <Bell size={18} />
        </button>

        <div className="w-12 h-12 rounded-full bg-emerald-400 flex items-center justify-center text-black font-bold">
          N
        </div>
      </div>
    </div>
  );
}