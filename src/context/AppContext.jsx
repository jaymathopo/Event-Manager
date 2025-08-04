/* === context/AppContext.jsx === */
import React, { createContext, useContext, useState } from "react";

// Create a context for app-wide state
const AppContext = createContext();

// Provider component for context
export function AppProvider({ children }) {
  const [user, setUser] = useState(null); // Holds the logged-in user
  const [events, setEvents] = useState([]); // Holds all events

  // Logs in a user
  const login = (userData) => setUser(userData);

  // Logs out a user
  const logout = () => setUser(null);

  // Adds a new event
  const addEvent = (event) => setEvents((prev) => [...prev, event]);

  // Updates an existing event
  const updateEvent = (updatedEvent) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === updatedEvent.id ? updatedEvent : e))
    );
  };

  // Deletes an event by ID
  const deleteEvent = (id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        events,
        addEvent,
        updateEvent,
        deleteEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Custom hook to access context
export function useAppContext() {
  return useContext(AppContext);
}
