import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Download, Search, Settings, Users, Home as HomeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Admin.css';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  status: 'New' | 'Contacted' | 'Won' | 'Lost';
  date: string;
}

const mockLeads: Lead[] = [
  { id: '1', name: 'Jón Jónsson', email: 'jon@example.is', phone: '+354 888 1234', service: 'Buying', status: 'New', date: '2026-07-13' },
  { id: '2', name: 'Sarah Smith', email: 'sarah@example.com', phone: '+44 7700 900077', service: 'Selling', status: 'Contacted', date: '2026-07-12' },
  { id: '3', name: 'Bjarni Benediktsson', email: 'bjarni@example.is', phone: '+354 888 5678', service: 'Valuation', status: 'Won', date: '2026-07-10' },
];

const Admin: React.FC = () => {
  const { language } = useLanguage();
  const [leads, setLeads] = useState<Lead[]>(mockLeads);
  const [searchTerm, setSearchTerm] = useState('');

  const handleStatusChange = (id: string, newStatus: Lead['status']) => {
    setLeads(leads.map(lead => lead.id === id ? { ...lead, status: newStatus } : lead));
  };

  const filteredLeads = leads.filter(lead => 
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const downloadCSV = () => {
    const headers = ['ID,Name,Email,Phone,Service,Status,Date'];
    const rows = leads.map(l => `${l.id},${l.name},${l.email},${l.phone},${l.service},${l.status},${l.date}`);
    const csvContent = "data:text/csv;charset=utf-8," + headers.concat(rows).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "luna_leads.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar glass">
        <div className="admin-brand">
          <Link to="/">Luna Admin</Link>
        </div>
        <nav className="admin-nav">
          <a href="#" className="active"><Users size={20} /> Leads</a>
          <a href="#"><HomeIcon size={20} /> Properties</a>
          <a href="#"><Settings size={20} /> Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h1 className="display-2" style={{ fontSize: '1.8rem', margin: 0 }}>Lead Management</h1>
          <button className="btn btn-outline" onClick={downloadCSV}>
            <Download size={18} style={{ marginRight: '0.5rem' }} /> Export CSV
          </button>
        </header>

        <div className="admin-content glass-card">
          <div className="admin-controls">
            <div className="search-bar">
              <Search size={20} className="text-secondary" />
              <input 
                type="text" 
                placeholder="Search leads by name or email..." 
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="table-responsive">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Contact</th>
                  <th>Service</th>
                  <th>Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredLeads.map(lead => (
                  <tr key={lead.id}>
                    <td><strong>{lead.name}</strong></td>
                    <td>
                      <div style={{ fontSize: '0.85rem' }}>{lead.email}</div>
                      <div className="text-secondary" style={{ fontSize: '0.85rem' }}>{lead.phone}</div>
                    </td>
                    <td><span className="badge badge-gray">{lead.service}</span></td>
                    <td>{lead.date}</td>
                    <td>
                      <select 
                        className={`status-select status-${lead.status.toLowerCase()}`}
                        value={lead.status}
                        onChange={e => handleStatusChange(lead.id, e.target.value as Lead['status'])}
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Won">Won</option>
                        <option value="Lost">Lost</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center" style={{ padding: '2rem' }}>No leads found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Admin;
