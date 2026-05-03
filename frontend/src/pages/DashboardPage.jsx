import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { api } from '../services/api';
import '../styles/Dashboard.css';

export const DashboardPage = () => {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const dashboardData = await api.getDashboard(token);
        setStats(dashboardData);

        const tasksData = await api.getTasks(token);
        setRecentTasks(tasksData.slice(0, 5));
      } catch (err) {
        setError('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      {error && <div className="error-message">{error}</div>}

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Pending</h3>
          <p className="stat-number">{stats?.pending || 0}</p>
        </div>
        <div className="stat-card">
          <h3>In Progress</h3>
          <p className="stat-number">{stats?.inProgress || 0}</p>
        </div>
        <div className="stat-card">
          <h3>Completed</h3>
          <p className="stat-number">{stats?.completed || 0}</p>
        </div>
        <div className="stat-card overdue">
          <h3>Overdue</h3>
          <p className="stat-number">{stats?.overdue || 0}</p>
        </div>
      </div>

      <div className="recent-tasks">
        <h2>Recent Tasks</h2>
        {recentTasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          <ul>
            {recentTasks.map(task => (
              <li key={task._id}>
                <span className={`status ${task.status.toLowerCase()}`}>{task.status}</span>
                <span>{task.title}</span>
                {task.dueDate && <span className="due-date">{new Date(task.dueDate).toLocaleDateString()}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
