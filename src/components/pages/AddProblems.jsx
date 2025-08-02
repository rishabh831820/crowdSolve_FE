import React, { useState } from "react";
import { callPostApi } from "../../api/ApiCaller";
import { Fetch_Problems } from "../../api/ApiConst";
import { useNavigate } from "react-router-dom";

const AddProblems = () => {
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate=useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = {
      location,
      description,
      image: imageUrl,
    };

    try {
      await callPostApi(Fetch_Problems, payload);
      setMessage("Problem submitted successfully!");
      setLocation("");
      setDescription("");
      setImageUrl("");
      navigate("/")

    } catch (error) {
      setMessage("Failed to submit problem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4 bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">Submit a New Problem</h2>
      {message && <p className="mb-3 text-blue-600">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Location"
          value={location}
          required
          onChange={(e) => setLocation(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <textarea
          placeholder="Describe your problem..."
          value={description}
          required
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border px-3 py-2 rounded"
          rows={5}
        />
        <input
          type="text"
          placeholder="Paste image URL (e.g., https://...)"
          value={imageUrl}
          required
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full border px-3 py-2 rounded"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 flex items-center justify-center gap-2"
        >
          {loading ? (
            <svg
              className="w-5 h-5 animate-spin"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          ) : (
            "Submit Problem"
          )}
        </button>
      </form>
    </div>
  );
};

export default AddProblems;
