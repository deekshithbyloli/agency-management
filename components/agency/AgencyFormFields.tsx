"use client";

import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { IAgency } from "@/lib/types";
import { AGENCY_TYPES } from "@/lib/constants";

interface AgencyFormFieldsProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
}

export const AgencyFormFields: React.FC<AgencyFormFieldsProps> = ({
  form,
  agencyIndex,
}) => {
  const agency = form.watch(`agencies.${agencyIndex}`);
  const errors = form.formState.errors.agencies?.[agencyIndex];

  return (
    <div className="space-y-4">
      {/* Agency Name */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">
          Agency Name <span className="text-red-500">*</span>
        </label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.agencyName`}
          render={({ field }) => (
            <input
              {...field}
              className={`w-full px-3 py-2 rounded-md border bg-[#252525] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white ${
                errors?.agencyName ? "border-red-500" : "border-[#333333]"
              }`}
              placeholder="Enter agency name"
            />
          )}
        />
        {errors?.agencyName && (
          <p className="text-sm text-red-500">{errors.agencyName.message as string}</p>
        )}
      </div>

      {/* Agency Type */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">
          Agency Type <span className="text-red-500">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {AGENCY_TYPES.map((type) => {
            const isSelected = (agency?.agencyType || "AOR") === type.value;
            return (
              <button
                key={type.value}
                type="button"
                onClick={() => {
                  form.setValue(`agencies.${agencyIndex}.agencyType`, type.value as "AOR" | "PERFORMANCE_MARKETING" | "SOCIAL_MEDIA_MARKETING" | "OTHERS", { shouldValidate: true });
                }}
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  isSelected
                    ? "bg-white text-[#1A1A1A] shadow-md"
                    : "bg-[#252525] text-gray-300 border border-[#333333] hover:bg-[#333333]"
                }`}
              >
                {type.label}
              </button>
            );
          })}
        </div>
        {errors?.agencyType && (
          <p className="text-sm text-red-500">{errors.agencyType.message as string}</p>
        )}
      </div>

      {/* Partnership Completion */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">
          Partnership Completion <span className="text-red-500">*</span>
        </label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.completionDate`}
          render={({ field }) => (
            <input
              {...field}
              type="month"
              className={`w-full px-3 py-2 rounded-md border bg-[#252525] text-white focus:outline-none focus:ring-2 focus:ring-white ${
                errors?.completionDate ? "border-red-500" : "border-[#333333]"
              }`}
            />
          )}
        />
        {errors?.completionDate && (
          <p className="text-sm text-red-500">{errors.completionDate.message as string}</p>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">
          Notes <span className="text-red-500">*</span>
        </label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.notes`}
          render={({ field }) => (
            <textarea
              {...field}
              rows={4}
              className={`w-full px-3 py-2 rounded-md border bg-[#252525] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white ${
                errors?.notes ? "border-red-500" : "border-[#333333]"
              }`}
              placeholder="Enter notes"
            />
          )}
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>{errors?.notes ? errors.notes.message as string : `${agency?.notes?.length || 0}/250 characters`}</span>
        </div>
      </div>
    </div>
  );
};
