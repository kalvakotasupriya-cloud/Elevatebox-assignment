"use client";

import { useSearchParams } from "next/navigation";

export default function DashboardPage() {
  const searchParams = useSearchParams();

  const name = searchParams.get("name");
  const role = searchParams.get("role");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-2xl p-10">

        {/* Welcome Section */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-blue-700">
            Welcome, {name}! 👋
          </h1>

          <p className="text-lg text-gray-600 mt-3">
            Role:
            <span className="ml-2 px-3 py-1 rounded-full bg-blue-600 text-white font-semibold">
              {role}
            </span>
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {role === "AUTHOR" && (
            <>
              <a
                href="/create"
                className="bg-blue-600 hover:bg-blue-700 transition rounded-xl shadow-lg p-8 text-white"
              >
                <h2 className="text-2xl font-bold mb-2">
                  📝 Create Document
                </h2>

                <p>Create a new draft document.</p>
              </a>

              <a
                href="/my-documents"
                className="bg-green-600 hover:bg-green-700 transition rounded-xl shadow-lg p-8 text-white"
              >
                <h2 className="text-2xl font-bold mb-2">
                  📂 My Documents
                </h2>

                <p>View and submit your documents.</p>
              </a>
            </>
          )}

          {role === "REVIEWER" && (
            <a
              href="/review"
              className="bg-yellow-500 hover:bg-yellow-600 transition rounded-xl shadow-lg p-8 text-white"
            >
              <h2 className="text-2xl font-bold mb-2">
                ✅ Review Documents
              </h2>

              <p>Approve or reject submitted documents.</p>
            </a>
          )}

          {role === "ADMIN" && (
            <>
              <a
                href="/publish"
                className="bg-purple-600 hover:bg-purple-700 transition rounded-xl shadow-lg p-8 text-white"
              >
                <h2 className="text-2xl font-bold mb-2">
                  🚀 Publish Documents
                </h2>

                <p>Publish approved documents.</p>
              </a>

              <a
                href="/audit"
                className="bg-red-600 hover:bg-red-700 transition rounded-xl shadow-lg p-8 text-white"
              >
                <h2 className="text-2xl font-bold mb-2">
                  📋 Audit Logs
                </h2>

                <p>View complete document history.</p>
              </a>
            </>
          )}

          {role === "VIEWER" && (
            <div className="bg-gray-700 rounded-xl shadow-lg p-8 text-white">
              <h2 className="text-2xl font-bold mb-2">
                👀 View Documents
              </h2>

              <p>Published documents are available to viewers.</p>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="mt-10 text-center">
          <a
            href="/"
            className="inline-block bg-gray-800 hover:bg-black text-white px-6 py-3 rounded-lg transition"
          >
            Logout
          </a>
        </div>

      </div>
    </div>
  );
}