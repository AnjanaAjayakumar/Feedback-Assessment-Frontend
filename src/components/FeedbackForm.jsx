import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const FeedbackForm = () => {
  const [formData, setFormData] = useState({ rating: 1, comment: "" });
  const [feedbackList, setFeedbackList] = useState([]);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) navigate("/signin");
    fetchFeedback();
  }, [token, navigate]);

  const fetchFeedback = async () => {
    try {
      const res = await axios.get("https://feedback-assessment-backend.onrender.com/api/feedback", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFeedbackList(res.data);
    } catch (err) {
      console.error("Error fetching feedback:", err);
    }
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://feedback-assessment-backend.onrender.com/api/feedback", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Feedback submitted!");
      setFormData({ rating: 1, comment: "" });
      fetchFeedback(); // refresh feedback list
    } catch (err) {
      alert(err.response?.data.msg || "Error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex flex-col items-center space-y-8 max-w-4xl mx-auto">
        {/* Feedback Form */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6 border border-gray-100"
        >
          <h2 className="text-2xl font-bold text-gray-800 text-center">
            Share Your Feedback
          </h2>
          <p className="text-sm text-gray-500 text-center">
            Your opinion helps us improve our service!
          </p>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Rating (1-5)
            </label>
            <input
              name="rating"
              type="number"
              min="1"
              max="5"
              value={formData.rating}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Comment
            </label>
            <textarea
              name="comment"
              placeholder="Write your feedback here..."
              value={formData.comment}
              onChange={handleChange}
              className="w-full h-28 px-4 py-2 border rounded-lg resize-none focus:ring-2 focus:ring-blue-400 focus:outline-none transition"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-2 rounded-lg shadow-md hover:opacity-90 transition duration-300"
          >
            Submit Feedback
          </button>
        </form>

        {/* Feedback List */}
        <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Recent Feedbacks</h3>
          {feedbackList.length > 0 ? (
            <div className="space-y-4">
              {feedbackList.map((fb, index) => (
                <div
                  key={index}
                  className="p-4 border rounded-lg shadow-sm bg-gray-50"
                >
                  <p className="text-yellow-500 font-semibold">
                    ⭐ {fb.rating} / 5
                  </p>
                  <p className="text-gray-700">{fb.comment}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(fb.createdAt).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No feedback available yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default FeedbackForm;
