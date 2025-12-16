import { Check } from "lucide-react";

import { useFormContext } from "@/context/FormContext";
import CopyButton from "../common/CopyButton";

const SuccessScreen: React.FC = () => {
    const { formData, setCurrentStep } = useFormContext();
  
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md space-y-8 text-center">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center">
              <Check className="w-10 h-10 text-white" strokeWidth={3} />
            </div>
          </div>
  
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold text-[#0a2540]">
              Your transaction is processing.
            </h1>
            <p className="text-gray-600">The recipient will receive it shortly.</p>
          </div>
  
          <div className="bg-gray-50 rounded-2xl p-4 flex items-center justify-between">
            <span className="text-gray-600 text-sm">Transaction ID</span>
            <div className="flex items-center gap-2">
              <span className="font-mono font-medium text-[#0a2540]">{formData.transactionId}</span>
              <CopyButton text={formData.transactionId || ''} />
            </div>
          </div>
  
          <div className="space-y-3">
            <p onClick={() => setCurrentStep(0)} className="text-sm text-[#013941] cursor:pointer">
              Go back to home
            </p>
          </div>
        </div>
      </div>
    );
};

export default SuccessScreen;