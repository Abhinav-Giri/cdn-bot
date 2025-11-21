import React, { useState } from "react";
import BotIcon from "./BotIcon";
import BotModal from "./BotModal";
import UserForm from "./UserForm";

export default function BotWidget() {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // API call to generate CDN link
  const generateCdnFromApi = async (payload) => {
    const res = await fetch("/api/generate-cdn", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      throw new Error("Failed to reach CDN API");
    }

    const data = await res.json();

    if (!data || typeof data.cdnUrl !== "string") {
      throw new Error("Invalid API response format");
    }

    return data.cdnUrl;
  };

  const handleGenerate = (cdnLink, formData) => {
    console.log("Generated CDN:", cdnLink);
    console.log("User Data:", formData);
  };

  return (
    <>
      <BotIcon onClick={() => setOpen(true)} />

      <BotModal
        open={open}
        onClose={() => setOpen(false)}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
      >
        <UserForm
          darkMode={darkMode}
          onGenerate={handleGenerate}
          generateCdnLinkApi={generateCdnFromApi}
        />
      </BotModal>
    </>
  );
}
