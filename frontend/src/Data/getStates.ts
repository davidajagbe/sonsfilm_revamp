// states.ts
export const NIGERIAN_STATES = [
  "Abia",
  "Adamawa",
  "Akwa Ibom",
  "Anambra",
  "Bauchi",
  "Bayelsa",
  "Benue",
  "Borno",
  "Cross River",
  "Delta",
  "Ebonyi",
  "Edo",
  "Ekiti",
  "Enugu",
  "FCT - Abuja",
  "Gombe",
  "Imo",
  "Jigawa",
  "Kaduna",
  "Kano",
  "Katsina",
  "Kebbi",
  "Kogi",
  "Kwara",
  "Lagos",
  "Nasarawa",
  "Niger",
  "Ogun",
  "Ondo",
  "Osun",
  "Oyo",
  "Plateau",
  "Rivers",
  "Sokoto",
  "Taraba",
  "Yobe",
  "Zamfara",
];

export async function getNigerianStates(): Promise<string[]> {
  try {
    const res = await fetch("https://nigerian-states-info.herokuapp.com/api/v1/states");
    if (!res.ok) throw new Error("API failed");
    const data = await res.json();

    // API structure → adjust if needed
    return data.map((state: { name: string }) => state.name);
  } catch (error:any) {
    console.warn("Falling back to hard-coded states list:", error.message);
    return NIGERIAN_STATES;
  }
}