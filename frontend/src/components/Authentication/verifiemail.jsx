import axios from "axios";
import React, { useState } from "react";

const Verifymail = () => {
  const [formData, setForm] = useState({ otp: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm({ ...formData, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

   const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  const verify = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const otp = formData.otp.trim();

    if (!otp || otp.length !== 6) {
      setError(!otp ? "Please enter the verification code" : "Verification code must be 6 digits");
      return;
    }

    setIsSubmitting(true);

    try {
      const { status } = await axios.post(`${apiUrl}/api/otpverify`, { verifyEmail: otp });

      if (status === 200) {
        setSuccess("Email verified successfully!");
        // Optionally redirect:
        window.location.href = "/userLogin";
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Verification failed";
      setError(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-110 w-full bg-[#f2f2f2] flex flex-col items-center pt-2">
      <h1 className="text-4xl mt-15">Verify Email</h1>

      <form onSubmit={verify} className="flex flex-col w-full items-center justify-center">
        <input
          type="text"
          name="otp"
          value={formData.otp}
          onChange={handleChange}
          placeholder="Enter OTP"
          className="border h-10 w-90 pl-3 bg-white mt-10 pl-38"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-10 w-90 bg-[#231f20] rounded-full mt-5 text-white disabled:opacity-50"
        >
          {isSubmitting ? "Verifying..." : "Submit"}
        </button>
      </form>

      {error && <p className="text-red-600 mt-4">{error}</p>}
      {success && <p className="text-green-600 mt-4">{success}</p>}
    </div>
  );
};

export default Verifymail;
