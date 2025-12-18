import axios from "axios";

// Default API URL (no Vite env usage)
const DEFAULT_API_URL = "http://localhost:3001";

const client = axios.create({ baseURL: DEFAULT_API_URL });

async function get(endpoint, params = {}) {
  try {
    const res = await client.get(endpoint, { params });
    return res.data;
  } catch (err) {
    throw new Error(err?.response?.data || err.message || "GET request failed");
  }
}

async function post(endpoint, data) {
  try {
    const res = await client.post(endpoint, data);
    return res.data;
  } catch (err) {
    throw new Error(err?.response?.data || err.message || "POST request failed");
  }
}

async function put(endpoint, id, data) {
  try {
    const res = await client.put(`${endpoint}/${id}`, data);
    return res.data;
  } catch (err) {
    throw new Error(err?.response?.data || err.message || "PUT request failed");
  }
}

async function remove(endpoint, id) {
  try {
    const res = await client.delete(`${endpoint}/${id}`);
    return res.data;
  } catch (err) {
    throw new Error(err?.response?.data || err.message || "DELETE request failed");
  }
}

export { get, post, put, remove };
