import { useState } from "react";
import {
  submissions as initialSubmissions,
  jobs,
  candidates,
  recruiters,
  jobStages,
} from "../data/dummyData.js";
import { showToast } from "../utils/toast.js";

export default function Submissions() {
  const [submissionList, setSubmissionList] = useState(initialSubmissions);

  const [form, setForm] = useState({
    candidateId: "",
    jobId: "",
    recruiterId: "",
    stage: "Submitted",
    date: "",
  });

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.candidateId || !form.jobId || !form.recruiterId) {
      showToast("Fill all required fields.");
      return;
    }

    const newSubmission = {
      id: submissionList.length + 1,
      ...form,
      candidateId: Number(form.candidateId),
      jobId: Number(form.jobId),
      recruiterId: Number(form.recruiterId),
    };

    setSubmissionList([...submissionList, newSubmission]);
    showToast("Submission added.");

    setForm({
      candidateId: "",
      jobId: "",
      recruiterId: "",
      stage: "Submitted",
      date: "",
    });
  };

  const getCandidateName = (id) =>
    candidates.find((c) => c.id === id)?.name || "Unknown";

  const getJobTitle = (id) =>
    jobs.find((j) => j.id === id)?.title || "Unknown";

  const getRecruiterName = (id) =>
    recruiters.find((r) => r.id === id)?.name || "Unknown";

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-1"
      style={{ backgroundColor: "#FFF0F6" }}
    >

      <div className="h-2 bg-submissionPink rounded-full"></div>

      {/* Form */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-submissionPink mb-1">
          Add Submission
        </h3>
        <p className="text-[11px] text-gray-600 mb-3">
          Track candidate movement across jobs.
        </p>

        <form
          className="grid grid-cols-1 md:grid-cols-5 gap-3 text-xs"
          onSubmit={handleSubmit}
        >
          <select
            name="candidateId"
            value={form.candidateId}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="">Candidate *</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>

          <select
            name="jobId"
            value={form.jobId}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="">Job *</option>
            {jobs.map((j) => (
              <option key={j.id} value={j.id}>{j.title}</option>
            ))}
          </select>

          <select
            name="recruiterId"
            value={form.recruiterId}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            <option value="">Recruiter *</option>
            {recruiters.map((r) => (
              <option key={r.id} value={r.id}>{r.name}</option>
            ))}
          </select>

          <select
            name="stage"
            value={form.stage}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          >
            {jobStages.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <div className="md:col-span-5 flex justify-end">
            <button className="bg-submissionPink text-white px-4 py-2 rounded-lg font-semibold shadow btn-press hover:bg-submissionPinkLight">
              Add Submission
            </button>
          </div>
        </form>
      </section>

      {/* Table */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-submissionPink mb-1">
          Submission Records
        </h3>
        <p className="text-[11px] text-gray-600 mb-3">Complete submission list.</p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 pr-4">Candidate</th>
                <th className="pb-2 pr-4">Job</th>
                <th className="pb-2 pr-4">Recruiter</th>
                <th className="pb-2 pr-4">Stage</th>
                <th className="pb-2 pr-4">Date</th>
              </tr>
            </thead>

            <tbody>
              {submissionList.map((s) => (
                <tr key={s.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-semibold text-gray-900">
                    {getCandidateName(s.candidateId)}
                  </td>

                  <td className="py-2 pr-4 text-gray-700">
                    {getJobTitle(s.jobId)}
                  </td>

                  <td className="py-2 pr-4 text-gray-700">
                    {getRecruiterName(s.recruiterId)}
                  </td>

                  <td className="py-2 pr-4">
                    <span className="px-2 py-0.5 rounded-full text-[10px] bg-pink-50 text-submissionPink border border-submissionPinkLight">
                      {s.stage}
                    </span>
                  </td>

                  <td className="py-2 pr-4 text-gray-600 text-[11px]">
                    {s.date || "—"}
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
