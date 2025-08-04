/* === pages/Register.jsx === */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

// Register page for user sign-up
function Register() {
  const [form, setForm] = useState({ name: '', email: '', username: '', password: '' });
  const navigate = useNavigate();
  const { login } = useAppContext();

  // Handle input changes
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /\S+@\S+\.\S+/;
    if (!form.name || !form.email || !form.username || !form.password || !emailRegex.test(form.email)) {
      alert('Please fill in all fields with a valid email.');
      return;
    }
    login(form); // Simulate login after registration
    navigate('/dashboard');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input type="text" name="name" placeholder="Name" onChange={handleChange} />
      <input type="email" name="email" placeholder="Email" onChange={handleChange} />
      <input type="text" name="username" placeholder="Username" onChange={handleChange} />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
}

export default Register;