"use client";

import { useEffect, useState } from "react";

export default function PublishPage() {
  const [documents, setDocuments] = useState([]);

  useEffect(() => {
    fetchDocuments();
  }, []);

  async function fetchDocuments() {
    const response = await fetch("/api/documents/approved");
    const data = await response.json();
    setDocuments(data);
  }

  const getStatusBadge = (status: string) => {
    const colors: any = {
      DRAFT: "bg-yellow-100 text-yellow-800",
      SUBMITTED: "bg-blue-100 text-blue-800",
      APPROVED: "bg-green-100 text-green-800",
      REJECTED: "bg-red-100 text-red-800",
      PUBLISHED: "bg-purple-100 text-purple-800",
    };

    return (
      <span
        className={`px-3 py-1 rounded-full text-sm font-semibold ${colors[status]}`}
      >
        {status}
      </span>
    );
  };

  async function publishDocument(documentId: number) {
    const response = await fetch("/api/documents/publish", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        documentId,
      }),
    });

    if (response.ok) {
      alert("🎉 Document Published Successfully!");
      fetchDocuments();
    } else {
      const error = await response.json();
      alert(error.message || "Failed to publish document");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-8">

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-extrabold text-blue-700">
            🚀 Publish Documents
          </h1>

          <a
            href="/dashboard"
            className="bg-gray-700 hover:bg-black text-white px-5 py-2 rounded-lg transition"
          >
            Dashboard
          </a>

        </div>

        <div className="overflow-x-auto">

          <table className="w-full overflow-hidden rounded-xl shadow">

            <thead>
              <tr className="bg-blue-600 text-white">
                <th className="p-4">Title</th>
                <th className="p-4">Owner</th>
                <th className="p-4">Version</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>

              {documents.length > 0 ? (

                documents.map((doc: any) => (

                  <tr
                    key={doc.id}
                    className="text-center border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-4 font-medium">
                      {doc.title}
                    </td>

                    <td className="p-4">
                      {doc.owner.name}
                    </td>

                    <td className="p-4">
                      {doc.version}
                    </td>

                    <td className="p-4">
                      {getStatusBadge(doc.status)}
                    </td>

                    <td className="p-4">

                      <button
                        onClick={() => publishDocument(doc.id)}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg shadow transition"
                      >
                        🚀 Publish
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan={5}
                    className="text-center text-gray-500 py-8"
                  >
                    No approved documents available.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}