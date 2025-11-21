import React from "react";
import styles from "./BotModal.module.css";

export default function BotModal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}>
          ✖
        </button>

        {children}
      </div>
    </div>
  );
}
