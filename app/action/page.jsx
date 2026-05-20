import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";

export default function ActionPage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-8">

          <PageBanner
            title="Environmental Actions"
            subtitle="Take sustainable actions and improve environmental awareness."
          />

          <div className="grid lg:grid-cols-3 grid-cols-1 gap-6">

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Reduce Plastic
              </h2>

              <p className="text-gray-400 mt-4">
                Minimize single-use plastic consumption.
              </p>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Use Public Transport
              </h2>

              <p className="text-gray-400 mt-4">
                Reduce carbon emissions daily.
              </p>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Save Water
              </h2>

              <p className="text-gray-400 mt-4">
                Prevent unnecessary water waste.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}