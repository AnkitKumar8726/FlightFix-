import React from 'react';
import { Plane, AlertTriangle, CheckCircle, Clock, Wrench } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Fleet Command Center</h1>
          <p className="text-sm text-gray-500">Real-time MRO tracking and aircraft operational metrics.</p>
        </div>
        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold border border-blue-200">
          Hangar Bay 01 Active
        </div>
      </div>

      {/* AOG Warning Banner */}
      <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-6 rounded-r-lg shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <AlertTriangle className="text-red-500" size={24} />
          <div>
            <h4 className="text-sm font-bold text-red-800">Aircraft on Ground (AOG) Alert</h4>
            <p className="text-xs text-red-700">Boeing 737 (VT-SXM) grounded due to hydraulic actuator pressure loss.</p>
          </div>
        </div>
        <span className="text-xs bg-red-600 text-white px-3 py-1 rounded-full font-bold">Action Required</span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-8">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Fleet Readiness</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">94.2%</p>
          <p className="text-xs text-green-600 mt-1 font-medium">↑ Optimal status</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Active Work Orders</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">8</p>
          <p className="text-xs text-blue-600 mt-1 font-medium">3 pending parts</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Low Stock Inventory</p>
          <p className="text-3xl font-extrabold text-red-600 mt-1">3</p>
          <p className="text-xs text-red-500 mt-1 font-medium">ERP Requisition sent</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs font-bold text-gray-400 uppercase">Hangar Utilization</p>
          <p className="text-3xl font-extrabold text-slate-900 mt-1">75%</p>
          <p className="text-xs text-gray-500 mt-1 font-medium">3 of 4 bays occupied</p>
        </div>
      </div>
    </div>
  );
}