export default function PageBanner({
  title,
  subtitle,
}) {

  return (
    <div className="glass rounded-[40px] p-8 hover-card dashboard-card">

      <h1 className="text-5xl font-bold">
        {title}
      </h1>

      <p className="text-gray-400 mt-4 text-lg">
        {subtitle}
      </p>

    </div>
  );
}