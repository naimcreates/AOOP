export default function WeatherCard({
  title,
  value,
  subtitle,
  color,
}) {

  return (
    <div className="glass rounded-3xl p-6 hover-card">

      <p className="text-gray-400 text-sm mb-4">
        {title}
      </p>

      <h1 className={`text-5xl font-bold ${color}`}>
        {value}
      </h1>

      <p className="text-gray-300 mt-4">
        {subtitle}
      </p>
    </div>
  );
}