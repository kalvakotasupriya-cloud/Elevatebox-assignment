"use client";

import { useEffect, useState } from "react";

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    fetchLogs();
  }, []);

  async function fetchLogs() {
    const response = await fetch("/api/audit");
    const data = await response.json();
    setLogs(data);
  }

  const getStatusBadge = (status: string | null) => {
    if (!status) {
      return <span className="text-gray-400">—</span>;
    }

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-100 to-purple-100 p-8">

      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl p-8">

        <div className="flex justify-between items-center mb-8">

          <h1 className="text-4xl font-extrabold text-blue-700">
            📋 Audit Logs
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
                <th className="p-4">Document</th>
                <th className="p-4">User</th>
                <th className="p-4">Action</th>
                <th className="p-4">Old Status</th>
                <th className="p-4">New Status</th>
                <th className="p-4">Time</th>
              </tr>
            </thead>

            <tbody>

              {logs.length > 0 ? (

                logs.map((log: any) => (

                  <tr
                    key={log.id}
                    className="text-center border-b hover:bg-blue-50 transition"
                  >
                    <td className="p-4 font-medium">
                      {log.document?.title || "N/A"}
                    </td>

                    <td className="p-4">
                      {log.user?.name || "System"}
                    </td>

                    <td className="p-4 font-semibold text-blue-700">
                      {log.action}
                    </td>

                    <td className="p-4">
                      {getStatusBadge(log.oldStatus)}
                    </td>

                    <td className="p-4">
                      {getStatusBadge(log.newStatus)}
                    </td>

                    <td className="p-4 text-gray-600">
                      {new Date(log.createdAt).toLocaleString()}
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan={6}
                    className="text-center text-gray-500 py-8"
                  >
                    No audit logs found.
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