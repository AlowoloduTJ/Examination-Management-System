import axios from 'axios';

const api = axios.create({ baseURL: process.env.REACT_APP_API });

api.interceptors.request.use(cfg => {
  const t = localStorage.getItem('jwt');
  const d = localStorage.getItem('deviceId');
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  if (d) cfg.headers['x-device-id'] = d;
  return cfg;
});

export default api;
