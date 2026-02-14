"use client";

import React, { useState, useMemo } from "react";
import { X } from "lucide-react";
import { UseFormReturn, useFieldArray } from "react-hook-form";
import { IAgency, IAgencyPOC } from "@/lib/types";
import { AgencyTabs } from "./AgencyTabs";
import { AgencyFormFields } from "./AgencyFormFields";
import { PocSection } from "./PocSection";

interface AgencyManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  form: UseFormReturn<{ agencies: IAgency[] }>;
  fields: Array<{ id: string }>;
  activeTab: string;
  activePocTab: Record<number, string>;
  onTabChange: (tab: string) => void;
  onPocTabChange: (agencyIndex: number, tab: string) => void;
  onAddAgency: () => void;
  onRemoveAgency: (index: number) => void;
  onAddPOC: (agencyIndex: number) => void;
  onRemovePOC: (agencyIndex: number, pocIndex: number) => void;
  onSave: () => void;
  canSave: boolean;
}

export const AgencyManagementModal: React.FC<AgencyManagementModalProps> = ({
  isOpen,
  onClose,
  form,
  fields,
  activeTab,
  activePocTab,
  onTabChange,
  onPocTabChange,
  onAddAgency,
  onRemoveAgency,
  onAddPOC,
  onRemovePOC,
  onSave,
  canSave,
}) => {
  const currentAgencies = form.watch("agencies");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1A1A1A] rounded-xl border border-[#333333] w-full max-w-[620px] max-h-[90vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#333333]">
          <h2 className="text-xl sm:text-2xl font-bold text-white">Agency Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {currentAgencies.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <p className="text-gray-400 mb-4 text-sm sm:text-base">No agencies added yet.</p>
              <button
                type="button"
                onClick={onAddAgency}
                className="text-white hover:text-white hover:underline text-sm sm:text-base"
              >
                + Add Agency
              </button>
            </div>
          ) : (
            <>
              <AgencyTabs
                form={form}
                fields={fields}
                activeTab={activeTab}
                onTabChange={onTabChange}
                onRemoveAgency={onRemoveAgency}
                onAddAgency={onAddAgency}
              />

              {fields.map((field, index) => {
                if (activeTab !== index.toString()) return null;
                const currentPocTab = activePocTab[index] || "0";

                return (
                  <div key={field.id} className="space-y-6">
                    <AgencyFormFields
                      form={form}
                      agencyIndex={index}
                    />

                    <PocSection
                      form={form}
                      agencyIndex={index}
                      activePocTab={currentPocTab}
                      onPocTabChange={(tab) => onPocTabChange(index, tab)}
                      onAddPOC={() => onAddPOC(index)}
                      onRemovePOC={(pocIndex) => onRemovePOC(index, pocIndex)}
                    />
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-end gap-3 p-4 sm:p-6 border-t border-[#333333]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-md text-white hover:bg-[#333333] border border-[#333333]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={!canSave}
            className="px-4 py-2 rounded-md bg-white text-[#1A1A1A] hover:bg-white/90 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};
