import React from "react";
import styles from "../styles/Sidebar.module.css";
import { Home, ShoppingCart, Heart, HelpCircle, Milk, Leaf, Apple, Wheat } from "lucide-react";

const Sidebar: React.FC = () => {
  return (
    <div className={styles.sidebar}>
      <h2 className={styles.logo}>Farm Fresh</h2>
      <ul className={styles.menu}>
        <li><Milk size={18}/> Milk</li>
        <li><Leaf size={18}/> Vegetables</li>
        <li><Apple size={18}/> Fruits</li>
        <li><Wheat size={18}/> Grains</li>
        <li><Leaf size={18}/> Organic</li>
      </ul>
      <hr className={styles.divider}/>
      <ul className={styles.menu}>
        <li><ShoppingCart size={18}/> Orders</li>
        <li><Heart size={18}/> Wishlist</li>
        <li><HelpCircle size={18}/> Support</li>
      </ul>
    </div>
  );
};

export default Sidebar;
