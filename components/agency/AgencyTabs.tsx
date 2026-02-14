"use client";

import React from "react";
import { X } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { IAgency } from "@/lib/types";

interface AgencyTabsProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  fields: Array<{ id: string }>;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onRemoveAgency: (index: number) => void;
  onAddAgency: () => void;
}

export const AgencyTabs: React.FC<AgencyTabsProps> = ({
  form,
  fields,
  activeTab,
  onTabChange,
  onRemoveAgency,
  onAddAgency,
}) => {
  const currentAgencies = form.watch("agencies");

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
      {fields.map((field, index) => {
        const agency = currentAgencies[index];
        const errors = form.formState.errors.agencies?.[index];
        const hasError = !!(errors?.agencyName || errors?.agencyType || errors?.completionDate || errors?.notes || errors?.pocs);
        return (
          <button
            key={field.id}
            type="button"
            onClick={() => onTabChange(index.toString())}
            className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
              activeTab === index.toString()
                ? "bg-white text-[#1A1A1A]"
                : "bg-[#252525] text-gray-300 border border-[#333333]"
            } ${hasError ? "border-red-500" : ""}`}
          >
            Agency {index + 1}
            {fields.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemoveAgency(index);
                }}
                className="ml-2 text-gray-400 hover:text-white"
              >
                <X className="h-3 w-3" />
              </button>
            )}
          </button>
        );
      })}
      <button
        type="button"
        onClick={onAddAgency}
        className="px-3 py-2 rounded-md text-sm font-medium bg-[#252525] text-gray-300 border border-[#333333] hover:bg-[#333333] whitespace-nowrap"
      >
        + Add
      </button>
    </div>
  );
};
