"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { LoginCircle01Icon, HelpCircleIcon } from "@hugeicons/core-free-icons";
import { useState } from "react";

export default function TextPasteApp() {
  const [text, setText] = useState("");

  const handleSubmit = () => {
    if (text.trim()) {
      console.log("Submitted text:", text);
      // Add your submit logic here
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        {/* Icons */}
        <div
          className="flex gap-4 mb-12"
          style={{
            flexDirection: "column",
            position: "absolute",
            left: 10,
            top: 10,
          }}
        >
          <button
            className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center"
            style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
            onClick={() => alert("login")}
          >
            <HugeiconsIcon icon={LoginCircle01Icon} color="black" size={50} />
          </button>
          <button
            className="w-20 h-20 bg-purple-300 rounded-full flex items-center justify-center"
            onClick={() => alert("help")}
            style={{ boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)" }}
          >
            <HugeiconsIcon icon={HelpCircleIcon} color="black" size={50} />
          </button>
        </div>

        {/* Title */}
        <h1 className="text-5xl font-mono font-bold mb-8 text-gray-900">
          Paste your text in here:
        </h1>

        {/* Text area */}
        <div className="w-full max-w-3xl mb-6">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="brevity is the soul of the wit, but you will need to type something here."
            className="w-full h-64 p-6 border-4 border-teal-600 rounded-2xl text-gray-600 text-lg font-mono resize-none focus:outline-none focus:border-teal-700"
          />
        </div>

        {/* Submit button */}
        <div className="w-full max-w-3xl flex justify-end">
          <button
            onClick={handleSubmit}
            className="bg-green-300 hover:bg-green-400 text-gray-900 font-mono text-xl px-8 py-4 rounded-full flex items-center gap-3 transition-colors"
          >
            {"Let's go"}
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-900"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-green-300 text-center py-4">
        <p className="text-gray-900 font-mono text-lg">
          © 2026 Snigdha Mahankali. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
