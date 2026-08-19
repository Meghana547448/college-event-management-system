import axios from "axios";

const API = "http://localhost:5000/api/events";

// Get All Events
export const getEvents = async () => {
  const response = await axios.get(API);
  return response.data;
};

// Add Event
export const addEvent = async (eventData) => {
  const token = localStorage.getItem("token");

  const response = await axios.post(API, eventData, {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};

// Delete Event
export const deleteEvent = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.delete(`${API}/${id}`, {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};

// Update Event
export const updateEvent = async (id, eventData) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(`${API}/${id}`, eventData, {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};