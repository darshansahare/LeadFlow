function Navbar({ onAddClick }) {
  return (
    <nav className="navbar bg-white border-bottom py-3 mb-4">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="navbar-brand fw-bold mb-0 fs-5" style={{ color: "#07A1ED" }}>
          LeadFlow <span className="text-muted fw-normal fs-6">CRM</span>
        </span>
        <button
          className="btn btn-sm px-3 py-2 fw-medium"
          style={{ backgroundColor: "#07A1ED", color: "#fff", border: "none" }}
          onClick={onAddClick}
        >
          <i className="bi bi-plus-lg me-1" aria-hidden="true"></i>
          Add Lead
        </button>
      </div>
    </nav>
  );
}

export default Navbar;   