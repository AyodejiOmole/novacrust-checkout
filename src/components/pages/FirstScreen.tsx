import { useState } from "react";

import { useFormContext } from "@/context/FormContext";
import Select from "../common/Select";
import Button from "../common/Button";
import CryptoSelect from "../common/CryptoSelect";

import wallet from "../../../public/wallet.png";
import cryptoWallet from "../../../public/crypto-wallet.png";
import celo from "../../../public/cleo.png";
import tron from "../../../public/tron.png";
import bnb from "../../../public/bnb.png";

const FirstScreen: React.FC = () => {
    const { formData, updateFormData, setCurrentStep } = useFormContext();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    // dummy placeholder for the rate of conversion from one token to a currency or another token. 
    const [rate, setRate] = useState<number>(2);
  
    const currencies = [
      // { value: 'ETH', label: 'ETH', icon: '💎' },
      // { value: 'NGN', label: 'NGN', icon: '🇳🇬' },
      { value: 'USDT-CELO', label: 'USDT - CELO', icon: celo },
      { value: 'USDT-TON', label: 'USDT - TON', icon: tron },
      { value: 'USDT-BNB', label: 'USDT - BNB', icon: bnb },
    ];
  
    const wallets = [
      { value: 'metamask', label: 'Metamask', icon: '🦊' },
      { value: 'rainbow', label: 'Rainbow', icon: '🌈' },
      { value: 'walletconnect', label: 'WalletConnect', icon: cryptoWallet },
      { value: 'other', label: 'Other Crypto Wallets (Binance, Coinbase, Bybit etc)', icon: wallet },
    ];
  
    const handleConvert = async () => {
      setError(null);
      
      if (!formData.payFrom || !formData.payTo) {
        setError('Please select payment source and destination');
        return;
      }
  
      try {
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setCurrentStep(1);
      } catch (error) {
        setError('Conversion failed. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    };
  
    return (
      <div className="min-h-screen bg-white flex flex-col">
        <div className="p-6 space-y-6">  
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <label className="text-[16px] text-[#828282]">You pay</label>
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={formData.payAmount}
                  onChange={(e) => updateFormData({ payAmount: e.target.value })}
                  className="text-[24px] font-semibold text-[#000E10] bg-transparent outline-none w-full"
                />

                <CryptoSelect
                  options={currencies}
                  value={formData.payCurrency}
                  onChange={(value) => updateFormData({ payCurrency: value })}
                  withSearch={true}
                />
              </div>
            </div>
  
            <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
              <label className="text-[16px] text-[#828282]">You receive</label>
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={formData.payAmount ? (Number(formData.payAmount) * rate) : ""}
                  disabled
                  onChange={(e) => updateFormData({ receiveAmount: e.target.value })}
                  className="text-[24px] font-semibold text-[#000E10] bg-transparent outline-none w-full"
                />

                <CryptoSelect
                  options={currencies}
                  value={formData.receiveCurrency}
                  onChange={(value) => updateFormData({ receiveCurrency: value })}
                  withSearch={true}
                />
              </div>
            </div>
  
            <Select
              label="Pay from"
              value={formData.payFrom || ''}
              onChange={(value) => {
                updateFormData({ payFrom: value });
              }}
              placeholder="Select an option"
              options={wallets}
            />
  
            <Select
              label="Pay to"
              value={formData.payTo || ''}
              onChange={(value) => updateFormData({ payTo: value })}
              placeholder="Select an option"
              options={wallets}
            />
  
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}
          </div>
        </div>
  
        <div className="p-6 mt-auto border-t border-gray-100">
          <Button onClick={handleConvert} isLoading={isSubmitting}>
            {isSubmitting ? 'Converting...' : 'Convert Now'}
          </Button>
        </div>
      </div>
    );
};

export default FirstScreen;