import React, { useState, useEffect } from "react";
import { Card, Row, Col, Badge, Button } from "react-bootstrap";
import { useHistory, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { getCampaignById } from "../../Apis/Campaign";
import "../UserManagement/style.css";

function CampaignView() {
  const history = useHistory();
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  const fetchCampaign = async () => {
    try {
      setLoading(true);
      const response = await getCampaignById(id);
      
      if (response && response.data) {
        setCampaign(response.data);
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

  const getStatusBadge = (status) => {
    const statusConfig = {
      ACTIVE: { color: "#027A48", backgroundColor: "#ECFDF3", text: "Active" },
      PAUSED: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Paused" },
      COMPLETED: { color: "#6B7280", backgroundColor: "#F3F4F6", text: "Completed" },
      PENDING_PAYMENT: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Pending Payment" },
      PENDING_ADMIN_APPROVAL: { color: "#B35309", backgroundColor: "#FFFBEB", text: "Pending Approval" },
      REJECTED: { color: "#B42318", backgroundColor: "#FEF3F2", text: "Rejected" },
    };

    const config = statusConfig[status] || { color: "#6B7280", backgroundColor: "#F3F4F6", text: status };
    return (
      <span
        style={{
          color: config.color,
          backgroundColor: config.backgroundColor,
          borderRadius: "16px",
          padding: "4px 12px",
          fontSize: "13px",
          fontWeight: "500",
          display: "inline-block",
          whiteSpace: "nowrap"
        }}
      >
        {config.text}
      </span>
    );
  };

  const formatDate = (dateString) => {
    if (!dateString) return "-";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  const InfoCard = ({ title, children, icon }) => (
    <div style={{
      backgroundColor: "white",
      borderRadius: "12px",
      padding: "20px",
      border: "1px solid #E5E7EB",
      marginBottom: "20px",
      height: "100%"
    }}>
      <div style={{ display: "flex", alignItems: "center", marginBottom: "16px" }}>
        {icon && <span style={{ marginRight: "8px", fontSize: "20px" }}>{icon}</span>}
        <h6 style={{ margin: 0, fontWeight: "600", fontSize: "16px", color: "#111827" }}>
          {title}
        </h6>
      </div>
      {children}
    </div>
  );

  const InfoRow = ({ label, value, fullWidth = false }) => (
    <div style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "12px 0",
      borderBottom: "1px solid #F3F4F6",
      flexWrap: fullWidth ? "wrap" : "nowrap"
    }}>
      <span style={{ fontWeight: "500", color: "#6B7280", fontSize: "14px", minWidth: fullWidth ? "100%" : "40%" }}>
        {label}
      </span>
      <span style={{ fontWeight: "500", color: "#111827", fontSize: "14px", textAlign: "right", wordBreak: "break-word" }}>
        {value || "-"}
      </span>
    </div>
  );

  if (loading) {
    return (
      <div className="content" style={{ maxWidth: "100%", overflowX: "hidden" }}>
        <Skeleton height={60} style={{ marginBottom: 20, borderRadius: 12 }} />
        <Row>
          <Col md={6}>
            <Skeleton height={300} style={{ marginBottom: 20, borderRadius: 12 }} />
          </Col>
          <Col md={6}>
            <Skeleton height={300} style={{ marginBottom: 20, borderRadius: 12 }} />
          </Col>
        </Row>
        <Skeleton height={200} style={{ borderRadius: 12 }} />
      </div>
    );
  }

  if (!campaign) {
    return null;
  }

  return (
    <div className="content" style={{ maxWidth: "100%", overflowX: "hidden" }}>
      {/* Header */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "24px",
        flexWrap: "wrap",
        gap: "16px"
      }}>
        <div>
          <h2 style={{ fontSize: "clamp(18px, 4vw, 24px)", fontWeight: "600", color: "#111827", margin: "0 0 8px 0" }}>
            {campaign.campaignName || "Campaign Details"}
          </h2>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
            {getStatusBadge(campaign.status)}
            <span style={{ color: "#6B7280", fontSize: "14px" }}>
              Created {formatDate(campaign.createdAt)}
            </span>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <Button
            className="addaccountBtn"
            onClick={() => history.push(`/admin/campaign-edit/${id}`)}
            style={{
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: "500",
              borderRadius: "8px"
            }}
          >
            Edit Campaign
          </Button>
          <Button
            onClick={() => history.push("/admin/campaigns")}
            style={{
              padding: "8px 16px",
              fontSize: "14px",
              fontWeight: "500",
              borderRadius: "8px",
              backgroundColor: "white",
              color: "#374151",
              border: "1px solid #E5E7EB"
            }}
          >
            Back to List
          </Button>
        </div>
      </div>

      {/* Campaign Overview */}
      <Row>
        <Col md={4} sm={6}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "20px",
            border: "1px solid #E5E7EB",
            marginBottom: "20px"
          }}>
            <div style={{ color: "#6B7280", fontSize: "14px", marginBottom: "8px" }}>Total Budget</div>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#111827" }}>
              SAR {campaign.budget?.totalBudget?.toLocaleString() || "0"}
            </div>
            <div style={{ color: "#6B7280", fontSize: "12px", marginTop: "4px" }}>
              {campaign.budget?.type?.replace(/_/g, " ") || ""}
            </div>
          </div>
        </Col>
        <Col md={4} sm={6}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "20px",
            border: "1px solid #E5E7EB",
            marginBottom: "20px"
          }}>
            <div style={{ color: "#6B7280", fontSize: "14px", marginBottom: "8px" }}>Clicks</div>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#027A48" }}>
              {campaign.performance?.clicks?.toLocaleString() || "0"}
            </div>
            <div style={{ color: "#6B7280", fontSize: "12px", marginTop: "4px" }}>
              Total clicks received
            </div>
          </div>
        </Col>
        <Col md={4} sm={6}>
          <div style={{
            backgroundColor: "white",
            borderRadius: "12px",
            padding: "20px",
            border: "1px solid #E5E7EB",
            marginBottom: "20px"
          }}>
            <div style={{ color: "#6B7280", fontSize: "14px", marginBottom: "8px" }}>Impressions</div>
            <div style={{ fontSize: "28px", fontWeight: "700", color: "#7C3AED" }}>
              {campaign.performance?.impressions?.toLocaleString() || "0"}
            </div>
            <div style={{ color: "#6B7280", fontSize: "12px", marginTop: "4px" }}>
              Times ad was shown
            </div>
          </div>
        </Col>
      </Row>

      {/* Campaign Details */}
      <Row>
        <Col md={6}>
          <InfoCard title="Basic Information" icon="ℹ️">
            <InfoRow label="Campaign Name" value={campaign.campaignName} />
            <InfoRow label="Business Name" value={campaign.businessName} />
            <InfoRow label="Ad Format" value={campaign.adFormat?.replace(/_/g, " ")} />
            <InfoRow label="Campaign Type" value={campaign.campaignType} />
            <InfoRow label="Campaign Goal" value={campaign.campaignGoal?.replace(/_/g, " ")} />
            <InfoRow label="Bidding Strategy" value={campaign.biddingStrategy?.replace(/_/g, " ")} />
          </InfoCard>
        </Col>

        <Col md={6}>
          <InfoCard title="Budget & Schedule" icon="💰">
            <InfoRow label="Budget Type" value={campaign.budget?.type?.replace(/_/g, " ")} />
            <InfoRow label="Amount" value={`SAR ${campaign.budget?.amount?.toLocaleString() || "0"}`} />
            <InfoRow label="Total Budget" value={`SAR ${campaign.budget?.totalBudget?.toLocaleString() || "0"}`} />
            <InfoRow label="Start Date" value={formatDate(campaign.budget?.startDate)} />
            <InfoRow label="End Date" value={formatDate(campaign.budget?.endDate)} />
            <InfoRow label="Total Days" value={campaign.budget?.totalDays} />
          </InfoCard>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <InfoCard title="Targeting" icon="🎯">
            <InfoRow label="Country" value={campaign.targeting?.country} />
            <InfoRow 
              label="Cities" 
              value={campaign.targeting?.cities?.join(", ")} 
              fullWidth={campaign.targeting?.cities?.length > 2}
            />
            <InfoRow label="Ages" value={campaign.targeting?.ages?.join(", ")} />
            <InfoRow label="Gender" value={campaign.targeting?.gender} />
            <InfoRow 
              label="Interests" 
              value={campaign.targeting?.interests?.join(", ")} 
              fullWidth={campaign.targeting?.interests?.length > 2}
            />
            <InfoRow 
              label="Keywords" 
              value={campaign.targeting?.keywords?.join(", ")} 
              fullWidth={campaign.targeting?.keywords?.length > 2}
            />
          </InfoCard>
        </Col>

        <Col md={6}>
          <InfoCard title="Ad Content" icon="📝">
            <InfoRow label="Ad Group Name" value={campaign.adContent?.adGroupName} />
            <InfoRow 
              label="Headlines" 
              value={campaign.adContent?.headlines?.join(" | ")} 
              fullWidth={true}
            />
            <InfoRow label="Description" value={campaign.adContent?.description} fullWidth={true} />
            <InfoRow label="CTA Text" value={campaign.adContent?.ctaText} />
            <InfoRow label="Click Behavior" value={campaign.adContent?.clickBehavior?.type} />
            <InfoRow 
              label="Destination" 
              value={campaign.adContent?.clickBehavior?.value} 
              fullWidth={true}
            />
          </InfoCard>
        </Col>
      </Row>

      {/* Media */}
      {campaign.adContent?.mediaUrls && campaign.adContent.mediaUrls.length > 0 && (
        <InfoCard title="Media Assets" icon="🖼️">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "16px" }}>
            {campaign.adContent.mediaUrls.map((url, index) => (
              <div key={index} style={{
                borderRadius: "8px",
                overflow: "hidden",
                border: "1px solid #E5E7EB",
                backgroundColor: "#F9FAFB"
              }}>
                {url.match(/\.(jpg|jpeg|png|gif|webp)$/i) ? (
                  <img 
                    src={url} 
                    alt={`Media ${index + 1}`} 
                    style={{ width: "100%", height: "150px", objectFit: "cover" }}
                  />
                ) : url.match(/\.(mp4|webm|mov)$/i) ? (
                  <video 
                    src={url} 
                    controls 
                    style={{ width: "100%", height: "150px", objectFit: "cover" }}
                  />
                ) : (
                  <div style={{ 
                    padding: "20px", 
                    textAlign: "center",
                    height: "150px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}>
                    <a href={url} target="_blank" rel="noopener noreferrer" style={{ 
                      color: "#D4A756", 
                      textDecoration: "none",
                      fontSize: "14px"
                    }}>
                      View Media {index + 1}
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </InfoCard>
      )}

      {/* Payment Information */}
      <Row>
        <Col md={12}>
          <InfoCard title="Payment Information" icon="💳">
            <Row>
              <Col md={4}>
                <InfoRow label="Payment Method" value={campaign.payment?.method?.toUpperCase()} />
              </Col>
              <Col md={4}>
                <InfoRow label="Payment Status" value={campaign.payment?.status} />
              </Col>
              <Col md={4}>
                <InfoRow label="Transaction ID" value={campaign.payment?.transactionId || "Pending"} />
              </Col>
            </Row>
          </InfoCard>
        </Col>
      </Row>
    </div>
  );
}

export default CampaignView;
