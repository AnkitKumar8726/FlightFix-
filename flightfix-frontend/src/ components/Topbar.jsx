import React from 'react';
import { Bell, Search } from 'lucide-react';

export default function Topbar() {
  return (
    <header className="bg-white border-b border-gray-200 h-16 px-8 flex items-center justify-between shadow-sm">
      <div className="flex items-center gap-3 bg-gray-100 px-3 py-2 rounded-lg w-96">
        <Search size={18} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search tail numbers, parts, work orders..." 
          className="bg-transparent border-none outline-none text-sm w-full text-gray-700"
        />
      </div>
      <div className="flex items-center gap-4">
        <div className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full cursor-pointer">
          <Bell size={20} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </div>
        <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
          <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
            AK
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800">Ankit Kumar</p>
            <p className="text-xs text-gray-500">Maintenance Manager</p>
          </div>
        </div>
      </div>
    </header>
  );
}