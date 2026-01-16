import React, { useState, useEffect } from 'react';

/* eslint-disable no-unused-vars */

const UserDashboard = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);

    useEffect(() => {
        // Load tasks from backend
        fetch(`http://localhost:5000/tasks?email=${encodeURIComponent(user)}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setTasks(data.tasks.map(task => ({
                        id: task.id,
                        text: task.title,
                        description: task.description,
                        status: task.status.charAt(0).toUpperCase() + task.status.slice(1),
                        priority: task.priority,
                        dueDate: task.due_date,
                        createdAt: task.created_at
                    })));
                }
            })
            .catch(error => console.error('Error loading tasks:', error));

        const storedNotifications = JSON.parse(localStorage.getItem(`notifications_${user}`) || '[]');
        setNotifications(storedNotifications);
    }, [user]);

    const addTask = (taskData) => {
        // Send task to backend
        fetch('http://localhost:5000/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: user,
                title: taskData.text,
                description: taskData.description,
                status: 'pending',
                priority: taskData.priority,
                due_date: taskData.dueDate
            }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Refresh tasks from backend
                fetch(`http://localhost:5000/tasks?email=${encodeURIComponent(user)}`)
                    .then(response => response.json())
                    .then(data => {
                        if (data.success) {
                            setTasks(data.tasks.map(task => ({
                                id: task.id,
                                text: task.title,
                                description: task.description,
                                status: task.status.charAt(0).toUpperCase() + task.status.slice(1),
                                priority: task.priority,
                                dueDate: task.due_date,
                                createdAt: task.created_at
                            })));
                        }
                    });

                // Add notification
                const newNotification = {
                    id: Date.now(),
                    type: 'task_created',
                    message: `Task "${taskData.text}" created successfully`,
                    timestamp: new Date().toISOString()
                };
                const updatedNotifications = [newNotification, ...notifications];
                setNotifications(updatedNotifications);
                localStorage.setItem(`notifications_${user}`, JSON.stringify(updatedNotifications));
                setShowNotificationPopup(true);
                setTimeout(() => setShowNotificationPopup(false), 3000);

                // Add to recent activities for admin
                const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
                activities.unshift({
                    id: Date.now(),
                    type: 'task_created',
                    user: user,
                    task: taskData.text,
                    timestamp: new Date().toISOString()
                });
                localStorage.setItem('recentActivities', JSON.stringify(activities.slice(0, 10)));
            }
        })
        .catch(error => console.error('Error adding task:', error));
    };

    const updateTaskStatus = (taskId, newStatus) => {
        const updatedTasks = tasks.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        );
        setTasks(updatedTasks);
        const allTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const updatedAllTasks = allTasks.map(task =>
            task.id === taskId ? { ...task, status: newStatus } : task
        );
        localStorage.setItem('tasks', JSON.stringify(updatedAllTasks));

        // Add notification
        const task = updatedTasks.find(t => t.id === taskId);
        const newNotification = {
            id: Date.now(),
            type: 'task_updated',
            message: `Task "${task.text}" status updated to ${newStatus}`,
            timestamp: new Date().toISOString()
        };
        const updatedNotifications = [newNotification, ...notifications];
        setNotifications(updatedNotifications);
        localStorage.setItem(`notifications_${user}`, JSON.stringify(updatedNotifications));
        setShowNotificationPopup(true);
        setTimeout(() => setShowNotificationPopup(false), 3000);

        // Add to recent activities for admin
        const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
        activities.unshift({
            id: Date.now(),
            type: 'task_updated',
            user: user,
            task: task.text,
            status: newStatus,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('recentActivities', JSON.stringify(activities.slice(0, 10)));
    };

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === 'all' || task.status.toLowerCase() === filter;
        const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              task.description.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFilter && matchesSearch;
    }).sort((a, b) => {
        switch (sortBy) {
            case 'name': return a.text.localeCompare(b.text);
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return priorityOrder[b.priority] - priorityOrder[a.priority];
            case 'date':
            default: return new Date(b.createdAt) - new Date(a.createdAt);
        }
    });

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'Completed').length;
    const pendingTasks = tasks.filter(t => t.status === 'Pending').length;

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
                                <button className="nav-link-btn active" onClick={() => onNavigate('userDashboard')}>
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
                                <button className="nav-link-btn" onClick={() => onNavigate('status')}>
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

                <div className="dashboard-header">
                    <h1>Welcome to Dashboard, {user.split('@')[0]}</h1>
                    <p>Manage your daily tasks efficiently</p>
                </div>
                <div className="dashboard-stats">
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
                </div>
                <div className="quick-actions">
                    <h3>Quick Actions</h3>
                    <button onClick={() => onNavigate('add')}>Add New Task</button>
                    <button onClick={() => onNavigate('view')}>View All Tasks</button>
                    <button onClick={() => onNavigate('status')}>Check Status</button>
                </div>
                <div className="recent-tasks">
                    <h3>Recent Tasks</h3>
                    <ul>
                        {filteredTasks.slice(0, 5).map(task => (
                            <li key={task.id}>
                                <h4>{task.text}</h4>
                                <p>{task.description}</p>
                                <span className={`priority priority-${task.priority}`}>{task.priority}</span>
                                <span className="due-date">{task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : ''}</span>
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

export default UserDashboard;
