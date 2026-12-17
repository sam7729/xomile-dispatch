// Shared validation for the contact form (used by the browser and the server).

export const equipmentOptions = [
  "Dry van",
  "Reefer",
  "Flatbed",
  "Step deck",
  "Power only",
  "Box truck",
  "Other",
] as const;

export type ContactInput = {
  name: string;
  phone: string;
  email: string;
  mcNumber: string;
  trucks: string;
  equipment: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof ContactInput, string>>;

const limits: Record<keyof ContactInput, number> = {
  name: 100,
  phone: 30,
  email: 200,
  mcNumber: 20,
  trucks: 5,
  equipment: 30,
  message: 2000,
};

export function clean(raw: Record<string, unknown>): ContactInput {
  const get = (k: keyof ContactInput) =>
    typeof raw[k] === "string" ? (raw[k] as string).trim().slice(0, limits[k]) : "";
  return {
    name: get("name"),
    phone: get("phone"),
    email: get("email"),
    mcNumber: get("mcNumber"),
    trucks: get("trucks"),
    equipment: get("equipment"),
    message: get("message"),
  };
}

export function validate(d: ContactInput): FieldErrors {
  const e: FieldErrors = {};
  if (d.name.length < 2) e.name = "Please enter your name.";
  if (d.phone.replace(/\D/g, "").length < 10) e.phone = "Please enter a phone number with area code.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) e.email = "Please enter a valid email address.";
  if (d.mcNumber && !/^(MC[-\s]?)?\d{4,8}$/i.test(d.mcNumber))
    e.mcNumber = "MC number should be 4–8 digits.";
  const n = Number(d.trucks);
  if (!Number.isInteger(n) || n < 1 || n > 500) e.trucks = "Enter the number of trucks (1 or more).";
  if (!(equipmentOptions as readonly string[]).includes(d.equipment))
    e.equipment = "Please choose your equipment type.";
  return e;
}
