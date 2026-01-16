import React, { useState, useEffect } from 'react';
import './DashboardPro.css';

const DashboardPro = ({ user, onLogout, onNavigate }) => {
    const [stats, setStats] = useState({
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0
    });
    const [upcomingTasks, setUpcomingTasks] = useState([]);
    const [completedTasks, setCompletedTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const role = localStorage.getItem('role');
    const userEmail = localStorage.getItem('userEmail');

    useEffect(() => {
        loadDashboardData();
    }, []);

    const loadDashboardData = () => {
        setLoading(true);
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const userTasks = tasks.filter(task => task.owner === user);

        const completed = userTasks.filter(task => task.status === 'completed');
        const pending = userTasks.filter(task => task.status !== 'completed');

        setStats({
            totalTasks: userTasks.length,
            completedTasks: completed.length,
            pendingTasks: pending.length
        });

        setUpcomingTasks(pending.slice(0, 5));
        setCompletedTasks(completed.slice(0, 5));
        setLoading(false);
    };

    const getProgressPercentage = () => {
        if (stats.totalTasks === 0) return 0;
        return Math.round((stats.completedTasks / stats.totalTasks) * 100);
    };

    if (loading) {
        return <div className="dashboard-pro loading">Loading...</div>;
    }

    return (
        <div className="dashboard-pro">
            <header className="dashboard-header">
                <h1>My Dashboard</h1>
                <div className="user-info">
                    <span>{user}</span>
                    <button onClick={onLogout} className="logout-btn">Logout</button>
                </div>
            </header>

            <div className="stats-container">
                <div className="stat-card">
                    <h3>Total Tasks</h3>
                    <p className="stat-number">{stats.totalTasks}</p>
                </div>
                <div className="stat-card">
                    <h3>Completed</h3>
                    <p className="stat-number">{stats.completedTasks}</p>
                </div>
                <div className="stat-card">
                    <h3>Pending</h3>
                    <p className="stat-number">{stats.pendingTasks}</p>
                </div>
                <div className="stat-card progress-card">
                    <h3>Progress</h3>
                    <p className="stat-number">{getProgressPercentage()}%</p>
                </div>
            </div>

            <div className="tasks-section">
                <div className="upcoming-tasks">
                    <h2>Upcoming Tasks</h2>
                    {upcomingTasks.length > 0 ? (
                        <ul>
                            {upcomingTasks.map(task => (
                                <li key={task.id} className="task-item">
                                    <span className={`status-badge ${task.status}`}>{task.status}</span>
                                    <span className="task-title">{task.title}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No pending tasks</p>
                    )}
                </div>

                <div className="completed-tasks">
                    <h2>Recently Completed</h2>
                    {completedTasks.length > 0 ? (
                        <ul>
                            {completedTasks.map(task => (
                                <li key={task.id} className="task-item completed">
                                    <span className="task-title">{task.title}</span>
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No completed tasks</p>
                    )}
                </div>
            </div>

            <div className="action-buttons">
                <button onClick={() => onNavigate('add')} className="btn btn-primary">Add Task</button>
                <button onClick={() => onNavigate('view')} className="btn btn-secondary">View All Tasks</button>
                <button onClick={() => onNavigate('status')} className="btn btn-secondary">Task Status</button>
            </div>
        </div>
    );
};

export default DashboardPro;
