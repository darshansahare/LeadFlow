const STATUS_OPTIONS = ["New", "Contacted", "Interested", "Converted", "Lost"];

function getBadgeClass(status) {
  switch (status) {
    case "New":
      return "bg-primary-subtle text-primary";
    case "Contacted":
      return "bg-warning-subtle text-warning-emphasis";
    case "Interested":
      return "bg-info-subtle text-info-emphasis";
    case "Converted":
      return "bg-success-subtle text-success";
    case "Lost":
      return "bg-secondary-subtle text-secondary";
    default:
      return "bg-light text-dark";
  }
}

function LeadsTable({ leads, onEdit, onDelete, onStatusChange }) {
  if (leads.length === 0) {
    return (
      <div className="text-center py-5 text-muted">
        <p className="mb-1 fw-medium">No leads found</p>
        <small>Try adjusting your search or filter, or add a new lead.</small>
      </div>
    );
  }
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th className="ps-3">Lead</th>
            <th className="d-none d-md-table-cell">Company</th>
            <th className="d-none d-md-table-cell">Contact</th>
            <th className="d-none d-md-table-cell">Source</th>
            <th>Status</th>
            <th className="d-none d-md-table-cell">Created</th>
            <th className="text-end pe-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id}>
              <td className="ps-3 fw-medium text-dark">{lead.fullName}</td>
              <td className="d-none d-md-table-cell text-secondary">{lead.companyName || "-"}</td>
              <td className="d-none d-md-table-cell">
                <div className="small text-dark">{lead.email}</div>
                <div className="small text-muted">{lead.phone} </div>
              </td>
              <td className="d-none d-md-table-cell">
                <span className="small text-secondary">{lead.leadSource}</span>
              </td>
              <td>
                <select
                  className={`form-select form-select-sm border-0 fw-medium ${getBadgeClass(lead.leadStatus)}`}
                  style={{ width: "130px", cursor: "pointer" }}
                  value={lead.leadStatus}
                  onChange={(e) => onStatusChange(lead._id, e.target.value)}
                >
                  {STATUS_OPTIONS.map((status) => (
                    <option
                      key={status}
                      value={status}
                      className="bg-white text-dark"
                    >
                      {status}
                    </option>
                  ))}
                </select>
              </td >
              <td className="d-none d-md-table-cell small text-muted text-nowrap"> {new Date(lead.createdDate).toLocaleDateString()}</td>
              <td className="text-end pe-3 text-nowrap">
                <button
                  className="btn btn-sm btn-outline-secondary me-1 me-md-2"
                  onClick={() => onEdit(lead)}
                >Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDelete(lead._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadsTable;
