import React, { useState, useEffect, useCallback } from 'react';

const PendingTasks = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);

    const loadTasks = useCallback(() => {
        // Load tasks from backend
        fetch(`http://localhost:5000/tasks?email=${encodeURIComponent(user)}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setTasks(data.tasks.filter(task => task.status === 'pending').map(task => ({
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

    return (
        <div className="layout">
            <aside className="sidebar">
                <h2 className="logo">To Do App</h2>
                <ul id="menu">
                    <li onClick={() => onNavigate('userDashboard')}><i className="fas fa-home"></i> Home</li>
                    <li onClick={() => onNavigate('add')}><i className="fas fa-plus"></i> Add Task</li>
                    <li onClick={() => onNavigate('view')}><i className="fas fa-list"></i> View Tasks</li>
                    <li onClick={() => onNavigate('status')}><i className="fas fa-chart-bar"></i> Status</li>
                </ul>
                <button className="logout-btn" onClick={onLogout}>Logout</button>
            </aside>
            <main className="content">
                <div className="dashboard-header">
                    <h1>Pending Tasks</h1>
                    <p>Tasks that are yet to be started</p>
                </div>
                <div className="tasks-container">
                    {tasks.length === 0 ? (
                        <div className="empty-state">
                            <i className="fas fa-inbox"></i>
                            <p>No pending tasks.</p>
                        </div>
                    ) : (
                        <div className="tasks-list">
                            {tasks.map(task => (
                                <div key={task.id} className="task-card pending">
                                    <div className="task-header">
                                        <h3>{task.text}</h3>
                                        <span className={`priority-badge priority-${task.priority}`}>
                                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                        </span>
                                    </div>
                                    <p className="task-description">{task.description}</p>
                                    <div className="task-meta">
                                        {task.dueDate && <span className="due-date"><i className="fas fa-calendar"></i> {new Date(task.dueDate).toLocaleDateString()}</span>}
                                        <span className="status-tag"><i className="fas fa-info-circle"></i> {task.status}</span>
                                    </div>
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
                                    </div>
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
            </main>
        </div>
    );
};

export default PendingTasks;
