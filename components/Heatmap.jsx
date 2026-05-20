"use client";

import dynamic from "next/dynamic";

// Dynamically load leaflet components
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
);

const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
);

const CircleMarker = dynamic(
  () => import("react-leaflet").then((mod) => mod.CircleMarker),
  { ssr: false }
);

const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
);

const locations = [
  {
    name: "Dhaka",
    position: [23.8103, 90.4125],
    aqi: 142,
    color: "orange",
  },

  {
    name: "Chattogram",
    position: [22.3569, 91.7832],
    aqi: 96,
    color: "yellow",
  },

  {
    name: "Sylhet",
    position: [24.8949, 91.8687],
    aqi: 64,
    color: "green",
  },

  {
    name: "Rajshahi",
    position: [24.3745, 88.6042],
    aqi: 88,
    color: "yellow",
  },
];

export default function Heatmap() {

  return (
    <MapContainer
      center={[23.685, 90.3563]}
      zoom={7}
      scrollWheelZoom={true}
      className="w-full h-full rounded-3xl z-0 animate-pulse"
    >

      <TileLayer
        attribution='&copy; OpenStreetMap contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {locations.map((location, index) => (

        <CircleMarker
          key={index}
          center={location.position}
          radius={22}
          pathOptions={{
            color: location.color,
            fillColor: location.color,
            fillOpacity: 0.9,
          }}
        >

          <Popup>

            <div className="text-black">

              <h2 className="font-bold">
                {location.name}
              </h2>

              <p>
                AQI: {location.aqi}
              </p>

            </div>

          </Popup>

        </CircleMarker>

      ))}

    </MapContainer>
  );
}