import React from "react";
import styles from "../../styles/admin/ZoomImageModal.module.css";

interface Props {
  imageUrl: string | null;
  onClose: () => void;
}

const ZoomImageModal: React.FC<Props> = ({ imageUrl, onClose }) => {
  if (!imageUrl) return null;
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <img src={imageUrl} alt="Zoomed" className={styles.zoomedImage} />
        <button className={styles.closeButton} onClick={onClose}>
          ✖
        </button>
      </div>
    </div>
  );
};

export default ZoomImageModal;
