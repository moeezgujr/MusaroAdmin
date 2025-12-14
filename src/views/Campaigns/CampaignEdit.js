import React, { useState, useCallback, useEffect } from "react";
import { useHistory, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import CampaignLayout from "../../components/Campaigns/CampaignLayout";
import AddFormatBusinessInfo from "../../components/Campaigns/AddFormatBusinessInfo";
import TargetingAndKeywords from "../../components/Campaigns/TargetingAndKeywords";
import Budget2 from "../../components/ProductInReelsForm/budget2";
import BudgetAndBidding from "../../components/Campaigns/BudgetAndBidding";
import AdContent from "../../components/Campaigns/AdContent";
import PaymentMethod from "../../components/Campaigns/PaymentMethod";
import { getCampaignById, updateCampaign } from "../../Apis/Campaign";

function CampaignEdit() {
  const history = useHistory();
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(0);
  const [selectedType, setSelectedType] = useState("reel-overlay");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    step1: {},
    step2: {},
    step3: {},
    step4: {},
    step5: "",
  });

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const fetchCampaign = async () => {
    try {
      setLoading(true);
      const response = await getCampaignById(id);
      
      if (response && response.data) {
        const campaign = response.data;
        
        // Map campaign data to form structure
        const mappedData = {
          step1: {
            selectedFormat: campaign.adFormat || "REEL_OVERLAY",
            businessName: campaign.businessName || "",
            campaignName: campaign.campaignName || "",
            campaignType: campaign.campaignType || "VIDEO",
            campaignGoal: campaign.campaignGoal || "SALES",
          },
          step2: {
            keywords: campaign.targeting?.keywords || [],
            country: campaign.targeting?.country || "",
            cities: campaign.targeting?.cities || [],
            ages: campaign.targeting?.ages || [],
            gender: campaign.targeting?.gender || "ALL",
            interests: campaign.targeting?.interests || [],
          },
          step3: {
            budgetType: campaign.budget?.type || "DAILY_BUDGET",
            amount: campaign.budget?.amount || 0,
            startDate: campaign.budget?.startDate || "",
            endDate: campaign.budget?.endDate || "",
            strategy: campaign.biddingStrategy || "MAXIMIZE_CLICKS",
          },
          step4: {
            adGroupName: campaign.adContent?.adGroupName || "",
            headlines: campaign.adContent?.headlines || [],
            description: campaign.adContent?.description || "",
            ctaText: campaign.adContent?.ctaText || "",
            linkOption: campaign.adContent?.clickBehavior?.type || "URL",
            linkValue: campaign.adContent?.clickBehavior?.value || "",
            mediaUrls: campaign.adContent?.mediaUrls || [],
          },
          step5: campaign.payment?.method || "",
        };

        setFormData(mappedData);
        
        // Set the ad format type
        const formatType = campaign.adFormat?.toLowerCase().replace(/_/g, "-") || "reel-overlay";
        setSelectedType(formatType);
        
      } else {
        toast.error("Failed to fetch campaign details");
        history.push("/admin/campaigns");
      }
    } catch (error) {
      console.error("Error fetching campaign:", error);
      toast.error("Failed to fetch campaign details");
      history.push("/admin/campaigns");
    } finally {
      setLoading(false);
    }
  };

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
    (data) => setFormData((prev) => ({ ...prev, step5: data.paymentMethod })),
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

  // Update campaign via API
  const handleUpdateCampaign = async () => {
    try {
      setIsSubmitting(true);
      
      // Prepare the update payload
      const updatePayload = {
        step1: formData.step1,
        step2: formData.step2,
        step3: formData.step3,
        step4: formData.step4,
        step5: formData.step5,
      };

      console.log("📤 Updating Campaign Data:", updatePayload);

      const response = await updateCampaign(id, updatePayload);

      if (response && !response.error) {
        toast.success("Campaign updated successfully!");
        
        // Redirect to campaigns list after 1.5 seconds
        setTimeout(() => {
          history.push("/admin/campaigns");
        }, 1500);
      } else {
        toast.error(response.error || response.message || "Failed to update campaign");
      }
    } catch (error) {
      console.error("Error updating campaign:", error);
      toast.error("Failed to update campaign. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Navigation handlers
  const handleNext = () => {
    if (activeTab < totalSteps - 1) {
      setActiveTab((prev) => prev + 1);
    } else {
      // Last step - update campaign
      handleUpdateCampaign();
    }
  };

  const handleBack = () => {
    if (activeTab > 0) {
      setActiveTab((prev) => prev - 1);
    } else {
      // If on first step, go back to campaigns list
      history.push("/admin/campaigns");
    }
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
            initialData={formData.step1}
          />
        );
      case 1:
        return (
          <TargetingAndKeywords
            onDataChange={handleStep2Change}
            formData={formData.step2}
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

  if (loading) {
    return (
      <div className="content" style={{ maxWidth: "100%", overflowX: "hidden" }}>
        <Skeleton height={80} style={{ marginBottom: 20, borderRadius: 12 }} />
        <Skeleton height={400} style={{ borderRadius: 12 }} />
      </div>
    );
  }

  return (
    <CampaignLayout
      activeTab={activeTab}
      onNext={handleNext}
      onBack={handleBack}
      totalSteps={totalSteps}
      tabs={tabs}
      formData={formData}
      isSubmitting={isSubmitting}
      isEditMode={true}
    >
      {renderStep()}
    </CampaignLayout>
  );
}

export default CampaignEdit;
