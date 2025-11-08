import { useState, useEffect } from "react";
import "./style.css";

const AddFormatBusinessInfo = ({
  defaultFormat = "full-reel",
  onSelectType,
  onDataChange, // ✅ new prop to send form data to parent
}) => {
  const [selected, setSelected] = useState(defaultFormat);
  const [businessName, setBusinessName] = useState("");
  const [campaignName, setCampaignName] = useState("");
  const [campaignType, setCampaignType] = useState("");
  const [campaignGoal, setCampaignGoal] = useState("");

  const adFormatOptions = [
    { id: "reel-overlay", title: "Reel Overlay Ad", desc: "Service providers own reel" },
    { id: "full-reel", title: "Full Reel Ad", desc: "Traders Ecommerce Product" },
    { id: "product-in-reel", title: "Product In Reel", desc: "Service Provider promoting products" },
  ];

  const campaignTypes = ["Search", "Display", "Video"];
  const goals = ["Sales", "Leads", "Website Traffic", "Brand Awareness"];

  // 🔹 Handle Ad format change
  const handleSelectFormat = (id) => {
    setSelected(id);
    if (onSelectType) onSelectType(id);
  };

  // 🔹 Whenever form values change → send to parent
  useEffect(() => {
    if (onDataChange) {
      onDataChange({
        selectedFormat: selected,
        businessName,
        campaignName,
        campaignType,
        campaignGoal,
      });
    }
  }, [selected, businessName, campaignName, campaignType, campaignGoal]);

  return (
    <div className="add-format-business-info row g-4">
      {/* LEFT */}
      <div className="col-md-6">
        <div
          className="card shadow-sm rounded-4 border-0"
          style={{ minHeight: "340px", marginBottom: "-8px" }}
        >
          <div className="card-body py-3 px-4">
            <h6 className="fw-semibold mb-3">Select the format of the ad</h6>

            <div className="d-flex flex-column gap-3">
              {adFormatOptions.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded border d-flex justify-content-between align-items-center 
                    ${selected === item.id ? "border-warning bg-light" : "border-secondary"}`}
                  onClick={() => handleSelectFormat(item.id)}
                  style={{ cursor: "pointer" }}
                >
                  <div>
                    <p className="fw-semibold small mb-3">{item.title}</p>
                    <p className="text-muted small m-0">{item.desc}</p>
                  </div>

                  <span
                    className={`rounded-circle border d-flex justify-content-center align-items-center 
                      ${selected === item.id ? "border-warning" : ""}`}
                    style={{ width: "18px", height: "18px" }}
                  >
                    {selected === item.id && (
                      <span
                        className="rounded-circle"
                        style={{
                          width: "10px",
                          height: "10px",
                          background: "#D5AE51",
                        }}
                      />
                    )}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="col-md-6 d-flex flex-column gap-3">
        {/* Business Info */}
        <div
          className="card rounded-4 shadow-sm border-0"
          style={{ minHeight: "165px", marginBottom: "-8px" }}
        >
          <div className="card-body py-3 px-4">
            <h6 className="fw-bold mb-3" style={{ fontSize: "16px", color: "#111" }}>
              Business Info
            </h6>
            <small className="text-muted">What's your business name (Optional)</small>

            <input
              className="form-control mt-2 py-2"
              placeholder="Enter business name"
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
              style={{ border: "1px solid #9CA3AF", color: "#111" }}
            />
          </div>
        </div>

        {/* Business Goals */}
        <div className="card rounded-4 shadow-sm border-0" style={{ minHeight: "260px" }}>
          <div className="card-body py-3 px-4">
            <h6 className="fw-bold mb-3" style={{ fontSize: "16px", color: "#111" }}>
              Business Goals
            </h6>

            <h6 className="small fw-semibold mb-3" style={{ fontSize: "14px", color: "#111" }}>
              Campaign Name
            </h6>

            <input
              className="form-control mb-3 py-2"
              placeholder="Enter Campaign Name"
              value={campaignName}
              onChange={(e) => setCampaignName(e.target.value)}
              style={{ border: "1px solid #9CA3AF", color: "#111" }}
            />

            {/* Campaign Types */}
            <p className="small fw-semibold mb-3">Select Campaign Type</p>
            <div className="d-flex gap-4 small mb-3">
              {campaignTypes.map((label) => (
                <label
                  key={label}
                  className="d-flex align-items-center gap-2"
                  style={{ cursor: "pointer" }}
                >
                  <span
                    className="rounded-circle d-flex justify-content-center align-items-center"
                    style={{
                      width: "16px",
                      height: "16px",
                      border: `1px solid ${campaignType === label ? "#D5AE51" : "#111"}`,
                      borderRadius: "50%",
                    }}
                    onClick={() => setCampaignType(label)}
                  >
                    {campaignType === label && (
                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          background: "#D5AE51",
                          borderRadius: "50%",
                        }}
                      />
                    )}
                  </span>
                  <span style={{ color: "#111", fontSize: "13px" }}>
                    {label.toLowerCase()}
                  </span>
                </label>
              ))}
            </div>

            {/* Goals */}
            <p className="small fw-semibold mb-3">Select Goal</p>
            <div className="d-flex flex-wrap gap-3 small">
              {goals.map((goal) => (
                <label key={goal} className="d-flex align-items-center gap-2" style={{ cursor: "pointer" }}>
                  <span
                    className="rounded-circle d-flex justify-content-center align-items-center"
                    style={{
                      width: "16px",
                      height: "16px",
                      border: `1px solid ${campaignGoal === goal ? "#D5AE51" : "#1E293B"}`,
                      borderRadius: "50%",
                    }}
                    onClick={() => setCampaignGoal(goal)}
                  >
                    {campaignGoal === goal && (
                      <span
                        style={{
                          width: "10px",
                          height: "10px",
                          background: "#D5AE51",
                          borderRadius: "50%",
                        }}
                      />
                    )}
                  </span>
                  <span style={{ color: "#1E293B", fontSize: "13px" }}>
                    {goal.toLowerCase()}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFormatBusinessInfo;
