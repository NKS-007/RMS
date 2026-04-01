import { useState } from "react";
import { jobs as initialJobs, clients } from "../data/dummyData.js";
import { showToast } from "../utils/toast.js";

export default function Jobs() {
  const [jobList, setJobList] = useState(initialJobs);
  const [form, setForm] = useState({
    title: "",
    clientId: "",
    location: "",
    status: "Open",
  });

  const [fakeJDFile, setFakeJDFile] = useState(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFakeJDFile(file.name);
      showToast(`JD "${file.name}" added (demo only).`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title || !form.clientId) {
      showToast("Enter title & client.");
      return;
    }

    const newJob = {
      id: jobList.length + 1,
      ...form,
      clientId: Number(form.clientId),
      fakeJDFile,
    };

    setJobList([...jobList, newJob]);
    showToast("Job added.");

    setForm({ title: "", clientId: "", location: "", status: "Open" });
    setFakeJDFile(null);
  };

  const getClientName = (id) =>
    clients.find((c) => c.id === id)?.name || "Unknown";

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-2"
      style={{ backgroundColor: "#F0FBFF" }} // soft cyan tint
    >
      {/* Cyan bar */}
      <div className="h-2 bg-jobCyan rounded-full"></div>

      {/* Form */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-jobCyan mb-1">Add Job</h3>
        <p className="text-[11px] text-gray-600 mb-3">Create job openings.</p>

        <form
          className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs"
          onSubmit={handleSubmit}
        >
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Job Title *"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
          <select
            name="clientId"
            value={form.clientId}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="">Select Client *</option>
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option>Open</option>
            <option>Closed</option>
            <option>On Hold</option>
          </select>

          <div className="flex flex-col text-[11px]">
            <label className="text-gray-600">JD File (demo)</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          <div className="flex items-end">
            <button className="bg-jobCyan text-white px-4 py-2 rounded-lg font-semibold shadow btn-press hover:bg-jobCyanLight">
              Add Job
            </button>
          </div>
        </form>
      </section>

      {/* Table */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-jobCyan mb-1">Job List</h3>
        <p className="text-[11px] text-gray-600 mb-3">All job openings.</p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 pr-4">Title</th>
                <th className="pb-2 pr-4">Client</th>
                <th className="pb-2 pr-4">Location</th>
                <th className="pb-2 pr-4">Status</th>
                <th className="pb-2 pr-4">JD</th>
              </tr>
            </thead>
            <tbody>
              {jobList.map((j) => (
                <tr key={j.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-semibold text-gray-900">
                    {j.title}
                  </td>
                  <td className="py-2 pr-4 text-gray-700">
                    {getClientName(j.clientId)}
                  </td>
                  <td className="py-2 pr-4 text-gray-600">{j.location}</td>
                  <td className="py-2 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] border ${
                        j.status === "Open"
                          ? "bg-green-50 text-green-700 border-green-300"
                          : j.status === "Closed"
                          ? "bg-gray-200 text-gray-700 border-gray-400"
                          : "bg-yellow-50 text-yellow-700 border-yellow-300"
                      }`}
                    >
                      {j.status}
                    </span>
                  </td>
                  <td className="py-2 pr-4 text-[11px] text-gray-600">
                    {j.fakeJDFile || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
