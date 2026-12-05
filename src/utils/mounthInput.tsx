"use client";
import { useState, useEffect } from "react";

interface MonthInputProps {
    value: number | null;
    onChange: (val: number) => void;
    placeholder?: string;
    className?: string;
    min?: number;
    max?: number;
}

export default function MonthInput({
    value,
    onChange,
    placeholder = "Enter months",
    className = "",
    min = 1,
    max = 360,
}: MonthInputProps) {
    const [inputVal, setInputVal] = useState<string>(value?.toString() ?? "");

    useEffect(() => {
        setInputVal(value?.toString() ?? "");
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;

        if (val === "") {
            setInputVal("");
            return;
        }

        const num = Number(val);
        if (!isNaN(num)) {
            const clamped = Math.min(Math.max(num, min), max);
            setInputVal(clamped.toString());
            onChange(clamped);
        }
    };

    const handleBlur = () => {
        if (inputVal === "") {
            onChange(min);
            setInputVal(min.toString());
        }
    };

    return (
        <input
            type="number"
            inputMode="numeric"
            placeholder={placeholder}
            value={inputVal}
            onChange={handleChange}
            onBlur={handleBlur}
            min={min}
            max={max}
            className={className}
        />
    );
}