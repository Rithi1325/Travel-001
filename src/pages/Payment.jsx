import React, { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import bgImage from "../assets/travel.jpg"; // <-- your background image path

export default function PaymentDetailsForm() {
  const [formData, setFormData] = useState({
    panNumber: "",
    gst: "",
    bankName: "",
    accountNumber: "",
    ifsc: "",
    accountHolder: "",
    upi: "",
    accountType: "",
    businessType: "",
    cin: "",
    products: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("Payment details submitted!");
  };

  return (
    <>
      {/* Import Google Font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Background Container */}
      <div
        className="min-h-screen flex items-center justify-center p-8 bg-cover bg-center relative"
        style={{
          fontFamily: "'Cormorant Garamond', serif",
          backgroundImage: `url(${bgImage})`,
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="relative z-10 bg-white/20 backdrop-blur-lg border border-white/30 shadow-lg rounded-2xl p-8 w-full max-w-3xl"
        >
          <h2 className="text-4xl font-bold mb-6 text-center text-black drop-shadow-lg">
            Payment Details
          </h2>

          {/* PAN */}
          <label className="block mb-1 font-medium text-black">PAN Number</label>
          <input
            type="text"
            name="pan"
            placeholder="PAN Number"
            value={formData.pan}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* GST */}
          <label className="block mb-1 font-medium text-black">GST</label>
          <input
            type="text"
            name="gst"
            placeholder="GST"
            value={formData.gst}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Bank Name */}
          <label className="block mb-1 font-medium text-black">Bank Name</label>
          <input
            type="text"
            name="bankName"
            placeholder="Bank Name"
            value={formData.bankName}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Account Number */}
          <label className="block mb-1 font-medium text-black">Account Number</label>
          <input
            type="text"
            name="accountNumber"
            placeholder="Account Number"
            value={formData.accountNumber}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* IFSC */}
          <label className="block mb-1 font-medium text-black">IFSC Code</label>
          <input
            type="text"
            name="ifsc"
            placeholder="IFSC Code"
            value={formData.ifsc}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Account Holder */}
          <label className="block mb-1 font-medium text-black">Account Holder Name</label>
          <input
            type="text"
            name="accountHolder"
            placeholder="Account Holder Name"
            value={formData.accountHolder}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* UPI */}
          <label className="block mb-1 font-medium text-black">UPI ID</label>
          <input
            type="text"
            name="upi"
            placeholder="UPI ID"
            value={formData.upi}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Account Type */}
          <label className="block mb-1 font-medium text-black">Account Type</label>
          <input
            type="text"
            name="accountType"
            placeholder="Account Type"
            value={formData.accountType}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Business Type */}
          <label className="block mb-1 font-medium text-black">Business Type</label>
          <input
            type="text"
            name="businessType"
            placeholder="Business Type"
            value={formData.businessType}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* CIN */}
          <label className="block mb-1 font-medium text-black">CIN</label>
          <input
            type="text"
            name="cin"
            placeholder="CIN"
            value={formData.cin}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Products */}
          <label className="block mb-1 font-medium text-black">Add Their Products</label>
          <textarea
            name="products"
            placeholder="Add Their Products"
            value={formData.products}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="3"
          ></textarea>

          {/* Address */}
          <label className="block mb-1 font-medium text-black">Address</label>
          <textarea
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border border-white/40 bg-white/10 text-black placeholder-black p-2 rounded mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="3"
          ></textarea>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full bg-blue-600/80 text-black py-3 px-4 rounded-lg font-medium hover:bg-blue-700/80 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-white/10 transition-all shadow-md"
          >
            Register
          </button>

          {/* Divider */}
          <div className="flex items-center my-6">
            <div className="flex-1 border-t border-white/50"></div>
            <div className="px-4 text-black">or</div>
            <div className="flex-1 border-t border-white/50"></div>
          </div>

          {/* Google Sign Up Button */}
          <div className="mb-2">
            <button
              type="button"
              className="w-full flex items-center justify-center gap-2 bg-white/70 backdrop-blur-sm text-gray-800 py-3 px-4 rounded-lg font-medium hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 transition-all shadow-md"
            >
              <FcGoogle className="text-xl" />
              Sign up with Google
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
