// src/pages/SignupPage.js
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import '../styles/AuthForm.css';

function SignupPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) {
      return alert('Passwords do not match');
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/signup', {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });

      if (res.status === 201 || res.status === 200) {
        alert('Signup successful!');
        navigate('/login');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Signup failed');
    }
  };

  return (
    <div className="auth-bg">
      <div className="signup-box">
        <form className="signup-form" onSubmit={handleSubmit}>
          <h2>Sign Up</h2>
          <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} required /><br/>
          <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required /><br/>
          <input type="tel" name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required /><br/>
          <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required /><br/>
          <input type="password" name="confirm" placeholder="Confirm Password" value={form.confirm} onChange={handleChange} required /><br/>
          <button type="submit">Register</button><br/>
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
