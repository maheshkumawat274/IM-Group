import React from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";

// We import our newly created reusable PhoneNumberInput
import PhoneNumberInput from "./PhoneNumberInput";

// 1. Define the validation schema with Zod
// Standard E.164 phone number pattern: starts with + followed by 1 to 14 digits
const phoneRegex = /^\+?[1-9]\d{1,14}$/;

const formSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().refine((val) => phoneRegex.test(val), {
    message: "Please enter a valid international phone number (e.g. +91 98765 43210)",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export const PhoneFormExample: React.FC = () => {
  // 2. Initialize React Hook Form
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormValues>({
    defaultValues: {
      fullName: "",
      phone: "", // Set default empty, will start with +91 (India) in input if configured
    },
  });

  // 3. Handle Submit
  const onSubmit = async (data: FormValues) => {
    // Wait mock 1s
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Form Data Submitted:", data);
    alert(`Success!\nName: ${data.fullName}\nPhone (E.164): ${data.phone}`);
    reset();
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
      <h3 className="text-lg font-bold text-gray-900 mb-2">Example Partnership Form</h3>
      <p className="text-xs text-gray-500 mb-6">
        Demonstrates React Hook Form & Zod integration with the custom phone input.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Full Name Field */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-mono uppercase text-gray-500 mb-1">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-1 ${
              errors.fullName
                ? "border-red-500 focus:ring-red-500 focus:border-red-500 text-red-900"
                : "border-gray-200 focus:ring-brand-blue-500 focus:border-brand-blue-500 text-gray-900"
            }`}
            placeholder="John Doe"
            // Use standard controller or bind directly
            {...control.register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-500">{errors.fullName.message}</p>
          )}
        </div>

        {/* Custom Phone Number Input Field integrated via RHF Controller */}
        <div>
          <label htmlFor="example-phone" className="block text-xs font-mono uppercase text-gray-500 mb-1">
            Phone Number
          </label>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneNumberInput
                id="example-phone"
                value={field.value}
                onChange={field.onChange}
                error={errors.phone?.message}
                placeholder="Enter phone number"
              />
            )}
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-brand-gold-500 hover:bg-brand-gold-600 text-white font-medium py-2.5 px-4 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-brand-gold-400 focus:ring-offset-2 disabled:opacity-50 text-sm"
        >
          {isSubmitting ? "Submitting..." : "Submit Inquiry"}
        </button>
      </form>
    </div>
  );
};

export default PhoneFormExample;
