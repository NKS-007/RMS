export const clients = [
  {
    id: 1,
    name: "Acme Corp",
    contactPerson: "Rajesh Kumar",
    email: "rajesh@acme.com",
    phone: "+91 98765 43210",
    agreementStart: "2024-01-01",
    agreementEnd: "2024-12-31",
    renewalTerms: "Annual",
  },
  {
    id: 2,
    name: "TechNova Solutions",
    contactPerson: "Aishwarya Singh",
    email: "aishwarya@technova.com",
    phone: "+91 99887 76655",
    agreementStart: "2024-03-01",
    agreementEnd: "2025-02-28",
    renewalTerms: "Annual",
  },
];

export const recruiters = [
  {
    id: 1,
    name: "Ankit Sharma",
    email: "ankit@skillmine.com",
    phone: "+91 90000 11111",
    incentiveEligible: true,
  },
  {
    id: 2,
    name: "Priya Singh",
    email: "priya@skillmine.com",
    phone: "+91 90000 22222",
    incentiveEligible: false,
  },
];

export const jobs = [
  {
    id: 1,
    title: "Backend Developer",
    clientId: 1,
    location: "Bengaluru",
    status: "Open",
  },
  {
    id: 2,
    title: "UI/UX Designer",
    clientId: 2,
    location: "Remote",
    status: "Closed",
  },
  {
    id: 3,
    title: "Data Analyst",
    clientId: 1,
    location: "Hyderabad",
    status: "On Hold",
  },
];

export const candidates = [
  {
    id: 1,
    name: "Rahul Kumar",
    email: "rahul@example.com",
    phone: "+91 99999 11111",
    location: "Bengaluru",
    skills: "Java, Spring Boot, SQL",
  },
  {
    id: 2,
    name: "Aishwarya Verma",
    email: "aishwarya@example.com",
    phone: "+91 99999 22222",
    location: "Pune",
    skills: "React, Node.js, TypeScript",
  },
];

export const submissions = [
  {
    id: 1,
    candidateId: 1,
    jobId: 1,
    recruiterId: 1,
    stage: "Interview Scheduled",
    date: "2024-05-01",
  },
  {
    id: 2,
    candidateId: 2,
    jobId: 2,
    recruiterId: 2,
    stage: "Joined",
    date: "2024-04-20",
  },
];

export const jobStages = [
  "Submitted",
  "Shortlisted",
  "Interview Scheduled",
  "Offered",
  "Joined",
  "Not Joined",
];
