
import React from 'react';

interface MultiSelectGroupProps {
  label: string;
  id: string;
  selectedOptions: string[];
  onChange: (name: string, selectedValues: string[]) => void;
  options: { value: string; label: string; description?: string }[];
  required: boolean;
  error?: string;
}

const MultiSelectGroup: React.FC<MultiSelectGroupProps> = ({ label, id, selectedOptions, onChange, options, required, error }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-black text-indigo-900 mb-4 uppercase tracking-wider">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {options.map(option => (
          <button 
            key={option.value} 
            type="button"
            className={`px-4 py-4 rounded-2xl text-left transition-all duration-200 border-2 flex flex-col justify-between h-full ${
              selectedOptions.includes(option.value) 
                ? 'bg-indigo-700 border-indigo-800 text-white shadow-lg scale-[1.02]' 
                : 'bg-white border-gray-100 text-gray-600 hover:border-indigo-200 hover:bg-indigo-50/30'
            }`}
            onClick={() => {
                const isSelected = selectedOptions.includes(option.value);
                const newSelectedOptions = isSelected
                    ? selectedOptions.filter((o) => o !== option.value)
                    : [...selectedOptions, option.value];
                onChange(id, newSelectedOptions);
            }}
          >
            <div>
              <p className={`font-black text-[11px] uppercase tracking-tighter mb-1 ${selectedOptions.includes(option.value) ? 'text-white' : 'text-indigo-900'}`}>
                {option.label}
              </p>
              {option.description && (
                <p className={`text-[9px] leading-tight font-medium ${selectedOptions.includes(option.value) ? 'text-indigo-100' : 'text-gray-400'}`}>
                  {option.description}
                </p>
              )}
            </div>
            {selectedOptions.includes(option.value) && (
              <div className="mt-2 flex justify-end">
                <div className="bg-white/20 rounded-full p-0.5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      {error && <p className="mt-2 text-xs text-red-600 font-bold ml-4">{error}</p>}
    </div>
  );
};

export default MultiSelectGroup;
