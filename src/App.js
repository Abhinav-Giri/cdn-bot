import BotWidget  from "../src/components/botWidget/BotWidget.jsx";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <div className={styles.infoText}>
        Click on the chatbot icon present on right bottom to generate a secure CDN link.
      </div>
      <BotWidget />
    </div>
  );
}

export default App;
