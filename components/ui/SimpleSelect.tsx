"use client";

import React, { useState, useEffect } from "react";
import { ChevronDown } from "lucide-react";

interface SimpleSelectProps {
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label?: string; [key: string]: any }>;
  placeholder?: string;
  renderOption?: (option: any) => React.ReactNode;
  renderSelected?: (option: any) => React.ReactNode;
}

export const SimpleSelect: React.FC<SimpleSelectProps> = ({
  value,
  onChange,
  options,
  placeholder = "Select...",
  renderOption,
  renderSelected,
}) => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!(e.target as Element).closest('.select-wrapper')) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [open]);

  const selected = options.find((opt) => opt.value === value);

  return (
    <div className="select-wrapper relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-full items-center justify-between rounded-md border border-[#333333] bg-[#252525] px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-white"
      >
        <span className={selected ? "text-white flex items-center" : "text-gray-500"}>
          {selected 
            ? (renderSelected ? renderSelected(selected) : (renderOption ? renderOption(selected) : selected.label || selected.value))
            : placeholder}
        </span>
        <ChevronDown className="h-4 w-4 opacity-50" />
      </button>
      {open && (
        <div className="absolute z-50 w-full mt-1 rounded-md border border-[#333333] bg-[#252525] shadow-lg max-h-[300px] overflow-y-auto">
          {options.map((option) => (
            <div
              key={option.value}
              onClick={() => {
                onChange(option.value);
                setOpen(false);
              }}
              className={`px-3 py-2 cursor-pointer hover:bg-white/10 ${
                value === option.value ? "bg-white text-[#1A1A1A]" : "text-white"
              }`}
            >
              {renderOption ? renderOption(option) : option.label || option.value}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
