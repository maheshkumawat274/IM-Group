import React from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

// Let's create a custom declaration or use type cast to prevent type errors from missing typings
const CustomPhoneInput = PhoneInput as any;

export interface PhoneNumberInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: string;
  className?: string;
  id?: string;
}

export const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  value,
  onChange,
  placeholder = "Enter phone number",
  disabled = false,
  error,
  className = "",
  id = "phone-input",
}) => {
  return (
    <div className={`w-full text-left ${className}`} id={`${id}-wrapper`}>
      <div className="relative">
        <CustomPhoneInput
          country="in" // Set India as default country
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          enableSearch={true} // Enable country search
          searchPlaceholder="Search country..."
          searchNotFound="No country found"
          autocompleteSearch={true}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${id}-error` : undefined}
          inputProps={{
            id,
            name: "phone",
            required: true,
            "aria-label": "Phone Number",
          }}
          // We override classes using react-phone-input-2's class props and tailor with tailwind
          containerClass="react-tel-container"
          inputClass={`!w-full !h-11 !pl-14 !pr-4 !py-2.5 !rounded-lg !border !bg-white !text-sm !font-sans !transition-all !focus:outline-none !focus:ring-1 ${
            error
              ? "!border-red-500 !focus:ring-red-500 !focus:border-red-500 text-red-900"
              : "!border-gray-200 !focus:ring-brand-blue-500 !focus:border-brand-blue-500 !text-gray-900"
          } ${disabled ? "!bg-gray-50 !text-gray-400 !cursor-not-allowed" : ""}`}
          buttonClass={`!h-[42px] !border-r !border-gray-200 !bg-transparent !rounded-l-lg !transition-all !hover:bg-gray-50/50 ${
            error ? "!border-red-500" : "!border-gray-200"
          }`}
          dropdownClass="custom-phone-dropdown"
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1 font-sans" id={`${id}-error`}>
          <span className="w-1 h-1 rounded-full bg-red-500 inline-block" /> {error}
        </p>
      )}
    </div>
  );
};

export default PhoneNumberInput;
