/* === pages/EditEvent.jsx === */
import React, { useState, useEffect } from "react";
import { useAppContext } from "../context/AppContext";
import { useNavigate, useParams } from "react-router-dom";

function EditEvent() {
  const { events, updateEvent, user } = useAppContext();
  const navigate = useNavigate();
  const { id } = useParams(); // get event id from URL params

  // Find the event to edit by ID
  const eventToEdit = events.find((e) => e.id === Number(id));

  // Local form state initialized with event data or empty if not found
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    description: "",
  });

  // Populate form when eventToEdit loads
  useEffect(() => {
    if (eventToEdit) {
      setForm({
        name: eventToEdit.name,
        date: eventToEdit.date,
        time: eventToEdit.time,
        location: eventToEdit.location,
        description: eventToEdit.description,
      });
    }
  }, [eventToEdit]);

  // Redirect if event not found or user is not the owner
  useEffect(() => {
    if (!eventToEdit || eventToEdit.userEmail !== user?.email) {
      navigate("/dashboard");
    }
  }, [eventToEdit, user, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.name || !form.date || !form.time || !form.location) {
      alert("Please fill in all required fields.");
      return;
    }

    // Update event object with new data and call context updater
    const updatedEvent = {
      ...eventToEdit,
      ...form,
    };

    updateEvent(updatedEvent);
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Event</h2>
      <input
        name="name"
        placeholder="Event Name"
        value={form.name}
        onChange={handleChange}
      />
      <input
        name="date"
        type="date"
        value={form.date}
        onChange={handleChange}
      />
      <input
        name="time"
        type="time"
        value={form.time}
        onChange={handleChange}
      />
      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
      />
      <button type="submit">Save Changes</button>
    </form>
  );
}

export default EditEvent;
