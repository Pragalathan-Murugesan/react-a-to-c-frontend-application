import React from "react";
import { Order } from "../../components/types";
import styles from "../../styles/customer/OrderTracking.module.css";

interface Props {
  orders: Order[];
}

const steps = [
  { key: "PLACED", label: "Order placed" },
  { key: "SHIPPED", label: "Shipped" },
  { key: "OUT_FOR_DELIVERY", label: "Out for delivery" },
  { key: "DELIVERED", label: "Delivered" },
];

const idxOf = (s: Order["status"]) => steps.findIndex((st) => st.key === s);

const OrderTracking: React.FC<Props> = ({ orders }) => {
  const recent = orders[0];
  if (!recent) return <div>No orders yet. Buy something!</div>;

  const current = idxOf(recent.status);
  const percent = ((current + 1) / steps.length) * 100;

  return (
    <div className={styles.wrap}>
      <h3>Order tracking</h3>
      <div className={styles.card}>
        <div><strong>{recent.id}</strong></div>
        <small>Placed {new Date(recent.createdAt).toLocaleString()}</small>
        <div className={styles.progressWrap}>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${percent}%` }} />
          </div>
          <div className={styles.stepRow}>
            {steps.map((s, i) => (
              <div key={s.key} className={styles.step}>
                <div className={i <= current ? styles.dotActive : styles.dot} />
                <small>{s.label}</small>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.items}>
          {recent.items.map((it) => (
            <div key={it.productId} className={styles.item}>
              <img src={it.imageUrl || "/images/placeholder.png"} alt="" />
              <div>
                <div>{it.name}</div>
                <small>{it.quantity} × ₹{it.price}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
