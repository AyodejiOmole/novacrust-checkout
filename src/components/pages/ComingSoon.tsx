import { useState } from "react";

import Button from "../common/Button";
import { useFormContext } from "@/context/FormContext";

const ComingSoon: React.FC = () => {
    const { setCurrentStep } = useFormContext();
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitSuccess, setSubmitSuccess] = useState(false);
  
    const handleSubmit = async () => {
      if (!email) return;
      
      try {
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setSubmitSuccess(true);
      } finally {
        setIsSubmitting(false);
      }
    };
  
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="p-6 space-y-8">
          <div className="space-y-4 text-center pt-12">
            <h1 className="text-[32px] font-semibold text-[#013941]">Coming Soon!</h1>
            <p className="text-[#4F4F4F] text-[20px] leading-relaxed">
              Cash to Fiat Loan is almost here.
              <br />
              Enter your email and we'll let you know the moment it's live.
            </p>
          </div>
  
          {submitSuccess ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="text-sm text-green-700 text-center">
                Thank you! We'll notify you when it's ready.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-[#013941]">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0d4d4d]/10 focus:border-[#0d4d4d] transition-all text-gray-900 placeholder:text-gray-400"
              />
            </div>
          )}
        </div>
        <div className="mt-6">
          <Button onClick={handleSubmit} isLoading={isSubmitting} disabled={submitSuccess}>
            {submitSuccess ? 'Subscribed!' : isSubmitting ? 'Subscribing...' : 'Update me'}
          </Button>
        </div>
      </div>
    );
  };

export default ComingSoon;