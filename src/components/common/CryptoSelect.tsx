import React, { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Search, X } from "lucide-react";
import { StaticImageData } from "next/image";

export interface CryptoOption {
  value: string; 
  label: string; 
  icon?: React.ReactNode | StaticImageData; 
}

interface CryptoSelectProps {
  options: CryptoOption[];
  value: string;
  onChange: (option: string) => void;
  placeholder?: string;
  withSearch?: boolean;
}

const CryptoSelect: React.FC<CryptoSelectProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  withSearch = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSearchTerm(""); 
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && withSearch && searchInputRef.current) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100); 
    }
  }, [isOpen, withSearch]);

  // filter options based on search term.
  const filteredOptions = useMemo(() => {
    if (!searchTerm) return options;

    return options.filter(
      (opt) =>
        opt.label.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [options, searchTerm]);

  const handleSelect = (option: string) => {
    onChange(option);
    setIsOpen(false);
    setSearchTerm("");
  };

  return (
    <div className={`space-y-1.5`} ref={containerRef}>
      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`relative w-full bg-[#F7F7F7] border transition-all flex items-center justify-between
            ${isOpen ? 'border-[#E0E0E0] ring-2 ring-[#E0E0E0]/10' : 'border-gray-200 hover:border-[#E0E0E0]'}
            rounded-[20px] p-2
          `}
        >
          <span className={`flex items-center gap-3 truncate ${!value ? "text-gray-500" : "text-gray-900"}`}>
            {selectedOption?.icon && (
              <span className="w-4 h-4 flex-shrink-0 flex items-center justify-center rounded-full overflow-hidden">
                {/* {selectedOption.icon} */}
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

            <div className="flex flex-col">
              <span className="block font-medium leading-tight">{selectedOption?.label}</span>
            </div>
          </span>
          
          <ChevronDown
            className={`w-5 h-5 text-gray-400 transition-transform duration-200 flex-shrink-0 ml-2 ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {/* Dropdown Menu */}
        {isOpen && (
          <div className="absolute right-2 z-50 w-full min-w-[240px] mt-2 bg-white border border-gray-100 rounded-[20px] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] p-2 animate-in fade-in zoom-in-95 duration-150 origin-top">
            
            {/* Optional Search */}
            {withSearch && (
              <div className="relative px-2 pb-2 mb-2 border-b border-[#E0E0E0]">
                 <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                 <input 
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-8 py-2.5 bg-white border-none rounded-xl text-sm focus:ring-2 focus:ring-[#E0E0E0] outline-none text-gray-700 placeholder:text-gray-400"
                 />
                 {searchTerm && (
                    <button onClick={() => setSearchTerm('')} className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <X className="w-4 h-4" />
                    </button>
                 )}
              </div>
            )}

            {/* Options List */}
            <div className="max-h-[280px] overflow-y-auto custom-scrollbar px-1">
              {filteredOptions.length === 0 ? (
                <div className="py-6 text-center text-sm text-gray-500">
                  No results found.
                </div>
              ) : (
                filteredOptions.map((option) => {
                  const isSelected = selectedOption?.value === option.value;
                  return (
                  <div
                    key={option.value}
                    onClick={() => handleSelect(option.value)}
                    className={`flex items-center gap-3 px-3 py-3 rounded-xl cursor-pointer group transition-colors mb-1 ${
                      isSelected
                        ? "bg-gray-100 text-gray-900"
                        : "text-gray-700 hover:bg-gray-50 hover:text-gray-900"
                    }`}
                  >
                    {option.icon && (
                      <div className="w-7 h-7 flex-shrink-0 flex items-center justify-center rounded-full overflow-hidden bg-white p-0.5 border border-gray-100">
                         {/* {option.icon} */}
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
                    <div className="flex flex-col">
                        <span className="block font-medium text-[14px] leading-tight">{option.label}</span>
                    </div>
                  </div>
                )})
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CryptoSelect;