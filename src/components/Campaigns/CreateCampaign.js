import React, { useState, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import CampaignLayout from "./CampaignLayout";
import AddFormatBusinessInfo from "./AddFormatBusinessInfo";
import TargetingAndKeywords from "./TargetingAndKeywords";
import Budget2 from "../ProductInReelsForm/budget2";
import BudgetAndBidding from "./BudgetAndBidding";
import AdContent from "./AdContent";
import PaymentMethod from "./PaymentMethod";
import { createCampaign } from "../../Apis/Campaign";

export default function CreateCampaign() {
  const history = useHistory();
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("reel-overlay");
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  // Submit campaign to API
  const handleSubmitCampaign = async () => {
    try {
      setIsSubmitting(true);
      
      // Prepare the campaign data according to API format
      const campaignPayload = {
        step1: formData.step1,
        step2: formData.step2,
        step3: formData.step3,
        step4: formData.step4,
        step5: formData.step5,
      };

      console.log("📤 Submitting Campaign Data:", campaignPayload);

      const response = await createCampaign(campaignPayload);

      if (response && !response.error) {
        toast.success("Campaign created successfully!");
        
        // Redirect to campaigns list or dashboard after 1.5 seconds
        setTimeout(() => {
          history.push("/admin/traderdashboard");
        }, 1500);
      } else {
        toast.error(response.error || response.message || "Failed to create campaign");
      }
    } catch (error) {
      console.error("Error creating campaign:", error);
      toast.error("Failed to create campaign. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Navigation handlers
  const handleNext = () => {
    if (activeTab < totalSteps - 1) {
      setActiveTab((prev) => prev + 1);
    } else {
      // Last step - submit campaign
      handleSubmitCampaign();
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
      formData={formData}
      isSubmitting={isSubmitting}
    >
      {renderStep()}
    </CampaignLayout>
  );
}
