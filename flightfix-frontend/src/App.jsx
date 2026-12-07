import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./ components/Sidebar";
import Topbar from "./ components/Topbar";
import Dashboard from "./ pages/Dashboard";
import Maintenance from "./ pages/Maintenance";
import WorkOrders from "./ pages/WorkOrders";
import Inventory from "./ pages/Inventory";
import Technicians from "./ pages/Technicians";
import Reports from "./ pages/Reports";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <main className="main-content">
          <Topbar />

          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/maintenance" element={<Maintenance />} />
            <Route path="/work-orders" element={<WorkOrders />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/technicians" element={<Technicians />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<h2>Settings</h2>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;