import React, { useState } from "react";
import axios from "axios";
import "./add.css";

const Add = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [keywords, setKeywords] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://sopsserver-1.onrender.com/api/sop/add",
        {
          title,
          content,
          keywords: keywords.split(",").map((k) => k.trim()),
        }
      );
      setMessage(res.data.message);
      setTitle("");
      setContent("");
      setKeywords("");
    } catch (err) {
      console.error(err);
      setMessage("Failed to add SOP");
    }
  };

  return (
    <div className="add-container">
      <h1>Add New SOP</h1>
      <form onSubmit={handleSubmit} className="add-form">
        <div>
          <label>Title:</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Content:</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Keywords (comma-separated):</label>
          <input
            type="text"
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primary">
          Add SOP
        </button>
      </form>

      {message && (
        <p
          className={`add-message ${message.includes("Failed") ? "error" : ""}`}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default Add;
