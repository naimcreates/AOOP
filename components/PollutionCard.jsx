export default function PollutionCard() {

  return (
    <div className="glass rounded-3xl p-7 hover-card h-full">

      <h2 className="text-3xl font-bold mb-6">
        Primary: PM 2.5
      </h2>

      <h1 className="text-6xl font-bold text-orange-400">
        68.4
      </h1>

      <p className="text-gray-400 mt-3">
        Main pollutant in Dhaka today.
      </p>

      {/* Pollutants */}
      <div className="grid grid-cols-2 gap-5 mt-8">

        <div>
          <p className="text-gray-400 text-sm">
            PM10
          </p>

          <h3 className="text-2xl font-bold text-yellow-400">
            112
          </h3>
        </div>

        <div>
          <p className="text-gray-400 text-sm">
            NO2
          </p>

          <h3 className="text-2xl font-bold text-green-400">
            38.4
          </h3>
        </div>

        <div>
          <p className="text-gray-400 text-sm">
            SO2
          </p>

          <h3 className="text-2xl font-bold text-cyan-400">
            12.1
          </h3>
        </div>

        <div>
          <p className="text-gray-400 text-sm">
            O3
          </p>

          <h3 className="text-2xl font-bold text-orange-300">
            45.8
          </h3>
        </div>

      </div>

      <button className="mt-10 bg-emerald-400/10 text-emerald-400 px-5 py-3 rounded-2xl hover:bg-emerald-400/20 transition">

        Health Recommendations →
      </button>
    </div>
  );
}