import axios from "axios";

const API = "http://localhost:5000/api/users";

// ======================
// Get Logged-in User Profile
// ======================
export const getProfile = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API}/profile`, {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};

// ======================
// Update Logged-in User Profile
// ======================
export const updateProfile = async (userData) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API}/profile`,
    userData,
    {
      headers: {
        Authorization: token,
      },
    }
  );

  return response.data;
};