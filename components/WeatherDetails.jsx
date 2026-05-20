"use client";

import { motion } from "framer-motion";
import useWeatherStore from "@/lib/store";
import { useEffect, useState } from "react";
export default function WeatherDetails() {

  const { activeWeather } = useWeatherStore();
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);
  const weatherInfo = {

    temperature: {
      title: "Temperature Overview",
      value: "32°C",
      description:
        "Feels warm and humid across Dhaka city today.",
    },

    humidity: {
      title: "Humidity Overview",
      value: "74%",
      description:
        "Humidity levels are high due to incoming rainfall.",
    },

    wind: {
      title: "Wind Overview",
      value: "12 km/h",
      description:
        "Light south-western winds moving across the city.",
    },

    rain: {
      title: "Rain Forecast",
      value: "15%",
      description:
        "Low chance of rain during evening hours.",
    },

  };

  const current = weatherInfo[activeWeather];

  return (
    <motion.div
      key={activeWeather}
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="glass rounded-3xl p-7 mt-8 hover-card"
    >

      {/* Header */}
      <div className="flex items-center justify-between lg:pl-0 pl-20">

        <div>

          <h2 className="text-3xl font-bold">
            {current.title}
          </h2>

          <p className="text-gray-400 mt-3">
            {current.description}
          </p>

        </div>

        <h1 className="text-6xl font-bold text-emerald-400">
          {current.value}
        </h1>

      </div>

      {/* Weather Animation */}
      <div className="mt-10 relative overflow-hidden rounded-3xl bg-black/20 p-6 h-[180px]">

        {/* Rain */}
        {mounted && activeWeather === "rain" && (

          <div className="absolute inset-0 overflow-hidden">

            {[...Array(40)].map((_, index) => (

              <div
                key={index}
                className="rain-drop absolute w-[2px] h-[30px] bg-cyan-300/50"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDuration: `${0.5 + Math.random()}s`,
                  animationDelay: `${Math.random()}s`,
                }}
              />

            ))}

          </div>
        )}

        {/* Wind */}
        {activeWeather === "wind" && (

          <div className="absolute inset-0 flex items-center">

            <div className="w-full flex flex-col gap-6">

              {[...Array(5)].map((_, index) => (

                <div
                  key={index}
                  className="h-[2px] bg-white/30 rounded-full animate-pulse"
                  style={{
                    width: `${50 + index * 10}%`,
                  }}
                />

              ))}

            </div>

          </div>
        )}

        {/* Temperature */}
        {activeWeather === "temperature" && (

          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400/20 via-yellow-300/10 to-orange-400/20 animate-pulse"></div>

        )}

        {/* Humidity */}
        {mounted && activeWeather === "humidity" && (

          <div className="absolute inset-0">

            {[...Array(12)].map((_, index) => (

              <div
                key={index}
                className="absolute w-16 h-16 bg-cyan-200/10 rounded-full blur-2xl animate-pulse"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                }}
              />

            ))}

          </div>
        )}

        {/* Timeline */}
        <div className="absolute bottom-6 left-6 right-6">

          <div className="justify-between lg:pl-0 pl-20 text-sm text-gray-400 mb-4">

            <span>Now</span>
            <span>3 PM</span>
            <span>6 PM</span>
            <span>9 PM</span>
            <span>12 AM</span>

          </div>

          <div className="h-[12px] rounded-full bg-white/5 overflow-hidden">

            <div className="h-full w-[65%] bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full"></div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}