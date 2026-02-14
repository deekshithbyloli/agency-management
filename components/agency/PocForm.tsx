"use client";

import React, { memo } from "react";
import { UseFormReturn, Controller } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { IAgency } from "@/lib/validators";
import { User, UserCircle, Users } from "lucide-react";

interface PocFormProps {
  form: UseFormReturn<{ agencies: IAgency[] }>;
  agencyIndex: number;
  pocIndex: number;
}

// Helper function to get country flag emoji
const getCountryFlag = (countryCode: string): string => {
  const flagMap: Record<string, string> = {
    "+91": "🇮🇳", // India
    "+1": "🇺🇸", // US/CA
    "+44": "🇬🇧", // UK
    "+86": "🇨🇳", // China
    "+81": "🇯🇵", // Japan
    "+49": "🇩🇪", // Germany
    "+33": "🇫🇷", // France
    "+61": "🇦🇺", // Australia
    "+971": "🇦🇪", // UAE
    "+65": "🇸🇬", // Singapore
  };
  return flagMap[countryCode] || "🌐";
};

const TITLES = [
  { value: "Mr", label: "Mr.", icon: User },
  { value: "Mrs", label: "Mrs.", icon: UserCircle },
  { value: "Miss", label: "Miss", icon: Users },
  { value: "Ms", label: "Ms.", icon: UserCircle },
  { value: "Dr", label: "Dr.", icon: User },
] as const;

const COUNTRY_CODES = [
  { value: "+91", label: "India", flag: "🇮🇳" },
  { value: "+1", label: "US/CA", flag: "🇺🇸" },
  { value: "+44", label: "UK", flag: "🇬🇧" },
  { value: "+86", label: "China", flag: "🇨🇳" },
  { value: "+81", label: "Japan", flag: "🇯🇵" },
  { value: "+49", label: "Germany", flag: "🇩🇪" },
  { value: "+33", label: "France", flag: "🇫🇷" },
  { value: "+61", label: "Australia", flag: "🇦🇺" },
  { value: "+971", label: "UAE", flag: "🇦🇪" },
  { value: "+65", label: "Singapore", flag: "🇸🇬" },
] as const;

const PocForm = memo(({ form, agencyIndex, pocIndex }: PocFormProps) => {
  const title = form.watch(`agencies.${agencyIndex}.pocs.${pocIndex}.gender`);
  const name = form.watch(`agencies.${agencyIndex}.pocs.${pocIndex}.name`);
  const email = form.watch(`agencies.${agencyIndex}.pocs.${pocIndex}.email`);
  const countryCode = form.watch(
    `agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`
  );
  const phoneNumber = form.watch(
    `agencies.${agencyIndex}.pocs.${pocIndex}.phoneNumber`
  );

  const errors =
    form.formState.errors.agencies?.[agencyIndex]?.pocs?.[pocIndex];

  const selectedTitle = TITLES.find((t) => t.value === title);
  const TitleIcon = selectedTitle?.icon || User;

  return (
    <div className="space-y-4 p-3 sm:p-4 bg-[#252525] rounded-lg border border-[#333333]">
      {/* POC Name - Title dropdown + Name input side by side */}
      <div className="space-y-2">
        <Label htmlFor={`poc-name-${agencyIndex}-${pocIndex}`}>
          POC Name <span className="text-red-500">*</span>
        </Label>
        <div className="flex gap-2">
          <div className="w-[120px] sm:w-[140px]">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.gender`}
              render={({ field }) => (
                <Select
                  value={field.value || ""}
                  onValueChange={(value) => {
                    field.onChange(value);
                    form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.gender`);
                    form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.name`);
                    form.trigger(`agencies.${agencyIndex}.pocs`);
                    form.trigger(`agencies.${agencyIndex}`);
                  }}
                >
                  <SelectTrigger className={`w-full ${errors?.gender ? "border-red-500" : ""}`}>
                    <SelectValue placeholder="Select title">
                      {field.value && selectedTitle ? (
                        <div className="flex items-center gap-1.5 text-white">
                          <TitleIcon className="h-4 w-4" />
                          <span className="text-sm">{selectedTitle.label}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">Select title</span>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {TITLES.map((t) => {
                      const Icon = t.icon;
                      return (
                        <SelectItem key={t.value} value={t.value}>
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            <span>{t.label}</span>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="flex-1">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.name`}
              render={({ field }) => (
                <Input
                  id={`poc-name-${agencyIndex}-${pocIndex}`}
                  {...field}
                  placeholder="Enter name"
                  className={errors?.name ? "border-red-500" : ""}
                  onChange={(e) => {
                    field.onChange(e.target.value);
                    form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.name`);
                    form.trigger(`agencies.${agencyIndex}.pocs`);
                    form.trigger(`agencies.${agencyIndex}`);
                  }}
                />
              )}
            />
          </div>
        </div>
        {(errors?.gender || errors?.name) && (
          <p className="text-sm text-red-500">
            {errors.gender?.message as string || errors.name?.message as string}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <Label htmlFor={`poc-email-${agencyIndex}-${pocIndex}`}>Email</Label>
        <Controller
          control={form.control}
          name={`agencies.${agencyIndex}.pocs.${pocIndex}.email`}
          render={({ field }) => (
            <Input
              id={`poc-email-${agencyIndex}-${pocIndex}`}
              type="email"
              {...field}
              value={field.value || ""}
              placeholder="Enter email"
              className={errors?.email ? "border-red-500" : ""}
              onChange={(e) => {
                field.onChange(e.target.value);
                form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.email`);
                form.trigger(`agencies.${agencyIndex}.pocs`);
              }}
            />
          )}
        />
        {errors?.email && (
          <p className="text-sm text-red-500">
            {errors.email.message as string}
          </p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-2">
        <Label htmlFor={`poc-phone-${agencyIndex}-${pocIndex}`}>
          POC Number
        </Label>
        <div className="flex gap-2">
          <div className="w-[140px] sm:w-[160px]">
            <Controller
              control={form.control}
              name={`agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`}
              render={({ field }) => {
                const currentValue = field.value || "+91";
                const selectedCode = COUNTRY_CODES.find((c) => c.value === currentValue);
                return (
                  <Select
                    value={currentValue}
                    onValueChange={(value) => {
                      field.onChange(value);
                      form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.countryCode`);
                      form.trigger(`agencies.${agencyIndex}.pocs.${pocIndex}.phoneNumber`);
                    }}
                  >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Code">
                      {selectedCode ? (
                        <div className="flex items-center gap-2 text-white">
                          <span className="text-lg">{selectedCode.flag}</span>
                          <span>{selectedCode.value}</span>
                        </div>
                      ) : (
                        <span className="text-gray-500">Select Code</span>
                      )}
                    </SelectValue>
                  </SelectTrigger>
                    <SelectContent>
                      {COUNTRY_CODES.map((code) => (
                        <SelectItem key={code.value} value={code.value}>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{code.flag}</span>
                            <span>{code.value}</span>
                            <span className="text-gray-400 text-xs">({code.label})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              }}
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
                      form.trigger(`agencies.${agencyIndex}.pocs`);
                    }
                  };

              return (
                <Input
                  id={`poc-phone-${agencyIndex}-${pocIndex}`}
                  type="tel"
                  value={field.value?.toString() || ""}
                  onChange={handlePhoneChange}
                  placeholder="Enter 10-digit number"
                  maxLength={10}
                  className={`flex-1 ${errors?.phoneNumber ? "border-red-500" : ""}`}
                />
              );
            }}
          />
        </div>
        {errors?.phoneNumber && (
          <p className="text-sm text-red-500">
            {errors.phoneNumber.message as string}
          </p>
        )}
      </div>
    </div>
  );
});

PocForm.displayName = "PocForm";

export { PocForm };
