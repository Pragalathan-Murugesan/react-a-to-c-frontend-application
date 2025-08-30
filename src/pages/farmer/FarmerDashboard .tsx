import React, { useState } from "react";
import styles from "../../styles/farmer/FarmerDashboard.module.css";
import logo from "../../assets/logo-removebg-preview.png";
import { storage } from "../../utils/storage";
import { useNavigate, Link } from "react-router-dom";
interface Product {
  id: number;
  name: string;
  price: number;
  stock: string;
  status: string;
  image: string;
}

const FarmerDashboard: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const products: Product[] = [
    { id: 1, name: "Tomato", price: 30, stock: "In Stock", status: "Available", image: "🍅" },
    { id: 2, name: "Broccoli", price: 25, stock: "Out of Stock", status: "Available", image: "🥦" },
    { id: 3, name: "Carrot", price: 20, stock: "In Stock", status: "Available", image: "🥕" },
    { id: 4, name: "Spinach", price: 15, stock: "Out of Stock", status: "Available", image: "🥬" },
    { id: 5, name: "Mango", price: 40, stock: "In Stock", status: "Available", image: "🥭" },
  ];

  const checkExpiration = () => {
    storage.clearAll();
       navigate("/");
     
    };
  const stats = [
    { label: "Total Products", value: 12 },
    { label: "Pending Orders", value: 5 },
    { label: "Ready to Pickup", value: 2 },
    { label: "Completed Orders", value: 8 },
  ];

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
   <div className={styles.sidebar}>
  <div className={styles.logo}>
    <img src={logo} alt="Farm2Home Logo" className={styles.logoImg} />
    <span>Farm2Home</span>
  </div>
  <nav>
    <a href="#" className={styles.active}>Dashboard</a>
    <a href="#">My Products</a>
    <a href="#">Orders</a>
    <a href="#">Deliveries</a>
    <a href="#" onClick={checkExpiration}>Settings</a>
  </nav>
</div>


      {/* Main Content */}
      <main className={styles.main}>
        {/* Header */}
        <header className={styles.header}>
          <button className={styles.menuBtn} onClick={() => setMobileOpen(!mobileOpen)}>
            {/* ☰ */}
          </button>
          <h1>Dashboard</h1>
          <div className={styles.profile}>
            <span className={styles.farmerName}>Farmer John’s</span>
            <img src="/profile.png" alt="Farmer Profile" className={styles.profileImg} />
          </div>
        </header>

        {/* Stats */}
        <div className={styles.stats}>
          {stats.map((s, i) => (
            <div key={i} className={styles.statCard}>
              <p className={styles.statValue}>{s.value}</p>
              <p className={styles.statLabel}>{s.label}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <section className={styles.products}>
          <div className={styles.productsHeader}>
            <h2>My Products</h2>
            <button className={styles.btn}>Add New Product</button>
          </div>

          <div className={styles.tableContainer}>
            <table className={styles.productsTable}>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td>{p.id}</td>
                    <td>{p.image}</td>
                    <td>{p.name}</td>
                    <td>₹ {p.price.toFixed(2)}</td>
                    <td>{p.stock}</td>
                    <td>
                      <span className={styles.status}>{p.status}</span>
                    </td>
                    <td className={styles.actions}>
                      <button className={styles.icon}>👁</button>
                      <button className={styles.icon}>✏️</button>
                      <button className={styles.icon}>🗑</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default FarmerDashboard;
