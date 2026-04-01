import { useState } from "react";
import { candidates as initialCandidates } from "../data/dummyData.js";
import { showToast } from "../utils/toast.js";

export default function Candidates() {
  const [candidateList, setCandidateList] = useState(initialCandidates);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    skills: "",
  });

  const [fakeResumeFile, setFakeResumeFile] = useState(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFakeResumeFile(file.name);
      showToast(`Resume "${file.name}" added (demo only).`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      showToast("Enter name & email.");
      return;
    }

    const newCandidate = {
      id: candidateList.length + 1,
      ...form,
      fakeResumeFile,
    };

    setCandidateList([...candidateList, newCandidate]);
    showToast("Candidate added.");

    setForm({
      name: "",
      email: "",
      phone: "",
      location: "",
      skills: "",
    });
    setFakeResumeFile(null);
  };

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-1"
      style={{ backgroundColor: "#FFF8EC" }}
    >

      {/* Amber Accent */}
      <div className="h-2 bg-candidateAmber rounded-full"></div>

      {/* Form */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-candidateAmber mb-1">
          Add Candidate
        </h3>
        <p className="text-[11px] text-gray-600 mb-3">
          Add candidate profile & resume (simulated).
        </p>

        <form
          className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs"
          onSubmit={handleSubmit}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Candidate Name *"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email *"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            placeholder="Location"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <input
            name="skills"
            value={form.skills}
            onChange={handleChange}
            placeholder="Skills (comma separated)"
            className="rounded-lg border border-gray-300 px-3 py-2 md:col-span-2"
          />

          <div className="flex flex-col text-[11px]">
            <label className="text-gray-600">Resume (demo)</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          <div className="flex items-end">
            <button className="bg-candidateAmber text-white px-4 py-2 rounded-lg font-semibold shadow btn-press hover:bg-candidateAmberLight">
              Add Candidate
            </button>
          </div>
        </form>
      </section>

      {/* Table */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-candidateAmber mb-1">Candidates</h3>
        <p className="text-[11px] text-gray-600 mb-3">All stored profiles.</p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 pr-4">Name</th>
                <th className="pb-2 pr-4">Email</th>
                <th className="pb-2 pr-4">Phone</th>
                <th className="pb-2 pr-4">Location</th>
                <th className="pb-2 pr-4">Skills</th>
                <th className="pb-2 pr-4">Resume</th>
              </tr>
            </thead>
            <tbody>
              {candidateList.map((c) => (
                <tr key={c.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-semibold text-gray-900">{c.name}</td>
                  <td className="py-2 pr-4 text-gray-700">{c.email}</td>
                  <td className="py-2 pr-4 text-gray-700">{c.phone}</td>
                  <td className="py-2 pr-4 text-gray-600">{c.location}</td>
                  <td className="py-2 pr-4 text-gray-700">{c.skills}</td>
                  <td className="py-2 pr-4 text-[11px] text-gray-600">
                    {c.fakeResumeFile || "—"}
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
