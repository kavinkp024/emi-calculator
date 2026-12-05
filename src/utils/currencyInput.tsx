"use client";
import { formatCurrency } from "../types/formatCurrency";
import { parseCurrency } from "../types/parseCurrency";
import { useState, useEffect, memo } from "react";

interface CurrencyInputProps {
  value: number;
  onChange: (val: number) => void;
  placeholder?: string;
  className?: string;
  min?: number;
  max?: number;
  id?: string;
  onBlur?: () => void;
  "aria-invalid"?: boolean;
  "aria-describedby"?: string;
  "aria-label"?: string;
}

const CurrencyInput = memo(function CurrencyInput({
  value,
  onChange,
  placeholder,
  className = "",
  min = 0 ,
  max = 10000000,
  id,
  onBlur,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
}: CurrencyInputProps) {
  const [rawInput, setRawInput] = useState(formatCurrency(value));

  useEffect(() => {
    setRawInput(formatCurrency(value));
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const parsed = parseCurrency(raw);
    const clampedValue = Math.min(Math.max(parsed, min), max);
    setRawInput(formatCurrency(clampedValue));
    onChange(clampedValue);
  };

  const handleBlur = () => {
    setRawInput(formatCurrency(Math.max(value, min)));
    if (value < min) {
      onChange(min);
    }
    onBlur?.();
  };

  return (
    <input
      id={id}
      type="text"
      inputMode="numeric"
      placeholder={placeholder}
      value={rawInput}
      onChange={handleChange}
      className={className}
      onBlur={handleBlur}
      aria-invalid={ariaInvalid}
      aria-describedby={ariaDescribedBy}
      aria-label={ariaLabel}
    />
  );
});

CurrencyInput.displayName = 'CurrencyInput';

export default CurrencyInput;
