import React from "react";
import styles from "../styles/Loader.module.css";
import logo from "../assets/a-to-c_logo.png";

const Loader: React.FC = () => {
  return (
    <div className={styles.loaderWrapper}>
      <img src={logo} alt="Loading..." className={styles.logoLoader} />
    </div>
  );
};

export default Loader;
