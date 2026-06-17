import axios from 'axios';

const api = axios.create({ baseURL: '/api', timeout: 30000 });

export const chatAPI = {
  send: (messages) => api.post('/chat/message', { messages }).then(r => r.data),
};

export const productAPI = {
  getAll: (params) => api.get('/products', { params }).then(r => r.data),
  getById: (id) => api.get(`/products/${id}`).then(r => r.data),
};
