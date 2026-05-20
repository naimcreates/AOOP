"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Home,
  Activity,
  Users,
  Leaf,
  BookOpen,
  MapPinned,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

export default function Sidebar() {

  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const menuItems = [
    {
      name: "Home",
      path: "/",
      icon: Home,
    },
    {
      name: "Go Outside",
      path: "/weather",
      icon: MapPinned,
    },
    {
      name: "Exposure",
      path: "/exposure",
      icon: Activity,
    },
    {
      name: "Community",
      path: "/community",
      icon: Users,
    },
    {
      name: "Action",
      path: "/action",
      icon: Leaf,
    },
    {
      name: "Education",
      path: "/education",
      icon: BookOpen,
    },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-5 left-5 z-[1000] lg:hidden glass p-3 rounded-xl"
      >
        <Menu size={22} />
      </button>

      {/* Overlay */}
      {open && (

        <div
          className="fixed inset-0 bg-black/50 z-[999] lg:hidden"
          onClick={() => setOpen(false)}
        />

      )}

      {/* Sidebar */}
      <div
        className={`
        fixed lg:static top-0 left-0 z-[1000]
        w-[260px] min-h-screen p-6 border-r border-white/5
        main-bg transition-all duration-300
        
        ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >

        {/* Close Button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute top-5 right-5 lg:hidden"
        >
          <X />
        </button>

        {/* Logo */}
        <div className="mb-12">

          <h1 className="text-4xl font-bold text-emerald-400">
            Nishwas
          </h1>

          <p className="text-sm text-gray-400 mt-2">
            Environmental Dashboard
          </p>

        </div>

        {/* Menu */}
        <div className="flex flex-col gap-3">

          {menuItems.map((item, index) => {

            const Icon = item.icon;

            return (
              <Link
                key={index}
                href={item.path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300
                
                ${
                  pathname === item.path
                  ?
                  "active-menu"
                  :
                  "text-gray-300 hover:bg-white/5"
                }
                `}
              >

                <Icon size={20} />

                <span className="text-[15px]">
                  {item.name}
                </span>

              </Link>
            );
          })}

        </div>

      </div>
    </>
  );
}