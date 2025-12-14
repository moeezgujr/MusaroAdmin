import React, { useState, useEffect } from "react";
import { Row, Col, Form, InputGroup } from "react-bootstrap";

const BudgetAndBidding = ({ onDataChange, formData = {} }) => {
  const [budgetType, setBudgetType] = useState(formData.budgetType || "DAILY_BUDGET");
  const [amount, setAmount] = useState(formData.amount || 50); // numeric 0-100
  const [startDate, setStartDate] = useState(formData.startDate || "");
  const [endDate, setEndDate] = useState(formData.endDate || "");
  const [strategy, setStrategy] = useState(formData.strategy || "MAXIMIZE_CLICKS");

  // ✅ Update state when formData changes (for edit mode)
  useEffect(() => {
    if (formData.budgetType) setBudgetType(formData.budgetType);
    if (formData.amount !== undefined) setAmount(formData.amount);
    if (formData.startDate) {
      // Format date for input (YYYY-MM-DD)
      const start = formData.startDate.includes('T') 
        ? formData.startDate.split('T')[0] 
        : formData.startDate;
      setStartDate(start);
    }
    if (formData.endDate) {
      // Format date for input (YYYY-MM-DD)
      const end = formData.endDate.includes('T') 
        ? formData.endDate.split('T')[0] 
        : formData.endDate;
      setEndDate(end);
    }
    if (formData.strategy) setStrategy(formData.strategy);
  }, [formData]);

  const handleAmountChange = (val) => {
    const n = Number(val);
    if (Number.isNaN(n)) return;
    setAmount(Math.max(0, Math.min(100, Math.round(n))));
  };

  const pct = Math.max(0, Math.min(100, amount));

  // Send all form data to parent whenever any value changes
 useEffect(() => {
  const totalDaysCalc = startDate && endDate
    ? Math.max(0, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)))
    : 0;

  const totalBudgetCalc =
    budgetType === "Daily Budget" ? amount * (totalDaysCalc || 1) : amount;

  onDataChange &&
    onDataChange({
      budgetType,
      strategy,
      amount,
      startDate,
      endDate,
      totalDays: totalDaysCalc,
      totalBudget: totalBudgetCalc,
    });
}, [budgetType, strategy, amount, startDate, endDate]);


  // Calculate total days for summary
  const totalDays = startDate && endDate
    ? Math.max(0, Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)))
    : 0;

  // Safe total budget calculation
  const totalBudget =
    budgetType === "DAILY_BUDGET" ? amount * (totalDays || 1) : amount;

  return (
    <div className="container-fluid py-4">
      <Row className="gy-4 align-items-start">
        {/* LEFT */}
        <Col lg={6} md={12} className="px-0">
          {/* Budget Settings */}
          <div className="bg-white p-4 rounded-4 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Budget Settings</h5>
            <Form.Group className="mb-3">
              <Form.Label className="fw-light small pt-2">Budget Type</Form.Label>
              <Form.Select
                value={budgetType}
                onChange={(e) => setBudgetType(e.target.value)}
                style={{ fontSize: "0.85rem" }}
              >
                <option value="DAILY_BUDGET">Daily Budget</option>
                <option value="TOTAL_BUDGET">Total Budget</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">Set a budget</Form.Label>
              <p className="fw-light small pt-2">
                Set a {budgetType.toLowerCase()} for your campaign
              </p>

              <InputGroup>
                <InputGroup.Text style={{ fontWeight: "600", color: "#000" }}>
                  SAR
                </InputGroup.Text>
                <Form.Control
                  type="number"
                  placeholder="Enter an amount"
                  value={amount}
                  onChange={(e) => handleAmountChange(e.target.value)}
                />
              </InputGroup>

              {/* Dynamic Slider */}
              <div className="mt-3 position-relative">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={pct}
                  className="form-range custom-range"
                  onChange={(e) => handleAmountChange(e.target.value)}
                  style={{
                    background: `linear-gradient(to right, #CBA640 ${pct}%, #e9ecef ${pct}%)`,
                    width: "100%",
                    height: 6,
                    borderRadius: 6,
                    appearance: "none",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    right: 0,
                    bottom: "-20px",
                    fontSize: "0.8rem",
                    color: "#6c757d",
                  }}
                >
                  -100
                </span>
              </div>
            </Form.Group>
          </div>

          {/* Schedule */}
          <div className="bg-white p-4 rounded-4 shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Schedule</h5>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small">Start Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label className="small">End Date</Form.Label>
                  <Form.Control
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </Form.Group>
              </Col>
            </Row>
          </div>

          {/* Bidding Strategy */}
          <div className="bg-white p-4 rounded-4 shadow-sm">
            <h5 className="fw-bold mb-3">Bidding Strategy</h5>
            {[
              { value: "MAXIMIZE_CLICKS", label: "Maximize Clicks" },
              { value: "MAXIMIZE_CONVERSIONS", label: "Maximize Conversions" },
              { value: "MANUAL_CPC", label: "Manual CPC" }
            ].map((opt) => (
              <div
                key={opt.value}
                className="d-flex justify-content-between align-items-center small border rounded-3 px-3 py-2 mb-2"
                style={{
                  cursor: "pointer",
                  background: strategy === opt.value ? "rgba(203,166,64,0.1)" : "transparent",
                  borderColor: strategy === opt.value ? "#CBA640" : "#dee2e6",
                }}
                onClick={() => setStrategy(opt.value)}
              >
                <span>{opt.label}</span>
                <div
                  style={{
                    width: 18,
                    height: 18,
                    borderRadius: "50%",
                    border: `2px solid ${strategy === opt.value ? "#CBA640" : "#dee2e6"}`,
                    backgroundColor: strategy === opt.value ? "#CBA640" : "transparent",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {strategy === opt.value && (
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "rgb(248, 250, 252)",
                      }}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </Col>

        {/* RIGHT */}
        <Col lg={6} md={12}>
          <div
            className="p-4 rounded-4 shadow-sm mb-4"
            style={{
              background: "linear-gradient(90deg, #655937ff 0%, #000000 100%)",
              color: "white",
              borderRadius: "1rem",
            }}
          >
            <h5 className="fw-bold mb-3">Summary</h5>
            <Row className="mb-3">
              <Col xs={6}>
                <div
                  className="text-start rounded-3 py-2 px-3 h-100"
                  style={{ border: "1px solid #655937ff" }}
                >
                  <h4 className="fw-bold my-1">SAR {totalBudget.toLocaleString()}</h4>
                  <p className="mb-0 small text-white-50">Total Budget</p>
                </div>
              </Col>
              <Col xs={6}>
                <div
                  className="text-start rounded-3 py-2 px-3 h-100"
                  style={{ border: "1px solid #655937ff" }}
                >
                  <h4 className="fw-bold my-1">{totalDays} Days</h4>
                  <p className="mb-0 small text-white-50">Duration</p>
                </div>
              </Col>
            </Row>

            <div className="mt-2">
              <h5 className="fw-semibold mb-4">Estimated Performance</h5>
              <div className="d-flex justify-content-between mb-1">
                <h6 className="fw-light mb-2">Estimated Reach</h6>
                <span className="fw-bold text-white">4324</span>
              </div>
              <div className="d-flex justify-content-between">
                <h6 className="fw-light mb-2">Estimated Impressions</h6>
                <span className="fw-bold text-white">10,000</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-4 rounded-4 shadow-sm">
            <h6 className="fw-semibold mb-3">Budget Breakdown</h6>
            <div className="d-flex justify-content-between small mb-1">
              <span>Daily Budget</span>
              <span className="fw-semibold">
                SAR {budgetType === "DAILY_BUDGET" ? amount : Math.round(totalBudget / (totalDays || 1))}
              </span>
            </div>
            <div className="d-flex justify-content-between small mb-1">
              <span>Duration</span>
              <span className="fw-semibold">{totalDays} Days</span>
            </div>
            <div
              className="d-flex justify-content-between small pt-2 mt-2"
              style={{ borderTop: "1px solid #f0f0f0" }}
            >
              <span>Total Budget</span>
              <span className="fw-semibold">SAR {totalBudget.toLocaleString()}</span>
            </div>
          </div>
        </Col>
      </Row>

      <style>{`
        .custom-range::-webkit-slider-thumb { ... }
        .custom-range::-webkit-slider-runnable-track { ... }
        .custom-range::-moz-range-progress { ... }
        .custom-range::-moz-range-track { ... }
        .custom-range::-moz-range-thumb { ... }
        .custom-range:focus { outline: none; }
      `}</style>
    </div>
  );
};

export default BudgetAndBidding;
