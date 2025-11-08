import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import "./CreateTrader.css";

function CreateTraderAccount() {
  const history = useHistory();
  const [formData, setFormData] = useState({
    name: "",
    businessName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.businessName ||
      !formData.email ||
      !formData.mobile ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill all required fields.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    // ✅ Log form data to console
    console.log("Trader Account Form Data:", formData);

    // ✅ Show success message
    toast.success("Account details submitted! Please verify OTP.");

    // ✅ Navigate to OTP verification page
    history.push("/verification");
  };

  return (
    <div className="create-trader-page d-flex align-items-center justify-content-center min-vh-100">
      <Container fluid>
        {/* 🔙 Go Back Button */}
        <div className="go-back-btn-container">
          <button
            type="button"
            onClick={() => history.goBack()}
            className="go-back-link d-inline-flex align-items-center"
          >
            <i className="fas fa-chevron-left me-2 arrow-icon"></i> Go Back
          </button>
        </div>

        <Row className="justify-content-center">
          <Col xs={12} md={9} lg={7} xl={6}>
            <div className="create-trader-form-box p-4 p-md-5 shadow-lg rounded-4 bg-white">
              <h3 className="text-center mb-2 fw-bold text-dark">
                Create Trader Account
              </h3>
              <p className="text-center text-muted mb-4">
                Please provide details below to create your account
              </p>

              <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3">
                  <Form.Label>
                    Name<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="name"
                    placeholder="Enter your Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Business Name<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    name="businessName"
                    placeholder="Enter your Business Name"
                    value={formData.businessName}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Email<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Test@musaro.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Mobile Number<span className="text-danger">*</span>
                  </Form.Label>
                  <InputGroup>
                    <Form.Select style={{ maxWidth: "90px" }}>
                      <option>+92</option>
                      <option>+91</option>
                      <option>+44</option>
                    </Form.Select>
                    <Form.Control
                      type="text"
                      name="mobile"
                      placeholder="123-456-789"
                      value={formData.mobile}
                      onChange={handleChange}
                    />
                  </InputGroup>
                  <small className="text-muted">
                    Please enter your WhatsApp number. You will receive an OTP
                    after submission.
                  </small>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>
                    Password<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="password"
                    name="password"
                    placeholder="Create Password"
                    value={formData.password}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>
                    Confirm Password<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="password"
                    name="confirmPassword"
                    placeholder="Confirm Password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />
                </Form.Group>

                <Button
                  type="submit"
                  className="create-trader-btn w-100 py-2 fw-semibold"
                >
                  Create Account
                </Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default CreateTraderAccount;
