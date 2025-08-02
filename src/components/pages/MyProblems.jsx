import React, { useEffect, useState } from "react";
import { callGetApi, callPostApi, callPutApi } from "../../api/ApiCaller";
import { Fetch_Problems } from "../../api/ApiConst";
import { toast } from "react-toastify";
import { Loader2, Trash2, Pencil } from "lucide-react";

const MyProblems = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchMyProblems();
  }, []);

  const fetchMyProblems = async () => {
    try {
      const res = await callGetApi(Fetch_Problems + "/my"); // ensure your backend supports this
      if (res.status === 200) {
        setProblems(res.data);
      }
    } catch (err) {
      toast.error("Failed to fetch problems.");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (problem) => {
    setEditingId(problem._id);
    setEditForm({
      location: problem.location,
      description: problem.description,
      image: problem.image || "",
    });
  };

  const submitEdit = async () => {
    try {
      const res = await callPutApi(`${Fetch_Problems}/my/${editingId}`, editForm);
      if (res.status === 200) {
        toast.success("✅ Problem updated!");
        setEditingId(null);
        fetchMyProblems();
      }
    } catch {
      toast.error("❌ Update failed");
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res = await callPostApi(`${Fetch_Problems}/${id}/delete`);
      if (res.status === 200) {
        toast.success("🗑️ Problem deleted");
        fetchMyProblems();
      }
    } catch {
      toast.error("❌ Could not delete problem");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <div className="text-center mt-16 text-lg text-gray-600 animate-pulse">Loading your problems...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-green-700">🧾 My Submitted Problems</h2>
      {problems.length === 0 ? (
        <p className="text-center text-gray-500">You haven't submitted any problems yet.</p>
      ) : (
        problems.map((problem) => (
          <div
            key={problem._id}
            className="bg-white shadow-lg rounded-2xl p-6 mb-8 border border-gray-200 hover:shadow-xl transition"
          >
            {editingId === problem._id ? (
              <>
                <input
                  type="text"
                  className="w-full mb-2 border p-2 rounded"
                  value={editForm.location}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, location: e.target.value }))
                  }
                />
                <textarea
                  className="w-full mb-2 border p-2 rounded"
                  rows={3}
                  value={editForm.description}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, description: e.target.value }))
                  }
                />
                <input
                  type="text"
                  className="w-full mb-2 border p-2 rounded"
                  placeholder="Image URL"
                  value={editForm.image}
                  onChange={(e) =>
                    setEditForm((prev) => ({ ...prev, image: e.target.value }))
                  }
                />
                <div className="flex gap-2">
                  <button
                    onClick={submitEdit}
                    className="bg-green-600 text-white px-4 py-1.5 rounded hover:bg-green-700 text-sm"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-300 text-gray-800 px-4 py-1.5 rounded hover:bg-gray-400 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  📍 {problem.location}
                </h3>
                <p className="text-gray-600 mb-4">{problem.description}</p>

                {problem.image && (
                  <img
                    src={problem.image}
                    alt="Problem"
                    className="w-full max-w-md h-auto rounded-md mx-auto mb-4 border"
                  />
                )}

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => handleEdit(problem)}
                    className="text-yellow-600 flex items-center gap-1 text-sm hover:underline"
                  >
                    <Pencil className="w-4 h-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(problem._id)}
                    className={`text-red-600 flex items-center gap-1 text-sm hover:underline ${
                      deletingId === problem._id ? "opacity-50" : ""
                    }`}
                    disabled={deletingId === problem._id}
                  >
                    {deletingId === problem._id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4" />
                    )}
                    Delete
                  </button>
                </div>
              </>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default MyProblems;
