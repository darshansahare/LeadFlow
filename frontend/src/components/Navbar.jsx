import { useState } from "react";

function Navbar({ user, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav className="navbar bg-white border-bottom py-3 mb-4">
      <div className="container d-flex justify-content-between align-items-center">
        <span className="navbar-brand fw-bold mb-0 fs-5" style={{ color: "#07A1ED" }}>
          LeadFlow <span className="text-muted fw-normal fs-6">CRM</span>
        </span>
        <div className="position-relative">
          <button className="btn border-transparent text-dark fw-medium dropdown-toggle px-2 py-1" style={{ boxShadow: 'none' }}
            onClick={() => setMenuOpen((prev) => !prev)}> {user?.name}
          </button>
          {menuOpen && (
            <ul className="dropdown-menu dropdown-menu-end show shadow-sm border mt-1" style={{ position: 'absolute', top: '100%', right: '0', minWidth: '200px', zIndex: 1050 }}>
              <li>
                <span className="dropdown-item-text text-muted small">{user?.email}</span>
              </li>
              <li>
                <hr className="dropdown-divider my-1" />
              </li>
              <li>
                <button className="dropdown-item text-danger small" onClick={() => { setMenuOpen(false); onLogout(); }}>Logout</button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;   