import React from "react";
import styles from "../../styles/customer/Cart.module.css";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
  seller: string;
  email: string;
}

interface Props {
  cart: Product[];
}

const Cart: React.FC<Props> = ({ cart }) => {
  if (cart.length === 0) {
    return <p className={styles.empty}>🛒 Your cart is empty</p>;
  }

  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Your Cart</h2>
      {cart.map((item) => (
        <div key={item.id} className={styles.card}>
          <img src={item.image} alt={item.name} className={styles.image} />
          <div className={styles.details}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>Price: ₹{item.price}</p>
            <p>Seller: {item.seller}</p>
          </div>
        </div>
      ))}
      <div className={styles.summary}>
        <h3>Total: ₹{total}</h3>
        <button className={styles.checkoutBtn}>Proceed to Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
