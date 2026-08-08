import React, { useState } from "react";
import { Mail, Trash2, Eye, Search, Filter, AlertCircle, ChevronLeft, ChevronRight } from "lucide-react";
import { Contact } from "../../../types/contact";

interface ContactTableProps {
  contacts: Contact[];
  loading: boolean;
  selectedIds: number[];
  setSelectedIds: (ids: number[]) => void;
  onView: (contact: Contact) => void;
  onDelete: (id: number) => void;
  onBulkDelete: () => void;
  onSearchChange: (search: string) => void;
  onStatusFilterChange: (status: string) => void;
  pagination: {
    page: number;
    totalPages: number;
    totalItems: number;
    onPageChange: (page: number) => void;
  };
}

export const ContactTable: React.FC<ContactTableProps> = ({
  contacts,
  loading,
  selectedIds,
  setSelectedIds,
  onView,
  onDelete,
  onBulkDelete,
  onSearchChange,
  onStatusFilterChange,
  pagination,
}) => {
  const [searchVal, setSearchVal] = useState("");
  const [filterVal, setFilterVal] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange(searchVal);
  };

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setSelectedIds(contacts.map((c) => c.id));
    } else {
      setSelectedIds([]);
    }
  };

  const handleSelectOne = (id: number, checked: boolean) => {
    if (checked) {
      setSelectedIds([...selectedIds, id]);
    } else {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    }
  };

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden select-none">
      
      {/* Table Header / Action Controllers */}
      <div className="p-4 md:p-5 border-b border-gray-100 flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center bg-gray-50/50">
        
        {/* Search Input Box */}
        <form onSubmit={handleSearchSubmit} className="flex gap-2 flex-grow max-w-md">
          <div className="relative w-full">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search by name, email, or mobile..."
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-brand-blue-500 bg-white"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-brand-blue-900 hover:bg-brand-blue-950 text-white font-medium rounded-lg text-xs transition-colors shrink-0 cursor-pointer"
          >
            Search
          </button>
        </form>

        {/* Filters and Actions */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-gray-400 shrink-0" />
            <select
              value={filterVal}
              onChange={(e) => {
                setFilterVal(e.target.value);
                onStatusFilterChange(e.target.value);
              }}
              className="text-xs border border-gray-200 rounded-lg px-2.5 py-2 focus:outline-none bg-white font-mono cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="unread">Unread Queries</option>
              <option value="read">Read Queries</option>
            </select>
          </div>

          {/* Bulk Action */}
          {selectedIds.length > 0 && (
            <button
              onClick={onBulkDelete}
              className="flex items-center gap-1.5 px-3 py-2 bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 rounded-lg text-xs font-semibold transition-colors cursor-pointer animate-fadeIn"
            >
              <Trash2 className="w-3.5 h-3.5" /> Delete Selected ({selectedIds.length})
            </button>
          )}
        </div>
      </div>

      {/* Grid view / Responsive Scroll Container */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[800px] text-left border-collapse text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-mono uppercase font-semibold">
              <th className="px-5 py-4 w-12 text-center">
                <input
                  type="checkbox"
                  checked={contacts.length > 0 && selectedIds.length === contacts.length}
                  onChange={handleSelectAll}
                  className="rounded border-gray-300 text-brand-gold-500 focus:ring-brand-gold-400 h-4 w-4 shrink-0"
                />
              </th>
              <th className="px-5 py-4">Client Contact</th>
              <th className="px-5 py-4">Sector Target</th>
              <th className="px-5 py-4">Submitted Date</th>
              <th className="px-5 py-4">Inquiry Status</th>
              <th className="px-5 py-4 text-center w-32">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-gray-700">
            {loading ? (
              [1, 2, 3, 4, 5].map((idx) => (
                <tr key={idx} className="animate-pulse">
                  <td className="p-4 text-center">
                    <div className="h-4 w-4 bg-gray-200 rounded mx-auto" />
                  </td>
                  <td className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-2/3" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </td>
                  <td className="p-4">
                    <div className="h-5 bg-gray-200 rounded-full w-16" />
                  </td>
                  <td className="p-4 flex justify-center gap-2">
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                    <div className="h-8 w-8 bg-gray-200 rounded-full" />
                  </td>
                </tr>
              ))
            ) : contacts.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <AlertCircle className="w-8 h-8 text-gray-300" />
                    <p className="text-xs font-mono uppercase tracking-widest font-semibold">
                      No matching queries found
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Try resetting your search parameter or filters.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              contacts.map((contact) => {
                const isSelected = selectedIds.includes(contact.id);
                return (
                  <tr
                    key={contact.id}
                    className={`hover:bg-gray-50/50 transition-colors ${
                      contact.is_read === 0 ? "bg-brand-blue-50/10 font-medium" : ""
                    }`}
                  >
                    {/* Checkbox select */}
                    <td className="px-5 py-3.5 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleSelectOne(contact.id, e.target.checked)}
                        className="rounded border-gray-300 text-brand-gold-500 focus:ring-brand-gold-400 h-4 w-4 shrink-0"
                      />
                    </td>

                    {/* Name & Contact Details */}
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 text-xs md:text-[13px]">
                          {contact.full_name}
                        </span>
                        <span className="text-[11px] text-gray-400 mt-0.5">{contact.email}</span>
                        <span className="text-[10px] font-mono text-gray-500 mt-0.5">
                          {contact.mobile}
                        </span>
                      </div>
                    </td>

                    {/* Target Sector */}
                    <td className="px-5 py-3.5 text-gray-900 font-mono text-[11px] font-medium">
                      {contact.interested_sector}
                    </td>

                    {/* Created Date */}
                    <td className="px-5 py-3.5 text-gray-500 font-mono text-[11px]">
                      {new Date(contact.created_at).toLocaleDateString()}
                    </td>

                    {/* Read / Unread Status Badge */}
                    <td className="px-5 py-3.5">
                      {contact.is_read === 0 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-700 border border-amber-100 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
                          Unread
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
                          Read
                        </span>
                      )}
                    </td>

                    {/* Interactive operations */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => onView(contact)}
                          className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-blue-900 rounded-lg transition-colors cursor-pointer"
                          title="View Inquiry details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(contact.id)}
                          className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                          title="Delete Inquiry record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      {pagination.totalPages > 1 && (
        <div className="px-4 py-3.5 border-t border-gray-100 flex items-center justify-between text-gray-500 bg-gray-50/20">
          <span className="text-[11px] font-mono">
            Showing Page <strong className="text-gray-900">{pagination.page}</strong> of{" "}
            <strong className="text-gray-900">{pagination.totalPages}</strong> (
            {pagination.totalItems} items)
          </span>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => pagination.onPageChange(pagination.page - 1)}
              disabled={pagination.page <= 1}
              className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 text-gray-500 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => pagination.onPageChange(pagination.page + 1)}
              disabled={pagination.page >= pagination.totalPages}
              className="p-1.5 border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 text-gray-500 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactTable;
