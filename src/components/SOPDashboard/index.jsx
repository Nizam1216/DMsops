import React, { useState } from "react";
//import AddSOPTab from "../../pages/Add";
import SearchSOPTab from "../../pages/SearchSop";
import SOPRequestsTab from "../../pages/SOPRequests";
import AllSops from "../../pages/AllSops";

const SOPDashboard = () => {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="max-w-5xl mx-auto p-4 font-sans">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        SOP Management Dashboard
      </h1>

      {/* Tabs */}
      <div className="flex border-b border-gray-300 mb-6">
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "all"
              ? "border-b-2 border-blue-500 text-blue-500 btn-primary"
              : "text-gray-600 btn-secondary"
          }`}
          onClick={() => setActiveTab("all")}
        >
          All SOP's
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "search"
              ? "border-b-2 border-blue-500 text-blue-500 btn-primary"
              : "text-gray-600 btn-secondary"
          }`}
          onClick={() => setActiveTab("search")}
        >
          Search SOP
        </button>
        <button
          className={`px-4 py-2 font-medium ${
            activeTab === "requests"
              ? "border-b-2 border-blue-500 text-blue-500 btn-primary"
              : "text-gray-600 btn-secondary"
          }`}
          onClick={() => setActiveTab("requests")}
        >
          SOP Requests
        </button>
      </div>

      <div>
        {/* {activeTab === "add" && <AddSOPTab />} */}
        {activeTab === "all" && <AllSops />}
        {activeTab === "search" && <SearchSOPTab />}
        {activeTab === "requests" && <SOPRequestsTab />}
      </div>
    </div>
  );
};

export default SOPDashboard;
