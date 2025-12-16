import React, { useContext, createContext, useState, useCallback } from "react";

import { MultiStepFormData } from "@/interfaces/formData";

interface FormContextType {
    formData: MultiStepFormData;
    updateFormData: (data: Partial<MultiStepFormData>) => void;
    currentStep: number;
    setCurrentStep: (step: number) => void;
}

interface FormProviderProps {
    children: React.ReactNode
    initialData?: MultiStepFormData
}
  
const FormContext = createContext<FormContextType | undefined>(undefined);
  
export const useFormContext = (): FormContextType => {
    const context = useContext(FormContext);
    if (!context) {
        throw new Error('useFormContext must be used within FormProvider');
    }
    return context;
};

const initialFormData: MultiStepFormData = {
    recipientEmail: '',
    recipientPhoneNumber: '',
    recipientCountryCode: '',
    bank: '',
    accountNumber: '',
    accountName: '',
    payAmount: '1.00',
    receiveAmount: '1.00',
    payCurrency: '',
    receiveCurrency: '',
    payFrom: '',              
    payTo: '',               
    walletAddress: '4LiV4YjbxsL6739MKghUd',
    transactionAmount: '',
    transactionId: '', 
};

export const FormProvider = ({
    children, initialData
}: FormProviderProps) => {
    const [formData, setFormData] = useState<MultiStepFormData>(initialFormData ?? ({} as MultiStepFormData));

    const updateFormData = useCallback((data: Partial<MultiStepFormData>) => {
        setFormData(
            (prev) => ({
                ...prev,
                ...data
            })
        )
    }, []);

    const [currentStep, setCurrentStep] = useState(0);

    return (
        <FormContext.Provider
            value={{
                formData,
                updateFormData,
                setCurrentStep,
                currentStep
            }}
        >
            {children}
        </FormContext.Provider>
    )
}