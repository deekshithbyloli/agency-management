"use client";

import React from "react";
import { UseFormReturn } from "react-hook-form";
import { IAgency } from "@/lib/types";
import { PocTabs } from "./PocTabs";
import { PocFormFields } from "./PocFormFields";

interface PocSectionProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
  activePocTab: string;
  onPocTabChange: (tab: string) => void;
  onAddPOC: () => void;
  onRemovePOC: (pocIndex: number) => void;
}

export const PocSection: React.FC<PocSectionProps> = ({
  form,
  agencyIndex,
  activePocTab,
  onPocTabChange,
  onAddPOC,
  onRemovePOC,
}) => {
  const agency = form.watch(`agencies.${agencyIndex}`);
  const pocs = agency?.pocs || [];

  return (
    <div className="border-t border-[#333333] pt-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base sm:text-lg font-semibold text-white">
          Point of Contacts ({pocs.length})
        </h3>
      </div>

      {pocs.length === 0 ? (
        <div className="text-center py-8 text-gray-400">
          <p className="text-sm sm:text-base mb-4">No POCs added yet.</p>
          <button
            type="button"
            onClick={onAddPOC}
            className="bg-white text-[#1A1A1A] hover:bg-white/90 px-6 py-2 rounded-md font-medium"
          >
            + Add POC
          </button>
        </div>
      ) : (
        <>
          <PocTabs
            form={form}
            agencyIndex={agencyIndex}
            pocs={pocs}
            activePocTab={activePocTab}
            onTabChange={onPocTabChange}
            onRemovePOC={onRemovePOC}
            onAddPOC={onAddPOC}
          />

          {pocs.map((poc, pocIndex) => {
            if (activePocTab !== pocIndex.toString()) return null;
            return (
              <PocFormFields
                key={poc.id || pocIndex}
                form={form}
                agencyIndex={agencyIndex}
                pocIndex={pocIndex}
              />
            );
          })}
        </>
      )}
    </div>
  );
};
