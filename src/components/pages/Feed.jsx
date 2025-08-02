import React, { useEffect, useState } from "react";
import { callGetApi, callPostApi } from "../../api/ApiCaller";
import { Fetch_Problems } from "../../api/ApiConst";
import { toast } from "react-toastify";
import { Loader2, UserCircleIcon } from "lucide-react"; 

const Feed = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [newSolutions, setNewSolutions] = useState({});
  const [submitting, setSubmitting] = useState({});

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const res = await callGetApi(Fetch_Problems);
      if (res.status === 200) {
        setProblems(res.data);
      }
    } catch (error) {
      console.error("Error fetching problems:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleAccordion = (id) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  const handleAddSolution = async (problemId) => {
    const content = newSolutions[problemId];
    if (!content?.trim()) return;

    setSubmitting((prev) => ({ ...prev, [problemId]: true }));

    try {
      const response = await callPostApi(
        `${Fetch_Problems}/${problemId}/suggest`,
        { text: content }
      );

      if (response.status === 200) {
        toast.success("✅ Solution submitted!");
        setNewSolutions((prev) => ({ ...prev, [problemId]: "" }));
        fetchProblems();
      } else {
        toast.error("❌ Submission failed");
      }
    } catch (err) {
      toast.error("Something went wrong!");
    } finally {
      setSubmitting((prev) => ({ ...prev, [problemId]: false }));
    }
  };

  if (loading)
    return (
      <div className="text-center mt-16 text-lg text-gray-600 animate-pulse">
        Loading feed...
      </div>
    );

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-8 text-center text-blue-700">
        🌍 Community Problem Feed
      </h2>
      {problems.length === 0 ? (
        <p className="text-center text-gray-500">No problems posted yet.</p>
      ) : (
        problems.map((problem) => (
          <div
            key={problem._id}
            className="bg-white shadow-lg rounded-2xl p-6 mb-8 border border-gray-200 transition-all hover:shadow-xl"
          >
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                 <div className="flex items-center gap-3 mb-2">
                          <UserCircleIcon  className="w-8 h-8 rounded-full object-cover"/>
                          <span className="font-medium">
                            {problem?.postedBy?.name || "Anonymous"}
                          </span>
                        </div>
                         {problem.location}
            </h3>
            <p className="text-gray-600 mb-4">{problem.description}</p>

            {problem.image && (
              <img
                src={`${problem.image}`}
                alt="Problem"
                className="w-full max-w-md h-auto rounded-md mx-auto mb-4 border"
              />
            )}

            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-700 font-medium">
                💡 Solutions: {problem.suggestions?.length || 0}
              </span>
              <button
                onClick={() => toggleAccordion(problem._id)}
                className="text-blue-600 hover:underline text-sm font-medium"
              >
                {expanded === problem._id ? "Hide Solutions" : "View Solutions"}
              </button>
            </div>

            {expanded === problem._id && (
              <div className="mt-4">
                <div className="space-y-2 mb-4">
                  {problem.suggestions?.length ? (
                    problem.suggestions.map((sol, idx) => (
                      <div
                        key={idx}
                        className="bg-blue-50 text-gray-800 px-4 py-2 rounded-md border-l-4 border-blue-400"
                      >
                        {sol.text}
                      </div>
                    ))
                  ) : (
                    <div className="text-sm text-gray-500 italic">
                      No solutions yet.
                    </div>
                  )}
                </div>

                <div className="mt-3">
                  <textarea
                    value={newSolutions[problem._id] || ""}
                    onChange={(e) =>
                      setNewSolutions((prev) => ({
                        ...prev,
                        [problem._id]: e.target.value,
                      }))
                    }
                    placeholder="✍️ Write your solution..."
                    rows={2}
                    className="w-full p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none mb-2"
                  />
                  <button
                    onClick={() => handleAddSolution(problem._id)}
                    disabled={submitting[problem._id]}
                    className={`px-4 py-2 text-sm font-semibold rounded-md text-white transition 
                      ${submitting[problem._id]
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"}
                    `}
                  >
                    {submitting[problem._id] ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Submitting...
                      </span>
                    ) : (
                      "Submit Solution"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Feed;
