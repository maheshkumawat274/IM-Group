import React from "react";
import ContactHero from "../../components/ui/contact/ContactHero";
import InquiryForm from "../../components/ui/contact/InquiryForm";
import OperatingCountries from "../../components/ui/contact/OperatingCountries";
import GlobalFootprintMap from "../../components/ui/contact/GlobalFootprintMap";

export default function Contact() {
  return (
    <div className="bg-brand-charcoal-50 font-sans min-h-screen">
      <ContactHero />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <InquiryForm />
          <OperatingCountries />
        </div>
      </div>

      <GlobalFootprintMap />
    </div>
  );
}
