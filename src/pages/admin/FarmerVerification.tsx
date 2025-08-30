// FarmerVerification.tsx
import React, { useState } from "react";
import { useParams } from "react-router-dom";
import styles from "../../styles/admin/FarmerVerification.module.css";

const FarmerVerification: React.FC = () => {
  const { id } = useParams();

  // Normally this comes from API
  const farmer = {
    id,
    firstName: "Ramesh",
    lastName: "K",
    email: "ramesh@bamboo.com",
    mobile: "9876534210",
    age: 31,
    role: "Farmer",
    status: "Pending",
  };

  const [status, setStatus] = useState(farmer.status);
  const [remarks, setRemarks] = useState("");

  const handleApprove = () => {
    alert(`Farmer ${farmer.firstName} approved ✅`);
    setStatus("Approved");
  };

  const handleReject = () => {
    alert(`Farmer ${farmer.firstName} rejected ❌`);
    setStatus("Rejected");
  };

  const handleReset = () => {
    setStatus("Pending");
    setRemarks("");
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Farmer Verification</h2>
      <div className={styles.grid}>
        <div><strong>First Name:</strong> {farmer.firstName}</div>
        <div><strong>Last Name:</strong> {farmer.lastName}</div>
        <div><strong>Email:</strong> {farmer.email}</div>
        <div><strong>Mobile:</strong> {farmer.mobile}</div>
        <div><strong>Age:</strong> {farmer.age}</div>
        <div><strong>Role:</strong> {farmer.role}</div>
      </div>

      <div className={styles.proofs}>
        <div className={styles.proofBox}>📄 <span>Address Proof</span></div>
        <div className={styles.proofBox}>🌍 <span>Geo Farm Land</span></div>
      </div>

      <div className={styles.actions}>
        <select
          className={styles.select}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <input
          className={styles.input}
          placeholder="Remarks"
          value={remarks}
          onChange={(e) => setRemarks(e.target.value)}
        />
      </div>

      <div className={styles.buttons}>
        <button className={styles.reset} onClick={handleReset}>Reset</button>
        <button className={styles.reject} onClick={handleReject}>Reject</button>
        <button className={styles.approve} onClick={handleApprove}>Approve</button>
      </div>
    </div>
  );
};

export default FarmerVerification;
