import React, { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import { CheckCircle } from "lucide-react";
import "bootstrap/dist/css/bootstrap.min.css";
import mada from "../../assets/img/mada.png";
import stc from "../../assets/img/stc.png";
import visa from "../../assets/img/visa.png";
import paypal from "../../assets/img/paypal.png";
import payapple from "../../assets/img/payapple.png";

const PaymentMethod = ({ formData, onDataChange }) => {
  const [selectedMethod, setSelectedMethod] = useState(formData.step5 || "");

  // ✅ Update state when formData changes (for edit mode) - Only on mount
  useEffect(() => {
    if (formData.step5) {
      setSelectedMethod(formData.step5);
    }
  }, []);

  const paymentOptions = [
    { id: "mada", label: "Mada", logo: mada },
    { id: "stcpay", label: "STC Pay", logo: stc },
    { id: "visa", label: "VISA", logo: visa },
    { id: "paypal", label: "PayPal", logo: paypal },
    { id: "applepay", label: "Apple Pay", logo: payapple },
  ];

  // Update parent formData whenever payment method changes
  useEffect(() => {
    onDataChange && onDataChange({ paymentMethod: selectedMethod });
  }, [selectedMethod, onDataChange]);

  return (
    <div className="container-fluid py-4" style={{ background: "#F3F7FC", minHeight: "90vh" }}>
      <Row className="gy-4 justify-content-center align-items-stretch">
        {/* Payment Methods */}
        <Col lg={6} md={12} className="d-flex px-0">
          <div className="bg-white p-4 rounded-4 shadow-sm w-100 d-flex flex-column">
            <h5 className="fw-bold mb-3">Pay By</h5>
            {paymentOptions.map((opt) => (
              <div
                key={opt.id}
                onClick={() => setSelectedMethod(opt.id)}
                className="d-flex justify-content-center align-items-center border rounded-3 px-3 py-3 mb-3"
                style={{
                  cursor: "pointer",
                  height: "55px",
                  borderColor: selectedMethod === opt.id ? "#CBA640" : "#E2E8F0",
                  backgroundColor: selectedMethod === opt.id ? "rgba(203,166,64,0.1)" : "#fff",
                  transition: "0.2s ease",
                }}
              >
                <img
                  src={opt.logo}
                  alt={opt.label}
                  style={{
                    height: opt.id === "mada" || opt.id === "stcpay" ? "18px" : "48px",
                    objectFit: "contain",
                    filter: selectedMethod === opt.id ? "brightness(1.05)" : "brightness(0.95)",
                  }}
                />
              </div>
            ))}
          </div>
        </Col>

        {/* Order Summary */}
        <Col lg={6} md={12} className="d-flex">
          <div className="w-100 d-flex flex-column">
            

              {/* Map through form data and show values dynamically */}
          {/* Map through form data and show values dynamically */}
<div
  className="p-4 rounded-2 shadow-sm mb-3 text-white"
  style={{ background: "linear-gradient(90deg, #655937ff 0%, #000000 100%)" }}
>
  <h5 className="fw-bold mb-3">Order Summary</h5>

  {/* Map through form data and show values dynamically */}
  {[
    ["Format of Ad", formData.step1?.selectedFormat?.replace(/_/g, ' ') || "-"],
    ["Campaign Name", formData.step1?.campaignName || "-"],
    ["Goal", formData.step1?.campaignGoal?.replace(/_/g, ' ') || "-"],
    ["Bidding Strategy", formData.step3?.strategy?.replace(/_/g, ' ') || "-"],
    ["Budget Type", formData.step3?.budgetType?.replace(/_/g, ' ') || "-"],
    ["Duration", formData.step3?.totalDays ? `${formData.step3.totalDays} Days` : "-"],
  ].map(([label, value], i) => (
    <div key={i} className="d-flex justify-content-between mb-2" style={{ fontSize: "0.95rem" }}>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  ))}

  {/* Total Budget at the bottom */}
  <div className="d-flex justify-content-between pt-2 mt-2 border-top" style={{ borderColor: "rgba(255,255,255,0.2)" }}>
    <span>Total Budget</span>
    <strong>SAR {formData.step3?.totalBudget?.toLocaleString() || "0"}</strong>
  </div>
</div>

         

            {/* Secure Payment */}
            <div className="bg-white p-3 rounded-4 shadow-sm d-flex align-items-center gap-3">
              <CheckCircle size={22} color="#3BB273" />
              <div>
                <strong>Secure payment</strong>
                <p className="mb-0 text-muted" style={{ fontSize: "0.9rem", lineHeight: "1.3" }}>
                  Your payment information is encrypted and secure.
                </p>
              </div>
            </div>
          </div>
        </Col>
      </Row>

      <style>{`
        @media (max-width: 991px) {
          .col-lg-6 {
            max-width: 100% !important;
            flex: 1 1 100% !important;
          }
        }
      `}</style>
    </div>
  );
};

export default PaymentMethod;
