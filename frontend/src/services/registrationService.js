import axios from "axios";

const API = "http://localhost:5000/api/registrations";
const CERTIFICATE_API = "http://localhost:5000/api/certificate";

export const getMyRegistrations = async () => {
  const token = localStorage.getItem("token");

  const response = await axios.get(`${API}/my-events`, {
    headers: {
      Authorization: token,
    },
  });

  return response.data;
};

export const cancelRegistration = async (id) => {
  const token = localStorage.getItem("token");

  const response = await axios.put(
    `${API}/cancel/${id}`,
    {},
    {
      headers: {
        Authorization: token,
      },
    }
  );

  return response.data;
};

export const downloadCertificate = async (registrationId) => {
  const token = localStorage.getItem("token");

  const response = await axios.get(
    `${CERTIFICATE_API}/${registrationId}`,
    {
      headers: {
        Authorization: token,
      },
      responseType: "blob",
    }
  );

  const url = window.URL.createObjectURL(
    new Blob([response.data])
  );

  const link = document.createElement("a");
  link.href = url;
  link.setAttribute("download", "Certificate.pdf");

  document.body.appendChild(link);
  link.click();

  link.remove();
  window.URL.revokeObjectURL(url);
};