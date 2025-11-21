import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./UserForm.module.css";

export default function UserForm({
  onGenerate,
  generateCdnLinkApi,
  darkMode = false,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectName: "",
    description: "",
  });

  const [cdnLink, setCdnLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setError("");
    setCdnLink("");
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const generateFallbackCdnLink = () => {
    // Local unique fallback if API fails
    return `https://cdn.example.com/resource/${uuidv4()}`;
  };

  const validateEmail = (email) => {
    const trimmed = email.trim();
    // Simple but safe email pattern
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(trimmed);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setCopied(false);

    const trimmed = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      projectName: formData.projectName.trim(),
      description: formData.description.trim(),
    };

    if (!trimmed.name || !trimmed.email || !trimmed.projectName) {
      setError("Name, Email, and Project Name are required.");
      return;
    }

    if (!validateEmail(trimmed.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);

    try {
      let link;

      if (typeof generateCdnLinkApi === "function") {
        // Prefer secure backend-generated CDN
        link = await generateCdnLinkApi(trimmed);
      } else {
        // Fallback local generation
        link = generateFallbackCdnLink();
      }

      if (!link || typeof link !== "string") {
        throw new Error("Invalid CDN link generated");
      }

      setCdnLink(link);

      if (typeof onGenerate === "function") {
        onGenerate(link, trimmed);
      }
    } catch (err) {
      console.error(err);
      // As a safe fallback, still generate local link so user is not blocked
      const fallback = generateFallbackCdnLink();
      setCdnLink(fallback);
      setError(
        "Could not reach CDN service. A local fallback link has been generated."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!cdnLink) return;

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(cdnLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        // Fallback: select text approach could be implemented if needed.
        setError("Clipboard not available. Please copy the link manually.");
      }
    } catch (err) {
      console.error(err);
      setError("Failed to copy link. Please copy it manually.");
    }
  };

  const containerClass = darkMode
    ? `${styles.container} ${styles.containerDark}`
    : styles.container;

  const inputClass = darkMode
    ? `${styles.input} ${styles.inputDark}`
    : styles.input;

  const textAreaClass = darkMode
    ? `${styles.textarea} ${styles.textareaDark}`
    : styles.textarea;

  const buttonClass = darkMode
    ? `${styles.button} ${styles.buttonDark}`
    : styles.button;

  const copyButtonClass = darkMode
    ? `${styles.copyButton} ${styles.copyButtonDark}`
    : styles.copyButton;

  return (
    <div className={containerClass}>
      <h2 className={styles.title}>Generate CDN Link</h2>
      <p className={styles.subtitle}>
        Fill in your details to securely generate a unique CDN link.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="name">
            Name<span className={styles.required}>*</span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            className={inputClass}
            onChange={handleChange}
            value={formData.name}
            placeholder="Enter your name"
            autoComplete="name"
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="email">
            Email<span className={styles.required}>*</span>
          </label>
          <input
            id="email"
            type="email"
            name="email"
            className={inputClass}
            onChange={handleChange}
            value={formData.email}
            placeholder="you@example.com"
            autoComplete="email"
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="projectName">
            Project Name<span className={styles.required}>*</span>
          </label>
          <input
            id="projectName"
            type="text"
            name="projectName"
            className={inputClass}
            onChange={handleChange}
            value={formData.projectName}
            placeholder="e.g. Marketing Assets"
          />
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label} htmlFor="description">
            Description (optional)
          </label>
          <textarea
            id="description"
            name="description"
            className={textAreaClass}
            onChange={handleChange}
            value={formData.description}
            placeholder="Short note about what this CDN link is for."
            rows={3}
          />
        </div>

        {error && <div className={styles.error}>{error}</div>}

        <button
          type="submit"
          className={buttonClass}
          disabled={loading}
          aria-label="submit-form" 
        >
          {loading ? "Generating..." : "Generate CDN Link"}
        </button>
      </form>

      {cdnLink && (
        <div className={styles.cdnBox}>
          <p className={styles.cdnTitle}>Generated CDN Link</p>
          <div className={styles.cdnRow}>
            <a
              href={cdnLink}
              target="_blank"
              rel="noreferrer"
              className={styles.cdnLink}
            >
              {cdnLink}
            </a>
            <button
              type="button"
              className={copyButtonClass}
              onClick={handleCopy}
            >
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <p className={styles.cdnHint}>
            Keep this link safe. Do not share it publicly if it points to
            sensitive content.
          </p>
        </div>
      )}
    </div>
  );
}
