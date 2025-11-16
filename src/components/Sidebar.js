import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const Sidebar = ({ role }) => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    const menuItems = {
        doctor: [
            { path: '/doctor/dashboard', label: 'Dashboard', icon: '📊' },
            { path: '/doctor/patients', label: 'My Patients', icon: '👥' },
            { path: '/doctor/bills', label: 'Create Bill', icon: '💰' },
        ],
        patient: [
            { path: '/patient/dashboard', label: 'My Dashboard', icon: '📊' },
            { path: '/patient/bills', label: 'My Bills', icon: '💰' },
        ],
        staff: [
            { path: '/staff/dashboard', label: 'Dashboard', icon: '📊' },
            { path: '/staff/patients', label: 'All Patients', icon: '👥' },
            { path: '/staff/bills', label: 'Manage Bills', icon: '💰' },
        ],
        admin: [
            { path: '/admin/dashboard', label: 'Overview', icon: '📊' },
            { path: '/admin/patients', label: 'All Patients', icon: '👥' },
            { path: '/admin/bills', label: 'All Bills', icon: '💰' },
        ]
    };

    const items = menuItems[role] || [];

    return (
        <div className="w-64 bg-blue-600 dark:bg-gray-800 min-h-screen shadow-lg">
            <div className="p-6">
                <h2 className="text-white text-xl font-bold mb-6">Menu</h2>
                <nav className="space-y-2">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.path}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                to={item.path}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                                    isActive(item.path)
                                        ? 'bg-blue-700 dark:bg-blue-900 text-white shadow-lg'
                                        : 'text-blue-100 hover:bg-blue-700 dark:hover:bg-blue-900'
                                }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        </motion.div>
                    ))}
                </nav>
            </div>
        </div>
    );
};

export default Sidebar;
