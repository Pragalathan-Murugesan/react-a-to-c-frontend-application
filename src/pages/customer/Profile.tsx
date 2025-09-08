import React, { useState } from "react";
import styles from "../../styles/customer/ProfileModal.module.css";

const Profile: React.FC = () => {
  const [name, setName] = useState("Pragalathan");
  const [email, setEmail] = useState("pragalathanp872@gmail.com");

  return (
    <div className={styles.profilePage}>
      <h2>👤 Profile</h2>
      <form>
        <label>Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={styles.input}
        />
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={styles.input}
        />
        <button className={styles.updateBtn} type="submit">
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default Profile;
