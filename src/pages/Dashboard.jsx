import React from "react";
import { useAppContext } from "../context/AppContext";
import { Link } from "react-router-dom";

function Dashboard() {
  const { user, events, deleteEvent } = useAppContext();

  if (!user) return <p>Please log in to view your events.</p>;

  // Filter events by logged-in user
  const userEvents = events.filter((event) => event.userEmail === user.email);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      deleteEvent(id);
    }
  };

  return (
    <div>
      <h2>Your Events</h2>
      {userEvents.length === 0 ? (
        <p>
          You have no events. <Link to="/add-event">Add one here</Link>.
        </p>
      ) : (
        <ul>
          {userEvents.map((event) => (
            <li key={event.id} style={{ marginBottom: "1.5rem" }}>
              <strong>{event.name}</strong> —{" "}
              {new Date(`${event.date}T${event.time}`).toLocaleString()}
              <p>{event.description}</p>
              <p>Location: {event.location}</p>
              <Link
                to={`/edit-event/${event.id}`}
                className="btn btn-primary"
                style={{ marginRight: "0.5rem" }}
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(event.id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Dashboard;
