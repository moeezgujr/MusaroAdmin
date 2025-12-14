import { ArrowLeft } from "lucide-react";

const defaultTabs = [
  "Ad Format & Business Info",
  "Targeting & Keywords",
  "Budget & Bidding",
  "Ad Content",
  "Payment Method",
];

const CampaignLayout = ({
  children,
  activeTab = 0,
  onNext,
  onBack,
  totalSteps = 5,
  tabs = [], // 👈 now accepts custom tabs from props
  isEditMode = false, // 👈 NEW: flag to determine if editing
}) => {
  // ✅ Use custom tab labels if provided, otherwise default
  const finalTabs = tabs.length > 0 ? tabs : defaultTabs.slice(0, totalSteps);

  const isLastStep = activeTab === totalSteps - 1;

  const getButtonText = () => {
    if (totalSteps === 3 && isLastStep) return "Contact Admin to Start";
    if (isLastStep) return isEditMode ? "Update Campaign" : "Launch Campaign";
    return "Next";
  };

  return (
    <div
      className="font-open min-vh-100 d-flex flex-column"
      style={{ background: isEditMode ? "#F8FAFB" : "#F3F7FC" }}
    >
      {/* === Header === */}
      {!isEditMode && (
        <div
          className="container-fluid py-3 px-4 d-flex justify-content-between align-items-center"
          style={{ background: "white", borderBottom: "1px solid #E5E7EB" }}
        >
          <button
            className="d-flex align-items-center p-0 bg-transparent border-0 fw-semibold"
            style={{ fontSize: "16px", color: "#000", cursor: "pointer" }}
            onClick={onBack}
          >
            <ArrowLeft size={18} className="me-2" /> Go Back
          </button>

          <p className="m-0" style={{ fontSize: "15px", color: "#6B7280" }}>
            Promotions &gt;{" "}
            <span className="fw-semibold text-dark">Add Campaign</span>
          </p>
        </div>
      )}

      {/* === Main Content === */}
      <div className="w-100 d-flex justify-content-center mt-4">
        <div style={{ width: isEditMode ? "100%" : "85%", maxWidth: isEditMode ? "none" : "1650px", padding: isEditMode ? "0" : "0 15px" }}>
          {/* === Title + Action Button === */}
          <div className="d-flex justify-content-between align-items-center mb-4 px-1 flex-wrap gap-3">
            <h1 className="fw-semibold text-dark m-0" style={{ fontSize: "22px" }}>
              {isEditMode ? "Edit Campaign" : "Create Campaign"}
            </h1>

            <div className="ms-auto d-flex gap-2">
              {isEditMode && (
                <button
                  className="btn"
                  style={{
                    background: "#F3F4F6",
                    color: "#374151",
                    fontSize: "15px",
                    fontWeight: 600,
                    padding: "10px 32px",
                    borderRadius: "8px",
                    border: "1px solid #E5E7EB",
                  }}
                  onClick={onBack}
                >
                  Back
                </button>
              )}
              <button
                className="btn border-0"
                style={{
                  background: "#CBA640",
                  color: "black",
                  fontSize: "15px",
                  fontWeight: 600,
                  padding: "10px 32px",
                  borderRadius: "8px",
                }}
                onClick={onNext}
              >
                {getButtonText()}
              </button>
            </div>
          </div>

          {/* === Tabs === */}
   {/* === Tabs === */}
<div
  className="d-flex flex-wrap flex-md-nowrap mb-4 w-100"
  style={{ gap: "8px" }}
>
  {finalTabs.map((tab, i) => {
    const isActive = activeTab === i;
    const isCompleted = i < activeTab; // ✅ previous steps

    return (
      <button
        key={i}
        className="flex-fill text-center py-2"
        style={{
          fontSize: "13px",
          fontWeight: isActive || isCompleted ? "600" : "400",
          color: isActive || isCompleted ? "black" : "#6B7280",
          border: "none",
          borderBottom:
            isActive || isCompleted
              ? "3px solid black"
              : "2px solid #D1D5DB",
          background: "transparent",
          outline: "none",
          cursor: "pointer",
          width: "100%",
        }}
        onClick={() => {
          // Optional: allow jumping back to completed steps
          if (isCompleted) onBack(i);
        }}
      >
        {tab}
      </button>
    );
  })}
</div>


          {/* === Dynamic Content === */}
          <div style={{ minHeight: "78vh", paddingBottom: "60px" }}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignLayout;
