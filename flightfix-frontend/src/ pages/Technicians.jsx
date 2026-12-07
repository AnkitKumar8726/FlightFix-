import React, { useState, useEffect } from 'react';
import { Users, Wrench, ShieldCheck, PhoneCall } from 'lucide-react';
import api from '../services/api';

export default function Technicians() {
  const [technicians, setTechnicians] = useState([]);

  useEffect(() => {
    api.get('technicians/')
      .then(res => setTechnicians(res.data))
      .catch(() => {
        setTechnicians([
          { id: 1, name: 'Rahul Sharma', specialization: 'Avionics & Electrical Systems', shift: 'Morning (06:00 - 14:00)', status: 'On Duty', activeTask: 'WO-101' },
          { id: 2, name: 'Amit Verma', specialization: 'Hydraulics & Flight Controls', shift: 'Morning (06:00 - 14:00)', status: 'In Hangar', activeTask: 'WO-102' },
          { id: 3, name: 'Priya Singh', specialization: 'Engine Overhaul & Powerplants', shift: 'Evening (14:00 - 22:00)', status: 'Off Duty', activeTask: 'None' },
          { id: 4, name: 'Vikram Malhotra', specialization: 'Airframe Structures & Composites', shift: 'Night (22:00 - 06:00)', status: 'On Duty', activeTask: 'WO-105' },
        ]);
      });
  }, []);

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
            <Users className="text-blue-600" /> Hangar Floor Technicians
          </h1>
          <p className="text-sm text-gray-500">Manage certified maintenance personnel, shift allocations, and active task assignments.</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-sm">
          + Add Technician
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {technicians.map((tech) => (
          <div key={tech.id} className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-lg">
                  {tech.name.charAt(0)}
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${tech.status === 'On Duty' || tech.status === 'In Hangar' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                  {tech.status}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{tech.name}</h3>
              <p className="text-xs text-blue-600 font-medium mt-1 flex items-center gap-1">
                <Wrench size={13} /> {tech.specialization}
              </p>
              <p className="text-xs text-gray-500 mt-2">Shift: {tech.shift}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
              <span className="text-xs text-gray-600">Active Task: <strong className="font-mono text-slate-800">{tech.activeTask}</strong></span>
              <button className="text-xs bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1 rounded font-medium">
                Assign
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}