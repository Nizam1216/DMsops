import React, { useEffect, useState } from "react";
import axios from "axios";

const AllSops = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const fetchRequests = async () => {
      const res = await axios.get(
        "https://sopsserver-1.onrender.com/api/sop/all"
      );
      setRequests(res.data);
    };
    fetchRequests();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">All SOP's</h1>
      {requests.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        requests.map((r) => (
          <div key={r._id} className="border p-4 mb-4 rounded bg-gray-50">
            {console.log(r)}
            <h2 className="font-semibold">{r.title}</h2>
            <p className="text-sm text-gray-600">SOP: {r.content}</p>
            <p className="text-sm text-gray-600">
              Keywords: {r.keywords.join(", ")}
            </p>
          </div>
        ))
      )}
    </div>
  );
};

export default AllSops;
