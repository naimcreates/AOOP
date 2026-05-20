import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";
import PageBanner from "@/components/PageBanner";

export default function CommunityPage() {

  return (
    <div className="main-bg animated-bg min-h-screen flex">

      <Sidebar />

      <div className="flex-1">

        <Navbar />

        <div className="p-8 space-y-8">

          <PageBanner
            title="Community Activity"
            subtitle="Environmental awareness and local community actions."
          />

          <div className="grid lg:grid-cols-2 grid-cols-1 gap-6">

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Green Dhaka Campaign
              </h2>

              <p className="text-gray-400 mt-4">
                Tree plantation and environmental cleanup event.
              </p>

              <button className="mt-6 bg-emerald-400/10 text-emerald-400 px-5 py-3 rounded-2xl">

                Join Event

              </button>

            </div>

            <div className="glass rounded-3xl p-8 dashboard-card">

              <h2 className="text-3xl font-bold">
                Air Quality Volunteers
              </h2>

              <p className="text-gray-400 mt-4">
                Help monitor local pollution zones.
              </p>

              <button className="mt-6 bg-cyan-400/10 text-cyan-400 px-5 py-3 rounded-2xl">

                Participate

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}