import React, { useState } from "react";
import "./CreateTrader.css";
import tick from '../../assets/img/tick.png';

const OtpVerification = () => {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/\D/, ""); // only digits
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Focus next input automatically
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }

    // Clear error message on input
    setErrorMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const enteredOtp = otp.join("");

    // Check if all digits are entered
    if (enteredOtp.length < 4) {
      setErrorMessage("Please enter the OTP to verify.");
      return;
    }

    // Log OTP
    console.log("Entered OTP:", enteredOtp);

    // Show success screen
    setShowSuccess(true);
  };

  if (showSuccess) {
    return (
      <div className="otp-wrapper">
        <div className="success-box wide-box">
          <img src={tick} alt="success" className="success-icon-img" />
          <h2 className="success-title">Success!</h2>
          <p className="success-text">
            Your account has been successfully created.
            You can now return to the login page to access your account.
          </p>
          <button className="success-btn" onClick={() => window.location.href="/"}>
            Return to login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="otp-wrapper">
      <div className="otp-container">
        <h2>Confirm your Mobile Number</h2>
        <p>An SMS containing a One-Time Password (OTP) has been sent to your registered mobile number.</p>

        <form onSubmit={handleSubmit}>
          <div className="otp-inputs">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-input-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e, index)}
              />
            ))}
          </div>

          {errorMessage && <p className="text-danger mt-2">{errorMessage}</p>}

          <button type="submit" className="verify-btn">Verify</button>
        </form>

        <p className="resend-text">
          Didn’t receive OTP? <span className="resend-link">Resend</span>
        </p>
      </div>
    </div>
  );
};

export default OtpVerification;
