import React, { useState } from "react";
import axios from "axios";

const SearchSOP = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [requestTitle, setRequestTitle] = useState("");
  const [requestKeywords, setRequestKeywords] = useState("");
  const [message, setMessage] = useState("");

  const handleSearch = async () => {
    if (!query) return;
    const res = await axios.get(
      `https://sopsserver-1.onrender.com/api/sop/search?query=${query}`
    );
    setResults(res.data);
    if (res.data.length === 0) {
      setRequestTitle(query);
      setRequestKeywords(query);
    } else {
      setRequestTitle("");
      setRequestKeywords("");
    }
  };

  const handleRequestSOP = async () => {
    if (!requestTitle) return;
    const res = await axios.post(
      "https://sopsserver-1.onrender.com/api/sop/request",
      {
        title: requestTitle,
        keywords: requestKeywords.split(",").map((k) => k.trim()),
      }
    );
    setMessage(res.data.message);
    setRequestTitle("");
    setRequestKeywords("");
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Search SOP</h1>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title or keyword"
          className="border p-2 w-full rounded"
        />
        <button
          onClick={handleSearch}
          className="bg-blue-500 text-white px-4 rounded btn-primary"
        >
          Search
        </button>
      </div>

      {results.length > 0
        ? results.map((sop) => (
            <div key={sop._id} className="border p-4 rounded mb-4 bg-gray-50">
              <h2 className="font-semibold">{sop.title}</h2>
              <p>{sop.content}</p>
              <p className="text-sm text-gray-600">
                Keywords: {sop.keywords.join(", ")}
              </p>
            </div>
          ))
        : query && (
            <div className="border p-4 rounded bg-yellow-50">
              <p>No matching SOP found.</p>
              <button
                onClick={handleRequestSOP}
                className="bg-green-500 text-white px-4 py-2 rounded mt-2 btn-primary"
              >
                Request SOP Add
              </button>
              {message && <p className="mt-2 text-green-600">{message}</p>}
            </div>
          )}
    </div>
  );
};

export default SearchSOP;
