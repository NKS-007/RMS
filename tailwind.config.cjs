/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Main dashboard brand
        dashboardBlue: "#0057B8",
        dashboardBlueLight: "#3B82F6",

        // Module-specific colors
        clientGreen: "#16A34A",
        clientGreenLight: "#4ADE80",

        jobCyan: "#0891B2",
        jobCyanLight: "#22D3EE",

        candidateAmber: "#D97706",
        candidateAmberLight: "#FBBF24",

        recruiterPurple: "#7C3AED",
        recruiterPurpleLight: "#C4B5FD",

        submissionPink: "#DB2777",
        submissionPinkLight: "#F472B6",

        reportTeal: "#0D9488",
        reportTealLight: "#2DD4BF",
      },
    },
  },
  plugins: [],
};
