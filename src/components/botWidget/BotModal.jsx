import styles from "./BotModal.module.css";

export default function BotModal({
  open,
  onClose,
  darkMode = false,
  onToggleDarkMode,
  children,
}) {
  if (!open) return null;

  const overlayClass = darkMode
    ? `${styles.overlay} ${styles.overlayDark}`
    : styles.overlay;

  const modalClass = darkMode
    ? `${styles.modal} ${styles.modalDark}`
    : styles.modal;

  return (
    <div className={overlayClass} aria-modal="true" role="dialog">
      <div className={modalClass}>
        <div className={styles.topBar}>
          {onToggleDarkMode && (
            <button
              type="button"
              className={styles.themeToggle}
              onClick={onToggleDarkMode}
              aria-label="toggle-dark-mode"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          )}

          <button
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="modal-close"
          >
            ✖
          </button>
        </div>

        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
