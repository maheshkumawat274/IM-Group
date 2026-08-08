import React from "react";
import { Edit2, Trash2, MapPin, Briefcase, AlertCircle, Clock } from "lucide-react";
import { Career } from "../../../types/career";

interface JobTableProps {
  jobs: Career[];
  loading: boolean;
  onEdit: (job: Career) => void;
  onDelete: (id: number) => void;
}

export const JobTable: React.FC<JobTableProps> = ({ jobs, loading, onEdit, onDelete }) => {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden select-none">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left border-collapse text-xs">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 font-mono uppercase font-semibold">
              <th className="px-5 py-4">Job Title & Division</th>
              <th className="px-5 py-4">Location</th>
              <th className="px-5 py-4">Employ Type</th>
              <th className="px-5 py-4">Experience Req</th>
              <th className="px-5 py-4">Salary Package</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4 text-center w-28">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-gray-700">
            {loading ? (
              [1, 2, 3].map((idx) => (
                <tr key={idx} className="animate-pulse">
                  <td className="p-4 space-y-2">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/2" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/4" />
                  </td>
                  <td className="p-4">
                    <div className="h-4 bg-gray-200 rounded w-1/3" />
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
            ) : jobs.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-gray-400">
                  <div className="flex flex-col items-center gap-2">
                    <AlertCircle className="w-8 h-8 text-gray-300" />
                    <p className="text-xs font-mono uppercase tracking-widest font-semibold">
                      No career postings found
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Click "Open New Job" above to start hiring for your team.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              jobs.map((job) => (
                <tr key={job.id} className="hover:bg-gray-50/40 transition-colors">
                  {/* Job Title & Department */}
                  <td className="px-5 py-3.5">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 text-xs md:text-[13px] leading-snug">
                        {job.job_title}
                      </span>
                      <span className="text-[10px] font-mono font-bold uppercase text-brand-gold-600 mt-0.5">
                        {job.department}
                      </span>
                    </div>
                  </td>

                  {/* Location with Pin */}
                  <td className="px-5 py-3.5 text-gray-800">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                      <span>{job.location}</span>
                    </div>
                  </td>

                  {/* Employment Type */}
                  <td className="px-5 py-3.5 text-gray-600 font-mono text-[11px] font-semibold">
                    {job.employment_type}
                  </td>

                  {/* Experience Required */}
                  <td className="px-5 py-3.5 text-gray-600">
                    {job.experience || "Not specified"}
                  </td>

                  {/* Salary Compensation */}
                  <td className="px-5 py-3.5 text-gray-900 font-medium font-mono text-[11px]">
                    {job.salary || "Not disclosed"}
                  </td>

                  {/* Status Badge */}
                  <td className="px-5 py-3.5">
                    {job.status === "Open" ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100 shrink-0">
                        Active / Open
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-red-50 text-red-700 border border-red-100 shrink-0">
                        Closed
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-3.5">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        onClick={() => onEdit(job)}
                        className="p-1.5 text-gray-500 hover:bg-gray-100 hover:text-brand-blue-900 rounded-lg transition-colors cursor-pointer"
                        title="Edit Job details"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => onDelete(job.id)}
                        className="p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                        title="Delete Job posting"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default JobTable;
