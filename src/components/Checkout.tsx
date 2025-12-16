"use client";

import { FormProvider } from "@/context/FormContext";

import CheckoutContent from "./pages/CheckoutContent";

const Checkout = () => {
    return (
        <FormProvider>
            <CheckoutContent />
        </FormProvider>
    );
}

export default Checkout;