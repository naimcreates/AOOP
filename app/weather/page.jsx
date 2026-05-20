import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";

export default function WeatherPage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-8">

          <PageBanner
            title="Weather Intelligence"
            subtitle="Monitor real-time weather conditions and environmental climate data."
          />

          {/* Weather Grid */}
          <div className="grid xl:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-6">

            <div className="glass rounded-3xl p-7 dashboard-card">

              <p className="text-gray-400">
                Temperature
              </p>

              <h1 className="text-6xl font-bold text-emerald-400 mt-5">
                32°C
              </h1>

            </div>

            <div className="glass rounded-3xl p-7 dashboard-card">

              <p className="text-gray-400">
                Humidity
              </p>

              <h1 className="text-6xl font-bold text-cyan-400 mt-5">
                74%
              </h1>

            </div>

            <div className="glass rounded-3xl p-7 dashboard-card">

              <p className="text-gray-400">
                Wind Speed
              </p>

              <h1 className="text-6xl font-bold text-white mt-5">
                12 km/h
              </h1>

            </div>

            <div className="glass rounded-3xl p-7 dashboard-card">

              <p className="text-gray-400">
                Rain Probability
              </p>

              <h1 className="text-6xl font-bold text-blue-400 mt-5">
                15%
              </h1>

            </div>

          </div>

          {/* Forecast */}
          <div className="glass rounded-3xl p-8 dashboard-card">

            <h2 className="text-3xl font-bold mb-8">
              Weekly Forecast
            </h2>

            <div className="grid lg:grid-cols-7 md:grid-cols-4 grid-cols-2 gap-5">

              {[
                "Mon",
                "Tue",
                "Wed",
                "Thu",
                "Fri",
                "Sat",
                "Sun",
              ].map((day, index) => (

                <div
                  key={index}
                  className="bg-white/5 rounded-2xl p-5 text-center"
                >

                  <p className="text-gray-400">
                    {day}
                  </p>

                  <h3 className="text-3xl font-bold mt-4 text-emerald-400">
                    30°
                  </h3>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}