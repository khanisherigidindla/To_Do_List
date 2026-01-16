import React, { useState, useEffect, useCallback } from 'react';

const UpcomingTasks = ({ user, onLogout, onNavigate }) => {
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

    const getUpcomingTasks = () => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return tasks
            .filter(task => {
                if (!task.dueDate) return false;
                const dueDate = new Date(task.dueDate);
                dueDate.setHours(0, 0, 0, 0);
                return dueDate >= today && task.status !== 'Completed';
            })
            .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
    };

    const filteredTasks = getUpcomingTasks().filter(task =>
        task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getDaysUntilDue = (dueDate) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        due.setHours(0, 0, 0, 0);
        const diffTime = due - today;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Tomorrow';
        if (diffDays < 0) return 'Overdue';
        return `In ${diffDays} days`;
    };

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
                                <button className="nav-link-btn active" onClick={() => onNavigate('upcoming')}>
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
                <div className="page-header">
                    <h1>Upcoming Tasks</h1>
                    <p>Tasks due in the coming days</p>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                <div className="tasks-container">
                    {filteredTasks.length === 0 ? (
                        <p>No upcoming tasks. Great job staying on top of things!</p>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className="task-card">
                                <div className="task-content">
                                    <h3>{task.text}</h3>
                                    <p>{task.description}</p>
                                    <span className={`priority priority-${task.priority}`}>{task.priority}</span>
                                    <span className="status">{task.status}</span>
                                    {task.dueDate && (
                                        <>
                                            <span className="due-date">
                                                <i className="fas fa-calendar"></i> Due: {new Date(task.dueDate).toLocaleDateString()}
                                            </span>
                                            <span className={`days-until ${getDaysUntilDue(task.dueDate) === 'Today' ? 'today' : getDaysUntilDue(task.dueDate) === 'Overdue' ? 'overdue' : ''}`}>
                                                {getDaysUntilDue(task.dueDate)}
                                            </span>
                                        </>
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

export default UpcomingTasks;
