import React, { useState, useEffect, useCallback } from 'react';

const DeleteTasks = ({ user, onLogout, onNavigate }) => {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);
    const [selectedTasks, setSelectedTasks] = useState([]);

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

    const handleDelete = (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            fetch(`http://localhost:5000/tasks/${taskId}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email: user })
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    const deletedTask = tasks.find(t => t.id === taskId);
                    setTasks(tasks.filter(t => t.id !== taskId));
                    setSelectedTasks(selectedTasks.filter(id => id !== taskId));
                    
                    const newNotification = {
                        id: Date.now(),
                        type: 'task_deleted',
                        message: `Task "${deletedTask.text}" deleted successfully`,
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

    const handleBulkDelete = () => {
        if (selectedTasks.length === 0) {
            alert('Please select tasks to delete');
            return;
        }
        if (window.confirm(`Delete ${selectedTasks.length} selected task(s)?`)) {
            selectedTasks.forEach(taskId => {
                fetch(`http://localhost:5000/tasks/${taskId}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email: user })
                })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        setTasks(tasks.filter(t => t.id !== taskId));
                    }
                })
                .catch(error => console.error('Error deleting task:', error));
            });
            setSelectedTasks([]);
            const newNotification = {
                id: Date.now(),
                type: 'tasks_deleted',
                message: `${selectedTasks.length} task(s) deleted successfully`,
                timestamp: new Date().toISOString()
            };
            const updatedNotifications = [newNotification, ...notifications];
            setNotifications(updatedNotifications);
            localStorage.setItem(`notifications_${user}`, JSON.stringify(updatedNotifications));
            setShowNotificationPopup(true);
            setTimeout(() => setShowNotificationPopup(false), 3000);
        }
    };

    const toggleTaskSelection = (taskId) => {
        setSelectedTasks(selectedTasks.includes(taskId)
            ? selectedTasks.filter(id => id !== taskId)
            : [...selectedTasks, taskId]
        );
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
                    <h1>Delete Tasks</h1>
                    <p>Remove tasks you no longer need</p>
                </div>

                <div className="search-bar">
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {selectedTasks.length > 0 && (
                    <div className="bulk-action-bar">
                        <p>{selectedTasks.length} task(s) selected</p>
                        <button onClick={handleBulkDelete} className="delete-btn">
                            <i className="fas fa-trash"></i> Delete Selected
                        </button>
                    </div>
                )}

                <div className="tasks-container">
                    {filteredTasks.length === 0 ? (
                        <p>No tasks found.</p>
                    ) : (
                        filteredTasks.map(task => (
                            <div key={task.id} className={`task-card ${selectedTasks.includes(task.id) ? 'selected' : ''}`}>
                                <input
                                    type="checkbox"
                                    checked={selectedTasks.includes(task.id)}
                                    onChange={() => toggleTaskSelection(task.id)}
                                    className="task-checkbox"
                                />
                                <div className="task-content">
                                    <h3>{task.text}</h3>
                                    <p>{task.description}</p>
                                    <span className={`priority priority-${task.priority}`}>{task.priority}</span>
                                    <span className="status">{task.status}</span>
                                    <span className="due-date">{task.dueDate ? `Due: ${new Date(task.dueDate).toLocaleDateString()}` : ''}</span>
                                    <button onClick={() => handleDelete(task.id)} className="delete-btn">
                                        <i className="fas fa-trash"></i> Delete
                                    </button>
                                </div>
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

export default DeleteTasks;
