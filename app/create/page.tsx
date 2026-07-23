"use client";

import { useState } from "react";

export default function CreateDocumentPage() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  const createDocument = async () => {
    const response = await fetch("/api/documents", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        body,
        ownerId: 2, // Author User
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      alert(data.message);
      return;
    }

    alert("✅ Document Created Successfully!");

    setTitle("");
    setBody("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 flex justify-center items-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-3xl">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-blue-700">
            📝 Create New Document
          </h1>

          <p className="text-gray-600 mt-2">
            Draft your document and submit it for review.
          </p>
        </div>

        <div className="space-y-6">

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Document Title
            </label>

            <input
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter document title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Document Content
            </label>

            <textarea
              className="w-full border border-gray-300 rounded-lg p-3 h-56 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Write your document here..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <button
            onClick={createDocument}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-3 rounded-lg shadow-md transition duration-200"
          >
            💾 Save as Draft
          </button>

        </div>

      </div>
    </div>
  );
}