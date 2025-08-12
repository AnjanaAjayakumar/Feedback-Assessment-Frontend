import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/auth/signup', formData);
      alert('Signed up! Now sign in.');
      navigate('/signin');
    } catch (err) {
      alert(err.response?.data.msg || 'Error');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 via-white to-blue-100">
      <form
        onSubmit={handleSubmit}
        className="max-w-md w-full bg-white p-6 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl text-center font-bold mb-2 text-gray-800">Sign Up</h2>
        <p className="text-gray-500 text-center mb-6 text-sm">
          Create your account to get started
        </p>
        <label className="block text-gray-700 font-medium mb-1">User Name</label>
        <input
          name="name"
          placeholder="Name"
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <label className="block text-gray-700 font-medium mb-1">Email_Id</label>
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full mb-4 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <label className="block text-gray-700 font-medium mb-1">Password</label>
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full mb-6 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          required
        />
        <button
          type="submit"
          className="w-full text-white p-3 rounded-lg font-semibold shadow-md bg-gradient-to-r from-purple-500 to-blue-500 hover:opacity-90 transition"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default SignUp;
