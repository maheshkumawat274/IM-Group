import React, { useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import PhoneNumberInput from "../../PhoneNumberInput";
import { apiCall } from "@/src/services/apiCall"; // ✅ Named import - CORRECT

export default function InquiryForm() {
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    mobile: "",
    interested_sector: "Logistics",
    message: ""
  });

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.full_name || !formData.email || !formData.mobile) {
      alert("Please fill in all required fields");
      return;
    }

    setIsLoading(true);

    try {
      // Call API to save to database
      const response = await apiCall.contact.submitQuery({
        full_name: formData.full_name,
        email: formData.email,
        mobile: formData.mobile,
        interested_sector: formData.interested_sector,
        message: formData.message
      });

      if (response.success) {
        setInquirySubmitted(true);
        
        // Reset form after 5 seconds
        setTimeout(() => {
          setInquirySubmitted(false);
          setFormData({
            full_name: "",
            email: "",
            mobile: "",
            interested_sector: "Logistics",
            message: ""
          });
        }, 5000);
      } else {
        alert(response.message || "Failed to submit inquiry. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      alert("An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-2xl border border-brand-charcoal-100 shadow-xl space-y-6">
      <div>
        <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-blue-600 font-semibold">Business Desk</span>
        <h2 className="text-2xl font-display font-bold text-brand-blue-800 mt-1">Sovereign Inquiry Protocol</h2>
        <div className="w-12 h-1 bg-brand-gold-500 mt-3" />
      </div>

      {inquirySubmitted ? (
        <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-xl text-center space-y-4">
          <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-semibold text-emerald-800">Transmission Complete</h3>
          <p className="text-xs text-emerald-600 font-mono">
            Your business request has been logged inside our central communications folder. A corporate relations officer will reply within 12 business hours.
          </p>
        </div>
      ) : (
        <form onSubmit={handleInquirySubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono uppercase text-gray-500 mb-1">Full Name</label>
              <input 
                type="text"
                required
                placeholder="e.g., James Sterling"
                value={formData.full_name}
                onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                className="w-full px-4 py-2.5 rounded border border-brand-charcoal-100 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                disabled={isLoading}
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-gray-500 mb-1">Email Address</label>
              <input 
                type="email"
                required
                placeholder="e.g., james@sterling-holding.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2.5 rounded border border-brand-charcoal-100 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="inquiry-phone" className="block text-xs font-mono uppercase text-gray-500 mb-1">Mobile Number</label>
              <PhoneNumberInput
                id="inquiry-phone"
                value={formData.mobile}
                onChange={(value) => setFormData({ ...formData, mobile: value })}
                placeholder="Enter mobile number"
              />
            </div>
            <div>
              <label className="block text-xs font-mono uppercase text-gray-500 mb-1">Interested Sector</label>
              <select 
                value={formData.interested_sector}
                onChange={(e) => setFormData({...formData, interested_sector: e.target.value})}
                className="w-full px-4 py-2.5 rounded border border-brand-charcoal-100 bg-white text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
                disabled={isLoading}
              >
                <option value="Logistics">Logistics & Cold-Chain</option>
                <option value="Tourism">Travel & Destinations</option>
                <option value="Foods">Agricultural Sourcing (IM Foods)</option>
                <option value="Corporate">Corporate Structuring</option>
                <option value="Inspection">Industrial Inspection</option>
                <option value="Trading">Commodity Trade</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-gray-500 mb-1">Brief Message</label>
            <textarea 
              required
              rows={4}
              placeholder="Outline your inquiry or requirements briefly."
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              className="w-full px-4 py-2.5 rounded border border-brand-charcoal-100 text-sm focus:outline-none focus:ring-1 focus:ring-brand-blue-500"
              disabled={isLoading}
            />
          </div>

          <button 
            type="submit"
            disabled={isLoading}
            className="w-full py-3 bg-brand-blue-900 hover:bg-brand-blue-800 text-white font-semibold text-xs uppercase tracking-widest rounded shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </>
            ) : (
              <>
                Submit Inquiry <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}