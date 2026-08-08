import React from "react";
import { X, Mail, Phone, Calendar, Landmark, CheckCircle } from "lucide-react";
import { Contact } from "../../../types/contact";

interface ContactViewModalProps {
  contact: Contact | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ContactViewModal: React.FC<ContactViewModalProps> = ({ contact, isOpen, onClose }) => {
  if (!isOpen || !contact) return null;

  return (
    <div
      id="contact-view-modal"
      className="fixed inset-0 bg-gray-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={(e) => {
        if ((e.target as HTMLElement).id === "contact-view-modal") onClose();
      }}
    >
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl border border-gray-100 overflow-hidden select-none animate-scaleIn">
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-brand-gold-500 animate-pulse" />
            <span className="text-xs font-mono uppercase tracking-wide font-semibold text-gray-500">
              Inquiry Details
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-gray-100 text-gray-400 hover:text-gray-900 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          
          {/* Name Display */}
          <div>
            <span className="text-[10px] uppercase font-mono text-gray-400 tracking-wider">
              Sender Name
            </span>
            <h3 className="text-xl font-bold text-gray-900 tracking-tight mt-1">
              {contact.full_name}
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Email */}
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-brand-gold-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">
                  Email Address
                </span>
                <p className="text-xs text-gray-800 break-all select-all mt-0.5">{contact.email}</p>
              </div>
            </div>

            {/* Mobile */}
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-brand-gold-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">
                  Mobile Number
                </span>
                <p className="text-xs text-gray-800 font-mono select-all mt-0.5">{contact.mobile}</p>
              </div>
            </div>

            {/* Target Sector */}
            <div className="flex items-start gap-2.5">
              <Landmark className="w-4 h-4 text-brand-gold-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">
                  Target Sector
                </span>
                <p className="text-xs text-brand-blue-900 font-bold font-mono mt-0.5">
                  {contact.interested_sector}
                </p>
              </div>
            </div>

            {/* Created At */}
            <div className="flex items-start gap-2.5">
              <Calendar className="w-4 h-4 text-brand-gold-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wide">
                  Submitted Date
                </span>
                <p className="text-xs text-gray-800 font-mono mt-0.5">
                  {new Date(contact.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Inquiry Message */}
          <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
            <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block mb-2">
              Customer Message
            </span>
            <p className="text-xs text-gray-700 leading-relaxed break-words whitespace-pre-line select-text">
              {contact.message}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-gray-100 flex justify-between items-center bg-gray-50/50">
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 font-semibold font-mono">
            <CheckCircle className="w-3.5 h-3.5" /> Marked as Read
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-brand-blue-900 hover:bg-brand-blue-950 text-white font-medium rounded-lg text-xs transition-colors cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};

export default ContactViewModal;
