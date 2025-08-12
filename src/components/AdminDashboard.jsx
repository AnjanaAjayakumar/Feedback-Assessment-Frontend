import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [data, setData] = useState({ feedbacks: [], summary: {} });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(
        'https://feedback-assessment-backend.onrender.com/api/admin/login',
        formData
      );
      localStorage.setItem('adminToken', res.data.token);
      setLoggedIn(true);
      fetchData(res.data.token);
    } catch (err) {
      alert(err.response?.data.msg || 'Error logging in');
    }
  };

  const fetchData = async (token) => {
    try {
      const res = await axios.get(
        'https://feedback-assessment-backend.onrender.com/api/admin/dashboard',
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(res.data);
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Session expired. Please log in again.');
        localStorage.removeItem('adminToken');
        setLoggedIn(false);
      } else {
        alert('Error fetching data');
      }
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      setLoggedIn(true);
      fetchData(token);
    }
  }, []);

  if (!loggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-sm bg-white p-6 rounded-lg shadow-lg"
        >
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>
          <input
            name="username"
            placeholder="Username"
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
            required
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-semibold"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-gray-800">
          Admin Dashboard
        </h1>

        {/* Summary Card */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold mb-4">Summary</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {Object.entries(data.summary).map(([emotion, count]) => (
              <div
                key={emotion}
                className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center"
              >
                <p className="text-lg font-bold text-blue-700">{count}</p>
                <p className="text-sm text-gray-600 capitalize">{emotion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Feedback Table */}
        <div className="bg-white p-6 rounded-lg shadow overflow-x-auto">
          <h2 className="text-xl font-semibold mb-4">User Feedbacks</h2>
          <table className="w-full border-collapse">
            <thead className="bg-blue-600 text-white sticky top-0">
              <tr>
                <th className="px-4 py-2 text-left">User</th>
                <th className="px-4 py-2 text-left">Rating</th>
                <th className="px-4 py-2 text-left">Comment</th>
                <th className="px-4 py-2 text-left">Sentiment</th>
              </tr>
            </thead>
            <tbody>
              {data.feedbacks.map((fb, index) => (
                <tr
                  key={fb._id}
                  className={index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}
                >
                  <td className="px-4 py-2">{fb.userId.name}</td>
                  <td className="px-4 py-2">{fb.rating}</td>
                  <td className="px-4 py-2">{fb.comment}</td>
                  <td className="px-4 py-2 capitalize">{fb.sentiment}</td>
                </tr>
              ))}
              {data.feedbacks.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-4 py-4 text-center text-gray-500"
                  >
                    No feedback data available.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
