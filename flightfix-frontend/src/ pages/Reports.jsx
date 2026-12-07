import React from 'react';
import { ChartNoAxesColumn, TrendingUp, ShieldCheck, Download, FileText } from 'lucide-react';

export default function Reports() {
  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ChartNoAxesColumn className="text-blue-600" /> Maintenance Analytics & Reports
          </h1>
          <p className="text-sm text-gray-500">Fleet readiness insights, compliance tracking, and ERP integration logs.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm text-sm">
          <Download size={16} /> Export Audit PDF
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400 uppercase font-semibold">Fleet Availability</span>
            <TrendingUp className="text-green-600" size={20} />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">94.8%</p>
          <p className="text-xs text-green-600 mt-1 font-medium">+2.4% vs last month</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400 uppercase font-semibold">Avg Turnaround Time</span>
            <ChartNoAxesColumn className="text-blue-600" size={20} />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">14.2 Hours</p>
          <p className="text-xs text-blue-600 mt-1 font-medium">Within target threshold</p>
        </div>

        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400 uppercase font-semibold">Regulatory Compliance</span>
            <ShieldCheck className="text-indigo-600" size={20} />
          </div>
          <p className="text-3xl font-extrabold text-slate-900">100%</p>
          <p className="text-xs text-indigo-600 mt-1 font-medium">Zero overdue ADs</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
          <FileText size={18} className="text-blue-600" /> Recent System Audit Trails
        </h2>
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center">
            <div>
              <p className="font-semibold text-sm text-slate-800">C-Check Sign-off – Boeing 737</p>
              <p className="text-xs text-gray-500">Approved by Lead Engineer / Maintenance Manager</p>
            </div>
            <span className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded font-semibold">Verified</span>
          </div>
          <div className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center">
            <div>
              <p className="font-semibold text-sm text-slate-800">Spare Parts ERP Requisition Sync</p>
              <p className="text-xs text-gray-500">Low stock alert processed for Hydraulic Seals</p>
            </div>
            <span className="text-xs bg-blue-100 text-blue-700 px-2.5 py-1 rounded font-semibold">Synced</span>
          </div>
        </div>
      </div>
    </div>
  );
}