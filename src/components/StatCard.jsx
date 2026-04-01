export default function StatCard({ label, value, subLabel, accent = "blue" }) {
  const accentMap = {
    blue: "from-dashboardBlue/10 to-dashboardBlueLight/5 border-dashboardBlue/20",
    green: "from-clientGreen/10 to-clientGreenLight/5 border-clientGreen/20",
    cyan: "from-jobCyan/10 to-jobCyanLight/5 border-jobCyan/20",
    amber: "from-candidateAmber/10 to-candidateAmberLight/5 border-candidateAmber/20",
    purple: "from-recruiterPurple/10 to-recruiterPurpleLight/5 border-recruiterPurple/20",
    pink: "from-submissionPink/10 to-submissionPinkLight/5 border-submissionPink/20",
    teal: "from-reportTeal/10 to-reportTealLight/5 border-reportTeal/20",
  };

  const gradientClass = accentMap[accent] || accentMap.blue;

  return (
    <div className="bg-white/95 backdrop-blur rounded-xl border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-[1px] transition cursor-default relative overflow-hidden">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClass}`} />
      <div className="relative p-4">
        <p className="text-[11px] font-semibold text-gray-700 uppercase tracking-wide">
          {label}
        </p>
        <p className="mt-2 text-2xl font-bold text-gray-900">{value}</p>
        {subLabel && (
          <p className="mt-1 text-[11px] text-gray-600">
            {subLabel}
          </p>
        )}
      </div>
    </div>
  );
}
