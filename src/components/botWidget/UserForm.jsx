import React, { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import styles from "./UserForm.module.css";

export default function UserForm({ onGenerate }) {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [cdnLink, setCdnLink] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const generateCDNLink = () => {
    return `https://cdn.example.com/resource/${uuidv4()}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email) {
      alert("Please fill all fields");
      return;
    }

    const link = generateCDNLink();
    setCdnLink(link);

    if (onGenerate) onGenerate(link, formData);
  };

  return (
    <>
      <h2 className={styles.title}>User Details</h2>

      <form onSubmit={handleSubmit}>
        <label className={styles.label}>Name</label>
        <input
          type="text"
          name="name"
          className={styles.input}
          onChange={handleChange}
          value={formData.name}
          placeholder="Enter your name"
        />

        <label className={styles.label}>Email</label>
        <input
          type="email"
          name="email"
          className={styles.input}
          onChange={handleChange}
          value={formData.email}
          placeholder="Enter your email"
        />

        <button type="submit" className={styles.button}>
          Generate CDN Link
        </button>
      </form>

      {cdnLink && (
        <div className={styles.cdnBox}>
          <p className={styles.cdnTitle}>Generated CDN Link:</p>
          <a
            href={cdnLink}
            target="_blank"
            rel="noreferrer"
            className={styles.cdnLink}
          >
            {cdnLink}
          </a>
        </div>
      )}
    </>
  );
}
