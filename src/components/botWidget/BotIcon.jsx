import styles from "./BotIcon.module.css";

export default function BotIcon({ onClick }) {
  return (
    <button  aria-label="open-chatbot" data-testid="bot-icon" className={styles.botIcon} onClick={onClick}>
      🤖
    </button>
  );
}
