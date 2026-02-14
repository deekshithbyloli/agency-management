"use client";

import React, { memo } from "react";
import { UseFormReturn, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { IAgency } from "@/lib/validators";

interface AgencyFormProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
}

const AGENCY_TYPES = [
  { value: "AOR", label: "AOR" },
  { value: "PERFORMANCE_MARKETING", label: "Performance Marketing" },
  { value: "SOCIAL_MEDIA_MARKETING", label: "Social Media Marketing" },
  { value: "OTHERS", label: "Others" },
] as const;

const AgencyForm = memo(({ form, agencyIndex }: AgencyFormProps) => {
  const agencyName = form.watch(`agencies.${agencyIndex}.agencyName`);
  const agencyType = form.watch(`agencies.${agencyIndex}.agencyType`);
  const completionDate = form.watch(`agencies.${agencyIndex}.completionDate`);
  const notes = form.watch(`agencies.${agencyIndex}.notes`);

  const errors = form.formState.errors.agencies?.[agencyIndex];

  return (
    <div className="px-4 sm:px-6 py-4 space-y-4 sm:space-y-6">
      {/* Agency Name */}
      <div className="space-y-2">
        <Label htmlFor={`agency-name-${agencyIndex}`}>
          Agency Name <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.agencyName`}
          render={({ field }) => (
            <Input
              id={`agency-name-${agencyIndex}`}
              {...field}
              placeholder="Enter agency name"
              className={errors?.agencyName ? "border-red-500" : ""}
              onChange={(e) => {
                field.onChange(e.target.value);
                form.trigger(`agencies.${agencyIndex}.agencyName`);
                form.trigger(`agencies`);
              }}
            />
          )}
        />
        {errors?.agencyName && (
          <p className="text-sm text-red-500">
            {errors.agencyName.message as string}
          </p>
        )}
      </div>

      {/* Agency Type */}
      <div className="space-y-2">
        <Label>
          Agency Type <span className="text-red-500">*</span>
        </Label>
        <div className="flex flex-wrap gap-2 sm:gap-3">
          {AGENCY_TYPES.map((type) => {
            const isSelected = (agencyType || "AOR") === type.value;
            return (
              <Button
                key={type.value}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  form.setValue(`agencies.${agencyIndex}.agencyType`, type.value, { shouldValidate: true });
                  form.trigger(`agencies.${agencyIndex}.agencyType`);
                  form.trigger(`agencies`);
                }}
                onMouseDown={(e) => e.preventDefault()}
                variant={isSelected ? "default" : "outline"}
                size="sm"
                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  isSelected
                    ? "!bg-white !text-[#1A1A1A] shadow-md hover:!bg-white/90 border-white"
                    : "bg-[#252525] text-gray-300 border border-[#333333] hover:bg-[#333333] hover:border-[#404040] active:scale-95"
                }`}
              >
                {type.label}
              </Button>
            );
          })}
        </div>
        {errors?.agencyType && (
          <p className="text-sm text-red-500">
            {errors.agencyType.message as string}
          </p>
        )}
      </div>

      {/* Partnership Completion */}
      <div className="space-y-2">
        <Label htmlFor={`completion-date-${agencyIndex}`}>
          Partnership Completion <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.completionDate`}
          render={({ field }) => (
            <Input
              id={`completion-date-${agencyIndex}`}
              type="month"
              {...field}
              className={errors?.completionDate ? "border-red-500" : ""}
              onChange={(e) => {
                field.onChange(e.target.value);
                form.trigger(`agencies.${agencyIndex}.completionDate`);
                form.trigger(`agencies`);
              }}
            />
          )}
        />
        {errors?.completionDate && (
          <p className="text-sm text-red-500">
            {errors.completionDate.message as string}
          </p>
        )}
      </div>

      {/* Notes */}
      <div className="space-y-2">
        <Label htmlFor={`notes-${agencyIndex}`}>
          Notes <span className="text-red-500">*</span>
        </Label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.notes`}
          render={({ field }) => (
            <Textarea
              id={`notes-${agencyIndex}`}
              {...field}
              placeholder="m m m m, m m, m m, m m"
              rows={4}
              className={errors?.notes ? "border-red-500" : ""}
              onChange={(e) => {
                field.onChange(e.target.value);
                form.trigger(`agencies.${agencyIndex}.notes`);
                form.trigger(`agencies`);
              }}
            />
          )}
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>
            {errors?.notes
              ? (errors.notes.message as string)
              : `${notes?.length || 0}/250 characters`}
          </span>
        </div>
      </div>
    </div>
  );
});

AgencyForm.displayName = "AgencyForm";

export { AgencyForm };
