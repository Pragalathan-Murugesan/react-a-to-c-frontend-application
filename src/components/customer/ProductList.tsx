import React from "react";
// import ProductCard from "./ProductCard";
import { Product } from "../types";
import styles from "../styles/Dashboard.module.css";

interface Props {
  products: Product[];
}

const ProductList: React.FC<Props> = ({ products }) => {
  return (
    <div className={styles.productList}>
      {/* {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))} */}
    </div>
  );
};

export default ProductList;
