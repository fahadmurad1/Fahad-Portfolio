// firebase.js (modified to use local dummy data instead of Firestore)

// === Dummy Data ===
const dummyProjects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A B2B rigid plastic packaging e-commerce platform.",
    link: "https://example.com/project1"
  },
  {
    id: 2,
    title: "Crypto Crash Game",
    description: "Real-time crash game with WebSocket backend.",
    link: "https://example.com/project2"
  }
];

const dummyCertificates = [
  {
    id: 1,
    name: "Full-Stack Web Development",
    issuer: "Coursera",
    year: 2024
  },
  {
    id: 2,
    name: "Data Structures & Algorithms",
    issuer: "Udemy",
    year: 2023
  }
];

// === Functions to fetch data (simulating Firestore calls) ===
export const fetchProjects = async () => {
  // simulate async fetch
  return new Promise((resolve) => {
    setTimeout(() => resolve(dummyProjects), 300);
  });
};

export const fetchCertificates = async () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(dummyCertificates), 300);
  });
};
