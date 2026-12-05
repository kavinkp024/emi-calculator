"use client";
import { useState, useEffect, memo } from "react";

interface RateInputProps {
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

const RateInput = memo(function RateInput({
    value = 0,
    onChange,
    placeholder = "Enter Interest Rate (%)",
    className = "",
    min = 0,
    max = 30,
    id,
    onBlur,
    "aria-invalid": ariaInvalid,
    "aria-describedby": ariaDescribedBy,
    "aria-label": ariaLabel,
}: RateInputProps) {
    const [inputValue, setInputValue] = useState(value.toString());

    useEffect(() => {
        setInputValue(value.toString());
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const raw = e.target.value;
        const parsed = Number(raw);

        if (isNaN(parsed)) {
            setInputValue("");
            onChange(min);
            return;
        }

        const clampedValue = Math.min(Math.max(parsed, min), max);

        setInputValue(clampedValue.toString());
        onChange(clampedValue);
    };

    const handleBlur = () => {
        const parsed = Number(inputValue);
        if (isNaN(parsed) || parsed < min) {
            setInputValue(min.toString());
            onChange(min);
        } else if (parsed > max) {
            setInputValue(max.toString());
            onChange(max);
        }
        onBlur?.();
    };

    return (
        <div className="flex items-center gap-2">
            <input
                id={id}
                type="number"
                inputMode="decimal"
                step="0.1"
                placeholder={placeholder}
                value={inputValue}
                onChange={handleChange}
                onBlur={handleBlur}
                className={className}
                aria-invalid={ariaInvalid}
                aria-describedby={ariaDescribedBy}
                aria-label={ariaLabel}
            />
            <span className="px-3 py-2 bg-blue-100 text-blue-800 dark:bg-white/10 dark:text-sky-300 font-medium rounded-lg">%</span>
        </div>
    );
});

RateInput.displayName = 'RateInput';

export default RateInput;
