import React, { useState, useRef, useEffect } from "react";

// OTP Input component for 6 digits
export default function OtpInput({ onVerify,blockNextStep, showError }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [shake, setShake] = useState(false);
  const inputs = Array.from({ length: 6 }, () => useRef(null));

  // Autofocus first input on mount
  useEffect(() => {
    if (inputs[0].current) inputs[0].current.focus();
  }, []);

  // Handle input change
  const handleChange = (e, idx) => {
    const val = e.target.value.replace(/[^0-9]/g, "");
    if (!val) return;
    const newOtp = [...otp];
    newOtp[idx] = val[val.length - 1];
    setOtp(newOtp);
    // Move to next input
    if (idx < 5 && inputs[idx + 1].current) {
      inputs[idx + 1].current.focus();
    }
  };

  // Handle backspace
  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace") {
      if (otp[idx]) {
        const newOtp = [...otp];
        newOtp[idx] = "";
        setOtp(newOtp);
      } else if (idx > 0 && inputs[idx - 1].current) {
        inputs[idx - 1].current.focus();
      }
    } else if (e.key === "ArrowLeft" && idx > 0) {
      inputs[idx - 1].current.focus();
    } else if (e.key === "ArrowRight" && idx < 5) {
      inputs[idx + 1].current.focus();
    }
  };
    // Expose OTP value and validation to parent
  useEffect(() => {
    if (blockNextStep) {
      blockNextStep(!otp.every(d => d !== ""));
    }
  }, [otp, blockNextStep]);

    // Trigger shake effect on error
  useEffect(() => {
    if (showError) {
      setShake(true);
      const timeout = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timeout);
    }
  }, [showError]);

  // Optionally, call onVerify when all digits are filled
  useEffect(() => {
    if (otp.every(d => d !== "")) {
      onVerify(otp.join(""));
    }
  }, [otp]);

  return (
    <div className={`flex justify-center gap-2 mb-2 ${shake ? 'animate-pulse' : ''}`}>
      {otp.map((digit, idx) => (
        <input
          key={idx}
          ref={inputs[idx]}
          type="text"
          inputMode="numeric"
          maxLength={1}
          className={`w-10 h-12 text-2xl text-center border rounded focus:ring-1 focus:ring-[#4d6041] ${showError ? 'border-red-500' : 'border-gray-300'}`}
          value={digit}
          onChange={e => handleChange(e, idx)}
          onKeyDown={e => handleKeyDown(e, idx)}
          autoFocus={idx === 0}
        />
      ))}
    </div>
  );
}
