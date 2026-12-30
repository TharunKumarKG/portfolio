import { useState } from "react";

export default function Welcome() {
  const [open, setOpen] = useState(() => !sessionStorage.getItem("visited"));
  const [name, setName] = useState("");
  if (!open) return null;

  const close = (visitor: string) => {
    sessionStorage.setItem("visited", "1");
    setOpen(false);
    fetch("/api/visit", {
      method: "POST",
      body: JSON.stringify({ name: visitor, referrer: document.referrer }),
    }).catch(() => {});
  };

  return (
    <form onSubmit={(e) => { e.preventDefault(); close(name.trim()); }}
      className="card fixed bottom-4 right-4 z-40 w-72 !bg-bg">
      <p className="mb-2 font-bold">Hi! What’s your name?</p>
      <p className="mb-3 text-xs text-dim">Optional. If you enter it, Tharun receives it as a notification.</p>
      <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40}
        aria-label="Your name" className="mb-3 w-full rounded-md border border-accent bg-bg px-2 py-1" />
      <button type="submit" className="mr-3 rounded-full border border-accent px-4 py-1">Send</button>
      <button type="button" onClick={() => close("")} className="text-sm text-dim">Skip</button>
    </form>
  );
}