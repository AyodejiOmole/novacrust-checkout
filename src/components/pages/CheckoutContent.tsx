"use client";

import { useState } from "react";

import { useFormContext } from "@/context/FormContext";
import ComingSoon from "./ComingSoon";
import CryptoToCash from "./CryptoToCash";

const CheckoutContent = () => {
    const { currentStep } = useFormContext();

    const [activeTab, setActiveTab] = useState<"c2c" | "cash2crypto" | "loan">("c2c");

    const hiddenTabs = [1, 2, 3, 4, 5]

    const hideTabs = activeTab === "c2c" && currentStep > 0;

    return (
        <main className="min-h-screen w-full bg-slate-50 flex flex-col items-center justify-center p-4 font-sans text-slate-900">
            <div className="w-full lg:w-1/2 flex flex-col items-center justify-center rounded-[32px] border border-gray-100 bg-white py-6 px-4 shadow-sm">
                {/* Navigation Tabs */}

                {!hideTabs && 
                    <div className="mb-8 flex rounded-full bg-gray-100 p-1 w-2/3">
                        <button 
                            onClick={() => { setActiveTab("c2c"); }}
                            className={`
                                flex-1 rounded-full py-2 text-sm font-medium transition-all
                                ${activeTab === "c2c" ? "bg-[#013C41] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}
                            `}
                        >
                            Crypto to cash
                        </button>
                        <button 
                            onClick={() => setActiveTab("cash2crypto")}
                            className={`
                                flex-1 rounded-full py-2 text-sm font-medium transition-all
                                ${activeTab === "cash2crypto" ? "bg-[#013C41] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}
                            `}
                        >
                            Cash to crypto
                        </button>
                        <button 
                            onClick={() => setActiveTab("loan")}
                            className={`
                                flex-1 rounded-full py-2 text-sm font-medium transition-all
                                ${activeTab === "loan" ? "bg-[#013C41] text-white shadow-sm" : "text-gray-500 hover:text-gray-700"}
                            `}
                        >
                            Crypto to fiat loan
                        </button>
                    </div>
                }

                <div className="min-h-[400px] w-full">
                    {activeTab === "cash2crypto" && <ComingSoon />}
                    {activeTab === "loan" && <ComingSoon />}
                    {activeTab === "c2c" && <CryptoToCash />}
                </div>
            </div>
        </main>
    )
}

export default CheckoutContent;