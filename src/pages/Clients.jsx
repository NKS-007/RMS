import { useState } from "react";
import { clients as initialClients } from "../data/dummyData.js";
import { showToast } from "../utils/toast.js";

export default function Clients() {
  const [clientList, setClientList] = useState(initialClients);
  const [form, setForm] = useState({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    agreementStart: "",
    agreementEnd: "",
  });

  const [fakeAgreementFile, setFakeAgreementFile] = useState(null);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFakeAgreementFile(file.name);
      showToast(`Agreement "${file.name}" added (demo only).`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.contactPerson) {
      showToast("Enter client name & contact person.");
      return;
    }

    const newClient = {
      id: clientList.length + 1,
      ...form,
      fakeAgreementFile,
      renewalTerms: "Annual",
    };

    setClientList((prev) => [...prev, newClient]);
    showToast("Client added.");
    setForm({
      name: "",
      contactPerson: "",
      email: "",
      phone: "",
      agreementStart: "",
      agreementEnd: "",
    });
    setFakeAgreementFile(null);
  };

  return (
    <div
      className="space-y-6 animate-page min-h-screen p-2"
      style={{ backgroundColor: "#F1FFF5" }} // soft green tint
    >
      {/* Green Header Accent */}
      <div className="h-2 bg-clientGreen rounded-full"></div>

      {/* Form */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-clientGreen mb-1">Add Client</h3>
        <p className="text-[11px] text-gray-600 mb-3">
          Store client information and agreement details.
        </p>

        <form
          className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs"
          onSubmit={handleSubmit}
        >
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Client Name *"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
          <input
            name="contactPerson"
            value={form.contactPerson}
            onChange={handleChange}
            placeholder="Contact Person *"
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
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
            type="date"
            name="agreementStart"
            value={form.agreementStart}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          />
          <input
            type="date"
            name="agreementEnd"
            value={form.agreementEnd}
            onChange={handleChange}
            className="rounded-lg border border-gray-300 px-3 py-2"
          />

          <div className="flex flex-col text-[11px]">
            <label className="text-gray-600">Agreement File (demo)</label>
            <input type="file" onChange={handleFileChange} />
          </div>

          <div className="flex items-end">
            <button className="bg-clientGreen text-white px-4 py-2 rounded-lg text-xs font-semibold shadow hover:bg-clientGreenLight btn-press">
              Add Client
            </button>
          </div>
        </form>
      </section>

      {/* Table */}
      <section className="bg-white border border-gray-200 rounded-2xl shadow p-4">
        <h3 className="text-sm font-bold text-clientGreen mb-1">Clients List</h3>
        <p className="text-[11px] text-gray-600 mb-3">All registered clients.</p>

        <div className="overflow-x-auto text-xs">
          <table className="min-w-full">
            <thead>
              <tr className="text-left text-gray-600 border-b">
                <th className="pb-2 pr-4">Client</th>
                <th className="pb-2 pr-4">Contact</th>
                <th className="pb-2 pr-4">Email</th>
                <th className="pb-2 pr-4">Phone</th>
                <th className="pb-2 pr-4">Agreement</th>
              </tr>
            </thead>
            <tbody>
              {clientList.map((c) => (
                <tr key={c.id} className="border-b last:border-0">
                  <td className="py-2 pr-4 font-semibold text-gray-900">
                    {c.name}
                  </td>
                  <td className="py-2 pr-4 text-gray-700">
                    {c.contactPerson}
                  </td>
                  <td className="py-2 pr-4 text-gray-600">{c.email}</td>
                  <td className="py-2 pr-4 text-gray-600">{c.phone}</td>
                  <td className="py-2 pr-4 text-gray-600 text-[11px]">
                    {c.agreementStart} → {c.agreementEnd}
                    {c.fakeAgreementFile && (
                      <div>File: {c.fakeAgreementFile}</div>
                    )}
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
