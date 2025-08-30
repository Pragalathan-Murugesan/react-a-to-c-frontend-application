// Layout.tsx
import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import styles from "../../styles/admin/Layout.module.css";

const Layout: React.FC = () => {
  const navItems = [
    { path: "/farmers", label: "Farmers" },
    { path: "/pending-farmers", label: "Pending Farmers" },
    { path: "/approved-farmers", label: "Approved Farmers" },
    { path: "/rejected-farmers", label: "Rejected Farmers" },
    { path: "/orders", label: "Orders" },
    { path: "/deliveries", label: "Deliveries" },
    { path: "/reports", label: "Reports" },
    { path: "/settings", label: "Settings" },
  ];

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.logo}>Admin Panel</div>
        <nav className={styles.nav}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `${styles.link} ${isActive ? styles.active : ""}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className={styles.content}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
