import StatCard from "../components/StatCard.jsx";
import {
  clients,
  jobs,
  candidates,
  recruiters,
  submissions,
} from "../data/dummyData.js";

export default function Dashboard() {
  const openJobs = jobs.filter((j) => j.status === "Open").length;
  const closedJobs = jobs.filter((j) => j.status === "Closed").length;
  const onHoldJobs = jobs.filter((j) => j.status === "On Hold").length;

  return (
    <div
      className="min-h-screen p-2 animate-page"
      style={{ backgroundColor: "#F0F6FF" }} // soft blue tint
    >
      <div className="space-y-6">
        {/* Hero header */}
        <section className="bg-gradient-to-r from-dashboardBlue to-dashboardBlueLight rounded-2xl shadow-lg text-white p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white drop-shadow-md">
              Welcome to RMS
            </h1>
            <p className="text-sm sm:text-base text-white/95 mt-3 max-w-xl leading-relaxed drop-shadow">
              A centralized Recruitment Management System to track clients, jobs,
              candidates and submissions. This demo illustrates the end-to-end
              internal workflow.
            </p>
          </div>

          <div className="flex flex-col sm:items-end gap-2 text-[11px]">
            <div className="px-3 py-2 rounded-xl bg-white/10 border border-white/30">
              <p className="uppercase tracking-wide text-[10px] text-blue-100">
                Snapshot
              </p>
              <p className="font-semibold">
                {openJobs} open jobs · {submissions.length} submissions
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Clients"
            value={clients.length}
            subLabel="Active client relationships"
            accent="blue"
          />
          <StatCard
            label="Active Jobs"
            value={openJobs}
            subLabel={`${closedJobs} closed · ${onHoldJobs} on hold`}
            accent="cyan"
          />
          <StatCard
            label="Candidates in Pipeline"
            value={candidates.length}
            subLabel={`${submissions.length} submissions tracked`}
            accent="amber"
          />
          <StatCard
            label="Recruiters"
            value={recruiters.length}
            subLabel="Internal recruitment team"
            accent="purple"
          />
        </section>

        {/* Recent activity and notes */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent submissions */}
          <div className="bg-white rounded-2xl shadow border border-gray-200 p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-1">
              Recent Submissions
            </h4>
            <p className="text-[11px] text-gray-600 mb-3">
              Latest candidate activity across jobs.
            </p>
            <div className="overflow-x-auto text-xs">
              <table className="min-w-full">
                <thead>
                  <tr className="text-left text-gray-600 border-b">
                    <th className="pb-2 pr-4">Candidate</th>
                    <th className="pb-2 pr-4">Job</th>
                    <th className="pb-2 pr-4">Stage</th>
                    <th className="pb-2 pr-4">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.map((s) => {
                    const candidate = candidates.find(
                      (c) => c.id === s.candidateId
                    );
                    const job = jobs.find((j) => j.id === s.jobId);
                    return (
                      <tr key={s.id} className="border-b last:border-0">
                        <td className="py-2 pr-4 text-gray-900 font-semibold">
                          {candidate?.name}
                        </td>
                        <td className="py-2 pr-4 text-gray-700 text-xs">
                          {job?.title}
                        </td>
                        <td className="py-2 pr-4">
                          <span className="inline-flex px-2 py-0.5 rounded-full text-[10px] bg-blue-50 text-dashboardBlue font-semibold border border-dashboardBlue/30">
                            {s.stage}
                          </span>
                        </td>
                        <td className="py-2 pr-4 text-gray-600 text-[11px]">
                          {s.date}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Notes / Summary */}
          <div className="bg-white rounded-2xl shadow border border-gray-200 p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-1">
              Implementation Notes
            </h4>
            <p className="text-[11px] text-gray-700 leading-relaxed">
              The demo covers the main flow:
              <span className="font-semibold">
                {" "}
                Clients → Jobs → Candidates → Submissions → Reports.
              </span>{" "}
              In a production implementation, this UI can be connected to a
              backend (Node.js + PostgreSQL), authentication and role-based
              access can be added, and HR-specific rules like incentives,
              guarantee periods and SLAs can be configured.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
