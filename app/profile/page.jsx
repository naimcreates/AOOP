import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

import {
  Leaf,
  Activity,
  Droplets,
  Wind,
} from "lucide-react";

export default function ProfilePage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex relative overflow-hidden">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1">

        {/* Navbar */}
        <Navbar />

        {/* Content */}
        <div className="p-8">

          {/* Header */}
          <div className="glass rounded-[40px] p-8 flex lg:flex-row flex-col gap-8 items-center justify-between hover-card">

            {/* Left */}
            <div className="flex items-center gap-6">

              {/* Avatar */}
              <div className="w-32 h-32 rounded-full bg-emerald-400 flex items-center justify-center text-black text-5xl font-bold glow-pulse">

                N

              </div>

              {/* User Info */}
              <div>

                <h1 className="text-5xl font-bold">
                  Naim Khan
                </h1>

                <p className="text-gray-400 mt-3 text-lg">
                  Environmental Awareness Contributor
                </p>

                <div className="flex gap-4 mt-5 flex-wrap">

                  <div className="bg-emerald-400/10 text-emerald-400 px-4 py-2 rounded-xl text-sm">
                    AQI Monitor
                  </div>

                  <div className="bg-cyan-400/10 text-cyan-400 px-4 py-2 rounded-xl text-sm">
                    Eco Volunteer
                  </div>

                </div>

              </div>

            </div>

            {/* Environmental Score */}
            <div className="glass rounded-3xl p-7 text-center min-w-[220px]">

              <p className="text-gray-400">
                Environmental Score
              </p>

              <h1 className="text-7xl font-bold text-emerald-400 mt-4">
                87
              </h1>

              <p className="text-emerald-300 mt-3">
                Excellent
              </p>

            </div>

          </div>

          {/* Stats */}
          <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6 mt-8">

            {/* Card */}
            <div className="glass rounded-3xl p-7 hover-card float-card">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-gray-400">
                    AQI Reports
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    124
                  </h2>

                </div>

                <Leaf className="text-emerald-400" size={42} />

              </div>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-7 hover-card float-card">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-gray-400">
                    Exposure Alerts
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    18
                  </h2>

                </div>

                <Activity className="text-orange-400" size={42} />

              </div>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-7 hover-card float-card">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-gray-400">
                    Humidity Logs
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    64
                  </h2>

                </div>

                <Droplets className="text-cyan-400" size={42} />

              </div>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-7 hover-card float-card">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-gray-400">
                    Wind Analytics
                  </p>

                  <h2 className="text-5xl font-bold mt-4">
                    32
                  </h2>

                </div>

                <Wind className="text-white" size={42} />

              </div>

            </div>

          </div>

          {/* Activity */}
          <div className="grid lg:grid-cols-[2fr_1fr] grid-cols-1 gap-6 mt-8">

            {/* History */}
            <div className="glass rounded-3xl p-8 hover-card">

              <h2 className="text-3xl font-bold mb-8">
                Recent Activity
              </h2>

              <div className="space-y-5">

                <div className="bg-white/5 rounded-2xl p-5 flex items-center justify-between">

                  <div>

                    <h3 className="text-xl font-semibold">
                      AQI Report Submitted
                    </h3>

                    <p className="text-gray-400 mt-2">
                      Dhaka Industrial Zone
                    </p>

                  </div>

                  <span className="text-emerald-400">
                    Today
                  </span>

                </div>

                <div className="bg-white/5 rounded-2xl p-5 flex items-center justify-between">

                  <div>

                    <h3 className="text-xl font-semibold">
                      Flood Risk Checked
                    </h3>

                    <p className="text-gray-400 mt-2">
                      Chattogram Coast
                    </p>

                  </div>

                  <span className="text-cyan-400">
                    Yesterday
                  </span>

                </div>

                <div className="bg-white/5 rounded-2xl p-5 flex items-center justify-between">

                  <div>

                    <h3 className="text-xl font-semibold">
                      Community Event Joined
                    </h3>

                    <p className="text-gray-400 mt-2">
                      Green Dhaka Campaign
                    </p>

                  </div>

                  <span className="text-orange-400">
                    2 Days Ago
                  </span>

                </div>

              </div>

            </div>

            {/* Right */}
            <div className="glass rounded-3xl p-8 hover-card">

              <h2 className="text-3xl font-bold mb-6">
                Environmental Status
              </h2>

              <div className="space-y-5">

                <div className="bg-white/5 rounded-2xl p-5">

                  <p className="text-gray-400">
                    Current AQI Zone
                  </p>

                  <h3 className="text-3xl font-bold text-orange-400 mt-3">
                    Moderate
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-5">

                  <p className="text-gray-400">
                    Rain Probability
                  </p>

                  <h3 className="text-3xl font-bold text-cyan-400 mt-3">
                    15%
                  </h3>

                </div>

                <div className="bg-white/5 rounded-2xl p-5">

                  <p className="text-gray-400">
                    Wind Condition
                  </p>

                  <h3 className="text-3xl font-bold text-white mt-3">
                    Stable
                  </h3>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}