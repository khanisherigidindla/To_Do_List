import React, { useState, useEffect, useCallback } from 'react';

const ViewTasks = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [filter, setFilter] = useState('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('date');
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});

    const loadTasks = useCallback(() => {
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
                        createdAt: task.created_at,
                        category: task.category || 'personal',
                        tags: task.tags || []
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

    const filteredTasks = tasks.filter(task => {
        const matchesFilter = filter === 'all' || task.status.toLowerCase() === filter;
        const matchesSearch = task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
        return matchesFilter && matchesSearch;
    }).sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.text.localeCompare(b.text);
            case 'priority':
                const priorityOrder = { high: 3, medium: 2, low: 1 };
                return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0);
            case 'date':
            default:
                return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        }
    });

    const updateTaskStatus = (taskId, newStatus) => {
        // Update task status in backend
        fetch(`http://localhost:5000/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: newStatus.toLowerCase() }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update local state
                const updatedTasks = tasks.map(task =>
                    task.id === taskId ? { ...task, status: newStatus } : task
                );
                setTasks(updatedTasks);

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
            }
        })
        .catch(error => console.error('Error updating task:', error));
    };

    const deleteTask = (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            // Delete task from backend
            fetch(`http://localhost:5000/tasks/${taskId}`, {
                method: 'DELETE',
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Update local state
                    const updatedTasks = tasks.filter(task => task.id !== taskId);
                    setTasks(updatedTasks);

                    const newNotification = {
                        id: Date.now(),
                        type: 'task_deleted',
                        message: 'Task deleted successfully',
                        timestamp: new Date().toISOString()
                    };
                    const updatedNotifications = [newNotification, ...notifications];
                    setNotifications(updatedNotifications);
                    localStorage.setItem(`notifications_${user}`, JSON.stringify(updatedNotifications));
                    setShowNotificationPopup(true);
                    setTimeout(() => setShowNotificationPopup(false), 3000);
                }
            })
            .catch(error => console.error('Error deleting task:', error));
        }
    };
    const startEdit = (task) => {
        setEditingId(task.id);
        setEditData({ ...task });
    };

    const saveEdit = () => {
        if (!editData.text || !editData.description) {
            alert('Task title and description are required');
            return;
        }

        // Update task in backend
        fetch(`http://localhost:5000/tasks/${editingId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                title: editData.text,
                description: editData.description,
                priority: editData.priority,
                status: editData.status.toLowerCase(),
                due_date: editData.dueDate
            }),
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                // Update local state
                const updatedTasks = tasks.map(task =>
                    task.id === editingId ? editData : task
                );
                setTasks(updatedTasks);
                setEditingId(null);

                const newNotification = {
                    id: Date.now(),
                    type: 'task_updated',
                    message: `Task "${editData.text}" has been updated`,
                    timestamp: new Date().toISOString()
                };
                const updatedNotifications = [newNotification, ...notifications];
                setNotifications(updatedNotifications);
                localStorage.setItem(`notifications_${user}`, JSON.stringify(updatedNotifications));
                setShowNotificationPopup(true);
                setTimeout(() => setShowNotificationPopup(false), 3000);
            }
        })
        .catch(error => console.error('Error updating task:', error));
    };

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
                    <li onClick={() => onNavigate('view')} className="active"><i className="fas fa-list"></i> View Tasks</li>
                    <li onClick={() => onNavigate('status')}><i className="fas fa-chart-bar"></i> Status</li>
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
                                <button className="nav-link-btn active" onClick={() => onNavigate('view')}>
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
                    <h1>View Tasks</h1>
                    <p>Manage and organize all your tasks</p>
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

                <div className="filter-section">
                    <div className="filter-group">
                        <label htmlFor="search">Search Tasks</label>
                        <input
                            type="text"
                            id="search"
                            placeholder="Search by title or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="filter-group">
                        <label htmlFor="filter">Filter by Status</label>
                        <select
                            id="filter"
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                        >
                            <option value="all">All Tasks</option>
                            <option value="pending">Pending</option>
                            <option value="in progress">In Progress</option>
                            <option value="completed">Completed</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label htmlFor="sort">Sort By</label>
                        <select
                            id="sort"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="date">Date (Newest)</option>
                            <option value="name">Name (A-Z)</option>
                            <option value="priority">Priority (High)</option>
                        </select>
                    </div>
                </div>

                <div className="tasks-container">
                    {filteredTasks.length === 0 ? (
                        <div className="empty-state">
                            <i className="fas fa-inbox"></i>
                            <p>No tasks found. {searchTerm && 'Try a different search.'}</p>
                        </div>
                    ) : (
                        <div className="tasks-list">
                            {filteredTasks.map(task => (
                                <div key={task.id} className={`task-card ${task.status.toLowerCase().replace(' ', '-')}`}>
                                    {editingId === task.id ? (
                                        <div className="task-edit-form">
                                            <input
                                                type="text"
                                                value={editData.text}
                                                onChange={(e) => setEditData({ ...editData, text: e.target.value })}
                                                placeholder="Task title"
                                            />
                                            <textarea
                                                value={editData.description}
                                                onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                                                placeholder="Task description"
                                                rows="3"
                                            />
                                            <select
                                                value={editData.priority}
                                                onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                                            >
                                                <option value="low">Low</option>
                                                <option value="medium">Medium</option>
                                                <option value="high">High</option>
                                            </select>
                                            <div className="edit-actions">
                                                <button onClick={saveEdit} className="btn-save">Save</button>
                                                <button onClick={() => setEditingId(null)} className="btn-cancel">Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="task-header">
                                                <h3>{task.text}</h3>
                                                <span className={`priority-badge priority-${task.priority}`}>
                                                    {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                                </span>
                                            </div>
                                            <p className="task-description">{task.description}</p>
                                            <div className="task-meta">
                                                {task.category && <span className="category-tag">{task.category}</span>}
                                                {task.dueDate && <span className="due-date"><i className="fas fa-calendar"></i> {new Date(task.dueDate).toLocaleDateString()}</span>}
                                                <span className="status-tag"><i className="fas fa-info-circle"></i> {task.status}</span>
                                            </div>
                                            {task.tags && task.tags.length > 0 && (
                                                <div className="task-tags">
                                                    {task.tags.map((tag, idx) => (
                                                        <span key={idx} className="tag">{tag}</span>
                                                    ))}
                                                </div>
                                            )}
                                            <div className="task-actions">
                                                <select
                                                    value={task.status}
                                                    onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                                                    className="status-select"
                                                >
                                                    <option value="Pending">Pending</option>
                                                    <option value="In Progress">In Progress</option>
                                                    <option value="Completed">Completed</option>
                                                </select>
                                                <button onClick={() => startEdit(task)} className="btn-edit">Edit</button>
                                                <button onClick={() => deleteTask(task.id)} className="btn-delete">Delete</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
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

export default ViewTasks;
