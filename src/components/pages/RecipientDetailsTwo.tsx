import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import z from "zod";
import { ChevronDown } from "lucide-react";

import { useFormContext } from "@/context/FormContext";
import { step2Schema } from "@/interfaces/formData";
import Input from "../common/Input";
import Header from "../common/Header";
import Button from "../common/Button";

const RecipientDetailsTwo: React.FC = () => {
    const { formData, updateFormData, setCurrentStep } = useFormContext();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);
  
    const {
      control,
      handleSubmit,
      formState: { errors },
    } = useForm({
      resolver: zodResolver(step2Schema),
      defaultValues: {
        recipientEmail: formData.recipientEmail,
        recipientPhoneNumber: formData.recipientPhoneNumber,
        recipientCountryCode: formData.recipientCountryCode,
      },
      mode: 'onBlur',
    });
  
    const onSubmit = async (data: z.infer<typeof step2Schema>) => {
      try {
        setIsSubmitting(true);
        setSubmitError(null);
        
        // // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Update shared form state
        updateFormData(data);
        
        // Move to next step
        setCurrentStep(3);
      } catch (error) {
        console.log("An error occured: ", error);
        setSubmitError('Failed to submit. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };
  
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header title="Recipient details" onBack={() => setCurrentStep(0)} />
        <form onSubmit={handleSubmit(onSubmit)} className="flex-1 flex flex-col">
          <div className="flex-1 p-6 space-y-6">
            <Controller
              name="recipientEmail"
              control={control}
              render={({ field }) => (
                <Input
                  label="Recipient email"
                  placeholder="Enter recipient email"
                  error={errors.recipientEmail?.message}
                  type="email"
                  {...field}
                />
              )}
            />
  
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#013941]">
                Recipient phone number
              </label>
              <div className="flex">
                <Controller
                  name="recipientCountryCode"
                  control={control}
                  render={({ field }) => (
                    <div className="relative w-32">
                      <select
                        {...field}
                        className="w-full px-2 py-4 rounded-tl-[30px] rounded-bl-[30px]  border border-gray-200 focus:outline-none appearance-none bg-[#FCFCFC] text-gray-900 text-sm"
                      >
                        <option value="+234" className="text-xs">+234 🇳🇬 </option>
                        <option value="+1" className="text-xs">+1 🇺🇸</option>
                        <option value="+44" className="text-xs">+44 🇬🇧</option>
                      </select>
                      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                    </div>
                  )}
                />
                <div className="flex-1">
                  <Controller
                    name="recipientPhoneNumber"
                    control={control}
                    render={({ field }) => (
                      <input
                        {...field}
                        type="tel"
                        placeholder="000 - 000 - 00000"
                        className={`w-full px-4 py-3.5 rounded-tr-[30px] rounded-br-[30px] border ${
                          errors.recipientPhoneNumber ? 'border-red-300' : 'border-gray-200'
                        } focus:outline-none transition-all text-gray-900 placeholder:text-gray-400`}
                      />
                    )}
                  />
                </div>
              </div>
              {errors.recipientPhoneNumber && (
                <p className="text-sm text-red-500">{errors.recipientPhoneNumber.message}</p>
              )}
            </div>
  
            {submitError && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm text-red-600">{submitError}</p>
              </div>
            )}
          </div>
          <div className="p-6 border-t border-gray-100">
            <Button type="submit" isLoading={isSubmitting} disabled={isSubmitting}>
              {isSubmitting ? 'Submitting...' : 'Next'}
            </Button>
          </div>
        </form>
      </div>
    );
  };

export default RecipientDetailsTwo;