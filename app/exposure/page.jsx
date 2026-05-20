import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";

export default function ExposurePage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-8">

          <PageBanner
            title="Exposure Analytics"
            subtitle="Analyze pollution exposure and environmental health risks."
          />

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-6">

            <div className="glass rounded-3xl p-8 dashboard-card">

              <p className="text-gray-400">
                Daily Exposure
              </p>

              <h1 className="text-6xl font-bold text-orange-400 mt-5">
                High
              </h1>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <p className="text-gray-400">
                Safe Time Outside
              </p>

              <h1 className="text-6xl font-bold text-emerald-400 mt-5">
                3h
              </h1>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <p className="text-gray-400">
                Health Risk
              </p>

              <h1 className="text-6xl font-bold text-red-400 mt-5">
                64%
              </h1>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}