"use client";

import useWeatherStore from "@/lib/store";

export default function AQICircle() {

  const {
    activeWeather,
    setActiveWeather,
  } = useWeatherStore();

  const weatherCards = [
    {
      title: "temperature",
      label: "TEMPERATURE",
      value: "32°C",
      color: "text-emerald-400",
    },
    {
      title: "humidity",
      label: "HUMIDITY",
      value: "74%",
      color: "text-cyan-400",
    },
    {
      title: "wind",
      label: "WIND SPEED",
      value: "12 km/h",
      color: "text-white",
    },
    {
      title: "rain",
      label: "RAIN CHANCE",
      value: "15%",
      color: "text-blue-400",
    },
  ];

  return (
    <div className="glass rounded-3xl float-card glow-pulse breathe">

     <div className="flex lg:flex-row flex-col gap-8">

        {/* AQI Circle */}
        <div className="relative w-[220px] h-[220px] flex items-center justify-center">

          <div className="absolute w-full h-full rounded-full border-[14px] border-orange-500/20"></div>

          <div className="absolute w-full h-full rounded-full border-[14px] border-transparent border-t-orange-400 border-l-orange-400 rotate-[230deg]"></div>

          <div className="text-center z-10">

            <h1 className="text-6xl font-bold text-orange-400 animate-pulse">
              142
            </h1>

            <p className="text-orange-300 text-xl mt-2">
              Unhealthy
            </p>

            <p className="text-gray-400 mt-2">
              DHAKA AQI
            </p>

          </div>
        </div>

        {/* Weather Cards */}
        <div className="grid grid-cols-2 gap-4 flex-1">

          {weatherCards.map((item, index) => (

            <button
              key={index}
              onClick={() => setActiveWeather(item.title)}
              className={`glass rounded-2xl p-5 text-left transition-all duration-300

              ${
                activeWeather === item.title
                ?
                "active-menu scale-[1.02]"
                :
                "hover:bg-white/5"
              }
              `}
            >

              <p className="text-gray-400 text-sm">
                {item.label}
              </p>

              <h2 className={`text-3xl font-bold mt-2 ${item.color}`}>
                {item.value}
              </h2>

            </button>
          ))}

        </div>
      </div>

    </div>
  );
}