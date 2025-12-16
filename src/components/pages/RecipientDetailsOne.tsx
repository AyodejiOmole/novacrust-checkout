import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";

import Input from "../common/Input";
import Button from "../common/Button";
import { useFormContext } from "@/context/FormContext";
import { step1Schema } from "@/interfaces/formData";
import Header from "../common/Header";
import Select from "../common/Select";

const banks = [
    { label: "GT Bank", value: "GTBank" },
    { label: "Opay", value: "Opay" },
    { label: "Access Bank", value: "Access Bank" },
    { label: "Firstbank", value: "Firstbank" },
]

const RecipientDetailsOne = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const { formData, setCurrentStep } = useFormContext();
  
    const {
      control,
      handleSubmit,
      formState: { errors },
    } = useForm({
      resolver: zodResolver(step1Schema),
      defaultValues: {
        bank: '',
        accountNumber: '',
        accountName: 'ODUTUGA GBEKE',
      },
      mode: 'onBlur',
    });
  
    const onSubmit = async (data: z.infer<typeof step1Schema>) => {
      try {
        setIsSubmitting(true);
        setSubmitError(null);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        console.log('Recipient details:', data);
        setCurrentStep(2);
      } catch (error) {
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
              name="bank"
              control={control}
              render={({ field }) => (
                <Select
                  label="Bank"
                  placeholder="Select an option"
                  options={banks}
                  error={errors.bank?.message}
                  {...field}
                />
              )}
            />
  
            <Controller
              name="accountNumber"
              control={control}
              render={({ field }) => (
                <Input
                  label="Account number"
                  placeholder="Enter your account number"
                  error={errors.accountNumber?.message}
                  type="tel"
                  {...field}
                />
              )}
            />
  
            <Controller
              name="accountName"
              control={control}
              render={({ field }) => (
                <Input
                  label="Account name"
                  placeholder=""
                  disabled
                  {...field}
                />
              )}
            />
  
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

export default RecipientDetailsOne;