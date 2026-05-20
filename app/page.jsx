import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

import AQICircle from "@/components/AQICircle";
import PollutionCard from "@/components/PollutionCard";
import WeatherDetails from "@/components/WeatherDetails";
import Heatmap from "@/components/Heatmap";
import AQIChart from "@/components/AQIChart";
import Particles from "@/components/Particles";

export default function HomePage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex relative overflow-hidden">

      {/* Particles */}
      <div className="absolute inset-0 z-0">
        <Particles />
      </div>

      {/* Sidebar */}
      <div className="relative z-10">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 relative z-10">

        {/* Navbar */}
        <Navbar />

        {/* Dashboard */}
        <div className="p-8">

          {/* Top Grid */}
          <div className="grid lg:grid-cols-[2fr_1fr] grid-cols-1 gap-6">

            {/* AQI */}
            <AQICircle />

            {/* Pollution */}
            <PollutionCard />

          </div>

          {/* Weather Details */}
          <WeatherDetails />

          {/* Small Cards */}
          <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6 mt-8">

            {/* Card */}
            <div className="glass rounded-3xl p-6 hover-card float-card dashboard-card real-float">

              <p className="text-gray-400">
                Air Quality
              </p>

              <h2 className="text-4xl font-bold mt-4">
                Moderate
              </h2>

              <p className="text-orange-400 mt-2">
                AQI 142
              </p>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-6 hover-card float-card dashboard-card real-float">

              <p className="text-gray-400">
                Flood Risk
              </p>

              <h2 className="text-4xl font-bold mt-4">
                Low
              </h2>

              <p className="text-emerald-400 mt-2">
                No warnings
              </p>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-6 hover-card float-card dashboard-card real-float">

              <p className="text-gray-400">
                Weather Summary
              </p>

              <h2 className="text-4xl font-bold mt-4">
                Humid
              </h2>

              <p className="text-cyan-400 mt-2">
                82% humidity
              </p>

            </div>

            {/* Card */}
            <div className="glass rounded-3xl p-6 hover-card float-card dashboard-card real-float">

              <p className="text-gray-400">
                Exposure Score
              </p>

              <h2 className="text-4xl font-bold mt-4">
                High
              </h2>

              <p className="text-red-400 mt-2">
                64/100
              </p>

            </div>

          </div>

          {/* Bottom Grid */}
          <div className="grid lg:grid-cols-[2fr_1fr] grid-cols-1 gap-6 mt-8">

            {/* Left Side */}
            <div className="space-y-6">

              {/* Heatmap */}
              <div className="glass rounded-3xl p-7 h-[500px] hover-card dashboard-card">

                {/* Header */}
                <div className="flex items-center justify-between mb-5">

                  <h2 className="text-3xl font-bold">
                    Pollution Heatmap
                  </h2>

                  <div className="flex gap-3">

                    <button className="bg-emerald-400/10 text-emerald-400 px-5 py-2 rounded-xl hover:bg-emerald-400/20 transition">

                      AQI Heatmap

                    </button>

                    <button className="bg-white/5 px-5 py-2 rounded-xl hover:bg-white/10 transition">

                      Flood Risk

                    </button>

                  </div>

                </div>

                {/* Map */}
                <div className="w-full h-[400px] rounded-3xl overflow-hidden">

                  <Heatmap />

                </div>

              </div>

              {/* Chart */}
              <div className="dashboard-card">
                <AQIChart />
              </div>

            </div>

            {/* Right Side */}
            <div className="glass rounded-3xl p-7 hover-card dashboard-card">

              <h2 className="text-3xl font-bold mb-6">
                Local Eco Headlines
              </h2>

              <div className="space-y-5">

                {/* News */}
                <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition">

                  <p className="text-xl font-semibold">
                    Dhaka Air Quality expected to dip
                  </p>

                  <p className="text-gray-400 mt-3">
                    AQI trends rising near industrial zones.
                  </p>

                </div>

                {/* News */}
                <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition">

                  <p className="text-xl font-semibold">
                    New EV routes announced
                  </p>

                  <p className="text-gray-400 mt-3">
                    City pollution control project launched.
                  </p>

                </div>

                {/* News */}
                <div className="bg-white/5 rounded-2xl p-5 hover:bg-white/10 transition">

                  <p className="text-xl font-semibold">
                    Volunteers planting trees
                  </p>

                  <p className="text-gray-400 mt-3">
                    Community green movement expanding rapidly.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}