"use client";
import { useState } from "react";
import { formatPhone, PHONE_MAX_LENGTH } from "@/lib/phone";

/** Phone box that only accepts a 10-digit US number and formats it as (555) 555-5555. */
export function PhoneInput({ name = "phone", defaultValue, required, className = "input", placeholder = "(555) 555-5555" }: {
  name?: string; defaultValue?: string | null; required?: boolean; className?: string; placeholder?: string;
}) {
  const [value, setValue] = useState(formatPhone(defaultValue));
  return (
    <input
      name={name}
      type="tel"
      inputMode="tel"
      autoComplete="tel"
      required={required}
      maxLength={PHONE_MAX_LENGTH}
      pattern="\(\d{3}\) \d{3}-\d{4}"
      title="Enter a 10-digit US phone number, e.g. (555) 555-5555"
      placeholder={placeholder}
      className={className}
      value={value}
      onChange={(e) => setValue(formatPhone(e.target.value))}
    />
  );
}
