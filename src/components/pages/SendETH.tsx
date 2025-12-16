import { useState } from "react";
import { Info } from "lucide-react";

import { useFormContext } from "@/context/FormContext";
import Header from "../common/Header";
import CopyButton from "../common/CopyButton";
import Button from "../common/Button";

const SendETH: React.FC = () => {
    const { formData, updateFormData, setCurrentStep } = useFormContext();
    const [isSubmitting, setIsSubmitting] = useState(false);
  
    const handleSubmit = async () => {
      try {
        setIsSubmitting(true);

        // simulate verification
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // generate transaction ID - just some random values. in production code, the transactionId would be gotten from the api response.
        const transactionId = 'NC' + Math.floor(Math.random() * 1000000000);
        updateFormData({ transactionId });
        
        // ideally, given that this is the end of the multistep form, this would move to the next step of the form, which is the success screen.
        setCurrentStep(4);
      } catch (error) {
        console.error('Verification failed:', error);
      } finally {
        setIsSubmitting(false);
      }
    };
  
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <Header title="Send ETH to the address below" onBack={() => setCurrentStep(2)} />
        <div className="flex flex-col items-center justify-center p-6 space-y-6">
          <div className="bg-[#CCF6E5] rounded-[30px] p-2 flex items-center justify-center margin-auto w-auto">
            <span className="font-mono text-[#013941] text-[14px] font-medium">{'4LiV4YjbxsL6739MKghUd'}</span>
            <CopyButton text={'4LiV4YjbxsL6739MKghUd'} />
          </div>
  
          <div className="bg-gray-50 rounded-2xl p-4 space-y-3 w-full">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Amount to send</span>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-[#0a2540]">{formData.payAmount}</span>
                <CopyButton text={formData.payAmount.replace(' ETH', '')} />
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Network</span>
              <span className="font-medium text-[#0a2540]">ETH</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 text-sm">Wallet</span>
              <span className="font-medium text-[#0a2540]">Other</span>
            </div>
          </div>
  
          <div className="flex items-start gap-3 p-4">
            <Info className="w-4 h-4 text-[#4F4F4F] flex-shrink-0 mt-2" />
            <p className="text-xs text-[#4F4F4F]">
              Only send (USDT) to this address. Ensure the sender is on the (CELO) network
              otherwise you might lose your deposit
            </p>
          </div>
        </div>
        <div className="p-6 border-t border-gray-100">
          <Button onClick={handleSubmit} isLoading={isSubmitting}>
            {isSubmitting ? 'Verifying...' : 'I have sent it'}
          </Button>
        </div>
      </div>
  );
};


export default SendETH;