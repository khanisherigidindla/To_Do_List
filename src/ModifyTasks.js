import React, { useState, useEffect, useCallback } from 'react';

const ModifyTasks = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});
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

    const handleEdit = (task) => {
        setEditingId(task.id);
        setEditData({ ...task });
    };

    const handleSaveEdit = (taskId) => {
        fetch(`http://localhost:5000/tasks/${taskId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: user,
                title: editData.text,
                description: editData.description,
                status: editData.status.toLowerCase(),
                priority: editData.priority,
                due_date: editData.dueDate
            })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                loadTasks();
                setEditingId(null);
                const newNotification = {
                    id: Date.now(),
                    type: 'task_updated',
                    message: `Task "${editData.text}" updated successfully`,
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

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditData({});
    };

    const filteredTasks = tasks.filter(task =>
        task.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                                <button className="nav-link-btn active" onClick={() => onNavigate('modify')}>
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
                    <h1>Modify Tasks</h1>
                    <p>Edit your tasks to keep them up-to-date</p>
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
                        <p>No tasks found. Start by adding a new task!</p>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className="task-card">
                                {editingId === task.id ? (
                                    <div className="edit-form">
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
                                        />
                                        <select
                                            value={editData.priority}
                                            onChange={(e) => setEditData({ ...editData, priority: e.target.value })}
                                        >
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                        </select>
                                        <select
                                            value={editData.status}
                                            onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                                        >
                                            <option value="Pending">Pending</option>
                                            <option value="Completed">Completed</option>
                                        </select>
                                        <input
                                            type="date"
                                            value={editData.dueDate}
                                            onChange={(e) => setEditData({ ...editData, dueDate: e.target.value })}
                                        />
                                        <div className="edit-buttons">
                                            <button onClick={() => handleSaveEdit(task.id)} className="save-btn">Save</button>
                                            <button onClick={handleCancelEdit} className="cancel-btn">Cancel</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="task-content">
                                        <h3>{task.text}</h3>
                                        <p>{task.description}</p>
                                        <span className={`priority priority-${task.priority}`}>{task.priority}</span>
                                        <span className="status">{task.status}</span>
                                        <span className="due-date">{task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : ''}</span>
                                        <button onClick={() => handleEdit(task)} className="edit-btn">
                                            <i className="fas fa-edit"></i> Edit
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))
                    )}
                </div>

                {showNotificationPopup && (
                    <div className="notification-popup">
                        <p>{notifications[0]?.message}</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ModifyTasks;
