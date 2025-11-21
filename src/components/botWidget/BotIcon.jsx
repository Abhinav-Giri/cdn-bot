import React from "react";
import styles from "./BotIcon.module.css";

export default function BotIcon({ onClick }) {
  return (
    <button className={styles.botIcon} onClick={onClick}>
      🤖
    </button>
  );
}
