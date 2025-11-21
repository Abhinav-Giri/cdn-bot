🚀 React CDN Generator Widget

A clean, modular, reusable chatbot-style widget built in React, featuring:

✔ Slide-in animated modal
✔ Dark mode support
✔ Name, Email, Project, Description fields
✔ Secure CDN link generation (API + fallback)
✔ Clipboard copy button
✔ Error validation & edge case handling
✔ CSS Modules (no Tailwind)
✔ Fully tested with Jest + React Testing Library
📂 Project Structure
src/
  App.jsx
  App.module.css
  App.test.js   <-- included tests
  components/
    BotWidget/
      BotWidget.jsx
      BotIcon.jsx
      BotModal.jsx
      UserForm.jsx
      *.module.css

🧪 Features
🔹 Floating Chatbot Icon

Opens a modal from bottom with a smooth slide-up animation.

🔹 Dark Mode

Toggle within modal; persists per session.

🔹 Validated Form

Fields:

Name (required)

Email (required)

Project Name (required)

Description (optional)

🔹 Secure CDN Generation

Uses backend API (POST /api/generate-cdn)

Falls back to UUID-based local CDN if API fails

Shows error if needed

🔹 Copy to Clipboard

Uses navigator.clipboard

Handles clipboard failures gracefully

🔹 Test Coverage

Included test cases for:

UI rendering

Modal open/close

Validation

Dark mode toggle

API success/failure

Copy button

Clipboard failures

🛠 Installation
npm install
npm start

⚙ API Integration

In BotWidget.jsx, the CDN request is:

const res = await fetch("/api/generate-cdn", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});


Response must be:

{
  "cdnUrl": "https://cdn.example.com/unique-id"
}


If API fails, a fallback CDN link is auto-generated:

https://cdn.example.com/resource/<uuid>

🧪 Running Tests
npm test


All tests are located in:

src/App.test.js

📦 Build
npm run build

🙌 Author

Created with ❤️ for modularity, reusability, and production-style practices.