import React, { useState } from "react";
import BotIcon from "./BotIcon";
import BotModal from "./BotModal";
import UserForm from "./UserForm";

export default function BotWidget() {
  const [open, setOpen] = useState(false);

  const handleGenerate = (cdnLink, formData) => {
    console.log("Generated CDN:", cdnLink);
    console.log("User Data:", formData);
  };

  return (
    <>
      <BotIcon onClick={() => setOpen(true)} />

      <BotModal open={open} onClose={() => setOpen(false)}>
        <UserForm onGenerate={handleGenerate} />
      </BotModal>
    </>
  );
}
