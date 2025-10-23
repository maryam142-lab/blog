//  API configuration for backend communication
const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  // Auth endpoints
  login: (credentials: { email: string; password: string }) =>
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    }),

  signup: (userData: { username: string; email: string; password: string }) =>
    fetch(`${API_BASE_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    }),

  // Posts endpoints
  getPosts: () => fetch(`${API_BASE_URL}/posts`),
  getPost: (id: string) => fetch(`${API_BASE_URL}/posts/${id}`),
  createPost: (postData: any, token: string) =>
    fetch(`${API_BASE_URL}/posts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(postData)
    }),

  // Comments endpoints
  getComments: (postId: string) => fetch(`${API_BASE_URL}/posts/${postId}/comments`),
  createComment: (postId: string, content: string, token: string) =>
    fetch(`${API_BASE_URL}/posts/${postId}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ content })
    })
};
 