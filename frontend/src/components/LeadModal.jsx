import { useState, useEffect } from "react";

const emptyForm = {
  fullName: "",
  email: "",
  phone: "",
  companyName: "",
  leadSource: "Website",
  leadStatus: "New",
};

function LeadModal({ isOpen, onClose, onSave, editingLead }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingLead) {
      setFormData(editingLead);
    } else {
      setFormData(emptyForm);
    }
    setError("");
  }, [editingLead, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim()
    ) {
      setError("Full name, email and phone number are required.");
      return;
    }
    onSave(formData);
  };

  return (
    <div
      className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center px-3"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1055 }}
      onClick={onClose}
    >
      <div
        className="dashboard-card bg-white rounded-3 shadow-lg p-4 w-100"
        style={{ maxWidth: "520px", maxHeight: "90vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold mb-0">
            {editingLead ? "Edit Lead" : "Add New Lead"}
          </h5>
          <button type="button" className="btn-close" onClick={onClose} />
        </div>
        {error && <div className="alert alert-danger py-2 small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label small fw-medium">Full Name*</label>
            <input
              type="text"
              name="fullName"
              className="form-control"
              placeholder="e.g. Darshan Sahare"
              value={formData.fullName}
              onChange={handleChange}
            />
          </div>
          <div className="row g-3 mb-3">
            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Email Address *
              </label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="darshan@gmail.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-medium">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                className="form-control"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label small fw-medium">Company Name</label>
            <input
              type="text"
              name="companyName"
              className="form-control"
              placeholder="BizLeap INC"
              value={formData.companyName}
              onChange={handleChange}
            />
          </div>

          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <label className="form-label small fw-medium">Lead Source</label>
              <select
                name="leadSource"
                className="form-select"
                value={formData.leadSource}
                onChange={handleChange}
              >
                <option value="Website">Website</option>
                <option value="Referral">Referral</option>
                <option value="Social Media">Social Media</option>
                <option value="Cold Call">Cold Call</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="col-md-6">
              <label className="form-label small fw-medium">Lead Status</label>
              <select
                name="leadStatus"
                className="form-select"
                value={formData.leadStatus}
                onChange={handleChange}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Interested">Interested</option>
                <option value="Converted">Converted</option>
                <option value="Lost">Lost</option>
              </select>
            </div>
          </div>
          <div className="d-flex justify-content-end gap-2">
            <button
              type="button"
              className="btn btn-light border"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn px-4 fw-medium"
              style={{ backgroundColor: "#07A1ED", color: "#fff", border: "none" }}
            >
              {editingLead ? "Save Changes" : "Add Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default LeadModal;
