import React, { useState, useEffect } from 'react';
import { ClipboardList, Plus, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import api from '../services/api';

export default function WorkOrders() {
  const [workOrders, setWorkOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data fallback agar backend connect na ho
  useEffect(() => {
    api.get('workorders/')
      .then(res => {
        setWorkOrders(res.data);
        setLoading(false);
      })
      .catch(() => {
        // Fallback mock data for seamless testing
        setWorkOrders([
          { id: 101, aircraft: 'Boeing 737 (VT-SXM)', task: 'A-Check Inspection', priority: 'High', status: 'In Progress', technician: 'Rahul Sharma' },
          { id: 102, aircraft: 'Airbus A320 (VT-JKT)', task: 'Hydraulic Seal Replacement', priority: 'Critical', status: 'Awaiting Parts', technician: 'Amit Verma' },
          { id: 103, aircraft: 'ATR 72 (VT-ATR)', task: 'Landing Gear Lubrication', priority: 'Normal', status: 'Scheduled', technician: 'Unassigned' },
        ]);
        setLoading(false);
      });
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'In Progress': return 'bg-blue-100 text-blue-700';
      case 'Awaiting Parts': return 'bg-red-100 text-red-700';
      case 'Scheduled': return 'bg-yellow-100 text-yellow-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <ClipboardList className="text-blue-600" /> Work Orders & Assignments
          </h1>
          <p className="text-sm text-gray-500">Manage hangar maintenance tasks and technician deployments.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm">
          <Plus size={18} /> Create Work Order
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-slate-100 text-slate-700 text-left text-xs uppercase font-semibold">
            <tr>
              <th className="py-3 px-4">WO ID</th>
              <th className="py-3 px-4">Aircraft</th>
              <th className="py-3 px-4">Maintenance Task</th>
              <th className="py-3 px-4">Priority</th>
              <th className="py-3 px-4">Assigned Tech</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
            {workOrders.map((wo) => (
              <tr key={wo.id} className="hover:bg-gray-50 transition-colors">
                <td className="py-3 px-4 font-mono font-semibold">#WO-{wo.id}</td>
                <td className="py-3 px-4 font-medium text-slate-900">{wo.aircraft}</td>
                <td className="py-3 px-4">{wo.task}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${wo.priority === 'Critical' ? 'bg-red-500 text-white' : 'bg-orange-100 text-orange-700'}`}>
                    {wo.priority}
                  </span>
                </td>
                <td className="py-3 px-4">{wo.technician}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusBadge(wo.status)}`}>
                    {wo.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <button className="text-blue-600 hover:text-blue-800 font-medium text-xs bg-blue-50 px-3 py-1.5 rounded border border-blue-200">
                    Update
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}