"use client";

import { motion } from "framer-motion";

import {
  Mail,
  Lock,
  Leaf,
} from "lucide-react";

export default function LoginPage() {

  return (
    <div className="main-bg min-h-screen flex items-center justify-center p-6 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-emerald-400/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-cyan-400/20 blur-[120px] rounded-full"></div>

      {/* Login Card */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="glass neon-border w-full max-w-[460px] rounded-[40px] p-10 relative z-10"
      >

        {/* Logo */}
        <div className="flex items-center gap-3 mb-10">

          <div className="w-14 h-14 rounded-2xl bg-emerald-400 flex items-center justify-center text-black">

            <Leaf size={28} />

          </div>

          <div>

            <h1 className="text-3xl font-bold text-emerald-400">
              Nishwas
            </h1>

            <p className="text-gray-400 text-sm mt-1">
              Environmental Intelligence
            </p>

          </div>

        </div>

        {/* Title */}
        <div className="mb-8">

          <h2 className="text-4xl font-bold">
            Welcome Back
          </h2>

          <p className="text-gray-400 mt-3">
            Login to monitor environmental conditions.
          </p>

        </div>

        {/* Form */}
        <div className="space-y-5">

          {/* Email */}
          <div className="glass rounded-2xl px-5 py-4 flex items-center gap-4">

            <Mail className="text-gray-400" size={20} />

            <input
              type="email"
              placeholder="Email Address"
              className="bg-transparent outline-none w-full"
            />

          </div>

          {/* Password */}
          <div className="glass rounded-2xl px-5 py-4 flex items-center gap-4">

            <Lock className="text-gray-400" size={20} />

            <input
              type="password"
              placeholder="Password"
              className="bg-transparent outline-none w-full"
            />

          </div>

          {/* Remember */}
          <div className="flex items-center justify-between text-sm text-gray-400">

            <label className="flex items-center gap-2">

              <input type="checkbox" />

              Remember me

            </label>

            <button className="hover:text-emerald-400 transition">
              Forgot Password?
            </button>

          </div>

          {/* Button */}
          <button className="w-full bg-emerald-400 text-black font-bold py-4 rounded-2xl mt-3 hover:scale-[1.02] transition-all duration-300">

            Login

          </button>

        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-400 text-sm">

          Don’t have an account?

          <button className="text-emerald-400 ml-2 hover:underline">
            Create Account
          </button>

        </div>

      </motion.div>

    </div>
  );
}