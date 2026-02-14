"use client";

import React from "react";
import { Controller, UseFormReturn } from "react-hook-form";
import { IAgency } from "@/lib/types";
import { TITLES, COUNTRY_CODES } from "@/lib/constants";
import { SimpleSelect } from "@/components/ui/SimpleSelect";
import { User } from "lucide-react";

interface PocFormFieldsProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
  pocIndex: number;
}

export const PocFormFields: React.FC<PocFormFieldsProps> = ({
  form,
  agencyIndex,
  pocIndex,
}) => {
  const pocErrors = form.formState.errors.agencies?.[agencyIndex]?.pocs?.[pocIndex];
  const title = form.watch(`agencies.${agencyIndex}.pocs.${pocIndex}.gender`);
  const selectedTitle = TITLES.find((t) => t.value === title);
  const TitleIcon = selectedTitle?.icon || User;
  const countryCode = form.watch(`agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`) || "+91";
  const selectedCode = COUNTRY_CODES.find((c) => c.value === countryCode);

  return (
    <div className="space-y-4 p-3 sm:p-4 bg-[#252525] rounded-lg border border-[#333333]">
      {/* Title and Name */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">
          POC Name <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-2">
          <div className="w-[120px] sm:w-[140px]">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.gender`}
              render={({ field }) => (
                <SimpleSelect
                  value={field.value || ""}
                  onChange={(value: string) => {
                    field.onChange(value);
                    form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.gender`);
                  }}
                  options={TITLES}
                  placeholder="Select title"
                  renderOption={(option: any) => (
                    <div className="flex items-center gap-2">
                      {React.createElement(option.icon, { className: "h-4 w-4" })}
                      <span>{option.label}</span>
                    </div>
                  )}
                  renderSelected={(option: any) => (
                    <div className="flex items-center gap-1.5">
                      {React.createElement(option.icon, { className: "h-4 w-4" })}
                      <span className="text-sm">{option.label}</span>
                    </div>
                  )}
                />
              )}
            />
          </div>
          <div className="flex-1">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.name`}
              render={({ field }) => (
                <input
                  {...field}
                  className={`w-full px-3 py-2 rounded-md border bg-[#1A1A1A] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white ${
                    pocErrors?.name ? "border-red-500" : "border-[#333333]"
                  }`}
                  placeholder="Enter name"
                />
              )}
            />
          </div>
        </div>
        {(pocErrors?.gender || pocErrors?.name) && (
          <p className="text-sm text-red-500">
            {pocErrors.gender?.message as string || pocErrors.name?.message as string}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">Email</label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.pocs.${pocIndex}.email`}
          render={({ field }) => (
            <input
              {...field}
              type="email"
              value={field.value || ""}
              className={`w-full px-3 py-2 rounded-md border bg-[#1A1A1A] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white ${
                pocErrors?.email ? "border-red-500" : "border-[#333333]"
              }`}
              placeholder="Enter email"
            />
          )}
        />
        {pocErrors?.email && (
          <p className="text-sm text-red-500">{pocErrors.email.message as string}</p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-white">POC Number</label>
        <div className="flex gap-2">
          <div className="w-[140px] sm:w-[160px]">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`}
              render={({ field }) => (
                <SimpleSelect
                  value={field.value || "+91"}
                  onChange={(value: string) => {
                    field.onChange(value);
                    form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`);
                  }}
                  options={COUNTRY_CODES}
                  placeholder="Select Code"
                  renderOption={(option: any) => (
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{option.flag}</span>
                      <span>{option.value}</span>
                      <span className="text-gray-400 text-xs">({option.label})</span>
                    </div>
                  )}
                  renderSelected={(option: any) => (
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{option.flag}</span>
                      <span>{option.value}</span>
                    </div>
                  )}
                />
              )}
            />
          </div>
          <Controller
            control={form.control}
            name={`agencies.${agencyIndex}.pocs.${pocIndex}.phoneNumber`}
            render={({ field }) => {
              const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                const value = e.target.value.replace(/\D/g, "");
                if (value.length <= 10) {
                  const numValue = value ? Number(value) : undefined;
                  field.onChange(numValue);
                  form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.phoneNumber`);
                }
              };
              return (
                <input
                  type="tel"
                  value={field.value?.toString() || ""}
                  onChange={handlePhoneChange}
                  placeholder="Enter 10-digit number"
                  maxLength={10}
                  className={`flex-1 px-3 py-2 rounded-md border bg-[#1A1A1A] text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white ${
                    pocErrors?.phoneNumber ? "border-red-500" : "border-[#333333]"
                  }`}
                />
              );
            }}
          />
        </div>
        {pocErrors?.phoneNumber && (
          <p className="text-sm text-red-500">{pocErrors.phoneNumber.message as string}</p>
        )}
      </div>
    </div>
  );
};
