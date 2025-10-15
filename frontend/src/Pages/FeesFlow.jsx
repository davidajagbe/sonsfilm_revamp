import { useState, useEffect } from "react";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";

const FeesFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    serviceType: "",
    paymentMethod: "",
    amount: "",
    paymentSlip: null,
    otp: "",
  });

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [resendTimer, setResendTimer] = useState(3600); // 1hr = 3600s

  
  const sendOtp = () => {
    setOtpSent(true);
    setResendTimer(3600); // reset 1hr timer
    // 🔔 TODO: Backend trigger to notify manager + generate OTP
    console.log("OTP request sent to manager's email.");
  };

  const verifyOtp = () => {
    if (formData.otp === "123456") {
      // For testing, mock OTP = 123456
      setOtpVerified(true);
      setCurrentStep(6);
      setPaymentComplete(true);
    } else {
      alert("Invalid OTP. Please check your email.");
    }
  };

    const handleChange = (e) => {
        setFormData({
        ...formData,
        [e.target.name]: e.target.value,
        })
    }
    
    const handleFileUpload = (e) => {
    const file = e.target.files[0];
    setFormData({ ...formData, paymentSlip: file });

    // 🔔 TODO: Send auto email to manager with file attached
    console.log("Payment slip uploaded:", file.name);
    };
    useEffect(() => {
        let timer;
        if (otpSent && resendTimer > 0) {
        timer = setInterval(() => {
            setResendTimer((prev) => prev - 1);
        }, 1000);
        }
        return () => clearInterval(timer);
    }, [otpSent, resendTimer]);
  const nextStep = () => {
    if (currentStep < 6) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
        setIsProcessing(false)
        setPaymentComplete(true)
        setCurrentStep(4)
    }, 3000)
  }

  const services = [
    { name: "Camping Registration", price: "N60,500", description: "Complete camping package with equipment" },
    { name: "Event Planning", price: "N60,500", description: "Professional event planning service" },
    { name: "Welfare Application", price: "Free", description: "Assistance program application" },
    { name: "Script Printing", price: "N60,500", description: "Professional script printing service" },
    { name: "Movie Premiere", price: "N60,500", description: "Complete movie premiere event" },
    { name: "Artist Membership", price: "N60,500", description: "Annual artist membership benefits" },
  ]

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#4d6041] mb-6">Select Service</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((service, index) => (
                <div
                  key={index}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                    formData.serviceType === service.name
                      ? "border-[#4d6041] bg-[#f5ffe9]"
                      : "border-gray-200 hover:border-[#4d6041]"
                  }`}
                  onClick={() => setFormData({ ...formData, serviceType: service.name, amount: service.price })}
                >
                  <h3 className="font-semibold text-gray-800 mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#4d6041] mb-6">Payment Method</h2>

            <div className="bg-[#f5ffe9] p-4 rounded-lg mb-6">
              <h3 className="font-semibold text-gray-800 mb-2">Selected Service</h3>
              <p className="text-gray-600">
                {formData.serviceType} - {formData.amount}
              </p>
            </div>

            <div className="space-y-4">
              <div
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-300 ${
                  formData.paymentMethod === "bank-transfer"
                    ? "border-[#4d6041] bg-[#f5ffe9]"
                    : "border-gray-200 hover:border-[#4d6041]"
                }`}
                onClick={() => setFormData({ ...formData, paymentMethod: "bank-transfer" })}
              >
                <h3 className="font-semibold text-gray-800 mb-2">🏦 Bank Transfer</h3>
                <p className="text-sm text-gray-600">Direct bank transfer payment</p>
              </div>
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-[#4d6041] mb-6">Payment Details</h2>

            {formData.paymentMethod === "bank-transfer" && (
              <div className="bg-[#f5ffe9] p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Bank Transfer Details</h3>
                <div className="space-y-2 text-gray-600">
                  <p>
                    <span className="font-medium">Bank Name:</span> ECO BANK
                  </p>
                  <p>
                    <span className="font-medium">Account Name:</span> STARS OF NIGERIA FILMS ENTERTAINMENT LIMITED
                  </p>
                  <p>
                    <span className="font-medium">Account Number:</span> 3800093365
                  </p>
                  <p>
                    <span className="font-medium">Amount:</span> {formData.amount}
                  </p>
                  <p>
                    YOU CAN ALSO PAY INTO THE COMPANY US DOLLAR ACCOUNT, FOR THOSE OF
                    YOU LIVING ABROAD
                  </p>
                  <p>
                    <span className="font-medium">Bank Name:</span> ECO BANK
                  </p>
                  <p>
                    <span className="font-medium">Account Name:</span> STARS OF NIGERIA FILMS ENTERTAINMENT
                  </p>
                  <p>
                    <span className="font-medium">Account Number:</span> 3800094544
                  </p>
                  <p>
                    <span className="font-medium">Amount:</span> {formData.amount}
                  </p>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  Please include your name and service type in the transfer reference.
                </p>
              </div>
            )}
          </div>
        )
      case 4: // Upload Payment Slip
        return (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-semibold text-[#4d6041] mb-6">Upload Payment Slip</h2>
            <label className="w-full h-64 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-[#4d6041] transition">
              <CloudArrowUpIcon className="w-16 h-16 text-gray-400" />
              <p className="text-gray-600 mt-2">Click or drag to upload receipt</p>
              <input type="file" className="hidden" onChange={handleFileUpload} />
            </label>
            {formData.paymentSlip && (
              <p className="mt-4 text-sm text-green-600">
                ✅ {formData.paymentSlip.name} uploaded successfully.
              </p>
            )}
          </div>
        );

      case 5: // OTP Verification
        return (
          <div className="space-y-6 text-center">
            <h2 className="text-2xl font-semibold text-[#4d6041] mb-6">Verify OTP</h2>
            <p className="text-gray-600 mb-4">
              An OTP has been sent to your email. Please enter it below.
            </p>
            <input
              type="text"
              name="otp"
              value={formData.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
              className="w-full px-4 py-3 border rounded-md focus:ring focus:ring-[#4d6041]/40"
            />
            <button
              onClick={verifyOtp}
              className="mt-4 bg-[#4d6041] text-white px-6 py-2 rounded-lg hover:bg-[#6b8061]"
            >
              Verify OTP
            </button>
            {otpSent && resendTimer > 0 ? (
              <p className="text-gray-500 mt-3">
                Resend OTP available in {Math.floor(resendTimer / 60)}m {resendTimer % 60}s
              </p>
            ) : (
              <button
                onClick={sendOtp}
                className="mt-4 text-[#4d6041] underline"
              >
                Resend OTP
              </button>
            )}
          </div>
        );

      case 6:
        return (
          <div className="text-center py-8">
            {isProcessing ? (
              <div>
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#4d6041] mx-auto mb-4"></div>
                <h2 className="text-2xl font-semibold text-[#4d6041] mb-4">Processing Payment...</h2>
                <p className="text-gray-600">Please wait while we process your payment.</p>
              </div>
            ) : paymentComplete ? (
              <div>
                <div className="text-6xl text-green-500 mb-4">✅</div>
                <h2 className="text-2xl font-semibold text-green-600 mb-4">Payment Successful!</h2>
                <p className="text-gray-600 mb-6">
                  Your payment for {formData.serviceType} has been processed successfully.
                </p>
                <div className="bg-[#f5ffe9] p-4 rounded-lg mb-6">
                  <h3 className="font-semibold text-gray-800 mb-2">Transaction Details</h3>
                  <p className="text-gray-600">Service: {formData.serviceType}</p>
                  <p className="text-gray-600">Amount: {formData.amount}</p>
                  <p className="text-gray-600">Transaction ID: TXN-{Date.now()}</p>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-[#4d6041] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#6b8061] transition-colors duration-300"
                >
                  Make Another Payment
                </button>
              </div>
            ) : null}
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-[#f5ffe9] py-10">
      <div className="max-w-4xl mx-auto px-5">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-[#4d6041] mb-4">Payment Portal</h1>
          <p className="text-lg text-gray-700">Secure payment processing for our services</p>
        </div>

        {/* Progress Steps */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center space-x-4">
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div key={step} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    currentStep >= step ? "bg-[#4d6041] text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {step}
                </div>
                {step < 6 && (
                  <div className={`w-16 h-1 mx-2 ${currentStep > step ? "bg-[#4d6041]" : "bg-gray-200"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Labels */}
        <div className="flex justify-center mb-8">
          <div className="grid grid-cols-6 gap-8 text-center text-sm">
            <span className={currentStep >= 1 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Select Service</span>
            <span className={currentStep >= 2 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Payment Method</span>
            <span className={currentStep >= 3 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Payment Details</span>
            <span className={currentStep >= 4 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Upload Slip</span>
            <span className={currentStep >= 5 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Verify Otp</span>
            <span className={currentStep >= 6 ? "text-[#4d6041] font-semibold" : "text-gray-500"}>Confirmation</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white p-8 rounded-lg shadow-lg">
          {renderStep()}

          {/* Navigation Buttons */}
          {!isProcessing && !paymentComplete && (
            <div className="flex justify-between mt-8">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 ${
                  currentStep === 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-gray-500 text-white hover:bg-gray-600"
                }`}
              >
                Previous
              </button>

              <button
                onClick={() => {
                if (currentStep === 4) {
                    sendOtp();
                    nextStep();
                } else if (currentStep === 5) {
                    verifyOtp();
                } else {
                    nextStep();
                }
                }}
                disabled={
                  (currentStep === 1 && !formData.serviceType) ||
                  (currentStep === 2 && !formData.paymentMethod) ||
                  (currentStep === 4 && !formData.paymentSlip)
                }
                className={`px-6 py-3 rounded-lg font-semibold transition-colors duration-300 ${
                  (currentStep === 1 && !formData.serviceType) ||
                  (currentStep === 2 && !formData.paymentMethod) ||
                  currentStep === 4
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[#4d6041] text-white hover:bg-[#6b8061]"
                }`}
              >
                {currentStep === 5 ? "Verify OTP" : "Next"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FeesFlow;
