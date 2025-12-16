import React, { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { StaticImageData } from "next/image";

export interface SelectOption {
  value: string;
  label: string;
  icon?: React.ReactNode | StaticImageData;
}

interface SelectProps {
  label: string;
  error?: string;
  placeholder: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  placeholder,
  options,
  value,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // find the currently selected option object
  const selectedOption = options.find((opt) => opt.value === value);

  // close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  return (
    <div className="space-y-2" ref={containerRef}>
      <label className="block text-sm font-medium text-[#013941]">{label}</label>
      
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-full px-4 py-3.5 text-left bg-white rounded-2xl border ${
            error ? "border-red-300" : "border-gray-200"
          } focus:outline-none focus:ring-2 focus:ring-[#0d4d4d]/10 focus:border-[#0d4d4d] transition-all flex items-center justify-between`}
        >
          <span className={`flex items-center gap-3 ${!selectedOption ? "text-gray-400" : "text-gray-900"}`}>
            {/* show selected icon if it exists */}
            {selectedOption?.icon && (
              <span className="w-6 h-6 flex items-center justify-center">
                {typeof selectedOption.icon === "string" ? (
                  selectedOption.icon
                ) : (
                  typeof selectedOption.icon === "object" && "src" in selectedOption.icon ? (
                    <img src={selectedOption.icon.src} alt="" className="w-6 h-6 object-contain" />
                  ) : (
                    selectedOption.icon
                  )
                )}
              </span>
            )}
            <span className="truncate">{selectedOption ? selectedOption.label : placeholder}</span>
          </span>
          
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* dropdown menu */}
        {isOpen && (
          <div className="absolute z-50 w-full mt-2 bg-white border border-gray-100 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] p-2 animate-in fade-in zoom-in-95 duration-100">
            <div className="max-h-60 overflow-y-auto custom-scrollbar">
              {options.map((option) => (
                <div
                  key={option.value}
                  onClick={() => handleSelect(option.value)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-colors ${
                    value === option.value
                      ? "bg-gray-50 text-gray-900 font-medium"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  {/* Render the Icon */}
                  {option.icon && (
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center">
                      {typeof option.icon === "string" ? (
                        option.icon
                      ) : (
                        typeof option.icon === "object" && "src" in option.icon ? (
                          <img src={option.icon.src} alt="" className="w-8 h-8 object-contain" />
                        ) : (
                          option.icon
                        )
                      )}
                    </div>
                  )}
                  <span className="block truncate">{option.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  );
};

export default Select;