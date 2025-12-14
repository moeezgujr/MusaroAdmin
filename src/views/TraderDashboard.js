import React, { useState } from "react";
import { Container, Row, Col, Card, Button, Tabs, Tab } from "react-bootstrap";
import { TrendingUp, Users, DollarSign, Eye, MessageCircle, Heart, Activity } from "lucide-react";

function TraderDashboard() {
  const [promotionTab, setPromotionTab] = useState("overall");

  // Sample data
  const campaignStats = {
    totalCampaigns: 12,
    activeCampaigns: 3,
    totalBudgetSpent: 2500,
    totalCostPerClick: 0.85,
  };

  const promotionResults = {
    adCost: 90,
    costPerClick: 0.5,
    costPerLandingPageView: 1.69,
    buttonClicks: 177,
    landingPageViews: 53,
  };

  const videoData = {
    videoViews: 37605,
    avgWatchTime: "1.50s",
    watchedFullVideo: "1.13%",
  };

  const engagementData = {
    newFollowers: 3,
    profileViews: 190,
    likes: 9,
  };

  const audienceInsights = {
    gender: { male: 65, female: 35 },
    ageGroups: [
      { range: "13-17", percentage: 0 },
      { range: "18-24", percentage: 41 },
      { range: "25-34", percentage: 42 },
      { range: "35-44", percentage: 8 },
      { range: "45-54", percentage: 3 },
      { range: "55+", percentage: 6 },
    ],
    regions: [
      { name: "Makkah Al Mukarramah", percentage: 46 },
      { name: "Ar Riyad", percentage: 18 },
      { name: "Al Madinah Al Munawwarah", percentage: 11 },
      { name: "Eastern Region", percentage: 11 },
      { name: "Aseer", percentage: 5 },
      { name: "Others", percentage: 9 },
    ],
    interests: [
      { name: "Apps", percentage: 6 },
      { name: "Business Services", percentage: 6 },
      { name: "Food & Beverage", percentage: 5 },
      { name: "Games", percentage: 5 },
      { name: "News & Entertainment", percentage: 5 },
      { name: "Others", percentage: 73 },
    ],
  };

  return (
    <Container fluid className="px-3 px-md-4 py-4" style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      {/* Header */}
  
      {/* Top KPI Cards */}
      <Row className="g-3 mb-4">
        <Col xs={12} sm={6} lg={3}>
          <Card className="h-100 border-0" style={cardStyle}>
            <Card.Body className="d-flex justify-content-between align-items-start">
              <div>
                <div style={valueStyle}>{campaignStats.totalCampaigns}</div>
                <div style={labelStyle}>Total Campaigns</div>
              </div>
              <div style={{ background: "#E8F0FF", padding: "8px 10px", borderRadius: "8px" }}>
                <TrendingUp size={20} color="#3472F7" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="h-100 border-0" style={cardStyle}>
            <Card.Body className="d-flex justify-content-between align-items-start">
              <div>
                <div style={valueStyle}>{campaignStats.activeCampaigns}</div>
                <div style={labelStyle}>Active Campaigns</div>
              </div>
              <div style={{ background: "#E0F7FA", padding: "8px 10px", borderRadius: "8px" }}>
                <Activity size={20} color="#1DC7EA" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="h-100 border-0" style={cardStyle}>
            <Card.Body className="d-flex justify-content-between align-items-start">
              <div>
                <div style={valueStyle}>
                  {campaignStats.totalBudgetSpent} <span style={{ fontSize: "14px", fontWeight: 600, color: "#666" }}>SAR</span>
                </div>
                <div style={labelStyle}>Total Budget Spent</div>
              </div>
              <div style={{ background: "#FFF3E0", padding: "8px 10px", borderRadius: "8px" }}>
                <DollarSign size={20} color="#CBA640" />
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col xs={12} sm={6} lg={3}>
          <Card className="h-100 border-0" style={cardStyle}>
            <Card.Body className="d-flex justify-content-between align-items-start">
              <div>
                <div style={valueStyle}>SAR {promotionResults.costPerClick}</div>
                <div style={labelStyle}>Avg Cost per Click</div>
              </div>
              <div style={{ background: "#F3E5F5", padding: "8px 10px", borderRadius: "8px" }}>
                <Users size={20} color="#9C27B0" />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Promotion Results Section */}
      <Card className="mb-4 border-0" style={sectionCardStyle}>
        <Card.Body className="p-4">
          <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
            <h5 className="fw-bold mb-0">Promotion Results</h5>
            <Tabs
              id="promotion-tabs"
              activeKey={promotionTab}
              onSelect={(k) => setPromotionTab(k)}
              className="border-0"
              style={{ fontSize: "13px" }}
            >
              <Tab eventKey="overall" title="Overall" />
              <Tab eventKey="bylocation" title="By Location" />
            </Tabs>
          </div>

          <Row className="g-3">
            {/* Cost Metrics Row */}
            <Col xs={12} sm={6} lg={3}>
              <div style={metricBoxStyle}>
                <div style={metricLabelStyle}>Ad Cost</div>
                <div style={metricValueStyle}>SAR {promotionResults.adCost}</div>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div style={metricBoxStyle}>
                <div style={metricLabelStyle}>Cost per Click</div>
                <div style={metricValueStyle}>SAR {promotionResults.costPerClick}</div>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div style={metricBoxStyle}>
                <div style={metricLabelStyle}>Cost per Landing Page View</div>
                <div style={metricValueStyle}>SAR {promotionResults.costPerLandingPageView}</div>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div style={metricBoxStyle}>
                <div style={metricLabelStyle}>Button Clicks</div>
                <div style={metricValueStyle}>{promotionResults.buttonClicks}</div>
              </div>
            </Col>

            <Col xs={12} sm={6} lg={3}>
              <div style={metricBoxStyle}>
                <div style={metricLabelStyle}>Landing Page Views</div>
                <div style={metricValueStyle}>{promotionResults.landingPageViews}</div>
              </div>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Video Data & Engagement Section */}
      <Row className="g-3 mb-4">
        {/* Video Data */}
        <Col xs={12} lg={6}>
          <Card className="border-0 h-100" style={sectionCardStyle}>
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-3" style={{ color: "#1a1a1a" }}>Video Data</h5>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center pb-3" style={{ borderBottom: "1px solid #E8E8E8" }}>
                  <span style={metricLabelStyle}>Video Views</span>
                  <span style={metricValueStyle}>{videoData.videoViews.toLocaleString()}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center pb-3" style={{ borderBottom: "1px solid #E8E8E8" }}>
                  <span style={metricLabelStyle}>Average Watch Time</span>
                  <span style={metricValueStyle}>{videoData.avgWatchTime}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span style={metricLabelStyle}>Watched Full Video</span>
                  <span style={metricValueStyle}>{videoData.watchedFullVideo}</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* Engagement Data */}
        <Col xs={12} lg={6}>
          <Card className="border-0 h-100" style={sectionCardStyle}>
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-3" style={{ color: "#1a1a1a" }}>Engagement Data</h5>
              <div className="d-flex flex-column gap-3">
                <div className="d-flex justify-content-between align-items-center pb-3" style={{ borderBottom: "1px solid #E8E8E8" }}>
                  <div className="d-flex align-items-center gap-2">
                    <Heart size={16} color="#FF4A55" />
                    <span style={metricLabelStyle}>New Followers</span>
                  </div>
                  <span style={metricValueStyle}>{engagementData.newFollowers}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center pb-3" style={{ borderBottom: "1px solid #E8E8E8" }}>
                  <div className="d-flex align-items-center gap-2">
                    <Eye size={16} color="#3472F7" />
                    <span style={metricLabelStyle}>Profile Views</span>
                  </div>
                  <span style={metricValueStyle}>{engagementData.profileViews}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <div className="d-flex align-items-center gap-2">
                    <MessageCircle size={16} color="#87CB16" />
                    <span style={metricLabelStyle}>Likes</span>
                  </div>
                  <span style={metricValueStyle}>{engagementData.likes}</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Audience Insights Tabs */}
      <Card className="border-0" style={sectionCardStyle}>
        <Card.Body className="p-4">
          <h5 className="fw-bold mb-4" style={{ color: "#1a1a1a" }}>Audience Insights</h5>

          <Tabs id="audience-tabs" defaultActiveKey="gender" className="mb-3" style={{ borderBottom: "2px solid #E8E8E8" }}>
            {/* Gender Tab */}
            <Tab eventKey="gender" title="Gender">
              <div className="pt-4">
                <div className="d-flex justify-content-center mb-4">
                  <svg width="200" height="200" viewBox="0 0 200 200">
                    <circle cx="100" cy="100" r="80" fill="#D0E8FF" />
                    <path
                      d="M 100 20 A 80 80 0 0 1 156.57 156.57 L 100 100 Z"
                      fill="#3472F7"
                    />
                  </svg>
                </div>
                <Row className="text-center">
                  <Col xs={6}>
                    <div style={metricLabelStyle}>Male</div>
                    <div style={metricValueStyle}>{audienceInsights.gender.male}%</div>
                  </Col>
                  <Col xs={6}>
                    <div style={metricLabelStyle}>Female</div>
                    <div style={metricValueStyle}>{audienceInsights.gender.female}%</div>
                  </Col>
                </Row>
              </div>
            </Tab>

            {/* Age Tab */}
            <Tab eventKey="age" title="Age">
              <div className="pt-4">
                {audienceInsights.ageGroups.map((group, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span style={metricLabelStyle}>{group.range}</span>
                      <span style={{...metricValueStyle, fontSize: "16px"}}>{group.percentage}%</span>
                    </div>
                    <div style={progressBarStyle}>
                      <div
                        style={{
                          width: `${group.percentage}%`,
                          height: "8px",
                          background: "#3472F7",
                          borderRadius: "4px",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Tab>

            {/* Regions Tab */}
            <Tab eventKey="regions" title="Regions">
              <div className="pt-4">
                {audienceInsights.regions.map((region, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span style={metricLabelStyle}>{region.name}</span>
                      <span style={{...metricValueStyle, fontSize: "16px"}}>{region.percentage}%</span>
                    </div>
                    <div style={progressBarStyle}>
                      <div
                        style={{
                          width: `${region.percentage}%`,
                          height: "8px",
                          background: "#CBA640",
                          borderRadius: "4px",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Tab>

            {/* Interests Tab */}
            <Tab eventKey="interests" title="Interests">
              <div className="pt-4">
                {audienceInsights.interests.map((interest, index) => (
                  <div key={index} className="mb-3">
                    <div className="d-flex justify-content-between mb-2">
                      <span style={metricLabelStyle}>{interest.name}</span>
                      <span style={{...metricValueStyle, fontSize: "16px"}}>{interest.percentage}%</span>
                    </div>
                    <div style={progressBarStyle}>
                      <div
                        style={{
                          width: `${interest.percentage}%`,
                          height: "8px",
                          background: "#1DC7EA",
                          borderRadius: "4px",
                          transition: "width 0.3s ease",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Tab>
          </Tabs>
        </Card.Body>
      </Card>

      {/* Action Buttons */}
      <Row className="mt-4">
        <Col xs={12} className="d-grid gap-2">
          <Button 
            className="py-2 fw-bold border-0" 
            style={{ 
              background: "#CBA640", 
              color: "#fff",
              fontSize: "16px",
              letterSpacing: "0.5px"
            }}
          >
            Promote Again
          </Button>
        </Col>
      </Row>
    </Container>
  );
}

/* ---------------------- STYLES ---------------------- */
// Theme Colors from your dashboard
const PRIMARY_COLOR = "#3472F7";      // Blue
const GOLD_COLOR = "#CBA640";          // Gold/Accent
const SUCCESS_COLOR = "#87CB16";       // Green
const INFO_COLOR = "#1DC7EA";          // Cyan
const DANGER_COLOR = "#FF4A55";        // Red
const LIGHT_GRAY = "#F5F5F5";          // Light background

const cardStyle = {
  borderRadius: "12px",
  border: "1px solid #EBEBEB",
  background: "#FFFFFF",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
  transition: "all 0.3s ease",
  "&:hover": {
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
  },
};

const sectionCardStyle = {
  borderRadius: "12px",
  border: "1px solid #EBEBEB",
  background: "#FFFFFF",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.04)",
};

const valueStyle = {
  fontSize: "28px",
  fontWeight: "700",
  marginBottom: "8px",
  color: "#1a1a1a",
  letterSpacing: "-0.5px",
};

const labelStyle = {
  fontSize: "13px",
  color: "#7D8A9A",
  fontWeight: 500,
  letterSpacing: "0.3px",
};

const metricBoxStyle = {
  background: "#F8FAFB",
  padding: "16px",
  borderRadius: "10px",
  border: "1px solid #EBEBEB",
  transition: "all 0.3s ease",
};

const metricLabelStyle = {
  fontSize: "12px",
  color: "#7D8A9A",
  fontWeight: 500,
  textTransform: "capitalize",
};

const metricValueStyle = {
  fontSize: "20px",
  fontWeight: "700",
  color: "#1a1a1a",
  marginTop: "4px",
};

const progressBarStyle = {
  width: "100%",
  height: "8px",
  background: "#E8EAED",
  borderRadius: "4px",
  overflow: "hidden",
};

export default TraderDashboard;
