import { IAgency } from "./validators";

const STORAGE_KEY = "agency_management_agencies";

export const loadAgenciesFromStorage = (): IAgency[] => {
  if (typeof window === "undefined") return [];
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as IAgency[];
  } catch (error) {
    console.error("Error loading agencies from localStorage:", error);
    return [];
  }
};

export const saveAgenciesToStorage = (agencies: IAgency[]): void => {
  if (typeof window === "undefined") return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(agencies));
  } catch (error) {
    console.error("Error saving agencies to localStorage:", error);
    throw error;
  }
};
