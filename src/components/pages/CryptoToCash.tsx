"use client"

import RecipientDetailsTwo from "./RecipientDetailsTwo";
import SuccessScreen from "./SuccessScreen";
import FirstScreen from "./FirstScreen";
import RecipientDetailsOne from "./RecipientDetailsOne";
import SendETH from "./SendETH";
import { useFormContext } from "@/context/FormContext";

const CryptoToCash = () => {
    const { currentStep } = useFormContext();

    console.log(currentStep);

    return (
        <>
            {currentStep === 0 && <FirstScreen />}
            {currentStep === 1 && <RecipientDetailsOne />}
            {currentStep === 2 && <RecipientDetailsTwo />}
            {currentStep === 3 && <SendETH  />}
            {currentStep === 4 && <SuccessScreen />}
        </>
    );
}

export default CryptoToCash;