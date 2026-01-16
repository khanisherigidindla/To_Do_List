import React, { useState, useEffect } from 'react';

const Status = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [chartData, setChartData] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const userTasks = storedTasks.filter(task => task.owner === user);
        setTasks(userTasks);
        const storedNotifications = JSON.parse(localStorage.getItem(`notifications_${user}`) || '[]');
        setNotifications(storedNotifications);

        // Update chart data every 5 seconds
        const interval = setInterval(() => {
            const updatedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            const updatedUserTasks = updatedTasks.filter(task => task.owner === user);
            setTasks(updatedUserTasks);
            updateChartData(updatedUserTasks);
        }, 5000);

        updateChartData(userTasks);

        return () => clearInterval(interval);
    }, [user]);

    const updateChartData = (userTasks) => {
        const statusCounts = userTasks.reduce((acc, task) => {
            acc[task.status] = (acc[task.status] || 0) + 1;
            return acc;
        }, {});

        const priorityCounts = userTasks.reduce((acc, task) => {
            acc[task.priority] = (acc[task.priority] || 0) + 1;
            return acc;
        }, {});

        const categoryCounts = userTasks.reduce((acc, task) => {
            acc[task.category] = (acc[task.category] || 0) + 1;
            return acc;
        }, {});

        setChartData({ statusCounts, priorityCounts, categoryCounts });
    };

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return (
        <div className="layout">
            <aside className="sidebar">
                <h2 className="logo">To Do App</h2>
                <ul id="menu">
                    <li onClick={() => onNavigate('userDashboard')}><i className="fas fa-home"></i> Home</li>
                    <li onClick={() => onNavigate('add')}><i className="fas fa-plus"></i> Add Task</li>
                    <li onClick={() => onNavigate('view')}><i className="fas fa-list"></i> View Tasks</li>
                </ul>
                <button className="logout-btn" onClick={onLogout}>Logout</button>
            </aside>
            <main className="content">
                <div className="top-nav-bar professional-nav">
                    <div className="nav-container">
                        <div className="nav-left">
                            <h1 className="nav-title">
                                <i className="fas fa-chart-line"></i> Dashboard
                            </h1>
                        </div>
                        <div className="nav-center">
                            <nav className="nav-links">
                                <button className="nav-link-btn" onClick={() => onNavigate('userDashboard')}>
                                    <i className="fas fa-home"></i>
                                    <span>Home</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('view')}>
                                    <i className="fas fa-eye"></i>
                                    <span>View Tasks</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('modify')}>
                                    <i className="fas fa-edit"></i>
                                    <span>Modify Tasks</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('pending')}>
                                    <i className="fas fa-hourglass-half"></i>
                                    <span>Pending</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('upcoming')}>
                                    <i className="fas fa-calendar-alt"></i>
                                    <span>Upcoming</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('completed')}>
                                    <i className="fas fa-check-circle"></i>
                                    <span>Completed</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('delete')}>
                                    <i className="fas fa-trash"></i>
                                    <span>Delete</span>
                                </button>
                                <button className="nav-link-btn active" onClick={() => onNavigate('status')}>
                                    <i className="fas fa-chart-bar"></i>
                                    <span>Status</span>
                                </button>
                            </nav>
                        </div>
                        <div className="nav-right">
                            <button className="nav-notification-btn" onClick={() => setShowNotificationPopup(!showNotificationPopup)}>
                                <i className="fas fa-bell"></i>
                                {notifications.filter(n => !n.read).length > 0 && (
                                    <span className="notification-badge">{notifications.filter(n => !n.read).length}</span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="page-header">
                    <h1>Task Status & Analytics</h1>
                    <p>Monitor your productivity and task completion trends</p>
                </div>
                <div className="status-overview">
                    <div className="stat-card">
                        <i className="fas fa-tasks"></i>
                        <h3>Total Tasks</h3>
                        <p>{totalTasks}</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-check-circle"></i>
                        <h3>Completed</h3>
                        <p>{completedTasks}</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-clock"></i>
                        <h3>Pending</h3>
                        <p>{pendingTasks}</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-spinner"></i>
                        <h3>In Progress</h3>
                        <p>{inProgressTasks}</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-percentage"></i>
                        <h3>Completion Rate</h3>
                        <p>{completionRate}%</p>
                    </div>
                </div>
                <div className="charts-section">
                    <div className="chart-container">
                        <h3>Task Status Distribution</h3>
                        <canvas id="statusChart"></canvas>
                    </div>
                    <div className="chart-container">
                        <h3>Priority Distribution</h3>
                        <canvas id="priorityChart"></canvas>
                    </div>
                    <div className="chart-container">
                        <h3>Category Distribution</h3>
                        <canvas id="categoryChart"></canvas>
                    </div>
                </div>
                <div className="recent-activity">
                    <h3>Recent Task Activity</h3>
                    <ul>
                        {tasks.slice(0, 10).map(task => (
                            <li key={task.id}>
                                <span className={`status-indicator status-${task.status.toLowerCase().replace(' ', '-')}`}></span>
                                <div className="activity-content">
                                    <h4>{task.text}</h4>
                                    <p>Status: {task.status} | Priority: {task.priority} | Category: {task.category}</p>
                                    <span className="timestamp">{new Date(task.createdAt).toLocaleString()}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
                {showNotificationPopup && (
                    <div className="notification-popup">
                        <p>{notifications[0]?.message}</p>
                    </div>
                )}
                <div className="notification-icon" onClick={() => setShowNotificationPopup(!showNotificationPopup)}>
                    <i className="fas fa-bell"></i>
                    {notifications.filter(n => !n.read).length > 0 && <span className="notification-count">{notifications.filter(n => !n.read).length}</span>}
                </div>
            </main>
        </div>
    );
};

export default Status;
