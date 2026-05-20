import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";

export default function EducationPage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-8">

          <PageBanner
            title="Environmental Education"
            subtitle="Learn about AQI, pollution, climate, and sustainability."
          />

          <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                What is AQI?
              </h2>

              <p className="text-gray-400 mt-5">
                AQI measures how polluted the air currently is.
              </p>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Climate Awareness
              </h2>

              <p className="text-gray-400 mt-5">
                Climate change impacts environmental balance globally.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}