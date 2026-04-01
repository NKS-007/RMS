import { useState } from "react";
import { recruiters as initialRecruiters } from "../data/dummyData.js";
import { showToast } from "../utils/toast.js";

export default function Recruiters() {
  const [recruiterList, setRecruiterList] = useState(initialRecruiters);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    incentiveEligible: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({
      ...f,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      showToast("Enter name & email.");
      return;
    }

    const newRecruiter = {
      id: recruiterList.length + 1,
      ...form,
    };

    setRecruiterList([...recruiterList, newRecruiter]);
    showToast("Recruiter added.");

    setForm({
      name: "",
      email: "",
      phone: "",
      incentiveEligible: true,
    });
  };

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-1"
      style={{ backgroundColor: "#F7F0FF" }}
    >

      {/* Purple bar */}
      <div className="h-2 bg-recruiterPurple rounded-full"></div>

      {/* Form */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-recruiterPurple mb-1">Add Recruiter</h3>
        <p className="text-[11px] text-gray-600 mb-3">
          Internal recruitment staff details.
        </p>

        <form
          className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs"
          onSubmit={handleSubmit}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Recruiter Name *"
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

          <label className="inline-flex items-center text-xs text-gray-700">
            <input
              type="checkbox"
              name="incentiveEligible"
              checked={form.incentiveEligible}
              onChange={handleChange}
              className="mr-2"
            />
            Incentive Eligible
          </label>

          <div className="md:col-span-4 flex justify-end">
            <button className="bg-recruiterPurple text-white px-4 py-2 rounded-lg font-semibold shadow btn-press hover:bg-recruiterPurpleLight">
              Add Recruiter
            </button>
          </div>
        </form>
      </section>

      {/* Table */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-recruiterPurple mb-1">
          Recruiters List
        </h3>
        <p className="text-[11px] text-gray-600 mb-3">All recruiters.</p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 pr-4">Name</th>
                <th className="pb-2 pr-4">Email</th>
                <th className="pb-2 pr-4">Phone</th>
                <th className="pb-2 pr-4">Incentive</th>
              </tr>
            </thead>
            <tbody>
              {recruiterList.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-semibold text-gray-900">{r.name}</td>
                  <td className="py-2 pr-4 text-gray-700">{r.email}</td>
                  <td className="py-2 pr-4 text-gray-700">{r.phone}</td>
                  <td className="py-2 pr-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] border ${
                        r.incentiveEligible
                          ? "bg-green-50 text-green-700 border-green-300"
                          : "bg-gray-200 text-gray-700 border-gray-400"
                      }`}
                    >
                      {r.incentiveEligible ? "Eligible" : "Not Eligible"}
                    </span>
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
