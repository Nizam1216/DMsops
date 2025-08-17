import React, { useEffect, useState } from "react";
import axios from "axios";

const SOPRequests = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      const res = await axios.get(
        "https://sopsserver-1.onrender.com/api/sop/requests"
      );
      setRequests(res.data);
    };
    fetchRequests();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">SOP Addition Requests</h1>
      {requests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        requests.map((r) => (
          <div key={r._id} className="border p-4 mb-4 rounded bg-gray-50">
            <h2 className="font-semibold">{r.title}</h2>
            <p className="text-sm text-gray-600">
              Keywords: {r.keywords.join(", ")}
            </p>
            <p className="text-xs text-gray-500">
              Requested At: {new Date(r.requestedAt).toLocaleString()}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default SOPRequests;
