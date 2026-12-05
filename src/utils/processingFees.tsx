"use client";
import { useState, useEffect } from "react";
import { formatCurrency } from "../types/formatCurrency";
import { parseCurrency } from "../types/parseCurrency";

interface ProcessingFeeInputProps {
    value: string | number | null;
    onChange: (val: string | number) => void;
    placeholder?: string;
    className?: string;
}

export default function ProcessingFeeInput({
    value,
    onChange,
    placeholder = "e.g., 5000 or 1%",
    className = "",
}: ProcessingFeeInputProps) {
    const [rawInput, setRawInput] = useState<string>(
        typeof value === "number" ? formatCurrency(value) : (value?.toString() ?? "")
    );

    useEffect(() => {
        setRawInput(
            typeof value === "number" ? formatCurrency(value) : (value?.toString() ?? "")
        );
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputVal = e.target.value.trim();
        setRawInput(inputVal);

        if (inputVal.endsWith("%")) {
            const percentVal = parseFloat(inputVal.replace("%", ""));
            if (!isNaN(percentVal)) {
                onChange(`${percentVal}%`);
            } else {
                onChange("");
            }
            return;
        }

        const numeric = parseCurrency(inputVal);
        onChange(numeric > 0 ? numeric : "");
    };

    const handleBlur = () => {
        if (typeof value === "number") {
            setRawInput(formatCurrency(value));
        } else if (typeof value === "string" && value.endsWith("%")) {
            setRawInput(value);
        } else if (!value) {
            setRawInput("");
        }
    };

    return (
        <input
            type="text"
            inputMode="numeric"
            placeholder={placeholder}
            value={rawInput}
            onChange={handleChange}
            onBlur={handleBlur}
            className={className}
        />
    );
}