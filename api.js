import axios from 'axios';
import { getBasicAuthCredentials } from './utils/getBasicAuth';

const authCredentials = getBasicAuthCredentials();

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_BASE_URL,
  ...(authCredentials
    ? {
        auth: authCredentials,
      }
    : {}),
  headers: {
    'Access-Control-Allow-Origin': '*',
    accept: 'application/json',
    'Content-type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest'
  }
});

export default api;
