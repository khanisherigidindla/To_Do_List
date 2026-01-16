import React, { useState, useEffect } from 'react';
import './AdminDashboard.css';
import ViewTasks from './ViewTasks';
import ModifyTasks from './ModifyTasks';
import DeleteTasks from './DeleteTasks';

// Sidebar Component
const Sidebar = ({ currentView, onViewChange, onLogout }) => {
    return (
        <aside className="admin-sidebar">
            <div className="sidebar-header">
                <h1 className="admin-logo">
                    <i className="fas fa-crown"></i> Admin Control
                </h1>
                <p className="admin-subtitle">Professional Dashboard</p>
            </div>

            <nav className="sidebar-nav">
                <ul className="nav-list">
                    {/* Main Features */}
                    <li className="nav-section-title">
                        <i className="fas fa-star"></i> Main Features
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('dashboard'); }}
                            className={`nav-link ${currentView === 'dashboard' ? 'active' : ''}`}
                        >
                            <i className="fas fa-home"></i>
                            <span>Home (Dashboard)</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('overview'); }}
                            className={`nav-link ${currentView === 'overview' ? 'active' : ''}`}
                        >
                            <i className="fas fa-chart-line"></i>
                            <span>Overview</span>
                        </a>
                    </li>

                    {/* User Management */}
                    <li className="nav-section-title">
                        <i className="fas fa-users"></i> User Management
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('users'); }}
                            className={`nav-link ${currentView === 'users' ? 'active' : ''}`}
                        >
                            <i className="fas fa-user-cog"></i>
                            <span>Users</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('usersOverview'); }}
                            className={`nav-link ${currentView === 'usersOverview' ? 'active' : ''}`}
                        >
                            <i className="fas fa-users"></i>
                            <span>View All Users</span>
                        </a>
                    </li>

                    {/* Task Management */}
                    <li className="nav-section-title">
                        <i className="fas fa-tasks"></i> Task Management
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('tasks'); }}
                            className={`nav-link ${currentView === 'tasks' ? 'active' : ''}`}
                        >
                            <i className="fas fa-tasks"></i>
                            <span>Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('viewTasks'); }}
                            className={`nav-link ${currentView === 'viewTasks' ? 'active' : ''}`}
                        >
                            <i className="fas fa-eye"></i>
                            <span>View Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('modifyTasks'); }}
                            className={`nav-link ${currentView === 'modifyTasks' ? 'active' : ''}`}
                        >
                            <i className="fas fa-edit"></i>
                            <span>Modify Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('deleteTasks'); }}
                            className={`nav-link ${currentView === 'deleteTasks' ? 'active' : ''}`}
                        >
                            <i className="fas fa-trash"></i>
                            <span>Delete Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('tasksOverview'); }}
                            className={`nav-link ${currentView === 'tasksOverview' ? 'active' : ''}`}
                        >
                            <i className="fas fa-list"></i>
                            <span>View All Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('completedTasksOverview'); }}
                            className={`nav-link ${currentView === 'completedTasksOverview' ? 'active' : ''}`}
                        >
                            <i className="fas fa-check-circle"></i>
                            <span>Completed Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('pendingTasksOverview'); }}
                            className={`nav-link ${currentView === 'pendingTasksOverview' ? 'active' : ''}`}
                        >
                            <i className="fas fa-clock"></i>
                            <span>Pending Tasks</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('bulkOperations'); }}
                            className={`nav-link ${currentView === 'bulkOperations' ? 'active' : ''}`}
                        >
                            <i className="fas fa-cubes"></i>
                            <span>Bulk Operations</span>
                        </a>
                    </li>

                    {/* System Management */}
                    <li className="nav-section-title">
                        <i className="fas fa-cog"></i> System Management
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('analytics'); }}
                            className={`nav-link ${currentView === 'analytics' ? 'active' : ''}`}
                        >
                            <i className="fas fa-chart-bar"></i>
                            <span>Analytics</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('reports'); }}
                            className={`nav-link ${currentView === 'reports' ? 'active' : ''}`}
                        >
                            <i className="fas fa-file-alt"></i>
                            <span>Reports</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('activity'); }}
                            className={`nav-link ${currentView === 'activity' ? 'active' : ''}`}
                        >
                            <i className="fas fa-history"></i>
                            <span>Activity Log</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('notifications'); }}
                            className={`nav-link ${currentView === 'notifications' ? 'active' : ''}`}
                        >
                            <i className="fas fa-bell"></i>
                            <span>Notifications</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('settings'); }}
                            className={`nav-link ${currentView === 'settings' ? 'active' : ''}`}
                        >
                            <i className="fas fa-cog"></i>
                            <span>Settings</span>
                        </a>
                    </li>

                    {/* Tools & Utilities */}
                    <li className="nav-section-title">
                        <i className="fas fa-tools"></i> Tools & Utilities
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('search'); }}
                            className={`nav-link ${currentView === 'search' ? 'active' : ''}`}
                        >
                            <i className="fas fa-search"></i>
                            <span>Search</span>
                        </a>
                    </li>
                    <li className="nav-item">
                        <a
                            href="#"
                            onClick={(e) => { e.preventDefault(); onViewChange('calendar'); }}
                            className={`nav-link ${currentView === 'calendar' ? 'active' : ''}`}
                        >
                            <i className="fas fa-calendar-alt"></i>
                            <span>Calendar</span>
                        </a>
                    </li>
                </ul>
            </nav>

            <div className="sidebar-footer">
                <button className="btn-logout" onClick={() => window.location.href = '/login'}>
                    <i className="fas fa-sign-out-alt"></i> Secure Logout
                </button>
            </div>
        </aside>
    );
};

// Header Component
const Header = ({ adminName, currentView, onBack }) => {
    const viewTitles = {
        dashboard: 'Dashboard',
        users: 'Users',
        tasks: 'Tasks',
        activity: 'Activity Log',
        notifications: 'Notifications',
        analytics: 'Analytics',
        settings: 'Settings'
    };

    return (
        <header className="admin-header">
            <div className="header-content">
                <button className="back-btn" onClick={onBack}><i className="fas fa-arrow-left"></i> Back</button>
                <h2 id="pageTitle" className="page-title">{viewTitles[currentView] || 'Dashboard'}</h2>
                <div className="admin-info">
                    <span className="admin-name" id="adminName">{adminName}</span>
                    <span className="admin-role">System Administrator</span>
                </div>
            </div>
        </header>
    );
};

// Metrics Component
const Metrics = ({ metrics, onMetricClick }) => {
    return (
        <section className="metrics-section">
            <div className="metric-card" onClick={() => onMetricClick('users')} style={{cursor: 'pointer'}}>
                <div className="metric-icon">
                    <i className="fas fa-users"></i>
                </div>
                <p className="metric-label">Total Users</p>
                <p className="metric-value" id="totalUsers">{metrics.totalUsers}</p>
            </div>

            <div className="metric-card" onClick={() => onMetricClick('tasks')} style={{cursor: 'pointer'}}>
                <div className="metric-icon">
                    <i className="fas fa-tasks"></i>
                </div>
                <p className="metric-label">Total Tasks</p>
                <p className="metric-value" id="totalTasks">{metrics.totalTasks}</p>
            </div>

            <div className="metric-card" onClick={() => onMetricClick('completed')} style={{cursor: 'pointer'}}>
                <div className="metric-icon">
                    <i className="fas fa-check"></i>
                </div>
                <p className="metric-label">Completed</p>
                <p className="metric-value" id="completedTasks">{metrics.completedTasks}</p>
            </div>

            <div className="metric-card" onClick={() => onMetricClick('pending')} style={{cursor: 'pointer'}}>
                <div className="metric-icon">
                    <i className="fas fa-hourglass-half"></i>
                </div>
                <p className="metric-label">Pending</p>
                <p className="metric-value" id="pendingTasks">{metrics.pendingTasks}</p>
            </div>
        </section>
    );
};

// Dashboard View Component
const DashboardView = ({ users, onViewChange }) => {
    return (
        <section className="view-container" id="dashboardView">
            <div className="section-content">
                <h3>User Overview</h3>

                {/* Quick Action Buttons */}
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '30px'}}>
                    <button
                        onClick={() => onViewChange('tasksOverview')}
                        style={{
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 20px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                        }}
                    >
                        <i className="fas fa-tasks"></i>
                        View All Tasks
                    </button>

                    <button
                        onClick={() => onViewChange('completedTasksOverview')}
                        style={{
                            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 20px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.4)'
                        }}
                    >
                        <i className="fas fa-check-circle"></i>
                        Completed Tasks
                    </button>

                    <button
                        onClick={() => onViewChange('pendingTasksOverview')}
                        style={{
                            background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 20px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)'
                        }}
                    >
                        <i className="fas fa-clock"></i>
                        Pending Tasks
                    </button>

                    <button
                        onClick={() => onViewChange('usersOverview')}
                        style={{
                            background: 'linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)',
                            color: 'white',
                            border: 'none',
                            padding: '15px 20px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: '600',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px',
                            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)'
                        }}
                    >
                        <i className="fas fa-users"></i>
                        View All Users
                    </button>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Location</th>
                            <th>Account Created</th>
                            <th>Last Login</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody id="dashboardTableBody">
                        {users.map((user, index) => {
                            const isActive = user.last_login && new Date(user.last_login) > new Date(Date.now() - 24 * 60 * 60 * 1000); // Active if logged in within 24 hours
                            return (
                                <tr key={user.id || index}>
                                    <td>#{user.id}</td>
                                    <td><strong>{user.name || 'N/A'}</strong></td>
                                    <td>{user.email}</td>
                                    <td>{user.location || 'Unknown'}</td>
                                    <td>{user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}</td>
                                    <td>{user.last_login ? new Date(user.last_login).toLocaleString() : 'Never'}</td>
                                    <td><span className={`status-badge ${isActive ? 'active' : 'inactive'}`}>{isActive ? 'Active' : 'Inactive'}</span></td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-inbox"></i><br/><br/>
                        No user data available yet
                    </div>
                )}
            </div>
        </section>
    );
};

// System Overview Component
const SystemOverviewView = ({ metrics: systemMetrics }) => {
    return (
        <section className="view-container" id="systemOverviewView">
            <div className="section-content">
                <h3>System Performance</h3>
                <div className="metrics-grid">
                    {[
                        { label: 'CPU Usage', id: 'cpuProgress', value: systemMetrics.cpu },
                        { label: 'Memory', id: 'memoryProgress', value: systemMetrics.memory },
                        { label: 'Disk', id: 'diskProgress', value: systemMetrics.disk },
                        { label: 'Health', id: 'healthProgress', value: systemMetrics.health }
                    ].map((metric, index) => (
                        <div key={index} className="performance-card">
                            <h4>{metric.label}</h4>
                            <div style={{background: '#E6FFFA', height: '10px', borderRadius: '5px', marginBottom: '10px', overflow: 'hidden'}}>
                                <div>
                                    id={metric.id}
                                    style={{
                                        background: 'linear-gradient(90deg, #38B2AC, #48BFB8)',
                                        height: '100%',
                                        width: metric.value + '%',
                                        transition: 'width 0.3s ease'
                                    }}
                                an</div>
                            </div>
                            <p style={{fontWeight: '600', color: '#2C7A7B'}}>{metric.value}%</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// Tasks Oversight Component
const TasksOversightView = ({ tasks }) => {
    return (
        <section className="view-container" id="taskOversightView">
            <div className="section-content">
                <h3>Task Management</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Assigned To</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Progress</th>
                        </tr>
                    </thead>
                    <tbody id="taskTableBody">
                        {tasks.map((task, index) => (
                            <tr key={index}>
                                <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                <td><strong>{task.text || 'Untitled'}</strong></td>
                                <td>{task.user || 'Unassigned'}</td>
                                <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                <td><span className={`status-badge ${task.status ? task.status.toLowerCase() : 'pending'}`}>{task.status || 'Pending'}</span></td>
                                <td>{task.dueDate || new Date().toLocaleDateString()}</td>
                                <td>
                                    <div style={{background: '#E6FFFA', height: '8px', borderRadius: '4px', overflow: 'hidden'}}>
                                        <div style={{background: 'linear-gradient(90deg, #38B2AC, #48BFB8)', height: '100%', width: task.status === 'Completed' ? '100%' : '20%'}}></div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {tasks.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        No tasks available
                    </div>
                )}
            </div>
        </section>
    );
};

// Upcoming Tasks Component
const UpcomingTasksView = ({ tasks }) => {
    const upcomingTasks = tasks.filter(t => t.status !== 'Completed');
    
    return (
        <section className="view-container" id="upcomingTasksView">
            <div className="section-content">
                <h3>Upcoming Tasks</h3>
                <div id="upcomingTasksList">
                    {upcomingTasks.length > 0 ? (
                        upcomingTasks.map((task, index) => (
                            <div key={index} className="task-item">
                                <h4> {task.text || 'Untitled'}</h4>
                                <p><strong>Assigned to:</strong> {task.user || 'Unassigned'}</p>
                                <p><strong>Priority:</strong> {task.priority || 'Medium'}</p>
                                <p><strong>Status:</strong> {task.status || 'Pending'}</p>
                                <p><strong>Due:</strong> {task.dueDate || 'No date set'}</p>
                            </div>
                        ))
                    ) : (
                        <div style={{textAlign: 'center', padding: '60px 20px', color: '#999'}}>
                            <i className="fas fa-check-circle" style={{fontSize: '48px', marginBottom: '20px'}}></i>
                            <p>No upcoming tasks at the moment</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

// Completed Tasks Component
const CompletedTasksView = ({ tasks }) => {
    const completedTasks = tasks.filter(t => t.status === 'Completed');
    
    return (
        <section className="view-container" id="completedTasksView">
            <div className="section-content">
                <h3>Completed Tasks</h3>
                <div id="completedTasksList">
                    {completedTasks.length > 0 ? (
                        completedTasks.map((task, index) => (
                            <div key={index} className="task-item" style={{borderLeftColor: '#10B981'}}>
                                <h4>✅ {task.text || 'Untitled'}</h4>
                                <p><strong>Assigned to:</strong> {task.user || 'Unassigned'}</p>
                                <p><strong>Completed:</strong> {new Date().toLocaleDateString()}</p>
                                <p style={{color: '#10B981', fontWeight: '600'}}>Status: Completed</p>
                            </div>
                        ))
                    ) : (
                        <div style={{textAlign: 'center', padding: '60px 20px', color: '#999'}}>
                            <i className="fas fa-inbox" style={{fontSize: '48px', marginBottom: '20px'}}></i>
                            <p>No completed tasks yet</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

// Tasks Management Component
const TasksManagementView = ({ tasks }) => {
    const [filteredTasks, setFilteredTasks] = useState(tasks);
    const [selectedTask, setSelectedTask] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [filterPriority, setFilterPriority] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const [filterStartDate, setFilterStartDate] = useState('');
    const [filterEndDate, setFilterEndDate] = useState('');
    const [sortBy, setSortBy] = useState('dueDate');
    const [editForm, setEditForm] = useState({});

    useEffect(() => {
        let filtered = tasks;

        if (filterPriority !== 'all') {
            filtered = filtered.filter(t => t.priority === filterPriority);
        }

        if (filterStatus !== 'all') {
            filtered = filtered.filter(t => t.status === filterStatus);
        }

        if (filterStartDate && filterEndDate) {
            filtered = filtered.filter(t => {
                const taskDate = new Date(t.dueDate);
                return taskDate >= new Date(filterStartDate) && taskDate <= new Date(filterEndDate);
            });
        }

        if (sortBy === 'dueDate') {
            filtered.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
        } else if (sortBy === 'priority') {
            const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
            filtered.sort((a, b) => (priorityOrder[a.priority] || 3) - (priorityOrder[b.priority] || 3));
        }

        setFilteredTasks(filtered);
    }, [tasks, filterPriority, filterStatus, filterStartDate, filterEndDate, sortBy]);

    const handleDeleteTask = (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks = storedTasks.filter(t => t.id !== taskId);
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
            setSelectedTask(null);
            window.location.reload();
        }
    };

    const handleViewTask = (task) => {
        setSelectedTask(task);
        setIsEditing(false);
    };

    const handleEditTask = (task) => {
        setSelectedTask(task);
        setEditForm({ text: task.text, status: task.status, priority: task.priority, dueDate: task.dueDate });
        setIsEditing(true);
    };

    const handleSaveEdit = () => {
        let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        const taskIndex = storedTasks.findIndex(t => t.id === selectedTask.id);
        if (taskIndex !== -1) {
            storedTasks[taskIndex] = { ...storedTasks[taskIndex], ...editForm };
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
            setSelectedTask(null);
            window.location.reload();
        }
    };

    return (
        <section className="view-container" id="taskManagementView">
            <div className="section-content">
                <h3>Task Management</h3>

                {selectedTask && (
                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                        <h4>{isEditing ? 'Edit Task' : 'Task Details'}</h4>
                        {isEditing ? (
                            <div style={{display: 'grid', gap: '10px'}}>
                                <input
                                    type="text"
                                    placeholder="Task Name"
                                    value={editForm.text}
                                    onChange={(e) => setEditForm({...editForm, text: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                />
                                <select
                                    value={editForm.status}
                                    onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                >
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                                <select
                                    value={editForm.priority}
                                    onChange={(e) => setEditForm({...editForm, priority: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                                <input
                                    type="date"
                                    value={editForm.dueDate}
                                    onChange={(e) => setEditForm({...editForm, dueDate: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                />
                                <div>
                                    <button onClick={handleSaveEdit} style={{background: '#10B981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', marginRight: '10px', cursor: 'pointer'}}>Save</button>
                                    <button onClick={() => setSelectedTask(null)} style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <p><strong>Task:</strong> {selectedTask.text}</p>
                                <p><strong>Status:</strong> {selectedTask.status}</p>
                                <p><strong>Priority:</strong> {selectedTask.priority}</p>
                                <p><strong>Due Date:</strong> {selectedTask.dueDate}</p>
                                <p><strong>Assigned To:</strong> {selectedTask.user}</p>
                                <button onClick={() => setSelectedTask(null)} style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}>Close</button>
                            </div>
                        )}
                    </div>
                )}

                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px'}}>
                    <div>
                        <label><small>Filter by Priority:</small></label>
                        <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}>
                            <option value="all">All Priorities</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                    </div>

                    <div>
                        <label><small>Filter by Status:</small></label>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}>
                            <option value="all">All Status</option>
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>

                    <div>
                        <label><small>Start Date:</small></label>
                        <input type="date" value={filterStartDate} onChange={(e) => setFilterStartDate(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} />
                    </div>

                    <div>
                        <label><small>End Date:</small></label>
                        <input type="date" value={filterEndDate} onChange={(e) => setFilterEndDate(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} />
                    </div>

                    <div>
                        <label><small>Sort By:</small></label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}>
                            <option value="dueDate">Due Date</option>
                            <option value="priority">Priority</option>
                        </select>
                    </div>
                </div>

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Assigned To</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredTasks.map((task, index) => (
                            <tr key={index}>
                                <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                <td><strong>{task.text}</strong></td>
                                <td>{task.user || 'Unassigned'}</td>
                                <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                <td><span className={`status-badge ${task.status ? task.status.toLowerCase() : 'pending'}`}>{task.status || 'Pending'}</span></td>
                                <td>{task.dueDate || 'No date'}</td>
                                <td>
                                    <button style={{background: '#3B82F6', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'}} onClick={() => handleViewTask(task)}>View</button>
                                    <button style={{background: '#F59E0B', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'}} onClick={() => handleEditTask(task)}>Edit</button>
                                    <button style={{background: '#EF4444', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer'}} onClick={() => handleDeleteTask(task.id)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredTasks.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-inbox"></i><br/><br/>
                        No tasks match the selected filters
                    </div>
                )}
            </div>
        </section>
    );
};

// User Management Component
const UserManagementView = ({ users }) => {
    const [selectedUser, setSelectedUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ name: '', email: '', role: '' });

    const handleDeleteUser = (email) => {
        if (window.confirm('Are you sure you want to delete this user?')) {
            let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
            storedUsers = storedUsers.filter(u => u.email !== email);
            localStorage.setItem('users', JSON.stringify(storedUsers));
            window.location.reload();
        }
    };

    const handleViewUser = (user) => {
        setSelectedUser(user);
        setIsEditing(false);
    };

    const handleEditUser = (user) => {
        setSelectedUser(user);
        setEditForm({ name: user.name || '', email: user.email || '', role: user.role || 'User' });
        setIsEditing(true);
    };

    const handleSaveEdit = () => {
        let storedUsers = JSON.parse(localStorage.getItem('users') || '[]');
        const userIndex = storedUsers.findIndex(u => u.email === selectedUser.email);
        if (userIndex !== -1) {
            storedUsers[userIndex] = { ...storedUsers[userIndex], ...editForm };
            localStorage.setItem('users', JSON.stringify(storedUsers));
            window.location.reload();
        }
    };

    const getLastLoginTime = (email) => {
        const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
        const loginActivity = activities.filter(a => a.type === 'login' && a.user === email).pop();
        return loginActivity ? new Date(loginActivity.timestamp).toLocaleString() : 'Never';
    };

    const getUserActivityStatus = (email) => {
        const loggedInUsers = JSON.parse(localStorage.getItem('loggedInUsers') || '[]');
        return loggedInUsers.includes(email) ? 'Active' : 'Inactive';
    };

    return (
        <section className="view-container" id="userManagementView">
            <div className="section-content">
                <h3>User Management</h3>

                {selectedUser && (
                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                        <h4>{isEditing ? 'Edit User' : 'User Details'}</h4>
                        {isEditing ? (
                            <div style={{display: 'grid', gap: '10px'}}>
                                <input
                                    type="text"
                                    placeholder="Name"
                                    value={editForm.name}
                                    onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={editForm.email}
                                    onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                />
                                <select
                                    value={editForm.role}
                                    onChange={(e) => setEditForm({...editForm, role: e.target.value})}
                                    style={{padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}}
                                >
                                    <option value="User">User</option>
                                    <option value="Admin">Admin</option>
                                </select>
                                <div>
                                    <button onClick={handleSaveEdit} style={{background: '#10B981', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', marginRight: '10px', cursor: 'pointer'}}>Save</button>
                                    <button onClick={() => setSelectedUser(null)} style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}>Cancel</button>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <p><strong>Name:</strong> {selectedUser.name || 'N/A'}</p>
                                <p><strong>Email:</strong> {selectedUser.email || 'N/A'}</p>
                                <p><strong>Role:</strong> {selectedUser.role || 'User'}</p>
                                <p><strong>Last Login:</strong> {getLastLoginTime(selectedUser.email)}</p>
                                <p><strong>Status:</strong> {getUserActivityStatus(selectedUser.email)}</p>
                                <p><strong>Created:</strong> {selectedUser.createdAt ? new Date(selectedUser.createdAt).toLocaleDateString() : 'N/A'}</p>
                                <button onClick={() => setSelectedUser(null)} style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}>Close</button>
                            </div>
                        )}
                    </div>
                )}

                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Last Login</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="userTableBody">
                        {users.map((user, index) => (
                            <tr key={index}>
                                <td>#{(index + 1).toString().padStart(3, '0')}</td>
                                <td><strong>{user.name || 'N/A'}</strong></td>
                                <td>{user.email || 'N/A'}</td>
                                <td><span style={{background: '#D1FAF8', padding: '4px 12px', borderRadius: '20px', color: '#065F63', fontWeight: '600'}}>{user.role || 'User'}</span></td>
                                <td><span className={`status-badge ${getUserActivityStatus(user.email).toLowerCase()}`}>{getUserActivityStatus(user.email)}</span></td>
                                <td>{getLastLoginTime(user.email)}</td>
                                <td>
                                    <button style={{background: '#3B82F6', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'}} onClick={() => handleViewUser(user)}>View</button>
                                    <button style={{background: '#F59E0B', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px'}} onClick={() => handleEditUser(user)}>Edit</button>
                                    <button style={{background: '#EF4444', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer'}} onClick={() => handleDeleteUser(user.email)}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-users"></i><br/><br/>
                        No users registered yet
                    </div>
                )}
            </div>
        </section>
    );
};

// Reports Component
const ReportsView = () => {
    const generateReport = (type) => {
        let content = '';
        let filename = '';
        let mimeType = '';

        switch(type) {
            case 'users':
                const users = JSON.parse(localStorage.getItem('users') || '[]');
                content = 'User ID,Name,Email,Role\n' + users.map((u, i) => `${i+1},"${u.name}","${u.email}","${u.role}"`).join('\n');
                filename = 'users_report.csv';
                mimeType = 'text/csv';
                break;
            case 'tasks':
                const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
                content = 'Task ID,Task,Assigned To,Status,Priority\n' + tasks.map((t, i) => `${i+1},"${t.text}","${t.user}","${t.status}","${t.priority}"`).join('\n');
                filename = 'tasks_report.csv';
                mimeType = 'text/csv';
                break;
            default:
                return;
        }

        const element = document.createElement('a');
        element.setAttribute('href', 'data:' + mimeType + ';charset=utf-8,' + encodeURIComponent(content));
        element.setAttribute('download', filename);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        alert('Report generated: ' + filename);
    };

    return (
        <section className="view-container" id="systemReportsView">
            <div className="section-content">
                <h3>System Reports</h3>
                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px'}}>
                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', textAlign: 'center'}}>
                        <i className="fas fa-users" style={{fontSize: '32px', color: '#2C7A7B', marginBottom: '10px'}}></i>
                        <h4>User Report</h4>
                        <p>Export all registered users</p>
                        <button onClick={() => generateReport('users')} style={{background: '#38B2AC', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', marginTop: '10px', cursor: 'pointer'}}>Generate</button>
                    </div>
                    
                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', textAlign: 'center'}}>
                        <i className="fas fa-tasks" style={{fontSize: '32px', color: '#2C7A7B', marginBottom: '10px'}}></i>
                        <h4>Task Report</h4>
                        <p>Export all system tasks</p>
                        <button onClick={() => generateReport('tasks')} style={{background: '#38B2AC', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', marginTop: '10px', cursor: 'pointer'}}>Generate</button>
                    </div>
                </div>
            </div>
        </section>
    );
};

// Activity Log Component - Enhanced
const ActivityLogView = () => {
    const [activities, setActivities] = useState([]);
    const [filterType, setFilterType] = useState('all');

    useEffect(() => {
        const loadActivities = () => {
            const recentActivities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
            setActivities(recentActivities.slice(0, 50)); // Show last 50 activities
        };

        loadActivities();
        const interval = setInterval(loadActivities, 10000); // Refresh every 10 seconds
        return () => clearInterval(interval);
    }, []);

    const filteredActivities = filterType === 'all' ? activities : activities.filter(a => a.type === filterType);

    const getActivityIcon = (type) => {
        const icons = {
            'login': 'fas fa-sign-in-alt',
            'register': 'fas fa-user-plus',
            'task_created': 'fas fa-plus-circle',
            'task_updated': 'fas fa-edit',
            'task_completed': 'fas fa-check-circle',
            'user_deleted': 'fas fa-user-slash',
            'user_updated': 'fas fa-user-edit'
        };
        return icons[type] || 'fas fa-info-circle';
    };

    const getActivityColor = (type) => {
        const colors = {
            'login': '#3B82F6',
            'register': '#10B981',
            'task_created': '#8B5CF6',
            'task_updated': '#F59E0B',
            'task_completed': '#10B981',
            'user_deleted': '#EF4444',
            'user_updated': '#3B82F6'
        };
        return colors[type] || '#38B2AC';
    };

    return (
        <section className="view-container" id="activityLogView">
            <div className="section-content">
                <h3>Activity Log</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Purpose: Audit & Traceability</p>

                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
                    <label><small>Filter by Event Type:</small></label>
                    <select 
                        value={filterType} 
                        onChange={(e) => setFilterType(e.target.value)}
                        style={{width: '100%', maxWidth: '300px', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                    >
                        <option value="all">All Events</option>
                        <option value="login">User Login</option>
                        <option value="register">User Registration</option>
                        <option value="task_created">Task Created</option>
                        <option value="task_updated">Task Updated</option>
                        <option value="task_completed">Task Completed</option>
                        <option value="user_deleted">User Deleted</option>
                        <option value="user_updated">User Updated</option>
                    </select>
                </div>

                <div style={{maxHeight: '600px', overflowY: 'auto'}}>
                    {filteredActivities.length > 0 ? (
                        filteredActivities.map((activity, index) => (
                            <div key={index} className="task-item" style={{marginBottom: '10px', borderLeft: `4px solid ${getActivityColor(activity.type)}`}}>
                                <div style={{display: 'flex', alignItems: 'flex-start', gap: '15px'}}>
                                    <i className={`${getActivityIcon(activity.type)}`} style={{fontSize: '20px', color: getActivityColor(activity.type), marginTop: '5px'}}></i>
                                    <div style={{flex: 1}}>
                                        <strong>{activity.user}</strong>
                                        <br />
                                        <span style={{color: '#666'}}>{activity.type.replace(/_/g, ' ').toUpperCase()}</span>
                                        <br />
                                        <small style={{color: '#999'}}><i className="fas fa-clock"></i> {new Date(activity.timestamp).toLocaleString()}</small>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                            <i className="fas fa-history"></i><br/><br/>
                            No activities match the selected filter
                        </div>
                    )}
                </div>

                <div style={{marginTop: '20px', padding: '15px', background: '#E6FFFA', borderRadius: '8px'}}>
                    <h4>Activity Statistics</h4>
                    <p><strong>Total Activities:</strong> {activities.length}</p>
                    <p><strong>Logins:</strong> {activities.filter(a => a.type === 'login').length}</p>
                    <p><strong>Tasks Completed:</strong> {activities.filter(a => a.type === 'task_completed').length}</p>
                    <p><strong>Last Activity:</strong> {activities.length > 0 ? new Date(activities[0].timestamp).toLocaleString() : 'No activities'}</p>
                </div>
            </div>
        </section>
    );
};

// Notifications Component - Enhanced
const NotificationsView = () => {
    const [notifications, setNotifications] = useState([]);
    const [adminMessage, setAdminMessage] = useState('');
    const [sentNotifications, setSentNotifications] = useState([]);

    useEffect(() => {
        const loadNotifications = () => {
            const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');

            const overdueTasks = tasks.filter(task =>
                task.status !== 'Completed' &&
                task.dueDate &&
                new Date(task.dueDate) < new Date()
            );

            const completedTasks = tasks.filter(task => task.status === 'Completed');

            const newNotifications = [
                ...overdueTasks.map(task => ({
                    id: `overdue-${task.id}`,
                    type: 'overdue',
                    message: `Task "${task.text}" is overdue`,
                    user: task.user,
                    timestamp: new Date().toISOString(),
                    read: false
                })),
                ...completedTasks.slice(-5).map(task => ({
                    id: `completed-${task.id}`,
                    type: 'completed',
                    message: `Task "${task.text}" completed by ${task.user}`,
                    user: task.user,
                    timestamp: new Date().toISOString(),
                    read: false
                }))
            ];

            setNotifications(newNotifications.slice(0, 15));
            
            const saved = JSON.parse(localStorage.getItem('sentNotifications') || '[]');
            setSentNotifications(saved);
        };

        loadNotifications();
        const interval = setInterval(loadNotifications, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleSendNotification = () => {
        if (adminMessage.trim()) {
            const loggedInUsers = JSON.parse(localStorage.getItem('loggedInUsers') || '[]');
            const newNotif = {
                id: Date.now(),
                type: 'admin',
                message: adminMessage,
                timestamp: new Date().toISOString(),
                recipients: loggedInUsers.length,
                read: 0,
                unread: loggedInUsers.length
            };
            const updated = [newNotif, ...sentNotifications];
            localStorage.setItem('sentNotifications', JSON.stringify(updated));
            setSentNotifications(updated);
            setAdminMessage('');
            alert(`Notification sent to ${loggedInUsers.length} logged-in users!`);
        }
    };

    const markAsRead = (id) => {
        setNotifications(notifications.map(n => 
            n.id === id ? {...n, read: true} : n
        ));
    };

    const getNotificationIcon = (type) => {
        const icons = {
            'overdue': 'fas fa-exclamation-triangle',
            'completed': 'fas fa-check-circle',
            'admin': 'fas fa-crown',
            'task_alert': 'fas fa-tasks',
            'default': 'fas fa-bell'
        };
        return icons[type] || icons['default'];
    };

    const getNotificationColor = (type) => {
        const colors = {
            'overdue': '#EF4444',
            'completed': '#10B981',
            'admin': '#F59E0B',
            'task_alert': '#3B82F6',
            'default': '#38B2AC'
        };
        return colors[type] || colors['default'];
    };

    return (
        <section className="view-container" id="notificationsView">
            <div className="section-content">
                <h3>Notifications</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Purpose: System Communication</p>

                <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                    <h4>Send Notification to All Logged-In Users</h4>
                    <textarea
                        placeholder="Enter your message..."
                        value={adminMessage}
                        onChange={(e) => setAdminMessage(e.target.value)}
                        style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', minHeight: '80px', marginTop: '10px', fontFamily: 'inherit'}}
                    />
                    <button 
                        onClick={handleSendNotification}
                        style={{background: '#38B2AC', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', marginTop: '10px', cursor: 'pointer'}}
                    >
                        <i className="fas fa-paper-plane"></i> Send Notification
                    </button>
                </div>

                <h4>System Alerts & Task Notifications</h4>
                <div style={{maxHeight: '400px', overflowY: 'auto', marginBottom: '20px'}}>
                    {notifications.length > 0 ? (
                        notifications.map((notification, index) => (
                            <div key={index} className="task-item" style={{marginBottom: '10px', borderLeftColor: getNotificationColor(notification.type), opacity: notification.read ? 0.6 : 1}}>
                                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px'}}>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                                        <i className={`${getNotificationIcon(notification.type)}`} style={{fontSize: '20px', color: getNotificationColor(notification.type)}}></i>
                                        <div>
                                            <strong>{notification.message}</strong>
                                            <br />
                                            <small style={{color: '#666'}}>User: {notification.user} • {new Date(notification.timestamp).toLocaleString()}</small>
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => markAsRead(notification.id)}
                                        style={{background: notification.read ? '#ccc' : '#38B2AC', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px'}}
                                    >
                                        {notification.read ? 'Read' : 'Mark Read'}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                            <i className="fas fa-bell-slash"></i><br/><br/>
                            No notifications at this time
                        </div>
                    )}
                </div>

                <h4>Sent Notifications</h4>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Message</th>
                            <th>Sent At</th>
                            <th>Recipients</th>
                            <th>Read/Unread</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sentNotifications.length > 0 ? (
                            sentNotifications.map((notif, index) => (
                                <tr key={index}>
                                    <td>#{index + 1}</td>
                                    <td>{notif.message}</td>
                                    <td>{new Date(notif.timestamp).toLocaleString()}</td>
                                    <td>{notif.recipients}</td>
                                    <td>
                                        <span style={{background: '#D1FAF8', padding: '4px 12px', borderRadius: '20px', color: '#065F63', fontWeight: '600'}}>
                                            {notif.read || 0} / {notif.unread || 0}
                                        </span>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" style={{textAlign: 'center', padding: '20px'}}>No notifications sent yet</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

// Analytics Component - Enhanced
const AnalyticsView = ({ metrics }) => {
    const [analytics, setAnalytics] = useState({
        completionRate: 0,
        userActivity: {},
        taskDistribution: {},
        dateRange: 'week'
    });
    const [filterDateStart, setFilterDateStart] = useState('');
    const [filterDateEnd, setFilterDateEnd] = useState('');

    useEffect(() => {
        const calculateAnalytics = () => {
            const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');

            const completedTasks = tasks.filter(t => t.status === 'Completed');
            const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length * 100) : 0;

            const userActivity = {};
            users.forEach(user => {
                const userTasks = tasks.filter(t => t.user === user.email);
                const userCompletedTasks = userTasks.filter(t => t.status === 'Completed');
                userActivity[user.email] = {
                    assigned: userTasks.length,
                    completed: userCompletedTasks.length,
                    pending: userTasks.length - userCompletedTasks.length,
                    completionRate: userTasks.length > 0 ? Math.round((userCompletedTasks.length / userTasks.length) * 100) : 0
                };
            });

            const taskDistribution = {
                pending: tasks.filter(t => t.status === 'Pending').length,
                inProgress: tasks.filter(t => t.status === 'In Progress').length,
                completed: tasks.filter(t => t.status === 'Completed').length
            };

            // Daily activity tracking
            const dailyActivity = {};
            activities.forEach(activity => {
                const date = new Date(activity.timestamp).toLocaleDateString();
                dailyActivity[date] = (dailyActivity[date] || 0) + 1;
            });

            setAnalytics({
                completionRate: Math.round(completionRate),
                userActivity,
                taskDistribution,
                dailyActivity
            });
        };

        calculateAnalytics();
    }, [metrics]);

    const handleDateFilter = () => {
        // Implementation for date-based filtering
        console.log(`Filtering from ${filterDateStart} to ${filterDateEnd}`);
    };

    return (
        <section className="view-container" id="analyticsView">
            <div className="section-content">
                <h3>Analytics</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Purpose: Decision-making with data insights</p>

                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px'}}>
                    <div>
                        <label><small>Start Date:</small></label>
                        <input type="date" value={filterDateStart} onChange={(e) => setFilterDateStart(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} />
                    </div>
                    <div>
                        <label><small>End Date:</small></label>
                        <input type="date" value={filterDateEnd} onChange={(e) => setFilterDateEnd(e.target.value)} style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc'}} />
                    </div>
                    <div style={{display: 'flex', alignItems: 'flex-end'}}>
                        <button onClick={handleDateFilter} style={{background: '#38B2AC', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}>Apply Filter</button>
                    </div>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginBottom: '30px'}}>
                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', textAlign: 'center'}}>
                        <h4>Task Completion Rate</h4>
                        <div style={{fontSize: '48px', fontWeight: 'bold', color: '#38B2AC', margin: '10px 0'}}>
                            {analytics.completionRate}%
                        </div>
                        <p>Overall completion rate</p>
                        <div style={{marginTop: '10px', background: '#D1FAF8', height: '8px', borderRadius: '4px', overflow: 'hidden'}}>
                            <div style={{background: 'linear-gradient(90deg, #38B2AC, #48BFB8)', height: '100%', width: analytics.completionRate + '%'}}></div>
                        </div>
                    </div>

                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', textAlign: 'center'}}>
                        <h4>Task Distribution</h4>
                        <div style={{display: 'flex', justifyContent: 'space-around', margin: '20px 0'}}>
                            <div>
                                <div style={{fontSize: '24px', fontWeight: 'bold', color: '#F59E0B'}}>{analytics.taskDistribution.pending}</div>
                                <small>Pending</small>
                            </div>
                            <div>
                                <div style={{fontSize: '24px', fontWeight: 'bold', color: '#3B82F6'}}>{analytics.taskDistribution.inProgress}</div>
                                <small>In Progress</small>
                            </div>
                            <div>
                                <div style={{fontSize: '24px', fontWeight: 'bold', color: '#10B981'}}>{analytics.taskDistribution.completed}</div>
                                <small>Completed</small>
                            </div>
                        </div>
                    </div>

                    <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px'}}>
                        <h4>Quick Stats</h4>
                        <div style={{marginTop: '10px'}}>
                            <p><strong>Total Tasks:</strong> {analytics.taskDistribution.pending + analytics.taskDistribution.inProgress + analytics.taskDistribution.completed}</p>
                            <p><strong>Total Users:</strong> {Object.keys(analytics.userActivity).length}</p>
                            <p><strong>Avg. Completion:</strong> {analytics.completionRate}%</p>
                        </div>
                    </div>
                </div>

                <h4>User Activity & Performance</h4>
                <table className="data-table" style={{marginTop: '20px', marginBottom: '30px'}}>
                    <thead>
                        <tr>
                            <th>User</th>
                            <th>Tasks Assigned</th>
                            <th>Completed</th>
                            <th>Pending</th>
                            <th>Completion Rate</th>
                            <th>Activity Level</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(analytics.userActivity).map(([email, stats], index) => (
                            <tr key={index}>
                                <td>{email}</td>
                                <td>{stats.assigned}</td>
                                <td><span style={{background: '#D1FAF8', padding: '4px 8px', borderRadius: '4px', color: '#065F63', fontWeight: '600'}}>{stats.completed}</span></td>
                                <td><span style={{background: '#FFE6E6', padding: '4px 8px', borderRadius: '4px', color: '#8B3A3A', fontWeight: '600'}}>{stats.pending}</span></td>
                                <td>
                                    <div style={{display: 'flex', alignItems: 'center', gap: '5px'}}>
                                        <div style={{background: '#D1FAF8', height: '6px', borderRadius: '3px', overflow: 'hidden', width: '60px'}}>
                                            <div style={{background: '#38B2AC', height: '100%', width: stats.completionRate + '%'}}></div>
                                        </div>
                                        <span>{stats.completionRate}%</span>
                                    </div>
                                </td>
                                <td>
                                    <span style={{
                                        background: stats.assigned > 5 ? '#10B981' : stats.assigned > 2 ? '#F59E0B' : '#EF4444',
                                        color: 'white',
                                        padding: '4px 8px',
                                        borderRadius: '4px',
                                        fontSize: '12px'
                                    }}>
                                        {stats.assigned > 5 ? 'High' : stats.assigned > 2 ? 'Medium' : 'Low'}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <h4>Daily Activity Trend</h4>
                <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px'}}>
                    {Object.entries(analytics.dailyActivity || {}).length > 0 ? (
                        <table className="data-table">
                            <thead>
                                <tr>
                                    <th>Date</th>
                                    <th>Activities</th>
                                    <th>Activity Trend</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(analytics.dailyActivity || {}).slice(0, 10).map(([date, count], index) => (
                                    <tr key={index}>
                                        <td>{date}</td>
                                        <td>{count}</td>
                                        <td>
                                            <div style={{display: 'flex', gap: '2px'}}>
                                                {[...Array(count)].map((_, i) => (
                                                    <div key={i} style={{background: '#38B2AC', width: '20px', height: '20px', borderRadius: '2px'}}></div>
                                                ))}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p style={{color: '#999'}}>No activity data available for the selected period.</p>
                    )}
                </div>
            </div>
        </section>
    );
};

// Settings Component - Enhanced
const SettingsView = () => {
    const [adminProfile, setAdminProfile] = useState({
        name: localStorage.getItem('userName') || 'Khanish Ram',
        email: localStorage.getItem('username') || '',
        phone: localStorage.getItem('adminPhone') || ''
    });
    const [settings, setSettings] = useState({
        emailNotifications: JSON.parse(localStorage.getItem('emailNotifications') || 'true'),
        autoBackup: JSON.parse(localStorage.getItem('autoBackup') || 'false'),
        debugMode: JSON.parse(localStorage.getItem('debugMode') || 'false'),
        taskAlerts: JSON.parse(localStorage.getItem('taskAlerts') || 'true'),
        systemAlerts: JSON.parse(localStorage.getItem('systemAlerts') || 'true'),
        weeklyReports: JSON.parse(localStorage.getItem('weeklyReports') || 'true')
    });
    const [isEditingProfile, setIsEditingProfile] = useState(false);

    const handleSaveProfile = () => {
        localStorage.setItem('userName', adminProfile.name);
        localStorage.setItem('adminPhone', adminProfile.phone);
        setIsEditingProfile(false);
        alert('Profile updated successfully!');
    };

    const handleSettingChange = (key) => {
        const updated = { ...settings, [key]: !settings[key] };
        setSettings(updated);
        localStorage.setItem(key.charAt(0).toUpperCase() + key.slice(1), JSON.stringify(updated[key]));
    };

    const handleBackup = () => {
        const backup = {
            users: JSON.parse(localStorage.getItem('users') || '[]'),
            tasks: JSON.parse(localStorage.getItem('tasks') || '[]'),
            activities: JSON.parse(localStorage.getItem('recentActivities') || '[]'),
            timestamp: new Date().toISOString()
        };
        const dataStr = JSON.stringify(backup, null, 2);
        const element = document.createElement('a');
        element.setAttribute('href', 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr));
        element.setAttribute('download', `admin_backup_${new Date().toISOString().slice(0, 10)}.json`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
        alert('Backup created successfully!');
    };

    return (
        <section className="view-container" id="settingsView">
            <div className="section-content">
                <h3>Settings</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Purpose: System control and preferences</p>

                <h4 style={{marginTop: '30px'}}>Admin Profile</h4>
                <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                    {isEditingProfile ? (
                        <div>
                            <div style={{marginBottom: '15px'}}>
                                <label><small>Admin Name:</small></label>
                                <input
                                    type="text"
                                    value={adminProfile.name}
                                    onChange={(e) => setAdminProfile({...adminProfile, name: e.target.value})}
                                    style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                                />
                            </div>
                            <div style={{marginBottom: '15px'}}>
                                <label><small>Email:</small></label>
                                <input
                                    type="email"
                                    value={adminProfile.email}
                                    disabled
                                    style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px', background: '#f5f5f5'}}
                                />
                            </div>
                            <div style={{marginBottom: '15px'}}>
                                <label><small>Phone:</small></label>
                                <input
                                    type="tel"
                                    value={adminProfile.phone}
                                    onChange={(e) => setAdminProfile({...adminProfile, phone: e.target.value})}
                                    style={{width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                                />
                            </div>
                            <button onClick={handleSaveProfile} style={{background: '#10B981', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', marginRight: '10px', cursor: 'pointer'}}>Save</button>
                            <button onClick={() => setIsEditingProfile(false)} style={{background: '#6B7280', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer'}}>Cancel</button>
                        </div>
                    ) : (
                        <div>
                            <p><strong>Name:</strong> {adminProfile.name}</p>
                            <p><strong>Email:</strong> {adminProfile.email}</p>
                            <p><strong>Phone:</strong> {adminProfile.phone || 'Not set'}</p>
                            <button onClick={() => setIsEditingProfile(true)} style={{background: '#3B82F6', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer'}}>Edit Profile</button>
                        </div>
                    )}
                </div>

                <h4 style={{marginTop: '30px'}}>Notification Settings</h4>
                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
                    <label style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.emailNotifications}
                            onChange={() => handleSettingChange('emailNotifications')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>Email Notifications</strong> - Receive email alerts for important events</span>
                    </label>

                    <label style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.taskAlerts}
                            onChange={() => handleSettingChange('taskAlerts')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>Task Alerts</strong> - Get notified about task updates</span>
                    </label>

                    <label style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.systemAlerts}
                            onChange={() => handleSettingChange('systemAlerts')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>System Alerts</strong> - Receive system-level notifications</span>
                    </label>

                    <label style={{display: 'flex', alignItems: 'center'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.weeklyReports}
                            onChange={() => handleSettingChange('weeklyReports')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>Weekly Reports</strong> - Get weekly summary reports</span>
                    </label>
                </div>

                <h4 style={{marginTop: '30px'}}>System Settings</h4>
                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
                    <label style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.autoBackup}
                            onChange={() => handleSettingChange('autoBackup')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>Auto Backup</strong> - Automatically backup system data</span>
                    </label>

                    <label style={{display: 'flex', alignItems: 'center', marginBottom: '15px'}}>
                        <input 
                            type="checkbox" 
                            checked={settings.debugMode}
                            onChange={() => handleSettingChange('debugMode')}
                        />
                        <span style={{marginLeft: '10px'}}><strong>Debug Mode</strong> - Enable debug logging</span>
                    </label>
                </div>

                <h4 style={{marginTop: '30px'}}>Data Management</h4>
                <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px'}}>
                    <button 
                        onClick={handleBackup}
                        style={{background: '#38B2AC', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '4px', cursor: 'pointer', marginRight: '10px'}}
                    >
                        <i className="fas fa-download"></i> Create Backup
                    </button>
                    <p style={{marginTop: '10px', color: '#666'}}><small>Download a complete backup of all system data including users, tasks, and activity logs.</small></p>
                </div>
            </div>
        </section>
    );
};

// Users Overview Component
const UsersOverviewView = ({ users }) => {
    return (
        <section className="view-container" id="usersOverviewView">
            <div className="section-content">
                <h3>Users Overview</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Tasks Assigned</th>
                            <th>Status</th>
                            <th>Last Login</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, index) => (
                            <tr key={index}>
                                <td>#{(index + 1).toString().padStart(3, '0')}</td>
                                <td><strong>{user.name || 'N/A'}</strong></td>
                                <td>{user.email || 'N/A'}</td>
                                <td><span style={{background: '#D1FAF8', padding: '4px 12px', borderRadius: '20px', color: '#065F63', fontWeight: '600'}}>{user.role || 'User'}</span></td>
                                <td>{user.tasks || 0}</td>
                                <td><span className="status-badge active">Active</span></td>
                                <td>{new Date().toLocaleDateString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {users.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-users"></i><br/><br/>
                        No users available
                    </div>
                )}
            </div>
        </section>
    );
};

// Tasks Overview Component
const TasksOverviewView = ({ tasks, users }) => {
    return (
        <section className="view-container" id="tasksOverviewView">
            <div className="section-content">
                <h3>Tasks Overview</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Assigned To</th>
                            <th>Priority</th>
                            <th>Status</th>
                            <th>Due Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task, index) => (
                            <tr key={index}>
                                <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                <td><strong>{task.text || 'Untitled'}</strong></td>
                                <td>{task.user || 'Unassigned'}</td>
                                <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                <td><span className={`status-badge ${task.status ? task.status.toLowerCase() : 'pending'}`}>{task.status || 'Pending'}</span></td>
                                <td>{task.dueDate || 'No date'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {tasks.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-tasks"></i><br/><br/>
                        No tasks available
                    </div>
                )}
            </div>
        </section>
    );
};

// Completed Tasks Overview Component
const CompletedTasksOverviewView = ({ tasks, users }) => {
    const completedTasks = tasks.filter(t => t.status === 'Completed');
    
    return (
        <section className="view-container" id="completedTasksOverviewView">
            <div className="section-content">
                <h3>Completed Tasks Overview</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Assigned To</th>
                            <th>Completed Date</th>
                            <th>User Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {completedTasks.map((task, index) => {
                            const user = users.find(u => u.email === task.user);
                            return (
                                <tr key={index}>
                                    <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                    <td><strong>{task.text || 'Untitled'}</strong></td>
                                    <td>{task.user || 'Unassigned'}</td>
                                    <td>{new Date().toLocaleDateString()}</td>
                                    <td>{user ? `${user.name} (${user.email})` : 'N/A'}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {completedTasks.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-check-circle"></i><br/><br/>
                        No completed tasks
                    </div>
                )}
            </div>
        </section>
    );
};

// Pending Tasks Overview Component
const PendingTasksOverviewView = ({ tasks, users }) => {
    const pendingTasks = tasks.filter(t => t.status !== 'Completed');

    return (
        <section className="view-container" id="pendingTasksOverviewView">
            <div className="section-content">
                <h3>Pending Tasks Overview</h3>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Task</th>
                            <th>Assigned To</th>
                            <th>Priority</th>
                            <th>Due Date</th>
                            <th>User Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pendingTasks.map((task, index) => {
                            const user = users.find(u => u.email === task.user);
                            return (
                                <tr key={index}>
                                    <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                    <td><strong>{task.text || 'Untitled'}</strong></td>
                                    <td>{task.user || 'Unassigned'}</td>
                                    <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                    <td>{task.dueDate || 'No date'}</td>
                                    <td>{user ? `${user.name} (${user.email})` : 'N/A'}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {pendingTasks.length === 0 && (
                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                        <i className="fas fa-clock"></i><br/><br/>
                        No pending tasks
                    </div>
                )}
            </div>
        </section>
    );
};

// Search View Component
const SearchView = ({ tasks, users, onViewChange }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchType, setSearchType] = useState('all');
    const [searchResults, setSearchResults] = useState({ tasks: [], users: [] });

    useEffect(() => {
        if (searchTerm.trim() === '') {
            setSearchResults({ tasks: [], users: [] });
            return;
        }

        const term = searchTerm.toLowerCase();

        let filteredTasks = [];
        let filteredUsers = [];

        if (searchType === 'all' || searchType === 'tasks') {
            filteredTasks = tasks.filter(task =>
                task.text?.toLowerCase().includes(term) ||
                task.description?.toLowerCase().includes(term) ||
                task.user?.toLowerCase().includes(term) ||
                task.priority?.toLowerCase().includes(term) ||
                task.status?.toLowerCase().includes(term)
            );
        }

        if (searchType === 'all' || searchType === 'users') {
            filteredUsers = users.filter(user =>
                user.name?.toLowerCase().includes(term) ||
                user.email?.toLowerCase().includes(term) ||
                user.role?.toLowerCase().includes(term)
            );
        }

        setSearchResults({ tasks: filteredTasks, users: filteredUsers });
    }, [searchTerm, searchType, tasks, users]);

    return (
        <section className="view-container" id="searchView">
            <div className="section-content">
                <h3>Advanced Search</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Search across tasks and users</p>

                <div style={{background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                    <div style={{display: 'grid', gridTemplateColumns: '1fr auto', gap: '15px', marginBottom: '15px'}}>
                        <input
                            type="text"
                            placeholder="Enter search term..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={{padding: '12px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '16px'}}
                        />
                        <select
                            value={searchType}
                            onChange={(e) => setSearchType(e.target.value)}
                            style={{padding: '12px', borderRadius: '4px', border: '1px solid #ccc', minWidth: '150px'}}
                        >
                            <option value="all">All</option>
                            <option value="tasks">Tasks Only</option>
                            <option value="users">Users Only</option>
                        </select>
                    </div>
                    <p style={{color: '#666', fontSize: '14px'}}>
                        <i className="fas fa-info-circle"></i> Search in task titles, descriptions, users, priorities, and statuses
                    </p>
                </div>

                {searchTerm.trim() !== '' && (
                    <div>
                        <h4>Search Results</h4>
                        <p style={{color: '#666', marginBottom: '20px'}}>
                            Found {searchResults.tasks.length} tasks and {searchResults.users.length} users
                        </p>

                        {searchResults.tasks.length > 0 && (
                            <div style={{marginBottom: '30px'}}>
                                <h5>Tasks ({searchResults.tasks.length})</h5>
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Task</th>
                                            <th>Assigned To</th>
                                            <th>Status</th>
                                            <th>Priority</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {searchResults.tasks.map((task, index) => (
                                            <tr key={index}>
                                                <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                                <td><strong>{task.text || 'Untitled'}</strong></td>
                                                <td>{task.user || 'Unassigned'}</td>
                                                <td><span className={`status-badge ${task.status ? task.status.toLowerCase() : 'pending'}`}>{task.status || 'Pending'}</span></td>
                                                <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                                <td>
                                                    <button
                                                        onClick={() => onViewChange('tasksOverview')}
                                                        style={{background: '#3B82F6', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer'}}
                                                    >
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {searchResults.users.length > 0 && (
                            <div>
                                <h5>Users ({searchResults.users.length})</h5>
                                <table className="data-table">
                                    <thead>
                                        <tr>
                                            <th>ID</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Role</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {searchResults.users.map((user, index) => (
                                            <tr key={index}>
                                                <td>#{(index + 1).toString().padStart(3, '0')}</td>
                                                <td><strong>{user.name || 'N/A'}</strong></td>
                                                <td>{user.email || 'N/A'}</td>
                                                <td><span style={{background: '#D1FAF8', padding: '4px 12px', borderRadius: '20px', color: '#065F63', fontWeight: '600'}}>{user.role || 'User'}</span></td>
                                                <td>
                                                    <button
                                                        onClick={() => onViewChange('usersOverview')}
                                                        style={{background: '#3B82F6', color: 'white', border: 'none', padding: '4px 8px', borderRadius: '4px', cursor: 'pointer'}}
                                                    >
                                                        View Details
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {searchResults.tasks.length === 0 && searchResults.users.length === 0 && (
                            <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                                <i className="fas fa-search"></i><br/><br/>
                                No results found for "{searchTerm}"
                            </div>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
};

// Calendar View Component
const CalendarView = ({ tasks, users, onViewChange }) => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [calendarTasks, setCalendarTasks] = useState([]);

    useEffect(() => {
        if (selectedDate) {
            const dateStr = selectedDate.toDateString();
            const dayTasks = tasks.filter(task => {
                if (!task.dueDate) return false;
                const taskDate = new Date(task.dueDate);
                return taskDate.toDateString() === dateStr;
            });
            setCalendarTasks(dayTasks);
        }
    }, [selectedDate, tasks]);

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        const days = [];

        // Add empty cells for days before the first day of the month
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(null);
        }

        // Add days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            days.push(new Date(year, month, day));
        }

        return days;
    };

    const getTasksForDate = (date) => {
        if (!date) return [];
        const dateStr = date.toDateString();
        return tasks.filter(task => {
            if (!task.dueDate) return false;
            const taskDate = new Date(task.dueDate);
            return taskDate.toDateString() === dateStr;
        });
    };

    const navigateMonth = (direction) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + direction);
            return newDate;
        });
        setSelectedDate(null);
        setCalendarTasks([]);
    };

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
        <section className="view-container" id="calendarView">
            <div className="section-content">
                <h3>Task Calendar</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>View tasks by due date</p>

                <div style={{display: 'grid', gridTemplateColumns: '1fr auto', gap: '20px'}}>
                    <div>
                        <div style={{background: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                                <button
                                    onClick={() => navigateMonth(-1)}
                                    style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}
                                >
                                    <i className="fas fa-chevron-left"></i> Previous
                                </button>
                                <h4 style={{margin: 0}}>
                                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                                </h4>
                                <button
                                    onClick={() => navigateMonth(1)}
                                    style={{background: '#6B7280', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer'}}
                                >
                                    Next <i className="fas fa-chevron-right"></i>
                                </button>
                            </div>

                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '5px'}}>
                                {dayNames.map(day => (
                                    <div key={day} style={{textAlign: 'center', fontWeight: 'bold', padding: '10px', background: '#E6FFFA'}}>
                                        {day}
                                    </div>
                                ))}

                                {getDaysInMonth(currentDate).map((date, index) => {
                                    const tasksForDate = getTasksForDate(date);
                                    const isToday = date && date.toDateString() === new Date().toDateString();
                                    const isSelected = selectedDate && date && date.toDateString() === selectedDate.toDateString();

                                    return (
                                        <div
                                            key={index}
                                            onClick={() => date && setSelectedDate(date)}
                                            style={{
                                                minHeight: '80px',
                                                padding: '5px',
                                                border: isSelected ? '2px solid #3B82F6' : '1px solid #ddd',
                                                borderRadius: '4px',
                                                background: isToday ? '#FFF3CD' : isSelected ? '#DBEAFE' : 'white',
                                                cursor: date ? 'pointer' : 'default',
                                                position: 'relative'
                                            }}
                                        >
                                            {date && (
                                                <>
                                                    <div style={{fontWeight: isToday ? 'bold' : 'normal', marginBottom: '5px'}}>
                                                        {date.getDate()}
                                                    </div>
                                                    {tasksForDate.length > 0 && (
                                                        <div style={{fontSize: '12px', color: '#666'}}>
                                                            {tasksForDate.length} task{tasksForDate.length !== 1 ? 's' : ''}
                                                        </div>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div>
                        {selectedDate ? (
                            <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', minHeight: '400px'}}>
                                <h4>Tasks for {selectedDate.toDateString()}</h4>
                                {calendarTasks.length > 0 ? (
                                    <div>
                                        {calendarTasks.map((task, index) => (
                                            <div key={index} style={{background: 'white', padding: '15px', borderRadius: '6px', marginBottom: '10px', borderLeft: `4px solid ${task.priority === 'High' ? '#EF4444' : task.priority === 'Medium' ? '#F59E0B' : '#10B981'}`}}>
                                                <h5>{task.text || 'Untitled'}</h5>
                                                <p><strong>Assigned to:</strong> {task.user || 'Unassigned'}</p>
                                                <p><strong>Status:</strong> {task.status || 'Pending'}</p>
                                                <p><strong>Priority:</strong> {task.priority || 'Medium'}</p>
                                                <button
                                                    onClick={() => onViewChange('tasksOverview')}
                                                    style={{background: '#3B82F6', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', fontSize: '12px', marginTop: '10px'}}
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                                        <i className="fas fa-calendar-times"></i><br/><br/>
                                        No tasks scheduled for this date
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', minHeight: '400px', textAlign: 'center'}}>
                                <i className="fas fa-calendar-alt" style={{fontSize: '48px', color: '#38B2AC', marginBottom: '20px'}}></i>
                                <h4>Select a Date</h4>
                                <p style={{color: '#666'}}>Click on a date in the calendar to view tasks due on that day.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

// Bulk Operations View Component
const BulkOperationsView = ({ tasks, users, onViewChange }) => {
    const [selectedTasks, setSelectedTasks] = useState([]);
    const [operation, setOperation] = useState('');
    const [operationValue, setOperationValue] = useState('');
    const [filteredTasks, setFilteredTasks] = useState(tasks);

    const handleTaskSelection = (taskId) => {
        setSelectedTasks(prev =>
            prev.includes(taskId)
                ? prev.filter(id => id !== taskId)
                : [...prev, taskId]
        );
    };

    const handleSelectAll = () => {
        if (selectedTasks.length === filteredTasks.length) {
            setSelectedTasks([]);
        } else {
            setSelectedTasks(filteredTasks.map(task => task.id));
        }
    };

    const executeBulkOperation = () => {
        if (selectedTasks.length === 0 || !operation) {
            alert('Please select tasks and an operation');
            return;
        }

        let updatedTasks = [...tasks];

        selectedTasks.forEach(taskId => {
            const taskIndex = updatedTasks.findIndex(t => t.id === taskId);
            if (taskIndex !== -1) {
                if (operation === 'status') {
                    updatedTasks[taskIndex].status = operationValue;
                } else if (operation === 'priority') {
                    updatedTasks[taskIndex].priority = operationValue;
                } else if (operation === 'delete') {
                    updatedTasks = updatedTasks.filter(t => t.id !== taskId);
                }
            }
        });

        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        alert(`Bulk operation completed on ${selectedTasks.length} tasks`);
        setSelectedTasks([]);
        setOperation('');
        setOperationValue('');
        window.location.reload();
    };

    return (
        <section className="view-container" id="bulkOperationsView">
            <div className="section-content">
                <h3>Bulk Operations</h3>
                <p style={{color: '#666', marginBottom: '15px'}}>Perform operations on multiple tasks at once</p>

                <div style={{background: '#E6FFFA', padding: '20px', borderRadius: '8px', marginBottom: '20px'}}>
                    <h4>Bulk Operation Settings</h4>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px'}}>
                        <div>
                            <label><small>Operation Type:</small></label>
                            <select
                                value={operation}
                                onChange={(e) => setOperation(e.target.value)}
                                style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                            >
                                <option value="">Select Operation</option>
                                <option value="status">Change Status</option>
                                <option value="priority">Change Priority</option>
                                <option value="delete">Delete Tasks</option>
                            </select>
                        </div>

                        {operation === 'status' && (
                            <div>
                                <label><small>New Status:</small></label>
                                <select
                                    value={operationValue}
                                    onChange={(e) => setOperationValue(e.target.value)}
                                    style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                                >
                                    <option value="">Select Status</option>
                                    <option value="Pending">Pending</option>
                                    <option value="In Progress">In Progress</option>
                                    <option value="Completed">Completed</option>
                                </select>
                            </div>
                        )}

                        {operation === 'priority' && (
                            <div>
                                <label><small>New Priority:</small></label>
                                <select
                                    value={operationValue}
                                    onChange={(e) => setOperationValue(e.target.value)}
                                    style={{width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc', marginTop: '5px'}}
                                >
                                    <option value="">Select Priority</option>
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>
                        )}

                        <div style={{display: 'flex', alignItems: 'flex-end'}}>
                            <button
                                onClick={executeBulkOperation}
                                disabled={selectedTasks.length === 0 || !operation}
                                style={{
                                    background: selectedTasks.length === 0 || !operation ? '#ccc' : '#10B981',
                                    color: 'white',
                                    border: 'none',
                                    padding: '8px 16px',
                                    borderRadius: '4px',
                                    cursor: selectedTasks.length === 0 || !operation ? 'not-allowed' : 'pointer'
                                }}
                            >
                                Execute Operation ({selectedTasks.length} tasks)
                            </button>
                        </div>
                    </div>
                </div>

                <div style={{background: '#f8f9fa', padding: '15px', borderRadius: '8px', marginBottom: '20px'}}>
                    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px'}}>
                        <h4>Task Selection</h4>
                        <button
                            onClick={handleSelectAll}
                            style={{background: '#3B82F6', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer'}}
                        >
                            {selectedTasks.length === filteredTasks.length ? 'Deselect All' : 'Select All'}
                        </button>
                    </div>

                    <table className="data-table">
                        <thead>
                            <tr>
                                <th style={{width: '50px'}}>
                                    <input
                                        type="checkbox"
                                        checked={selectedTasks.length === filteredTasks.length && filteredTasks.length > 0}
                                        onChange={handleSelectAll}
                                    />
                                </th>
                                <th>ID</th>
                                <th>Task</th>
                                <th>Assigned To</th>
                                <th>Status</th>
                                <th>Priority</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTasks.map((task, index) => (
                                <tr key={index}>
                                    <td>
                                        <input
                                            type="checkbox"
                                            checked={selectedTasks.includes(task.id)}
                                            onChange={() => handleTaskSelection(task.id)}
                                        />
                                    </td>
                                    <td>#TSK-{(index + 1).toString().padStart(3, '0')}</td>
                                    <td><strong>{task.text || 'Untitled'}</strong></td>
                                    <td>{task.user || 'Unassigned'}</td>
                                    <td><span className={`status-badge ${task.status ? task.status.toLowerCase() : 'pending'}`}>{task.status || 'Pending'}</span></td>
                                    <td><span className={`priority-badge ${task.priority ? task.priority.toLowerCase() : 'medium'}`}>{task.priority || 'Medium'}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredTasks.length === 0 && (
                        <div style={{textAlign: 'center', padding: '40px', color: '#999'}}>
                            <i className="fas fa-tasks"></i><br/><br/>
                            No tasks available for bulk operations
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

// Main Admin Dashboard Component
const AdminDashboardPro = ({ onLogout }) => {
    const [currentView, setCurrentView] = useState('dashboard');
    const [previousView, setPreviousView] = useState('dashboard');
    const [metrics, setMetrics] = useState({
        loggedInUsers: 0,
        totalUsers: 0,
        totalTasks: 0,
        completedTasks: 0,
        pendingTasks: 0,
        inProgressTasks: 0,
        activeUsers: 0,
        completionRate: 0
    });
    const [systemMetrics, setSystemMetrics] = useState({
        cpu: Math.floor(Math.random() * 60) + 20,
        memory: Math.floor(Math.random() * 50) + 30,
        disk: Math.floor(Math.random() * 40) + 50,
        health: Math.floor(Math.random() * 15) + 85
    });
    const [users, setUsers] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [adminName, setAdminName] = useState('Admin');

    // Check admin authentication
    useEffect(() => {
        const username = localStorage.getItem('username');
        const isAdmin = localStorage.getItem('isAdmin');
        const role = localStorage.getItem('role');

        if (username !== 'khanishram@gmail.com' || isAdmin !== 'true' || role !== 'admin') {
            alert('Access Denied! Admin Dashboard is restricted.');
            window.location.href = '/login';
            return;
        }

        setAdminName(localStorage.getItem('userName') || 'Admin');
    }, []);

    // Load data from API
    useEffect(() => {
        const loadData = async () => {
            try {
                // Fetch users from database
                const usersResponse = await fetch('http://localhost:5000/admin/users');
                const usersData = await usersResponse.json();

                // Fetch admin stats
                const statsResponse = await fetch('http://localhost:5000/admin/stats');
                const statsData = await statsResponse.json();

                if (usersData.success) {
                    setUsers(usersData.users);
                }

                if (statsData.success) {
                    setMetrics({
                        loggedInUsers: statsData.active_users,
                        totalUsers: statsData.total_users,
                        totalTasks: statsData.total_tasks,
                        completedTasks: statsData.completed_tasks,
                        pendingTasks: statsData.pending_tasks,
                        inProgressTasks: statsData.in_progress_tasks,
                        activeUsers: statsData.active_users,
                        completionRate: statsData.completion_rate
                    });
                }

                // For tasks, we'll keep localStorage for now since admin might need to manage tasks
                const tasksData = JSON.parse(localStorage.getItem('tasks') || '[]');
                setTasks(tasksData);

            } catch (error) {
                console.error('Error loading data:', error);
                // Fallback to localStorage if API fails
                const usersData = JSON.parse(localStorage.getItem('users') || '[]');
                const tasksData = JSON.parse(localStorage.getItem('tasks') || '[]');
                const loggedInUsers = JSON.parse(localStorage.getItem('loggedInUsers') || '[]');

                setUsers(usersData);
                setTasks(tasksData);

                const completedCount = tasksData.filter(t => t.status === 'Completed').length;
                const pendingCount = tasksData.filter(t => t.status === 'Pending').length;
                const inProgressCount = tasksData.filter(t => t.status === 'In Progress').length;

                setMetrics({
                    loggedInUsers: loggedInUsers.length,
                    totalUsers: usersData.length,
                    totalTasks: tasksData.length,
                    completedTasks: completedCount,
                    pendingTasks: pendingCount,
                    inProgressTasks: inProgressCount,
                    activeUsers: loggedInUsers.length,
                    completionRate: tasksData.length > 0 ? Math.round((completedCount / tasksData.length) * 100) : 0
                });
            }
        };

        loadData();

        // Refresh metrics every 5 seconds for real-time updates
        const interval = setInterval(loadData, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleViewChange = (newView) => {
        setPreviousView(currentView);
        setCurrentView(newView);
    };

    const handleBack = () => {
        setCurrentView(previousView);
    };

    const handleMetricClick = (type) => {
        if (type === 'users') {
            handleViewChange('usersOverview');
        } else if (type === 'tasks') {
            handleViewChange('tasksOverview');
        } else if (type === 'completed') {
            handleViewChange('completedTasksOverview');
        } else if (type === 'pending') {
            handleViewChange('pendingTasksOverview');
        }
    };

    return (
        <div className="admin-container">
            <Sidebar currentView={currentView} onViewChange={handleViewChange} onLogout={onLogout} />

            <main className="admin-main">
                <Header adminName={adminName} currentView={currentView} onBack={handleBack} onLogout={onLogout} />

                {currentView === 'dashboard' && <Metrics metrics={metrics} onMetricClick={handleMetricClick} />}
                {currentView === 'overview' && <Metrics metrics={metrics} onMetricClick={handleMetricClick} />}

                <div className="content-section">
                    {currentView === 'dashboard' && <DashboardView users={users} onViewChange={handleViewChange} />}
                    {currentView === 'users' && <UserManagementView users={users} />}
                    {currentView === 'tasks' && <TasksManagementView tasks={tasks} />}
                    {currentView === 'viewTasks' && <ViewTasks user={localStorage.getItem('username')} onLogout={onLogout} onNavigate={setCurrentView} />}
                    {currentView === 'modifyTasks' && <ModifyTasks user={localStorage.getItem('username')} onLogout={onLogout} onNavigate={setCurrentView} />}
                    {currentView === 'deleteTasks' && <DeleteTasks user={localStorage.getItem('username')} onLogout={onLogout} onNavigate={setCurrentView} />}
                    {currentView === 'activity' && <ActivityLogView />}
                    {currentView === 'notifications' && <NotificationsView />}
                    {currentView === 'analytics' && <AnalyticsView metrics={metrics} />}
                    {currentView === 'settings' && <SettingsView />}
                    {currentView === 'usersOverview' && <UsersOverviewView users={users} />}
                    {currentView === 'tasksOverview' && <TasksOverviewView tasks={tasks} users={users} />}
                    {currentView === 'completedTasksOverview' && <CompletedTasksOverviewView tasks={tasks} users={users} />}
                    {currentView === 'pendingTasksOverview' && <PendingTasksOverviewView tasks={tasks} users={users} />}
                    {currentView === 'search' && <SearchView tasks={tasks} users={users} onViewChange={handleViewChange} />}
                    {currentView === 'calendar' && <CalendarView tasks={tasks} users={users} onViewChange={handleViewChange} />}
                    {currentView === 'bulkOperations' && <BulkOperationsView tasks={tasks} users={users} onViewChange={handleViewChange} />}
                    {currentView === 'reports' && <ReportsView />}
                </div>
            </main>
        </div>
    );
};

export default AdminDashboardPro;
