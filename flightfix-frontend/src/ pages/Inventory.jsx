import React, { useState, useEffect } from 'react';
import { Package, RefreshCw, AlertOctagon, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

export default function Inventory() {
  const [parts, setParts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Backend se live data fetch karna
  useEffect(() => {
    api.get('inventory/parts/')
      .then(response => {
        setParts(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching inventory from Django backend:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Package className="text-blue-600" /> Spare Parts Inventory (Live Backend)
          </h1>
          <p className="text-sm text-gray-500">Connected to Django MySQL database via REST API.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-500 font-medium">Loading live data from Django...</div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-slate-50 text-slate-700 text-left text-xs uppercase font-semibold">
              <tr>
                <th className="py-3 px-4">Part Number</th>
                <th className="py-3 px-4">Component Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Bin Location</th>
                <th className="py-3 px-4">Stock Qty</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-sm text-gray-700">
              {parts.length > 0 ? (
                parts.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-mono font-semibold">{p.part_number}</td>
                    <td className="py-3 px-4 font-medium text-slate-900">{p.name}</td>
                    <td className="py-3 px-4">{p.category}</td>
                    <td className="py-3 px-4 font-mono text-xs">{p.bin_location}</td>
                    <td className="py-3 px-4 font-semibold">{p.stock_quantity} units</td>
                    <td className="py-3 px-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        p.stock_quantity <= p.reorder_threshold ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {p.stock_quantity <= p.reorder_threshold ? 'Low Stock' : 'Optimal'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-6 text-center text-gray-400">
                    No parts found in database. Add items via Django Admin panel (`http://127.0.0.1:8000/admin/`).
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}