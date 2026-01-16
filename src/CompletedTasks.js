import React, { useState, useEffect, useCallback } from 'react';

const CompletedTasks = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);

    const loadTasks = useCallback(() => {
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
    }, [user]);

    useEffect(() => {
        loadTasks();
        const storedNotifications = JSON.parse(localStorage.getItem(`notifications_${user}`) || '[]');
        setNotifications(storedNotifications);
    }, [user, loadTasks]);

    const completedTasks = tasks.filter(task => task.status === 'Completed');

    const filteredTasks = completedTasks.filter(task =>
        task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    ).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const completionRate = tasks.length > 0 
        ? Math.round((completedTasks.length / tasks.length) * 100)
        : 0;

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
                                <button className="nav-link-btn active" onClick={() => onNavigate('completed')}>
                                    <i className="fas fa-check-circle"></i>
                                    <span>Completed</span>
                                </button>                                <button className="nav-link-btn" onClick={() => onNavigate('delete')}>
                                    <i className="fas fa-trash"></i>
                                    <span>Delete</span>
                                </button>
                                <button className="nav-link-btn" onClick={() => onNavigate('status')}>
                                    <i className="fas fa-chart-bar"></i>
                                    <span>Status</span>
                                </button>                            </nav>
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
                    <h1>Completed Tasks</h1>
                    <p>Your achievements and finished work</p>
                </div>

                <div className="completion-stats">
                    <div className="stat-card">
                        <i className="fas fa-check-circle"></i>
                        <h3>Completion Rate</h3>
                        <p>{completionRate}%</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-tasks"></i>
                        <h3>Completed</h3>
                        <p>{completedTasks.length}</p>
                    </div>
                    <div className="stat-card">
                        <i className="fas fa-list"></i>
                        <h3>Total Tasks</h3>
                        <p>{tasks.length}</p>
                    </div>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search completed tasks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="tasks-container">
                    {filteredTasks.length === 0 ? (
                        <p>No completed tasks yet. Start by creating and completing tasks!</p>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className="task-card completed">
                                <div className="task-content">
                                    <h3><i className="fas fa-check"></i> {task.text}</h3>
                                    <p>{task.description}</p>
                                    <span className={`priority priority-${task.priority}`}>{task.priority}</span>
                                    <span className="status completed-status">✓ Completed</span>
                                    {task.dueDate && (
                                        <span className="due-date">
                                            Completed on: {new Date(task.createdAt).toLocaleDateString()}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </main>
        </div>
    );
};

export default CompletedTasks;
