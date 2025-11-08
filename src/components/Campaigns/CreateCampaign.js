import React, { useState, useCallback } from "react";
import CampaignLayout from "./CampaignLayout";
import AddFormatBusinessInfo from "./AddFormatBusinessInfo";
import TargetingAndKeywords from "./TargetingAndKeywords";
import Budget2 from "../ProductInReelsForm/budget2";
import BudgetAndBidding from "./BudgetAndBidding";
import AdContent from "./AdContent";
import PaymentMethod from "./PaymentMethod";

export default function CreateCampaign() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("reel-overlay");
  const [formData, setFormData] = useState({
    step1: {}, // Ad Format & Business Info
    step2: {}, // Targeting & Keywords
    step3: {}, // Budget & Bidding
    step4: {}, // Ad Content
    step5: "", // Payment Method
  });

  const isProductInReel = selectedType === "product-in-reel";

  // Handlers for each step
  const handleStep1Change = useCallback(
    (data) => setFormData((prev) => ({ ...prev, step1: data })),
    []
  );
  const handleStep2Change = useCallback(
    (data) => setFormData((prev) => ({ ...prev, step2: data })),
    []
  );
  const handleStep3Change = useCallback(
    (data) => setFormData((prev) => ({ ...prev, step3: data })),
    []
  );
  const handleStep4Change = useCallback(
    (data) => setFormData((prev) => ({ ...prev, step4: data })),
    []
  );
  const handleStep5Change = useCallback(
    (data) => setFormData((prev) => ({ ...prev, step5: data })),
    []
  );

  // Define the tabs
  const tabs = isProductInReel
    ? ["Ad Format & Business Info", "Targeting & Keywords", "Budget & Bidding"]
    : [
        "Ad Format & Business Info",
        "Targeting & Keywords",
        "Budget & Bidding",
        "Ad Content",
        "Payment Method",
      ];

  const totalSteps = tabs.length;

  // Navigation handlers
  const handleNext = () => {
    if (activeTab < totalSteps - 1) {
      setActiveTab((prev) => prev + 1);
    } else {
      console.log("✅ Final Campaign Data:", formData);
    }
  };

  const handleBack = () => {
    if (activeTab > 0) setActiveTab((prev) => prev - 1);
  };

  // Render step components
  const renderStep = () => {
    switch (activeTab) {
      case 0:
        return (
          <AddFormatBusinessInfo
            defaultFormat={selectedType}
            onSelectType={setSelectedType}
            onDataChange={handleStep1Change}
          />
        );
      case 1:
        return (
          <TargetingAndKeywords
            onDataChange={handleStep2Change}
            formData={formData.step2} // optional: for editing previously selected values
          />
        );
      case 2:
        return isProductInReel ? (
          <Budget2 onDataChange={handleStep3Change} formData={formData.step3} />
        ) : (
          <BudgetAndBidding onDataChange={handleStep3Change} formData={formData.step3} />
        );
      case 3:
        return <AdContent onDataChange={handleStep4Change} formData={formData.step4} />;
      case 4:
        return (
          <PaymentMethod
            formData={formData}
            onDataChange={handleStep5Change}
          />
        );
      default:
        return null;
    }
  };

  return (
    <CampaignLayout
      activeTab={activeTab}
      onNext={handleNext}
      onBack={handleBack}
      totalSteps={totalSteps}
      tabs={tabs}
      formData={formData} // optional: can pass to layout if needed
    >
      {renderStep()}
    </CampaignLayout>
  );
}
