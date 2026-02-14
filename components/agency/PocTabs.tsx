"use client";

import React from "react";
import { X } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { IAgency } from "@/lib/types";

interface PocTabsProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
  pocs: Array<any>;
  activePocTab: string;
  onTabChange: (tab: string) => void;
  onRemovePOC: (pocIndex: number) => void;
  onAddPOC: () => void;
}

export const PocTabs: React.FC<PocTabsProps> = ({
  form,
  agencyIndex,
  pocs,
  activePocTab,
  onTabChange,
  onRemovePOC,
  onAddPOC,
}) => {
  return (
    <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
      {pocs.map((poc, pocIndex) => {
        const pocErrors = form.formState.errors.agencies?.[agencyIndex]?.pocs?.[pocIndex];
        const hasError = !!(pocErrors?.gender || pocErrors?.name || pocErrors?.email || pocErrors?.phoneNumber);
        return (
          <button
            key={poc.id || pocIndex}
            type="button"
            onClick={() => onTabChange(pocIndex.toString())}
            className={`px-3 py-2 rounded-md text-sm font-medium whitespace-nowrap ${
              activePocTab === pocIndex.toString()
                ? "bg-white text-[#1A1A1A]"
                : "bg-[#252525] text-gray-300 border border-[#333333]"
            } ${hasError ? "border-red-500" : ""}`}
          >
            POC {pocIndex + 1}
            {pocs.length > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRemovePOC(pocIndex);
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
        onClick={onAddPOC}
        className="px-3 py-2 rounded-md text-sm font-medium bg-[#252525] text-gray-300 border border-[#333333] hover:bg-[#333333] whitespace-nowrap"
      >
        + Add
      </button>
    </div>
  );
};
