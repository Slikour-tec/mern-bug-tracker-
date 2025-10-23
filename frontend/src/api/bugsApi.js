import axios from 'axios';
const API = process.env.REACT_APP_API || 'http://localhost:5000/api/bugs';

export async function getBugs() {
  const res = await axios.get(API);
  return res.data;
}
export async function createBug(payload) {
  const res = await axios.post(API, payload);
  return res.data;
}
export async function updateBug(id, payload) {
  const res = await axios.put(`${API}/${id}`, payload);
  return res.data;
}
export async function deleteBug(id) {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
}
