import React, { useState, useEffect } from 'react';

const AddTask = ({ user, onLogout, onNavigate }) => {
    const [taskData, setTaskData] = useState({
        text: '',
        description: '',
        priority: 'medium',
        category: 'personal',
        dueDate: '',
        tags: ''
    });
    const [errors, setErrors] = useState({});
    const [notifications, setNotifications] = useState([]);
    const [showNotificationPopup, setShowNotificationPopup] = useState(false);
    const [userId, setUserId] = useState(null);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        const storedNotifications = JSON.parse(localStorage.getItem(`notifications_${user}`) || '[]');
        setNotifications(storedNotifications);

        // Fetch user details to get ID
        fetch(`http://localhost:5000/user/email/${encodeURIComponent(user)}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    setUserId(data.user.id);
                    setUserName(data.user.name);
                }
            })
            .catch(error => console.error('Error fetching user:', error));
    }, [user]);

    const validateForm = () => {
        const newErrors = {};
        if (!taskData.text.trim()) newErrors.text = 'Task title is required';
        if (!taskData.description.trim()) newErrors.description = 'Task description is required';
        if (taskData.dueDate && new Date(taskData.dueDate) < new Date()) {
            newErrors.dueDate = 'Due date cannot be in the past';
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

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

                // Reset form
                setTaskData({
                    text: '',
                    description: '',
                    priority: 'medium',
                    category: 'personal',
                    dueDate: '',
                    tags: ''
                });
                setErrors({});
            } else {
                alert('Failed to create task');
            }
        })
        .catch(error => {
            console.error('Error adding task:', error);
            alert('Error adding task');
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setTaskData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    return (
        <div className="layout">
            <aside className="sidebar">
                <h2 className="logo">To Do App</h2>
                <ul id="menu">
                    <li onClick={() => onNavigate('userDashboard')}><i className="fas fa-home"></i> Home</li>
                    <li onClick={() => onNavigate('add')} className="active"><i className="fas fa-plus"></i> Add Task</li>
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
                    <h1>Add New Task</h1>
                    <p>Create a new task to add to your to-do list</p>
                    {userId && (
                        <div className="user-id-display">
                            <p><strong>Task Creator ID:</strong> {user}@{userId}</p>
                        </div>
                    )}
                </div>
                <div className="add-task-form">
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="text">Task Title *</label>
                            <input
                                type="text"
                                id="text"
                                name="text"
                                value={taskData.text}
                                onChange={handleChange}
                                placeholder="Enter task title"
                                className={errors.text ? 'error' : ''}
                            />
                            {errors.text && <span className="error-message">{errors.text}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description *</label>
                            <textarea
                                id="description"
                                name="description"
                                value={taskData.description}
                                onChange={handleChange}
                                placeholder="Enter task description"
                                rows="4"
                                className={errors.description ? 'error' : ''}
                            ></textarea>
                            {errors.description && <span className="error-message">{errors.description}</span>}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="priority">Priority</label>
                                <select
                                    id="priority"
                                    name="priority"
                                    value={taskData.priority}
                                    onChange={handleChange}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label htmlFor="category">Category</label>
                                <select
                                    id="category"
                                    name="category"
                                    value={taskData.category}
                                    onChange={handleChange}
                                >
                                    <option value="personal">Personal</option>
                                    <option value="work">Work</option>
                                    <option value="shopping">Shopping</option>
                                    <option value="health">Health</option>
                                    <option value="education">Education</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="dueDate">Due Date</label>
                            <input
                                type="datetime-local"
                                id="dueDate"
                                name="dueDate"
                                value={taskData.dueDate}
                                onChange={handleChange}
                                className={errors.dueDate ? 'error' : ''}
                            />
                            {errors.dueDate && <span className="error-message">{errors.dueDate}</span>}
                        </div>

                        <div className="form-group">
                            <label htmlFor="tags">Tags (comma-separated)</label>
                            <input
                                type="text"
                                id="tags"
                                name="tags"
                                value={taskData.tags}
                                onChange={handleChange}
                                placeholder="urgent, important, quick"
                            />
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn-primary">Create Task</button>
                            <button type="button" className="btn-secondary" onClick={() => onNavigate('view')}>Cancel</button>
                        </div>
                    </form>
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

export default AddTask;
