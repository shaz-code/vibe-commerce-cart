import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const fetchProducts = () => API.get('/products');
export const checkout = (data) => API.post('/cart/checkout', data);