// PendingFarmers.tsx
import React from "react";
import { useNavigate } from "react-router-dom";
import styles from "../../styles/admin/PendingFarmers.module.css";

const farmers = [
  { id: "F001", name: "Ramesh K", email: "ramesh@bamboo.com", mobile: "9876543210", type: "Organic" },
  { id: "F002", name: "Priya S", email: "priya@gosensor.com", mobile: "8765432109", type: "Contract" },
  { id: "F003", name: "Mahesh S", email: "mahesh@simplifa.com", mobile: "7765432108", type: "Regular" },
];

const PendingFarmers: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Pending Farmers</h2>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Mobile</th><th>Type</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {farmers.map((farmer) => (
            <tr key={farmer.id}>
              <td>{farmer.id}</td>
              <td>{farmer.name}</td>
              <td>{farmer.email}</td>
              <td>{farmer.mobile}</td>
              <td>{farmer.type}</td>
              <td
                className={styles.view}
                onClick={() => navigate(`/farmer/${farmer.id}`)}
              >
                View →
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PendingFarmers;
