import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useState } from "react";
import "./Layout.css";

function Layout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] =
    useState(false);

  const user = JSON.parse(
    localStorage.getItem("user") || "{}"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="erp-layout">

      {/* MOBILE HEADER */}

      <header className="mobile-header">

        <button
          className="menu-button"
          onClick={() =>
            setSidebarOpen(!sidebarOpen)
          }
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <div className="mobile-logo">
          <strong>Mini ERP</strong>
        </div>

      </header>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeSidebar}
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >

        <div className="sidebar-logo">

          <h2>Mini ERP</h2>

          <span>
            Management System
          </span>

        </div>

        <nav className="sidebar-nav">

          <Link
            to="/dashboard"
            className={`nav-item ${
              location.pathname ===
              "/dashboard"
                ? "active"
                : ""
            }`}
            onClick={closeSidebar}
          >
            <span className="nav-icon">
              🏠
            </span>

            <span>
              Dashboard
            </span>
          </Link>

          <Link
            to="/customers"
            className={`nav-item ${
              location.pathname ===
              "/customers"
                ? "active"
                : ""
            }`}
            onClick={closeSidebar}
          >
            <span className="nav-icon">
              👥
            </span>

            <span>
              Customers
            </span>
          </Link>

          <Link
            to="/products"
            className={`nav-item ${
              location.pathname ===
              "/products"
                ? "active"
                : ""
            }`}
            onClick={closeSidebar}
          >
            <span className="nav-icon">
              📦
            </span>

            <span>
              Products
            </span>
          </Link>

          <Link
            to="/inventory"
            className={`nav-item ${
              location.pathname ===
              "/inventory"
                ? "active"
                : ""
            }`}
            onClick={closeSidebar}
          >
            <span className="nav-icon">
              📊
            </span>

            <span>
              Inventory
            </span>
          </Link>

          <Link
            to="/challans"
            className={`nav-item ${
              location.pathname ===
              "/challans"
                ? "active"
                : ""
            }`}
            onClick={closeSidebar}
          >
            <span className="nav-icon">
              📋
            </span>

            <span>
              Challans
            </span>
          </Link>

        </nav>

        <div className="sidebar-bottom">

          <div className="logged-user">

            <strong>
              {user.name || "User"}
            </strong>

            <span>
              {user.role || "USER"}
            </span>

          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">
        <Outlet />
      </main>

    </div>
  );
}

export default Layout;