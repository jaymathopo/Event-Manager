import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

function AddEvent() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    description: "",
    location: "",
  });

  const { addEvent, user } = useAppContext();
  const navigate = useNavigate();

  // Controlled input handler
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user) {
      alert("You must be logged in to add events.");
      return;
    }

    const id = Date.now();

    // userEmail to associate event with logged-in user
    addEvent({ ...form, id, userEmail: user.email });

    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Event</h2>
      <input
        name="name"
        placeholder="Event Name"
        value={form.name}
        onChange={handleChange}
        required
      />
      <input
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
        required
      />
      <input
        name="time"
        type="time"
        value={form.time}
        onChange={handleChange}
        required
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        required
      />
      <button type="submit">Add Event</button>
    </form>
  );
}

export default AddEvent;
