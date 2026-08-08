import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Mail, RefreshCw, Sparkles } from "lucide-react";
import { apiCall } from "../../../services/apiCall";
import type { Contact } from "../../../services/apiCall";
import ContactTable from "../../../components/admin/contact/ContactTable";
import ContactViewModal from "../../../components/admin/contact/ContactViewModal";

export const ContactPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const highlightId = searchParams.get("id");

  const [contacts, setContacts] = useState<Contact[]>([]);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [activeContact, setActiveContact] = useState<Contact | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<"all" | "read" | "unread">("all");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const limit = 10;

  const fetchContacts = async () => {
    setLoading(true);
    try {
      // ✅ Use apiCall.contact.getQueries()
      const result = await apiCall.contact.getQueries({
        search: search || undefined,
        status: status !== "all" ? status : undefined,
        page: page,
        limit: limit,
      });

      if (result.success && result.data) {
        // ✅ Extract contacts and pagination from result.data
        const data = result.data as { contacts: Contact[]; pagination: any };
        setContacts(data.contacts || []);
        if (data.pagination) {
          setTotalPages(data.pagination.total_pages || 1);
          setTotalItems(data.pagination.total_items || 0);
        }
      } else {
        setContacts([]);
        setTotalPages(1);
        setTotalItems(0);
      }
    } catch (err) {
      console.error("Failed to load contacts:", err);
      setContacts([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, [search, status, page]);

  // Handle deep link notification click
  useEffect(() => {
    if (highlightId && contacts.length > 0) {
      const match = contacts.find((c) => c.id === parseInt(highlightId));
      if (match) {
        handleViewContact(match);
        setSearchParams({});
      }
    }
  }, [highlightId, contacts]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchContacts();
  };

  const handleViewContact = async (contact: Contact) => {
    setActiveContact(contact);
    setIsModalOpen(true);
    
    // Mark as read if unread
    if (contact.is_read === 0) {
      // Update local state optimistically
      setContacts((prev) =>
        prev.map((item) =>
          item.id === contact.id ? { ...item, is_read: 1 } : item
        )
      );
      try {
        // ✅ Use apiCall.contact.markAsRead()
        await apiCall.contact.markAsRead(contact.id);
      } catch (err) {
        console.error("Failed to mark contact as read:", err);
        // Revert optimistic update on failure
        setContacts((prev) =>
          prev.map((item) =>
            item.id === contact.id ? { ...item, is_read: 0 } : item
          )
        );
      }
    }
  };

  const handleDeleteContact = async (id: number) => {
    if (!window.confirm("Are you sure you want to permanently delete this enquiry record?")) {
      return;
    }

    try {
      // ✅ Use apiCall.contact.deleteQuery()
      const result = await apiCall.contact.deleteQuery(id);
      if (result.success) {
        setContacts((prev) => prev.filter((c) => c.id !== id));
        setSelectedIds((prev) => prev.filter((item) => item !== id));
      } else {
        alert(result.error || "Failed to delete contact.");
      }
    } catch (err) {
      alert("Failed to delete contact inquiry.");
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;

    if (!window.confirm(`Are you sure you want to permanently delete the ${selectedIds.length} selected inquiries?`)) {
      return;
    }

    try {
      // ✅ Use apiCall.contact.bulkDeleteQueries()
      const result = await apiCall.contact.bulkDeleteQueries(selectedIds);
      if (result.success) {
        setContacts((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
        setSelectedIds([]);
      } else {
        alert(result.error || "Failed to delete selected inquiries.");
      }
    } catch (err) {
      alert("Failed to delete selected inquiries.");
    }
  };

  return (
    <div className="space-y-6 select-none animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-brand-gold-50 border border-brand-gold-100 flex items-center justify-center shrink-0 text-brand-gold-600">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Customer Contact Inquiries
            </h1>
            <p className="text-xs text-gray-400 mt-0.5">
              Manage incoming sector-wise customer requests and communications.
            </p>
          </div>
        </div>

        <button
          onClick={handleRefresh}
          disabled={refreshing}
          className="w-full sm:w-auto p-2 border border-gray-200 hover:bg-gray-50 text-gray-500 hover:text-gray-900 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 text-xs font-semibold"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin text-brand-gold-500" : ""}`} />
          <span>Refresh Feed</span>
        </button>
      </div>

      {/* Main Table Grid */}
      <ContactTable
        contacts={contacts}
        loading={loading}
        selectedIds={selectedIds}
        setSelectedIds={setSelectedIds}
        onView={handleViewContact}
        onDelete={handleDeleteContact}
        onBulkDelete={handleBulkDelete}
        onSearchChange={(val) => {
          setSearch(val);
          setPage(1);
        }}
        onStatusFilterChange={(val: "all" | "read" | "unread") => {
          setStatus(val);
          setPage(1);
        }}
        pagination={{
          page,
          totalPages,
          totalItems,
          onPageChange: (newPage) => setPage(newPage),
        }}
      />

      {/* View Details Popup */}
      <ContactViewModal
        contact={activeContact}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setActiveContact(null);
        }}
      />
    </div>
  );
};

export default ContactPage;