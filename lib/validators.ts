import { z } from "zod";

export const agencyPOCSchema = z.object({
  id: z.number(),
  gender: z.string().min(1, "Gender is required"),
  name: z.string().min(1, "Name is required"),
  email: z
    .string()
    .refine(
      (val) => {
        if (!val || val === "") return true;
        return z.string().email().safeParse(val).success;
      },
      { message: "Invalid email format" }
    )
    .optional(),
  countryCode: z.string().optional(),
  phoneNumber: z
    .number()
    .refine((val) => val === undefined || String(val).length === 10, {
      message: "Phone number must be 10 digits",
    })
    .optional(),
});

export const agencySchema = z.object({
  id: z.number(),
  agencyName: z
    .string()
    .min(2, "Agency name must be at least 2 characters")
    .max(50, "Agency name must be at most 50 characters"),
  agencyType: z.enum([
    "AOR",
    "PERFORMANCE_MARKETING",
    "SOCIAL_MEDIA_MARKETING",
    "OTHERS",
  ]),
  completionDate: z
    .string()
    .min(1, "Completion date is required")
    .refine(
      (date) => {
        if (!date) return false;
        const [year, month] = date.split("-").map(Number);
        const selectedDate = new Date(year, month - 1);
        const now = new Date();
        const currentMonth = new Date(now.getFullYear(), now.getMonth());
        return selectedDate >= currentMonth;
      },
      {
        message: "Completion date must be current or future month",
      }
    ),
  notes: z
    .string()
    .min(10, "Notes must be at least 10 characters")
    .max(250, "Notes must be at most 250 characters"),
  pocs: z.array(agencyPOCSchema)
    .min(1, "At least one POC is required")
    .refine(
      (pocs) => {
        // Each POC must have required fields (gender/title and name)
        if (pocs.length === 0) return false;
        return pocs.every((poc) => {
          return !!(poc.gender && poc.gender.trim().length > 0 && poc.name && poc.name.trim().length > 0);
        });
      },
      {
        message: "All POCs must have title and name",
        path: ["pocs"],
      }
    ),
});

export type IAgencyPOC = z.infer<typeof agencyPOCSchema>;
export type IAgency = z.infer<typeof agencySchema>;

export const validateAgencyNameUniqueness = (
  agencies: IAgency[],
  currentAgencyId: number,
  agencyName: string
): boolean => {
  return !agencies.some(
    (agency) => agency.id !== currentAgencyId && agency.agencyName === agencyName
  );
};
