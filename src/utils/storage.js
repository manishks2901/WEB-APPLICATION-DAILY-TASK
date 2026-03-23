// Using Option 1: Local Storage initially for immediate functionality
// Later this can be upgraded to Firebase seamlessly.

export const saveData = (data) => {
  localStorage.setItem("lifeStackData", JSON.stringify(data));
};

export const loadData = () => {
  const data = localStorage.getItem("lifeStackData");
  return data ? JSON.parse(data) : {};
};

// Data format: {
//   "2026-03-23": { content: "...", tags: ["gym", "coding"], mood: "good" }
// }
