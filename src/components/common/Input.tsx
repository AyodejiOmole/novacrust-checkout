import React from "react";

interface InputProps {
    value: string
    label?: string
    disabled?: boolean
    placeholder: string
    error?: string
    type?: string
    onChange: (value: string) => void
    onBlur?: () => void
}

const Input: React.FC<InputProps> = ({ value, label, disabled = false, placeholder, error, type = "text", onChange, onBlur }) => {
    return (
        <div className="space-y-2">
            <label className="block text-sm font-medium text-[#013941]">{ label }</label>
            <input
                type={type}
                value={value}
                onBlur={onBlur}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                disabled={disabled}
                className={`w-full rounded-[30px] px-4 py-3.5 border ${error ? 'border-red-300 focus:border-red-500' : 'border-[#E0E0E0] focus:border-[#E0E0E0]'} focus:ring-2 focus:outline-none ${error } transition-all text-gray-900 placeholder:text-gray-400 ${disabled ? 'bg-gray-50 text-gray-500' : 'bg-white'}`}
            />
            {error && <p className="text-sm text-red-500">{error}</p>}
        </div>
    )
};

export default Input;