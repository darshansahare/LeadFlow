import { useState } from "react";
import { initialLeads } from "./data/initialLeads";
import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import LeadsTable from "./components/LeadsTable";
import LeadModal from "./components/LeadModal";

function App() {
  const [leads, setLeads] = useState(initialLeads);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sourceFilter, setSourceFilter] = useState("All");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState(null);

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

  const handleSaveLead = (formData) => {
    if (editingLead) {
      setLeads((prev) =>
        prev.map((item) =>
          item.id === editingLead.id ? { ...item, ...FormData } : item,
        ),
      );
    } else {
      const newLead = {
        ...formData,
        id: Date.now(),
        createdDate: new Date().toISOString().split("T")[0],
      };
      setLeads((prev) => [newLead, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleStatusChange = (id, newStatus) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id ? { ...lead, leadStatus: newStatus } : lead,
      ),
    );
  };
  const handleDeletedLead = (id) => {
    if (window.confirm("Are You sure you want to delete this lead?")) {
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
    }
  };

  return (
    <div>
      <Navbar onAddClick={openAddModal} />
      <main className="container pb-5">
        <StatsCards stats={stats} />
        <div className="dashboard-card overflow-hidden">
          <div className="p-3 border-bottom bg-white">
            <div className="row g-2 align-items-center">
              <div className="col-12 col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search by name, email, phone or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-6 col-md-3">
                <select
                  className="form-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Status</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Interested">Interested</option>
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
            </div>
          </div>
          <LeadsTable
            leads={filteredLeads}
            onEdit={openEditModal}
            onDelete={handleDeletedLead}
            onStatusChange={handleStatusChange}
          />
        </div>
      </main>
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveLead}
        editingLead={editingLead}
      />
    </div>
  );
}

export default App;
