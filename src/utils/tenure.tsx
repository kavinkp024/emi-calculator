"use client";
import React, { memo } from "react";

export interface TenureInputProps {
  value: number | null;
  onChange: (val: number | null) => void;
  placeholder?: string;
  className?: string;
  id?: string;
  onBlur?: () => void;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-label"?: string;
}

const TenureInput = memo(function TenureInput({
  value,
  onChange,
  placeholder,
  className,
  id,
  onBlur,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
}: TenureInputProps) {
  return (
    <input
      id={id}
      type="number"
      inputMode="numeric"
      value={value === null ? "" : value}
      placeholder={placeholder}
      className={className}
      onBlur={onBlur}
      aria-invalid={ariaInvalid}
      aria-describedby={ariaDescribedBy}
      aria-label={ariaLabel}
      onChange={(e) => {
        const val = e.target.value;
        if (val === "") {
          onChange(null);
          return;
        }
        onChange(Number(val));
      }}
    />
  );
});

TenureInput.displayName = 'TenureInput';

export default TenureInput;
