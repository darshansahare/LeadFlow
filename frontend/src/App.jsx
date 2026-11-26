import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import LeadsTable from "./components/LeadsTable";
import LeadModal from "./components/LeadModal";
import { getLeads, createLead, deleteLead, updateLead } from "./api/leadsApi";
import AuthPage from './components/AuthPage';
import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

  useEffect(() => {
    if (!user) return;
    const fetchAllLeads = async () => {
      try {
        setLoading(true);
        const res = await getLeads();
        setLeads(res.data);
        setError('');
      } catch (err) {
        if (err.response?.status === 401) {
          handleLogout();
        } else {
          setError('Failed to load leads. Make sure the backend server is running.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchAllLeads();
  }, [user]);

  const stats = {
    total: leads.length,
    newLeads: leads.filter((l) => l.leadStatus === "New").length,
    contacted: leads.filter((l) => l.leadStatus === "Contacted").length,
    converted: leads.filter((l) => l.leadStatus === "Converted").length,
  };

  const filteredLeads = leads.filter((lead) => {
    const query = searchTerm.toLowerCase();
    const matchesSearch =
      lead.fullName.toLowerCase().includes(query) ||
      lead.email.toLowerCase().includes(query) ||
      lead.companyName.toLowerCase().includes(query) ||
      lead.phone.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === "All" || lead.leadStatus === statusFilter;
    const matchesSources =
      sourceFilter === "All" || lead.leadSource === sourceFilter;

    return matchesSearch && matchesStatus && matchesSources;
  });
  const openAddModal = () => {
    setEditingLead(null);
    setIsModalOpen(true);
  };

  const openEditModal = (lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
  };

  const handleSaveLead = async (formData) => {
    try {
      if (editingLead) {
        const res = await updateLead(editingLead._id, formData);
        setLeads((prev) =>
          prev.map((item) =>
            (item._id === editingLead._id ? res.data : item))
        );
      } else {
        const res = await createLead(formData);
        setLeads((prev) => [res.data, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err) {
      console.log("Save error:", err);
      alert(err.response?.data?.message || 'Error saving lead');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await updateLead(id, { leadStatus: newStatus });
      setLeads((prev) =>
        prev.map((lead) =>
          (lead._id === id ? res.data : lead))
      );
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const handleDeletedLead = async (id) => {
    if (!window.confirm("Are You sure you want to delete this lead?")) return;
    try {
      await deleteLead(id);
      setLeads((prev) => prev.filter((lead) => lead._id !== id));
    } catch (err) {
      alert('Failed to delete lead');
    }
  };
  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setLeads([]);
  };

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser)
  };



  return (
    <Routes>
      <Route path="/login" element={user ? (<Navigate to="/" replace />) : (<AuthPage initialMode="login" onAuthSuccess={handleAuthSuccess} />)} />
      <Route path="/register" element={user ? (<Navigate to="/" replace />) : (<AuthPage initialMode="register" onAuthSuccess={handleAuthSuccess} />)} />
      <Route path="/" element={user ? (
        <div>
          <Navbar user={user} onLogout={handleLogout} />
          <main className="container pb-5">
            {error && <div className="alert alert-danger">{error} </div>}
            <StatsCards stats={stats} />
            <div className="dashboard-card overflow-hidden">
              <div className="p-3 border-bottom bg-white">
                <div className="row g-2 align-items-center">
                  <div className="col-12 col-md-5">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search by name, email, phone or company..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <div className="col-6 col-md-2">
                    <select
                      className="form-select"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                    >
                      <option value="All">All Status</option>
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Interested">Interested</option>
                      <option value="Converted">Converted</option>
                      <option value="Lost">Lost</option>
                    </select>
                  </div>
                  <div className="col-6 col-md-3">
                    <select
                      className="form-select"
                      value={sourceFilter}
                      onChange={(e) => setSourceFilter(e.target.value)}
                    >
                      <option value="All">All Sources</option>
                      <option value="Website">Website</option>
                      <option value="Referral">Referral</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Cold Call">Cold Call</option>
                      <option value="Other">Others</option>
                    </select>
                  </div>
                  <div className="col-md-2 d-grid">
                    <button className="btn btn-indigo fw-medium text-nowrap" onClick={openAddModal} style={{ backgroundColor: "#07A1ED", color: "#fff", border: "none" }}
                    >+ Add Lead</button>
                  </div>
                </div>
              </div>
              {loading ? (
                <div className="text-center py-5 text-muted"> Loading Leads...</div>
              ) : (
                <LeadsTable
                  leads={filteredLeads}
                  onEdit={openEditModal}
                  onDelete={handleDeletedLead}
                  onStatusChange={handleStatusChange}
                />
              )}
            </div>
          </main>
          <LeadModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSave={handleSaveLead}
            editingLead={editingLead}
          />
        </div>) : (<Navigate to="/login" replace />
      )
      }
      />
      <Route path="*" element={<Navigate to={user ? "/" : "/login"} replace />} />
    </Routes>
  );
}

export default App;
