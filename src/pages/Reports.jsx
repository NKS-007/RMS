import { jobs, submissions, recruiters, clients } from "../data/dummyData.js";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import { showToast } from "../utils/toast.js";

const STATUS_COLORS = ["#0D9488", "#6b7280", "#F59E0B"];

export default function Reports() {
  // Basic status aggregates
  const statusCounts = {
    Open: jobs.filter((j) => j.status === "Open").length,
    Closed: jobs.filter((j) => j.status === "Closed").length,
    "On Hold": jobs.filter((j) => j.status === "On Hold").length,
  };

  const pieData = [
    { name: "Open", value: statusCounts.Open },
    { name: "Closed", value: statusCounts.Closed },
    { name: "On Hold", value: statusCounts["On Hold"] },
  ];

  const barData = jobs.map((j) => ({
    name: j.title,
    status: j.status,
    value:
      j.status === "Open"
        ? 3
        : j.status === "Closed"
        ? 2
        : 1,
  }));

  // Fake daily KPIs (for demo)
  const dailyKpis = [
    { label: "Submissions Today", value: 12, note: "Pipeline movement" },
    { label: "Shortlisted Today", value: 4, note: "From assessments" },
    { label: "Interviews Scheduled", value: 6, note: "Upcoming rounds" },
    { label: "Offers Rolled Out", value: 2, note: "Awaiting acceptance" },
  ];

  const funnel = {
    submissions: 120,
    shortlisted: 45,
    interviews: 25,
    offers: 10,
    joined: 7,
  };

  const recruiterPerformance = recruiters.map((r, index) => ({
    name: r.name,
    submissions: 15 - index * 2,
    shortlisted: 6 - index,
    closures: 2 - (index > 1 ? 1 : 0),
  }));

  const slaData = [
    {
      job: "Senior Java Developer",
      pendingProfiles: 5,
      daysOpen: 25,
      slaBreached: true,
    },
    {
      job: "Cloud Architect",
      pendingProfiles: 2,
      daysOpen: 10,
      slaBreached: false,
    },
    {
      job: "Data Engineer",
      pendingProfiles: 3,
      daysOpen: 18,
      slaBreached: false,
    },
  ];

  const clientActivity = clients.slice(0, 4).map((c, index) => ({
    client: c.name,
    openJobs: index + 1,
    submissionsThisWeek: 8 - index * 2,
    closuresThisMonth: index % 2 === 0 ? 1 : 0,
  }));

  const handleExport = (type) => {
    showToast(`${type} export triggered (demo only).`);
  };

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-2"
      style={{ backgroundColor: "#ECFFFE" }} // soft teal tint
    >
      <div className="h-2 bg-reportTeal rounded-full"></div>

      {/* Header + Export */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h3 className="text-sm font-bold text-reportTeal">
            Executive Recruitment Report
          </h3>
          <p className="text-[11px] text-gray-600">
            High-level snapshot of recruitment health, activity and bottlenecks.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => handleExport("Excel")}
            className="btn-press px-3 py-1.5 text-xs bg-reportTeal text-white rounded-md hover:bg-reportTealLight"
          >
            Export Excel
          </button>
          <button
            onClick={() => handleExport("PDF")}
            className="btn-press px-3 py-1.5 text-xs bg-reportTeal text-white rounded-md hover:bg-reportTealLight"
          >
            Export PDF
          </button>
        </div>
      </section>

      {/* DAILY KPIs */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h4 className="text-sm font-bold text-reportTeal mb-3">
          Daily Operational KPIs
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {dailyKpis.map((kpi) => (
            <div
              key={kpi.label}
              className="border border-teal-100 rounded-xl p-3 bg-teal-50/60"
            >
              <p className="text-[11px] font-semibold text-gray-700">
                {kpi.label}
              </p>
              <p className="text-xl font-bold text-gray-900 mt-1">
                {kpi.value}
              </p>
              <p className="text-[11px] text-gray-600 mt-1">{kpi.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Charts row */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pie Chart */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            Job Status Distribution
          </h4>

          <div className="h-64">
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={85}
                  label
                >
                  {pieData.map((entry, i) => (
                    <Cell key={entry.name} fill={STATUS_COLORS[i]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            Jobs by Status (Activity Score)
          </h4>

          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={barData}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="value">
                  {barData.map((entry, index) => {
                    const color =
                      entry.status === "Open"
                        ? STATUS_COLORS[0]
                        : entry.status === "Closed"
                        ? STATUS_COLORS[1]
                        : STATUS_COLORS[2];
                    return <Cell key={index} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Funnel + Recruiter Performance */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Funnel */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            Recruitment Funnel Overview
          </h4>
          <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
            <div>
              <p className="font-semibold text-gray-700">Submissions</p>
              <p className="text-lg font-bold text-gray-900">
                {funnel.submissions}
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Shortlisted</p>
              <p className="text-lg font-bold text-gray-900">
                {funnel.shortlisted}
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Interviews</p>
              <p className="text-lg font-bold text-gray-900">
                {funnel.interviews}
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Offers</p>
              <p className="text-lg font-bold text-gray-900">
                {funnel.offers}
              </p>
            </div>
            <div>
              <p className="font-semibold text-gray-700">Joinees</p>
              <p className="text-lg font-bold text-gray-900">
                {funnel.joined}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-gray-600 mt-3">
            Approx. conversion:{" "}
            <span className="font-semibold">
              {Math.round((funnel.joined / funnel.submissions) * 100)}%
            </span>{" "}
            from submission to joining.
          </p>
        </div>

        {/* Recruiter performance */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            Recruiter Performance (Month-to-Date)
          </h4>
          <div className="overflow-x-auto text-xs">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <th className="pb-2 pr-4">Recruiter</th>
                  <th className="pb-2 pr-4">Submissions</th>
                  <th className="pb-2 pr-4">Shortlisted</th>
                  <th className="pb-2 pr-4">Closures</th>
                </tr>
              </thead>
              <tbody>
                {recruiterPerformance.map((r) => (
                  <tr key={r.name} className="border-b last:border-0">
                    <td className="py-2 pr-4 font-semibold text-gray-900">
                      {r.name}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {r.submissions}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {r.shortlisted}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {r.closures}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* SLA + Client Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* SLA */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            SLA & Aging (Jobs Requiring Attention)
          </h4>
          <div className="overflow-x-auto text-xs">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <th className="pb-2 pr-4">Job</th>
                  <th className="pb-2 pr-4">Pending Profiles</th>
                  <th className="pb-2 pr-4">Days Open</th>
                  <th className="pb-2 pr-4">SLA</th>
                </tr>
              </thead>
              <tbody>
                {slaData.map((row) => (
                  <tr key={row.job} className="border-b last:border-0">
                    <td className="py-2 pr-4 font-semibold text-gray-900">
                      {row.job}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {row.pendingProfiles}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {row.daysOpen}
                    </td>
                    <td className="py-2 pr-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] border ${
                          row.slaBreached
                            ? "bg-red-50 text-red-700 border-red-300"
                            : "bg-emerald-50 text-emerald-700 border-emerald-300"
                        }`}
                      >
                        {row.slaBreached ? "Breached" : "Within SLA"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Client activity */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow p-4">
          <h4 className="text-sm font-bold text-reportTeal mb-3">
            Client Activity Summary
          </h4>
          <div className="overflow-x-auto text-xs">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-gray-600 border-b">
                  <th className="pb-2 pr-4">Client</th>
                  <th className="pb-2 pr-4">Open Jobs</th>
                  <th className="pb-2 pr-4">Submissions (Week)</th>
                  <th className="pb-2 pr-4">Closures (Month)</th>
                </tr>
              </thead>
              <tbody>
                {clientActivity.map((row) => (
                  <tr key={row.client} className="border-b last:border-0">
                    <td className="py-2 pr-4 font-semibold text-gray-900">
                      {row.client}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {row.openJobs}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {row.submissionsThisWeek}
                    </td>
                    <td className="py-2 pr-4 text-gray-700">
                      {row.closuresThisMonth}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-gray-600 mt-3">
            This section highlights which clients are driving the most activity
            and where additional focus may be required to close open positions.
          </p>
        </div>
      </section>
    </div>
  );
}
