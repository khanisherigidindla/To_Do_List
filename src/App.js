import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import UserDashboard from './UserDashboard';
import AdminDashboardPro from './AdminDashboardPro';
import AddTask from './AddTask';
import ViewTasks from './ViewTasks';
import Status from './Status';
import ModifyTasks from './ModifyTasks';
import DeleteTasks from './DeleteTasks';
import UpcomingTasks from './UpcomingTasks';
import CompletedTasks from './CompletedTasks';
import PendingTasks from './PendingTasks';
import './index.css';

const App = () => {
    const [currentPage, setCurrentPage] = useState('login');
    const [user, setUser] = useState(null);
    const [isRegistering, setIsRegistering] = useState(false);

    const handleLogin = (userData) => {
        setUser(userData.email);
        const newPage = userData.role === 'admin' ? 'adminDashboard' : 'userDashboard';
        setCurrentPage(newPage);
        // Persist login state
        localStorage.setItem('userEmail', userData.email);
        localStorage.setItem('currentPage', newPage);
        localStorage.setItem('role', userData.role);
        // Notify admin of login
        if (userData.role !== 'admin') {
            const loggedInUsers = JSON.parse(localStorage.getItem('loggedInUsers') || '[]');
            if (!loggedInUsers.includes(userData.email)) {
                loggedInUsers.push(userData.email);
                localStorage.setItem('loggedInUsers', JSON.stringify(loggedInUsers));
                // Add to recent activities for admin
                const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
                activities.unshift({
                    id: Date.now(),
                    type: 'login',
                    user: userData.email,
                    timestamp: new Date().toISOString()
                });
                localStorage.setItem('recentActivities', JSON.stringify(activities.slice(0, 10)));
            }
        }
    };

    const handleRegister = (userData) => {
        setUser(userData.email);
        setCurrentPage('userDashboard');
        // Add to logged in users
        const loggedInUsers = JSON.parse(localStorage.getItem('loggedInUsers') || '[]');
        if (!loggedInUsers.includes(userData.email)) {
            loggedInUsers.push(userData.email);
            localStorage.setItem('loggedInUsers', JSON.stringify(loggedInUsers));
            // Add to recent activities for admin
            const activities = JSON.parse(localStorage.getItem('recentActivities') || '[]');
            activities.unshift({
                id: Date.now(),
                type: 'register',
                user: userData.email,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('recentActivities', JSON.stringify(activities.slice(0, 10)));
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('role');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('username');
        localStorage.removeItem('isAdmin');
        localStorage.removeItem('userName');
        localStorage.removeItem('currentPage');
        setUser(null);
        setCurrentPage('login');
        setIsRegistering(false);
    };

    if (currentPage === 'login') {
        return isRegistering ? <Register onRegister={handleRegister} onSwitchToLogin={() => setIsRegistering(false)} /> : <Login onLogin={handleLogin} onSwitchToRegister={() => setIsRegistering(true)} />;
    } else if (currentPage === 'userDashboard') {
        return <UserDashboard user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'adminDashboard') {
        return <AdminDashboardPro onLogout={handleLogout} />;
    } else if (currentPage === 'add') {
        return <AddTask user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'view') {
        return <ViewTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'modify') {
        return <ModifyTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'delete') {
        return <DeleteTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'upcoming') {
        return <UpcomingTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'completed') {
        return <CompletedTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'pending') {
        return <PendingTasks user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    } else if (currentPage === 'status') {
        return <Status user={user} onLogout={handleLogout} onNavigate={setCurrentPage} />;
    }
    return <div>Loading...</div>;
};

export default App;
