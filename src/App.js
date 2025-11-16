import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import StaffDashboard from './pages/StaffDashboard';
import AdminDashboard from './pages/AdminDashboard';
import BillingPage from './pages/BillingPage';

const PrivateRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();
    
    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen">
                <div className="text-2xl">Loading...</div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        return <Navigate to="/login" />;
    }

    return children;
};

const AppContent = () => {
    const { user } = useAuth();
    const [isDark, setIsDark] = useState(() => {
        try {
            const saved = localStorage.getItem('theme');
            if (!saved) return false;
            const parsed = JSON.parse(saved);
            return typeof parsed === 'boolean' ? parsed : false;
        } catch (e) {
            return false;
        }
    });

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        localStorage.setItem('theme', JSON.stringify(isDark));
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    if (!user) {
        return <Login toggleTheme={toggleTheme} isDark={isDark} />;
    }

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
            <Sidebar role={user.role} />
            <div className="flex-1 flex flex-col overflow-hidden">
                <Navbar toggleTheme={toggleTheme} isDark={isDark} />
                <div className="flex-1 overflow-y-auto">
                    <Routes>
                        <Route
                            path="/doctor/dashboard"
                            element={
                                <PrivateRoute allowedRoles={['doctor']}>
                                    <DoctorDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/doctor/patients"
                            element={
                                <PrivateRoute allowedRoles={['doctor']}>
                                    <DoctorDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/doctor/bills"
                            element={
                                <PrivateRoute allowedRoles={['doctor']}>
                                    <BillingPage />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/patient/dashboard"
                            element={
                                <PrivateRoute allowedRoles={['patient']}>
                                    <PatientDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/patient/bills"
                            element={
                                <PrivateRoute allowedRoles={['patient']}>
                                    <BillingPage />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/staff/dashboard"
                            element={
                                <PrivateRoute allowedRoles={['staff']}>
                                    <StaffDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/staff/patients"
                            element={
                                <PrivateRoute allowedRoles={['staff']}>
                                    <StaffDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/staff/bills"
                            element={
                                <PrivateRoute allowedRoles={['staff']}>
                                    <BillingPage />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/admin/dashboard"
                            element={
                                <PrivateRoute allowedRoles={['admin']}>
                                    <AdminDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/admin/patients"
                            element={
                                <PrivateRoute allowedRoles={['admin']}>
                                    <StaffDashboard />
                                </PrivateRoute>
                            }
                        />
                        <Route
                            path="/admin/bills"
                            element={
                                <PrivateRoute allowedRoles={['admin']}>
                                    <BillingPage />
                                </PrivateRoute>
                            }
                        />
                        <Route path="/login" element={<Login toggleTheme={toggleTheme} isDark={isDark} />} />
                        <Route path="/" element={<Navigate to="/login" />} />
                    </Routes>
                </div>
            </div>
        </div>
    );
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;