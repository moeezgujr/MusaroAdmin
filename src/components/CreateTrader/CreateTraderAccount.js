import React, { useState } from "react";
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import { createTrader, verifyOtp } from "../../Apis/Auth";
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
  const [countryCode, setCountryCode] = useState("+966");
  const handleCountryCodeChange = (e) => {
    setCountryCode(e.target.value);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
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

    try {
      // Prepare the data according to API specification
      const traderData = {
        name: formData.name,
        businessName: formData.businessName,
        email: formData.email,
        mobile: `${countryCode}${formData.mobile}`,
        password: formData.password,
        confirmPassword: formData.confirmPassword,
      };

      // Call the API
      const response = await createTrader(traderData);

      // Check if the response was successful
      if (response && response.errors === null) {
        toast.success("Trader account created successfully!");
        
        // Redirect to OTP verification page
        history.push(`/`);

        // history.push(`/verification?mobile=${traderData.mobile}`);
        
      } else if (response && response.error) {
        toast.error(response.error || "Failed to create trader account");
      } else {
        toast.error(response.message ||"An unexpected error occurred");
      }
    } catch (error) {
      console.error("Error creating trader account:", error);
      toast.error(error.message || "Failed to create trader account. Please try again.");
    }
  };

  return (
    <div className="create-trader-page d-flex align-items-center justify-content-center min-vh-100">
      <Container fluid className="px-3">
        {/* 🔙 Go Back Button */}
        <div className="go-back-btn-container">
          <button
            type="button"
            onClick={() => history.push('/')}
            className="go-back-link d-inline-flex align-items-center"
          >
            <i className="fas fa-chevron-left me-2 arrow-icon"></i> Go Back
          </button>
        </div>

        <Row className="justify-content-center">
          <Col xs={12} sm={11} md={9} lg={8} xl={7}>
            <div className="create-trader-form-box p-4 p-sm-5 shadow-lg rounded-4 bg-white">
              <div className="text-center mb-4">
                <h3 className="mb-2 fw-bold text-dark" style={{ fontSize: '24px' }}>
                  Create Trader Account
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '14px' }}>
                  Please provide details below to create your account
                </p>
              </div>

              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                        Name<span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="name"
                        placeholder="Enter your Name"
                        value={formData.name}
                        onChange={handleChange}
                        style={{
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '15px',
                          border: '1px solid #e2e8f0',
                          transition: 'all 0.2s'
                        }}
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                        Business Name<span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        name="businessName"
                        placeholder="Enter your Business Name"
                        value={formData.businessName}
                        onChange={handleChange}
                        style={{
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '15px',
                          border: '1px solid #e2e8f0',
                          transition: 'all 0.2s'
                        }}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                    Email<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="email"
                    name="email"
                    placeholder="Test@musaro.com"
                    value={formData.email}
                    onChange={handleChange}
                    style={{
                      borderRadius: '8px',
                      padding: '12px 16px',
                      fontSize: '15px',
                      border: '1px solid #e2e8f0',
                      transition: 'all 0.2s'
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                    Mobile Number<span className="text-danger">*</span>
                  </Form.Label>
                  <div className="d-flex gap-2">
                    <Form.Select 
                      style={{ 
                        width: "120px",
                        borderRadius: '8px',
                        padding: '10px',
                        height:'40px',
                        fontSize: '13px',
                        border: '1px solid #e2e8f0',
                        backgroundColor: 'rgb(248, 250, 252)'
                      }}
                    >
                      <option>+966</option>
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
                      style={{
                        flex: 1,
                        borderRadius: '8px',
                        padding: '12px 16px',
                        fontSize: '15px',
                        border: '1px solid #e2e8f0',
                        transition: 'all 0.2s'
                      }}
                    />
                  </div>
                  <small className="text-muted" style={{ fontSize: '12px', display: 'block', marginTop: '6px' }}>
                    Please enter your WhatsApp number. You will receive an OTP after submission.
                  </small>
                </Form.Group>

                <Row>
                  <Col xs={12} md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                        Password<span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="password"
                        placeholder="Create Password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '15px',
                          border: '1px solid #e2e8f0',
                          transition: 'all 0.2s'
                        }}
                      />
                    </Form.Group>
                  </Col>

                  <Col xs={12} md={6}>
                    <Form.Group className="mb-4">
                      <Form.Label style={{ fontSize: '14px', fontWeight: '500', color: '#333' }}>
                        Confirm Password<span className="text-danger">*</span>
                      </Form.Label>
                      <Form.Control
                        type="password"
                        name="confirmPassword"
                        placeholder="Confirm Password"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        style={{
                          borderRadius: '8px',
                          padding: '12px 16px',
                          fontSize: '15px',
                          border: '1px solid #e2e8f0',
                          transition: 'all 0.2s'
                        }}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Button
                  type="submit"
                  className="w-100 py-3 fw-semibold"
                  style={{
                    backgroundColor: '#D4A756',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    color: 'white',
                    transition: 'all 0.3s',
                    fontWeight: '600'
                  }}
                  onMouseOver={(e) => e.target.style.backgroundColor = '#c49645'}
                  onMouseOut={(e) => e.target.style.backgroundColor = '#D4A756'}
                >
                  Create Account
                </Button>

                <div className="text-center mt-3">
                  <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                    Already have an account?{' '}
                    <a 
                      href="/login" 
                      style={{ 
                        color: '#D4A756', 
                        textDecoration: 'none',
                        fontWeight: '500'
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        history.push('/login');
                      }}
                    >
                      Sign In
                    </a>
                  </p>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default CreateTraderAccount;
