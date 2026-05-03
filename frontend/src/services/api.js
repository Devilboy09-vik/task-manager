const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = {
  // Auth
  signup: (email, password, confirmPassword) =>
    fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, confirmPassword })
    }).then(res => res.json()),

  login: (email, password) =>
    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }).then(res => res.json()),

  // Projects
  getProjects: (token) =>
    fetch(`${API_URL}/projects`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()),

  createProject: (token, name, description, members = []) =>
    fetch(`${API_URL}/projects`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ name, description, members })
    }).then(res => res.json()),

  getProjectById: (token, id) =>
    fetch(`${API_URL}/projects/${id}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()),

  // Tasks
  getTasks: (token, params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetch(`${API_URL}/tasks?${query}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json());
  },

  createTask: (token, title, description, project, assignedTo, priority, dueDate) =>
    fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ title, description, project, assignedTo, priority, dueDate })
    }).then(res => res.json()),

  updateTask: (token, id, updates) =>
    fetch(`${API_URL}/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(updates)
    }).then(res => res.json()),

  deleteTask: (token, id) =>
    fetch(`${API_URL}/tasks/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()),

  getDashboard: (token) =>
    fetch(`${API_URL}/tasks/dashboard/overview`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json()),

  getProjectTasks: (token, projectId) =>
    fetch(`${API_URL}/tasks/project/${projectId}`, {
      headers: { 'Authorization': `Bearer ${token}` }
    }).then(res => res.json())
};
