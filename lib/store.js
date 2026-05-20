import { create } from "zustand";

const useWeatherStore = create((set) => ({

  activeWeather: "temperature",

  setActiveWeather: (value) =>
    set({
      activeWeather: value,
    }),

}));

export default useWeatherStore;