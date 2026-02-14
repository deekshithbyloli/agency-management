import { User, UserCircle, Users } from "lucide-react";

export const AGENCY_TYPES = [
  { value: "AOR", label: "AOR" },
  { value: "PERFORMANCE_MARKETING", label: "Performance Marketing" },
  { value: "SOCIAL_MEDIA_MARKETING", label: "Social Media Marketing" },
  { value: "OTHERS", label: "Others" },
] as const;

export const AGENCY_TYPE_LABELS: Record<string, string> = {
  AOR: "AOR",
  PERFORMANCE_MARKETING: "Performance Marketing",
  SOCIAL_MEDIA_MARKETING: "Social Media Marketing",
  OTHERS: "Others",
};

export const TITLES = [
  { value: "Mr", label: "Mr.", icon: User },
  { value: "Mrs", label: "Mrs.", icon: UserCircle },
  { value: "Miss", label: "Miss", icon: Users },
  { value: "Ms", label: "Ms.", icon: UserCircle },
  { value: "Dr", label: "Dr.", icon: User },
] as const;

export const COUNTRY_CODES = [
  { value: "+91", label: "India", flag: "🇮🇳" },
  { value: "+1", label: "US/CA", flag: "🇺🇸" },
  { value: "+44", label: "UK", flag: "🇬🇧" },
  { value: "+86", label: "China", flag: "🇨🇳" },
  { value: "+81", label: "Japan", flag: "🇯🇵" },
  { value: "+49", label: "Germany", flag: "🇩🇪" },
  { value: "+33", label: "France", flag: "🇫🇷" },
  { value: "+61", label: "Australia", flag: "🇦🇺" },
  { value: "+971", label: "UAE", flag: "🇦🇪" },
  { value: "+65", label: "Singapore", flag: "🇸🇬" },
] as const;

export const STORAGE_KEY = "agency_management_agencies";
