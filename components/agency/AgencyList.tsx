"use client";

import React from "react";
import { Edit2, Trash2 } from "lucide-react";
import { IAgency } from "@/lib/types";
import { AGENCY_TYPE_LABELS } from "@/lib/constants";

interface AgencyListProps {
  agencies: IAgency[];
  onEdit: (agencyId: number) => void;
  onDelete: (agencyId: number) => void;
}

const formatDate = (dateString: string): string => {
  if (!dateString) return "-";
  const [year, month] = dateString.split("-");
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export const AgencyList: React.FC<AgencyListProps> = ({
  agencies,
  onEdit,
  onDelete,
}) => {
  if (agencies.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-[#252525] rounded-lg border border-[#333333]">
        <p className="text-gray-400 text-lg mb-2">No agencies added yet.</p>
        <p className="text-gray-500 text-sm">
          Click "+ Add Agency" to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#252525] rounded-lg border border-[#333333] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#333333]">
              <th className="text-left py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm font-semibold text-gray-300">
                Agency Name
              </th>
              <th className="text-left py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm font-semibold text-gray-300 hidden sm:table-cell">
                Agency Type
              </th>
              <th className="text-left py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm font-semibold text-gray-300 hidden md:table-cell">
                Partnership Completion
              </th>
              <th className="text-left py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm font-semibold text-gray-300">
                POCs
              </th>
              <th className="text-right py-3 sm:py-4 px-3 sm:px-6 text-xs sm:text-sm font-semibold text-gray-300">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {agencies.map((agency) => (
              <tr
                key={agency.id}
                className="border-b border-[#333333] hover:bg-[#2A2A2A] transition-colors"
              >
                <td className="py-3 sm:py-4 px-3 sm:px-6">
                  <div className="font-medium text-white text-sm sm:text-base">
                    {agency.agencyName}
                  </div>
                  <div className="sm:hidden mt-1">
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-[#333333] text-gray-300 border border-[#404040]">
                      {AGENCY_TYPE_LABELS[agency.agencyType] || agency.agencyType}
                    </span>
                  </div>
                </td>
                <td className="py-3 sm:py-4 px-3 sm:px-6 hidden sm:table-cell">
                  <span className="inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs font-medium bg-[#333333] text-gray-300 border border-[#404040]">
                    {AGENCY_TYPE_LABELS[agency.agencyType] || agency.agencyType}
                  </span>
                </td>
                <td className="py-3 sm:py-4 px-3 sm:px-6 text-gray-300 hidden md:table-cell text-sm">
                  {formatDate(agency.completionDate)}
                </td>
                <td className="py-3 sm:py-4 px-3 sm:px-6">
                  <span className="text-gray-300 text-sm">
                    {agency.pocs?.length || 0} POC{agency.pocs?.length !== 1 ? "s" : ""}
                  </span>
                </td>
                <td className="py-3 sm:py-4 px-3 sm:px-6">
                  <div className="flex items-center justify-end gap-1 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(agency.id)}
                      className="text-white hover:text-white hover:bg-[#333333] h-7 sm:h-8 px-2 sm:px-3 rounded flex items-center gap-1"
                    >
                      <Edit2 className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(agency.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-[#333333] h-7 sm:h-8 px-2 sm:px-3 rounded flex items-center gap-1"
                    >
                      <Trash2 className="h-3 w-3 sm:h-4 sm:w-4" />
                      <span className="hidden sm:inline">Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
