import React, { useState } from 'react';
import { CalendarDays, Plus, Plane, Clock, CheckCircle } from 'lucide-react';

export default function Maintenance() {
  const [schedules, setSchedules] = useState([
    { id: 1, aircraft: 'Boeing 737 (VT-SXM)', checkType: 'A-Check (500 Flight Hours)', hangarBay: 'Hangar Bay 01', date: '2026-10-02', status: 'Scheduled' },
    { id: 2, aircraft: 'Airbus A320 (VT-JKT)', checkType: 'C-Check (Heavy Overhaul)', hangarBay: 'Hangar Bay 02', date: '2026-10-05', status: 'In Progress' },
    { id: 3, aircraft: 'ATR 72 (VT-ATR)', checkType: 'Landing Gear Inspection', hangarBay: 'Hangar Bay 03', date: '2026-09-30', status: 'Completed' },
  ]);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <CalendarDays className="text-blue-600" /> Maintenance Planning & Scheduling
          </h1>
          <p className="text-sm text-gray-500">Track scheduled checks, threshold triggers, and hangar bay allocations.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm text-sm">
          <Plus size={16} /> Schedule New Check
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-slate-50 text-slate-700 text-left text-xs uppercase font-semibold">
            <tr>
              <th className="py-3 px-4">Aircraft Tail No.</th>
              <th className="py-3 px-4">Maintenance Type</th>
              <th className="py-3 px-4">Hangar Bay</th>
              <th className="py-3 px-4">Scheduled Date</th>
              <th className="py-3 px-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
            {schedules.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 font-semibold text-slate-900">{item.aircraft}</td>
                <td className="py-3 px-4">{item.checkType}</td>
                <td className="py-3 px-4 font-mono text-xs">{item.hangarBay}</td>
                <td className="py-3 px-4 font-mono text-xs">{item.date}</td>
                <td className="py-3 px-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                    item.status === 'Completed' ? 'bg-green-100 text-green-700' :
                    item.status === 'In Progress' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}